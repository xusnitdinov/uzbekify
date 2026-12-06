/**
 * Calque family: English-structure calques, EN cool-slang paste, soft-wrong
 * situation verbs, brochure stacks, EN place names, detached suffixes,
 * marketing translationese. Extends v1's banned list.
 */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const CALQUE_RULES: Rule[];
export declare function lintCalque(text: string): Finding[];
