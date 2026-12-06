/**
 * Pure tool handlers for the uzpro MCP server. Kept free of transport
 * concerns so they can be unit-tested directly.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lintText, lintAndScore, scoreFindings } from "./lint.js";
import { translit, normalize } from "./index.js";
function loadData(name, fallback) {
    const here = path.dirname(fileURLToPath(import.meta.url));
    for (const candidate of [path.join(here, "data", name), path.join(here, "..", "data", name)]) {
        if (fs.existsSync(candidate))
            return JSON.parse(fs.readFileSync(candidate, "utf8"));
    }
    return fallback;
}
let calquesCache = null;
let glossaryCache = null;
let synonymsCache = null;
let corpusCache = null;
function calques() {
    if (!calquesCache)
        calquesCache = (loadData("calques.json", { entries: [] })).entries;
    return calquesCache;
}
function glossary() {
    if (!glossaryCache)
        glossaryCache = (loadData("glossary.json", { entries: [] })).entries;
    return glossaryCache;
}
function synonyms() {
    if (!synonymsCache)
        synonymsCache = (loadData("synonyms.json", { entries: [] })).entries;
    return synonymsCache;
}
function corpus() {
    if (!corpusCache)
        corpusCache = loadData("corpus-stats.json", {
            wordFreq: {}, collocations: [], connectors: [], latinTokens: 0,
            sentenceLength: { count: 0, mean: 0, median: 0, p5: 0, p95: 28, p99: 40 },
        });
    return corpusCache;
}
const VALID_REGISTERS = ["product", "quiz", "assistant", "youth", "marketing", "academic", "news", "legal", "official", "chat"];
function optsOf(register, allowSen) {
    const reg = VALID_REGISTERS.includes(register ?? "") ? register : "product";
    return { register: reg, allowSen: Boolean(allowSen) || reg === "youth" };
}
// ---------- the 7 tools ----------
export function uzLint(text, register, allowSen) {
    const findings = lintText(text, optsOf(register, allowSen));
    const { score, band, humanVoiceBonus, humanVoiceSignals } = lintAndScore(text, optsOf(register, allowSen));
    return { score, band, humanVoiceBonus, humanVoiceSignals, findings };
}
/** The rewrite ladder step each linter family feeds (SKILL.md steps 1-8). */
const FAMILY_STEP = {
    ortho: { step: 2, title: "Fix script and apostrophes" },
    calque: { step: 3, title: "Kill calques" },
    russianism: { step: 3, title: "Kill calques (RU structure)" },
    officialese: { step: 3, title: "Kill officialese (gov patterns)" },
    wordorder: { step: 4, title: "Restore SOV word order" },
    suffix: { step: 5, title: "Fix suffix chains and harmony" },
    register: { step: 1, title: "One address lane (register)" },
    passive: { step: 7, title: "Active voice / rhythm" },
    cadence: { step: 7, title: "Check rhythm" },
    literalness: { step: 3, title: "Kill translationese" },
    loanword: { step: 6, title: "Native synonyms for loanwords" },
    screen: { step: 2, title: "Script consistency" },
    format: { step: 8, title: "Formatting" },
};
export function uzRewritePlan(text, register, allowSen) {
    const opts = optsOf(register, allowSen);
    const findings = lintText(text, opts);
    const { score, band } = lintAndScore(text, opts);
    const steps = new Map();
    for (const f of findings) {
        const s = FAMILY_STEP[f.family] ?? { step: 8, title: "Final self-check" };
        const entry = steps.get(s.step) ?? { step: s.step, title: s.title, fixes: [] };
        entry.fixes.push(f);
        steps.set(s.step, entry);
    }
    const plan = [...steps.values()].sort((a, b) => a.step - b.step).map((s) => ({
        step: s.step,
        title: s.title,
        fixes: s.fixes.map((f) => ({
            rule: f.rule,
            severity: f.severity,
            match: f.match,
            count: f.count,
            line: f.line ?? null,
            column: f.column ?? null,
            message: f.message,
        })),
    }));
    return {
        score,
        band,
        register: opts.register,
        ladder: "1 register → 2 script → 3 calques/officialese → 4 word order → 5 morphology → 6 synonyms → 7 rhythm → 8 self-check",
        steps: plan,
    };
}
export function uzScore(text, register, allowSen) {
    const opts = optsOf(register, allowSen);
    const findings = lintText(text, opts);
    const { score, band, deductions, humanVoiceBonus, humanVoiceSignals } = scoreFindings(text, findings, opts);
    return {
        score,
        band,
        deductions,
        humanVoiceBonus,
        humanVoiceSignals,
        corpusBaseline: {
            note: "corpus median/p95 sentence length (news/wiki — spelling reference only, NOT a voice model)",
            medianWords: corpus().sentenceLength.median,
            p95Words: corpus().sentenceLength.p95,
        },
    };
}
export function uzTranslit(text, to = "latin") {
    const result = to === "latin" ? translit(normalize(text), "latin") : translit(text, "cyrillic");
    return { to, result };
}
export function uzGlossaryLookup(query) {
    const q = query.trim().toLowerCase();
    if (!q)
        return { matches: [] };
    const g = glossary()
        .filter((e) => e.en.toLowerCase().includes(q) || e.uz.toLowerCase().includes(q))
        .slice(0, 20)
        .map((e) => ({ source: "ui-glossary", en: e.en, uz: e.uz }));
    const c = calques()
        .filter((e) => e.bad.toLowerCase().includes(q) || e.good.toLowerCase().includes(q))
        .slice(0, 20)
        .map((e) => ({ source: "calque-bank", en: e.bad, uz: e.good, why: e.why }));
    return { matches: [...g, ...c] };
}
const STOPWORD_FIRST = new Set(["the", "this", "when", "and", "hard", "dream", "one", "very", "need", "group", "team"]);
export function uzCalqueCheck(text) {
    const t = text.toLowerCase();
    const matches = calques()
        .filter((e) => {
        const bad = e.bad.toLowerCase();
        // split variants ("ship qilmoq / ship it", "feature (as filler)")
        const variants = bad.split(/[/()]|→|;/).map((v) => v.trim()).filter(Boolean);
        return variants.some((v) => {
            const m = v.match(/[a-zʻʼ][a-zʻʼ' -]{2,}/);
            if (!m)
                return false;
            const phrase = m[0].trim();
            if (t.includes(phrase))
                return true;
            // fall back to a distinctive first word ("ship qilaylik" ↔ "ship qilmoq")
            const first = phrase.split(/\s+/)[0];
            return first.length >= 4 && !STOPWORD_FIRST.has(first) && new RegExp(`\\b${first}\\b`).test(t);
        });
    })
        .slice(0, 50)
        .map((e) => ({ id: e.id, bad: e.bad, good: e.good, why: e.why, class: e.class }));
    const lintHits = lintText(text, optsOf()).filter((f) => ["calque", "russianism", "officialese"].includes(f.family));
    return { bankMatches: matches, linterHits: lintHits.map((f) => ({ rule: f.rule, match: f.match, message: f.message })) };
}
export function uzSynonymSuggest(word, register) {
    const q = word.trim().toLowerCase();
    if (!q)
        return { suggestions: [] };
    const freq = corpus().wordFreq;
    const fromSynonyms = synonyms()
        .filter((e) => e.avoid.toLowerCase().includes(q) || e.prefer.toLowerCase().includes(q))
        .slice(0, 15)
        .map((e) => ({
        avoid: e.avoid,
        prefer: e.prefer,
        context: e.context,
        corpusFreq: freq[e.prefer.toLowerCase().split(/[\s,]/)[0] ?? ""] ?? 0,
    }));
    const fromCalques = calques()
        .filter((e) => e.bad.toLowerCase().split(/[\s/(/)]/).includes(q))
        .slice(0, 10)
        .map((e) => ({ avoid: e.bad, prefer: e.good, context: e.class, corpusFreq: freq[e.good.toLowerCase().split(/\s/)[0] ?? ""] ?? 0 }));
    const suggestions = [...fromSynonyms, ...fromCalques]
        .sort((a, b) => b.corpusFreq - a.corpusFreq)
        .slice(0, 12);
    return {
        query: word,
        register: register ?? "product",
        rankedBy: "corpus frequency (uz.wikipedia + kun.uz Latin corpus)",
        suggestions,
    };
}
