/**
 * Register family: Siz/sen address lanes, one-surface consistency, particle
 * policy per register preset.
 */
import { Finding, LintOptions } from "../types.js";
import { Rule } from "./util.js";
export declare const REGISTER_RULES: Rule[];
/** Detect which address lanes a text uses. */
export declare function detectLanes(text: string): {
    siz: boolean;
    sen: boolean;
};
export declare function lintRegister(text: string, opts?: LintOptions): Finding[];
