# .agents/

This folder is where other coding agents look for skills: **OpenAI Codex CLI** and **Google Antigravity CLI** (`agy`) both read `.agents/skills/<name>/SKILL.md`, the way Claude Code reads `.claude/skills/`.

It is empty here on purpose. SWE-ATLAS keeps one source, Claude Code's files, and generates the rest from it:

| Generated | From |
|---|---|
| `AGENTS.md` (workspace root) | `CLAUDE.md` and the files it imports |
| `.agents/skills/<name>/` | each skill in `.claude/skills/` |
| `.agents/skills/<namespace>-<name>/` | each slash command in `.claude/commands/` (`/atlas:project` becomes the skill `atlas-project`) |
| `.agents/.atlas-generated.json` | the list of what was generated, so nothing of yours is ever replaced or removed |

## Turn it on

In a workspace made with `npx swe-atlas@latest new-project`, answer yes to "Set this workspace up for other coding agents too?", or later:

```bash
node .claude/scripts/platforms.cjs on       # generate AGENTS.md and .agents/skills/
node .claude/scripts/platforms.cjs sync     # rebuild after a skill, a command or CLAUDE.md changed
node .claude/scripts/platforms.cjs status   # on or off, and whether the files are up to date
node .claude/scripts/platforms.cjs off      # remove what was generated; your own files stay
```

From Claude Code the same thing is `/atlas:platforms`. Then start `codex` or `agy` from the workspace root.

## Rules of the folder

- Do not edit a generated file: change the source under `.claude/` and run `sync`. `swe-atlas update --apply` syncs for you.
- A skill of your own can live in `.agents/skills/`. A folder the generator did not write is kept as it is.
- Hooks, subagent definitions and MCP servers are not generated yet. In Codex and agy the secret guard is a written rule in `AGENTS.md`, not an enforced one.

Why a second model at all, and how to hand it a task from a Claude Code session: see "Work across models and platforms" in the [README](../README.md) and the `cross-model` skill.
