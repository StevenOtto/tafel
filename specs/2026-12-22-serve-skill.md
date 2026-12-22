# Serve the visual-prompting skill over MCP

`2026-12-22` · Steven Otto

Status: in behandeling

## Waarom

The repository has a skill that teaches an agent to work from desk drawings
(`skills/tafel-visual-prompting/`), but a user has to install it by hand, and an
installed copy goes stale when Tafel changes. MCP now has an official extension,
in Beta, for a server to offer its skills itself. Claude Code and VS Code load
them from a local server. ChatGPT and Codex have it planned.

## Scope

- **Wel:** the existing skill, offered through `io.modelcontextprotocol/skills`.
- **Niet:** removing the workflow from the server instructions and the prompt. Hosts
  without the extension still need those.

## Acceptatiecriteria

1. The server declares the skills extension and lists one skill, with the name and description from its `SKILL.md`. `[feature]`
2. Every file in the skill's manifest can be read as a resource, and its size and digest match the bytes served. `[feature]`
3. Every file in the skill's folder is in the manifest, so a file added later cannot be forgotten. `[unit]`
4. Every file that `SKILL.md` links to is in the manifest. `[unit]`
5. An unknown skill or file gives an error, not another file. `[unit]`
6. Claude Code shows the skill when it is connected to Tafel. `[handmatig]`

## Security

The files are compiled into the app. The server still reads nothing from the disk
on a request, and a request names a file only by comparing its address with that
fixed list.
