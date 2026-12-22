/**
 * How each agent app connects to Tafel's local MCP endpoint. The endpoint
 * speaks HTTP on this computer only: apps that support that get the address,
 * Claude's desktop app starts servers itself and needs a small bridge.
 */

export interface AgentApp {
  readonly id: string;
  readonly name: string;
  /** What to do with the snippet, and what to do after it. */
  readonly instruction: string;
  readonly snippet: string;
}

export const endpointUrl = (port: number): string =>
  `http://127.0.0.1:${port}/mcp`;

export const agentApps = (port: number): readonly AgentApp[] => {
  const url = endpointUrl(port);
  return [
    {
      id: "claude-desktop",
      name: "Claude",
      instruction:
        "In the desktop app, open Settings → Developer → Edit Config. Add this, or only the tafel part if the file already lists servers. Restart Claude. This needs Node.js.",
      snippet: `{
  "mcpServers": {
    "tafel": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "${url}", "--allow-http"]
    }
  }
}`,
    },
    {
      id: "claude-code",
      name: "Claude Code",
      instruction: "Run this in a terminal, then start a new session.",
      snippet: `claude mcp add --transport http --scope user tafel ${url}`,
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      instruction:
        "In the desktop app, open Settings → MCP servers → Add server, choose Streamable HTTP and paste this address. Save and restart. ChatGPT in the browser cannot reach your computer.",
      snippet: url,
    },
    {
      id: "codex",
      name: "Codex",
      instruction: "Run this in a terminal, then start a new session.",
      snippet: `codex mcp add tafel --url ${url}`,
    },
    {
      id: "vscode",
      name: "VS Code",
      instruction:
        "Run Chat: Open Customizations from the Command Palette, open MCP Servers, add an HTTP server and paste this address.",
      snippet: url,
    },
    {
      id: "other",
      name: "Other",
      instruction:
        "Add an MCP server of the type HTTP or Streamable HTTP with this address. The app must run on this computer.",
      snippet: url,
    },
  ];
};
