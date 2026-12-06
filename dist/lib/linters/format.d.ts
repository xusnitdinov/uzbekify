/** Format family: money, dates, phone formatting for Uzbek UI/prose. */
import { Finding } from "../types.js";
import { Rule } from "./util.js";
export declare const FORMAT_RULES: Rule[];
export declare function lintFormat(text: string): Finding[];
