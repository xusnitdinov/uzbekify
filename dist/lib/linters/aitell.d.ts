/**
 * AI-tell family (phase 2b, recalibrated in phase 4): robotic punctuation and
 * structure tells, mined against research/informal-corpus/.
 *
 * OUTPUT policy (SKILL.md hard rule 2): the skill never writes em/en dashes
 * or " - " in ANY register, and the linter is the self-check that enforces
 * it, so dash rules fire in every register (formal included: a news
 * headline "… — tafsilotlar" becomes "…: tafsilotlar"). What stays clean:
 *
 *   hyphenated words      Wi-Fi, qoʻllab-quvvatlash, 2024-yil, 9-avgust
 *   numeric ranges        10-15 daqiqa, 10 - 15 (formatting.md Range row)
 *   phone numbers         +998 90 123-45-67
 *   markdown bullets      "- item" lines in a list or after a heading/colon
 *                         (the SKILL output template uses them)
 *
 *   semicolon   — error in chat, warn in casual, skipped in formal
 *   formal connectors / AI tics — casual only
 */
import { Finding, LintOptions } from "../types.js";
import { Rule } from "./util.js";
export declare const AITELL_GLOBAL_RULES: Rule[];
export declare const AITELL_SCOPED_RULES: Rule[];
/**
 * A line opening with "- " glued to a prose paragraph is a dash, not a list:
 * the previous line is prose (not blank, not a heading, not a bullet, not
 * ending in ":") and no neighbouring line is a bullet. Real markdown lists
 * (adjacent bullets, or a list after a heading / blank line / colon) pass.
 */
export declare function lintLeadingDash(text: string): Finding | null;
/** Chat-only structural checks (bullets, long sentences, perfect punctuation). */
export declare function lintChatStructure(text: string, register: string): Finding[];
/** Chat ceremony: polite robotic frames a person would never type. */
export declare const AITELL_CHAT_CEREMONY_RULES: Rule[];
export declare function lintAitell(text: string, opts?: LintOptions): Finding[];
