/**
 * Extract Uzbek-facing text from bilingual / i18n source for linting.
 * Ported from v1 extract-uzbek.mjs: keeps tx()/t() FIRST string arg, "uz": JSON
 * values, ## Matn blocks; skips en/ru locale values; skips en-locale file paths.
 */
export interface ExtractResult {
    text: string;
    skipped: "en-locale-path" | null;
}
export declare function extractUzbekForLint(text: string, opts?: {
    filePath?: string;
}): ExtractResult;
/** Extract the ## Matn section from a skill-output style markdown file. */
export declare function extractMatn(text: string): string;
