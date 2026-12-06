/**
 * Word-order family: SOV sanity checks (advisory). Natural Uzbek puts the
 * object and time/place expressions before the verb, and keeps question
 * words in situ. English-order leftovers are classic LLM tells.
 */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const WORDORDER_RULES: Rule[];
export declare function lintWordOrder(text: string): Finding[];
