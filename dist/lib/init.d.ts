export type AgentId = "claude-code" | "cursor" | "codex" | "windsurf" | "gemini" | "copilot";
export interface InitOptions {
    home: string;
    cwd: string;
    /** Package root that contains skills/uzbekify (defaults to this module's ../../..). */
    skillSource?: string;
    force?: boolean;
    dryRun?: boolean;
    withMcp?: boolean;
    targets?: AgentId[];
}
export interface InitAction {
    agent: AgentId;
    kind: "skill" | "snippet" | "mcp" | "skip";
    path: string;
    detail: string;
}
/** The shipped skill payload: SKILL.md + references + playbooks + examples. */
export declare function skillPayloadDir(opt: InitOptions): string;
export declare function detectAgents(opt: InitOptions): AgentId[];
export declare function initForAgent(agent: AgentId, opt: InitOptions): InitAction[];
export declare function runInit(opt: InitOptions, all?: boolean): {
    detected: AgentId[];
    targets: AgentId[];
    actions: InitAction[];
};
