/** Cyrillic → Latin. Non-Cyrillic characters pass through untouched. */
export declare function cyrillicToLatin(text: string): string;
/** Latin → Cyrillic. Handles word-initial `ye` → `е` (yeshik → ешик). */
export declare function latinToCyrillic(text: string): string;
export type TranslitTarget = "latin" | "cyrillic";
export declare function translit(text: string, to?: TranslitTarget): string;
