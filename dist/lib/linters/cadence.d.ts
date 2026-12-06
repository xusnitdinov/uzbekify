/**
 * Cadence family: rhythm/prosody — monotone sentence lengths, template-word
 * overuse, repeated trigrams and sentence openers, abstract noun stacks,
 * overlong sentences.
 */
import { Finding, LintOptions } from "../types.js";
export declare function lintCadence(text: string, opts?: LintOptions): Finding[];
