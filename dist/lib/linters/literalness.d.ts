/**
 * Literalness family: translation smell — literal idiom calques, politeness
 * shadows, connector calques, nominalization soup, RU-structure leftovers.
 */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const LITERALNESS_RULES: Rule[];
export declare function lintLiteralness(text: string): Finding[];
