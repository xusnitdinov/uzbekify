import type { Finding, LintOptions } from "./types.js";
export interface FixSummary {
    applied: string[];
    diff: string;
    added: number;
    removed: number;
}
/** Safe, deterministic fixes. Order matters. */
export declare function applyFixes(text: string, opts?: LintOptions): {
    text: string;
    applied: string[];
};
export interface ChecklistItem {
    order: number;
    step: number;
    ladder: string;
    severity: "error" | "warn" | "info";
    rule: string;
    location: string;
    match: string;
    message: string;
}
/** Remaining findings as an ordered checklist (ladder order, errors first). */
export declare function toChecklist(findings: Finding[]): ChecklistItem[];
export interface HumanizeResult {
    fixed: string;
    applied: string[];
    diff: string;
    added: number;
    removed: number;
    remaining: ChecklistItem[];
    scoreBefore: number;
    scoreAfter: number;
}
export declare function humanize(text: string, opts?: LintOptions): HumanizeResult;
