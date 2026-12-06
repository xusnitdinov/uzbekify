/** Inbound only: ö õ ó ò ō → oʻ, ğ → gʻ, ş → sh, ç → ch. Never emits reform letters. */
export declare function mapReformInbound(text: string): string;
/** Normalize apostrophe-like characters to the canonical Uzbek Latin convention. */
export declare function normalize(text: string): string;
export interface OrthographyIssue {
    issue: string;
    samples: string[];
}
/** Residual orthography problems that normalization cannot auto-fix. */
export declare function lintReport(text: string): OrthographyIssue[];
