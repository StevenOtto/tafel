# Onboarding on first launch

`2026-12-22` · Steven Otto

Status: in behandeling

## Waarom

A new user opens Tafel to an empty window. Nothing says that a camera must be
added, that an agent must be connected before anything arrives, or that a
watching camera can be looked at by that agent at any time. Connecting the
agent is documented only in the README, and network cameras sit under
**Developer**. The camera permission prompt also appears before the app has said
what it wants the camera for. A short introduction covers those things once, in
the order in which they are needed.

## Scope

- **Wel:** five slides, each with an illustration, a title and a description:
  welcome, camera, agent app, first drawing, privacy.
- **Wel:** the camera slide adds a camera (local or by URL); the agent slide
  gives a copyable snippet per app, with the port from settings.
- **Wel:** skipping at any slide, and reopening the introduction from Settings.
- **Niet:** changing another app's configuration files for the user.
- **Niet:** changes to the MCP server.

## Acceptatiecriteria

1. Without a settings file the introduction is due; once finished or skipped it stays away after a restart. `[feature]`
2. A settings file written by an earlier version counts as already introduced, so an update does not show the slides. `[feature]`
3. The slides run welcome, camera, agent, first drawing, privacy; Back stops at the first and Next stops at the last. `[unit]`
4. Every slide renders one title, one description and an illustration that is hidden from screen readers. `[component]`
5. Every snippet that names the endpoint uses the port from settings. `[unit]`
6. The camera slide offers each camera not yet added, names the ones that are, and takes a network URL with an inline error for one outside the local network. `[component]`
7. The camera permission prompt does not appear before the camera slide, or before the introduction is closed. `[handmatig]`
8. The dialog works by keyboard alone: focus moves to the new slide's title, Escape skips, and focus is visible. `[handmatig]`
9. The slides are legible in light and dark, and fit the minimum window of 900 × 640. `[visueel]`

## Domeinmodel

- **Introduction**: the slides, shown once per settings file. It is _due_ or
  _seen_; skipping counts as seen.
- **Agent app**: a program that connects to Tafel's MCP endpoint. Each has its
  own way to connect: a command, a configuration entry, or a form.

## Verificatie en overdracht

- The first-drawing slide says draw first, then ask. Asking the agent to wait
  would fail in ChatGPT and Codex, which stop a tool call after 60 seconds by
  default while `wait_for_delivery` waits 120.
- Connection steps come from each app's documentation of December 2026
  (`src/core/agentApps.ts`); none were tried in the apps themselves.
- `npm test`, `npm run build` and `cargo test` pass. The slides were walked
  through in Chromium at 900 × 640, light and dark, with the native side stubbed.
- Still to do by hand, in the macOS app with a fresh settings file: criteria 7
  and 8 with the real permission prompt and VoiceOver, and each connection route.
- Research into follow-ups is in
  `docs/ideas/2026-12-22-opportunities.md`.
