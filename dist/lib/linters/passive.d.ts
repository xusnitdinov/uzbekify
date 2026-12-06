/**
 * Passive family: passive-voice overuse, double agent marking (tomonidan +
 * passive), officialese report-verb stacks, nominalization chains.
 */
import { Finding, LintOptions } from "../types.js";
export declare function lintPassive(text: string, opts?: LintOptions): Finding[];
