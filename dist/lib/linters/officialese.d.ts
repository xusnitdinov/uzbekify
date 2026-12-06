/**
 * Officialese family — the CORE MISSION bank.
 *
 * Patterns mined from research/gov-corpus/ (lex.uz law text, president.uz
 * headlines, gov titles; see research/FINDINGS.md). The state's own product
 * UI (my.gov.uz) is human-voiced, so these document-register patterns are
 * robotic everywhere except the `official` register:
 *
 * - Tier A: flagged in EVERY register except `official`.
 * - Tier B: document-speak that is legitimate in formal registers
 *   (news/legal/academic/official); flagged only in casual copy.
 */
import { Finding, LintOptions } from "../types.js";
export declare function lintOfficialese(text: string, opts?: LintOptions): Finding[];
