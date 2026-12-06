import type { Finding, RegisterId } from "./types.js";
export declare function uzLint(text: string, register?: string, allowSen?: boolean): {
    score: number;
    band: string;
    humanVoiceBonus: number;
    humanVoiceSignals: string[];
    findings: Finding[];
};
export declare function uzRewritePlan(text: string, register?: string, allowSen?: boolean): {
    score: number;
    band: string;
    register: RegisterId | undefined;
    ladder: string;
    steps: {
        step: number;
        title: string;
        fixes: {
            rule: string;
            severity: import("./types.js").Severity;
            match: string;
            count: number;
            line: number | null;
            column: number | null;
            message: string;
        }[];
    }[];
};
export declare function uzScore(text: string, register?: string, allowSen?: boolean): {
    score: number;
    band: string;
    deductions: {
        family: string;
        points: number;
        findings: number;
    }[];
    humanVoiceBonus: number;
    humanVoiceSignals: string[];
    corpusBaseline: {
        note: string;
        medianWords: number;
        p95Words: number;
    };
};
export declare function uzTranslit(text: string, to?: "latin" | "cyrillic"): {
    to: "latin" | "cyrillic";
    result: string;
};
export declare function uzGlossaryLookup(query: string): {
    matches: {
        source: string;
        en: string;
        uz: string;
    }[];
};
export declare function uzCalqueCheck(text: string): {
    bankMatches: {
        id: string;
        bad: string;
        good: string;
        why: string;
        class: string;
    }[];
    linterHits: {
        rule: string;
        match: string;
        message: string;
    }[];
};
export declare function uzSynonymSuggest(word: string, register?: string): {
    suggestions: never[];
    query?: undefined;
    register?: undefined;
    rankedBy?: undefined;
} | {
    query: string;
    register: string;
    rankedBy: string;
    suggestions: {
        avoid: string;
        prefer: string;
        context: string;
        corpusFreq: number;
    }[];
};
