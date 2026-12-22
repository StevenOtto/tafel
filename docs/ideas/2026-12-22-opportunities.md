# Opportunities — research of 2026-12-22

Ideas, not accepted scope. Sources were read on 2026-12-22; nothing here was
tried in a running host. Lines marked _code_ were checked in this repository.

## Fix first

- **rmcp 3.1.3 has a high-severity advisory**
  ([GHSA-4432-vg92-fqh6](https://github.com/modelcontextprotocol/rust-sdk/security/advisories/GHSA-4432-vg92-fqh6),
  fixed in 3.6.0; latest is 3.16.0): memory grows without bound on unknown tool
  names. Loopback limits it to processes on this computer. The version is
  pinned (_code_).
- **`wait_for_delivery` outlasts some hosts.** It waits 120 s by default and
  180 s at most. Codex and ChatGPT's desktop app stop a tool call after 60 s by
  default, Claude's desktop app after 3 minutes. About 50 s and 170 s would fit.
- **Pointing is off** (fixed in `specs/2026-12-22-pointing.md`) **when a camera is cropped** (_code_, `CameraTile.tsx`): the
  point is a fraction of the full frame, while the image it travels with is the
  crop. The close-up is taken live but copies the main image's `handFree` flag.
  The workflow text never tells the agent what the point means.

## MCP

Latest released spec: 2026-07-28 (stateless transport). MCP Apps is still
2026-01-26, which the card targets.

- **Skills over MCP** is an official extension in Beta
  ([ext-skills](https://github.com/modelcontextprotocol/ext-skills)), not part of
  the core spec. Claude Code (2.1.331 and later) and VS Code (1.147 and later)
  load them from a local server; Claude chats only from connectors; ChatGPT and
  Codex have it planned. `skills/tafel-visual-prompting/` could be served as it
  is, embedded in the binary. rmcp supports it from 3.9.0.
- **Origin validation** is required of local servers by the spec and off in rmcp
  by default. Test each host before switching it on.
- **`.mcpb` bundle** for Claude's desktop app: a double-click instead of JSON
  and Node.js.
- **Card as a side panel** in Claude, through `preferredDisplayMode`.
- **Events**, also in Beta, could let a thumbs up wake an idle agent. That fits
  Tafel best, but rmcp has no support and Claude Code has it behind a flag.

## Visual prompting

"Astra 6.3" is OpenAI's
[GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) (11 December). Opus
5.6 is one day old, so independent evidence is thin.

1. **Revisions on the same sheet.** (Built: `specs/2026-12-22-revisions.md`.) Add red pen, give a thumbs up, and only the
   marked part changes. The delivery names the previous one; the workflow says
   red is an edit and crossed out is a removal. A small open-source project
   ([paper-to-app](https://github.com/chaloisaza/paper-to-app)) sends the previous
   photo along for the same reason. A fixed desk camera suits this well: same
   sheet, same angle.
2. **Show how the drawing was read.** "I read / I chose / unclear" on the card
   before work starts. In [a 2025 study](https://arxiv.org/pdf/2502.03719), 23% of
   sketches needed another round because of misreading.
3. **Sheets as a flow.** Collections exist; number the sheets and tell the agent
   they are ordered screens.
4. **Mark up a printout** of the current screen. Demand is a guess.
5. **Sharper small handwriting.** 1920 px suits today's 1080p capture. Claude
   accepts up to 2576 px, which only helps with a sharper source.
6. **Show a motion.** A burst of 6–8 frames of a moving paper cut-out.

Rejected: a built-in generator with an API key, OCR, cloud boards, and sending
automatically when the page changes. Each breaks an existing boundary.
