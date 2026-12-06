/**
 * Russianism family: RU discourse fillers, RU verb + qilmoq, bare RU
 * infinitives, colloquial RU nouns, and structural officialese calques.
 */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const RUSSIANISM_RULES: Rule[];
/** In-sentence boʻyicha spam (2+ in one sentence) and whole-text density. */
export declare function lintBoycha(text: string): Finding[];
export declare function lintRussianism(text: string): Finding[];
