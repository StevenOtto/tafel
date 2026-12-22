# MCP library update and shorter waits

`2026-12-22` · Steven Otto

Status: afgerond

## Waarom

The pinned `rmcp` 3.1.3 has a high-severity advisory (GHSA-4432-vg92-fqh6):
memory grows without bound on unknown tool names. Only processes on this
computer can reach the endpoint, but any of them can. Separately,
`wait_for_delivery` waits 120 seconds by default, while Codex and ChatGPT's
desktop app stop a tool call after 60 and Claude's desktop app after 180. In those
apps a user who draws for a minute sees a failed call instead of a delivery.

## Scope

- **Wel:** `rmcp` 3.16.0; a default wait of 50 seconds and a maximum of 170.
- **Niet:** `Origin` validation. The `Host` check already stops DNS rebinding, and
  a host app that sends an `Origin` would be locked out; that needs a test per app.

## Acceptatiecriteria

1. Without `timeout_seconds` a wait ends after 50 seconds; a requested time is kept between 5 and 170. `[unit]`
2. The tool description tells the agent the default and the maximum that really apply. `[unit]`
3. A client that speaks protocol 2026-07-28 can discover the server and call a tool without a session. `[feature]`
4. A client that still sends `initialize` keeps working. `[feature]`
