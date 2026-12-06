/** Shared rule engine for all linter families. */
import type { Finding, LintOptions, Severity } from "../types.js";
import { stripEnglishContractions } from "../text.js";
export interface Rule {
    id: string;
    family: string;
    re: RegExp;
    severity: Severity;
    message: string;
    /** Whole-text guard: skip rule entirely when true. */
    skipText?: (text: string) => boolean;
    /** Per-match guard: return true to ignore this match. Receives the full match text. */
    skipMatch?: (match: string, text: string) => boolean;
    /** Skipped when sen forms are allowed (youth / user-voice). */
    productOnly?: boolean;
    /** Only fires when the text has at least this many words (density rules). */
    minWords?: number;
    /** Skip entirely in formal registers (aitell chat-robotic class). */
    skipInFormal?: boolean;
    /** Fire only in the chat register (aitell). */
    chatOnly?: boolean;
}
export declare function ruleFindings(text: string, rules: Rule[], opts?: LintOptions): Finding[];
export declare function lineAround(text: string, around: string): string;
/**
 * Guard: does the line contain enough Uzbek to apply an English-word rule?
 * Fires on ≥2 signals (morphology double-counts), or one strong mark.
 */
export declare function hasUzbekContext(text: string, around: string, min?: number): boolean;
/** Looser guard for unambiguous English UI boilerplate phrases. */
export declare function hasAnyUzbek(text: string, around: string): boolean;
/** English words that must never be touched when checking apostrophes. */
export { stripEnglishContractions };
