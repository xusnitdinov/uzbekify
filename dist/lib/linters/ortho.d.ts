/** Orthography family: apostrophe marks, digraph integrity, dropped marks. */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const ORTHO_RULES: Rule[];
export declare function lintOrtho(text: string): Finding[];
