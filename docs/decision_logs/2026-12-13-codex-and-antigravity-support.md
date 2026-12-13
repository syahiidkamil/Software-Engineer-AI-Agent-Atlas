# The workspace also runs in Codex and Antigravity, and can hand tasks to them

**Date:** 2026-12-13
**Status:** Implemented and committed on main. Not released to npm yet.
**Source:** Boss asked to "support new version of codex and agy", chose both readings when asked (ATLAS hands work to them, and ATLAS runs inside them), and asked for multi-platform to be a selling point: "each models have its own strength and weakness, so supporting for multi platform allowing user to fix bug if some models cannot do it".

## Context

The template had no support for either tool. What each one loads was checked against the installed versions (Codex CLI 0.172.0, agy 1.5.25) and their own documentation, not from memory:

- Both load `AGENTS.md` from the workspace root and skills from `.agents/skills/<name>/SKILL.md`, in the same SKILL.md format Claude Code uses.
- Neither reads `CLAUDE.md`, `.claude/skills/` or `.claude/commands/`. Neither expands Claude Code's `@path` imports (Codex passes the line through as text; agy has a different syntax).
- Neither has project-level slash commands. Codex's custom prompts are user-level and deprecated in favour of skills; agy's workflows are deprecated in favour of skills.
- Hooks, subagents and MCP servers exist in both, in three different formats and locations (`.codex/hooks.json` and `.codex/agents/*.toml` and `.codex/config.toml`; `.agents/hooks.json` and `.agents/agents/*.md` and `.agents/mcp_config.json`). agy's PreToolUse hooks fail open, and 1.5.25 denies a call when a hook prints no decision.

## Decisions

1. **Claude Code's files stay the single source; the other tools' files are generated.** `node .claude/scripts/platforms.cjs on|sync|status|off` builds `AGENTS.md` and `.agents/skills/` from `CLAUDE.md`, `.claude/skills/` and `.claude/commands/`. *Rejected: hand-maintained copies* (they drift the first week). *Rejected: symlinking `.agents/skills` to `.claude/skills`* (a directory symlink needs privileges on Windows, turns into a text file in a checkout with `core.symlinks=false`, and leaves no place for the commands generated as skills).

2. **`AGENTS.md` names the files to read first; it does not inline them.** The identity is spread over files CLAUDE.md imports (`misc/self/atlas.md`, `engineering.md`, `NOTES.md`, `index.md`) and the always-loaded rule. Inlining all of them would pass agy's 24,000-byte limit per file and would go stale whenever `index.md` or a status changed. *Tradeoff:* it relies on the agent reading the list. agy was asked in a live session and named the five files and "SWE-ATLAS" from its loaded instructions.

3. **Each slash command becomes a skill named `<namespace>-<name>`.** `/atlas:project` is `atlas-project`. The body is unchanged; a first line says what `$ARGUMENTS` means, because neither tool substitutes it. A command with `disable-model-invocation: true` gets `agents/openai.yaml` with `allow_implicit_invocation: false` for Codex, and "Only when the user asks for it by name" at the start of its description for agy, which has no such switch.

4. **A file of the user's is never replaced.** What a sync wrote is listed in `.agents/.atlas-generated.json`; `AGENTS.md` carries a marker on its first line. An `AGENTS.md` without the marker, or a skill folder under `.agents/skills/` that is not in the list, is kept and reported, and no generated file is put beside a skill of the user's.

5. **Off by default; one question in the installer, one command afterwards.** A workspace used only from Claude Code gets nothing extra. `swe-atlas update --apply` ends with a sync when the workspace has it on, because an update changes the sources.

6. **Delegation is a skill, `cross-model`.** It covers when a second model family is worth a handoff, the brief, the exact commands for `codex exec`, `codex review` and `agy -p`, and how to check what comes back. Model names are read from the tools (`agy models`, `codex debug models`), never written into the skill, so it does not go stale with each release.

7. **This repository carries `.agents/README.md`, not the generated copies.** Boss asked why the template shows no `.agents/` folder and chose a folder with a README that says what is generated there and from which sources. *Rejected: committing the generated `AGENTS.md` and skills in this repo* (a second copy of every skill, about 900 KB, and a sync after every skill edit). The generator removes only files it listed, so the README survives `on` and `off` (checked in a scratch workspace). It is not in the npm package: a workspace that never turns other agents on gets no `.agents/` folder.

## Known gaps (v1, written down on purpose)

- **Hooks do not run in the other tools.** The secret guard there is a sentence in `AGENTS.md`, not an enforced rule. Porting it means two more hook formats and, for agy, a hook that fails open.
- **Subagents are not converted.** `AGENTS.md` points at `.claude/agents/<name>.md` and tells the agent to start one of its own with that body.
- **MCP servers in `.mcp.json` are not converted.**
- **A session started inside a nested code repo does not see the root `AGENTS.md`** (both tools stop at the nearest git root). The file and the command say to start from the workspace root.
- **The generated skills are copies** (about 900 KB with every skill installed), committed so that a clone works in every tool.

## Checked

- `npm test`: 124 pass, four of them new (`test/platforms.test.cjs`): the build from sources, a sync after a source changes or disappears, a user's `AGENTS.md` and skill kept through `on` and `off`, and the installer answer plus the sync at the end of `update --apply`.
- Codex 0.172.0, in a scaffolded workspace: `codex debug prompt-input` (renders the prompt the model would get, no model call) contains the generated `AGENTS.md` text and lists `atlas-project`; `deploy-run` is absent from the list, as its `openai.yaml` asks.
- agy 1.5.25, same workspace: `agy -p "/skills"` (answered locally) lists the copied skills and the command skills; one live prompt returned the five files to read and the framework name from its loaded instructions.
- Not checked: a full task carried out inside Codex or agy with these files, and anything on Windows beyond the test suite in CI.
