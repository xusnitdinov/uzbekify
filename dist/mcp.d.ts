#!/usr/bin/env node
/**
 * uzpro-mcp — MCP server (stdio) for uzbek-humanizer-pro.
 *
 * Tools: uz_lint, uz_rewrite_plan, uz_score, uz_translit, uz_glossary_lookup,
 * uz_calque_check, uz_synonym_suggest.
 *
 * Register in Claude Desktop / any MCP client:
 *   { "mcpServers": { "uzpro": { "command": "node", "args": ["dist/mcp.js"] } } }
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
declare function makeServer(): McpServer;
export { makeServer };
