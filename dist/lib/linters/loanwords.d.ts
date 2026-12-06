/**
 * Loanword family: English loanword overuse with native alternatives, plus
 * the KEEP-list density check. Assimilated tech terms (Wi‑Fi, OTP, email…)
 * are fine; replaceable English words are flagged with the native verb/noun.
 */
import { Finding, LintOptions } from "../types.js";
export declare function lintLoanwords(text: string, opts?: LintOptions): Finding[];
