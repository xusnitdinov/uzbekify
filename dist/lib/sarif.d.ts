/** SARIF 2.1.0 output for CI (GitHub code scanning compatible). */
import type { Finding } from "./types.js";
export interface SarifResultLocation {
    file: string;
    line?: number;
    column?: number;
    keyPath?: string;
}
export declare function toSarif(results: {
    file: string;
    findings: Finding[];
    keyPath?: string;
}[]): unknown;
