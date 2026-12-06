/**
 * Naturalness score 0–100 with explanations.
 *
 * Start at 100 and subtract per finding (errors hurt most), with a per-family
 * cap so one noisy family can't zero out a text, plus a loan-density shaping
 * term. Bands: 90+ publish, 75–89 minor polish, 50–74 needs rewrite, <50 rewrite.
 */
import { Finding, LintOptions } from "./types.js";
export interface ScoreResult {
    score: number;
    band: string;
    deductions: {
        family: string;
        points: number;
        findings: number;
    }[];
    humanVoiceBonus: number;
    humanVoiceSignals: string[];
}
/**
 * CORE MISSION: reward text that sounds like a real person. Spoken aspect
 * markers (-yapti), conversb+auxiliary compounds (-ib qo'y-), natural glue in
 * chat registers, and sentence-rhythm variance earn points back (cap +6).
 */
export declare function humanVoiceSignals(text: string, opts?: LintOptions): {
    bonus: number;
    signals: string[];
};
export declare function scoreFindings(text: string, findings: Finding[], opts?: LintOptions): ScoreResult;
/** Human-readable explanation block for the score. */
export declare function explainScore(result: ScoreResult, findings: Finding[]): string[];
