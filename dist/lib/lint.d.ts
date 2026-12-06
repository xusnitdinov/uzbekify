/** Aggregate linter: runs every family and returns findings + naturalness score. */
import { Finding, LintOptions, LintResult } from "./types.js";
import { scoreFindings } from "./score.js";
export declare function lintText(text: string, opts?: LintOptions): Finding[];
export declare function lintAndScore(text: string, opts?: LintOptions): LintResult;
export { scoreFindings };
