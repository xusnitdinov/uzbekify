/** Shared text utilities for Uzbek linting. */
export declare const TURNED = "\u02BB";
export declare const TUTUQ = "\u02BC";
/** Apostrophe-like marks that may appear in the wild (inbound variants). */
export declare const MARK_CLASS = "['`\u00B4\u2018\u2019\u02BB\u02BC]";
/** Remove obvious English contractions so they don't trip apostrophe rules. */
export declare function stripEnglishContractions(text: string): string;
/** Does the text look like it contains real Uzbek? (Latin or Cyrillic Uzbek letters / common words) */
export declare function looksUzbek(text: string): boolean;
export interface Sentence {
    text: string;
    words: string[];
}
/** Split into sentences on . ! ? … and newlines (JSON values often have no periods). */
export declare function splitSentences(text: string): Sentence[];
/** Uzbek word tokens (Latin script, may contain ʻ ʼ). */
export declare function uzbekWords(text: string): string[];
/** Total word count (any script) for density math. */
export declare function wordCount(text: string): number;
/** Back vowels (suffix takes -lar after these; -ler is essentially nonstandard). */
declare const BACK_VOWELS: Set<string>;
export declare function lastVowel(word: string): string | null;
/** True when the last vowel of the stem is a back vowel (a, o, u) — plural must be -lar. */
export declare function stemIsBackVowel(stem: string): boolean;
/** Collect all matches of a global regex (each match string, deduplicated with counts). */
export declare function countMatches(text: string, re: RegExp): {
    total: number;
    samples: string[];
};
export { BACK_VOWELS };
