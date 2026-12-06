import type { Finding, LintOptions } from "./types.js";
export interface KeyFinding {
    key: string;
    value: string;
    line?: number;
    findings: Finding[];
}
export interface I18nReport {
    file: string;
    locale: string;
    totalKeys: number;
    lintedKeys: number;
    keys: KeyFinding[];
}
/** Minimal gettext .po parser: msgid/msgstr pairs with line numbers. */
export declare function parsePo(text: string): {
    key: string;
    value: string;
    line: number;
}[];
export declare function lintLocaleFile(filePath: string, opts?: LintOptions): Promise<I18nReport>;
