/** Word-level diff (LCS) for before/after rewrites. */
export interface DiffOp {
    type: "same" | "add" | "del";
    text: string;
}
/** Compute word-level LCS diff between two texts. */
export declare function diffWords(a: string, b: string): DiffOp[];
/** Render a diff with markers. */
export declare function renderDiff(ops: DiffOp[]): string;
/** Short summary: how many tokens changed. */
export declare function diffStats(ops: DiffOp[]): {
    added: number;
    removed: number;
    same: number;
};
