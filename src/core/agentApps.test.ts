import { describe, expect, it } from "vitest";
import { agentApps, endpointUrl } from "./agentApps";

const app = (id: string, port = 41625) => {
  const found = agentApps(port).find((candidate) => candidate.id === id);
  if (!found) throw new Error(`no agent app ${id}`);
  return found;
};

// spec: 2026-12-22-onboarding#5
describe("agentApps", () => {
  it("puts the port from settings in every snippet", () => {
    for (const { snippet } of agentApps(50123)) {
      expect(snippet).toContain("http://127.0.0.1:50123/mcp");
      expect(snippet).not.toContain("41625");
    }
  });

  it("gives Claude's desktop app a complete config file", () => {
    expect(JSON.parse(app("claude-desktop").snippet)).toEqual({
      mcpServers: {
        tafel: {
          command: "npx",
          args: ["-y", "mcp-remote", endpointUrl(41625), "--allow-http"],
        },
      },
    });
  });

  it("connects Codex over HTTP with one command", () => {
    expect(app("codex").snippet).toBe(
      "codex mcp add tafel --url http://127.0.0.1:41625/mcp",
    );
  });

  it("connects Claude Code over HTTP with one command", () => {
    expect(app("claude-code").snippet).toBe(
      "claude mcp add --transport http --scope user tafel http://127.0.0.1:41625/mcp",
    );
  });
});
