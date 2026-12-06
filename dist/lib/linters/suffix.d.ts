/**
 * Suffix-chain sanity + vowel harmony family.
 *
 * Uzbek is agglutinative: noun stack is oʻzak + koʻplik + egalik + kelishik.
 * These rules catch the chains an LLM actually produces: case on a finite
 * verb, double case, double dative, possessive+plural stacking, -ler after
 * back vowels, missing possessive agreement, unassimilated dative after q/k,
 * triple genitive chains, verbal-noun plural officialese.
 */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const SUFFIX_RULES: Rule[];
/** -ler after a back-vowel stem (kitoblerimiz class). Custom scan for precision. */
export declare function lintLerHarmony(text: string): Finding | null;
export declare function lintSuffix(text: string): Finding[];
