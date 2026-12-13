---
description: Set this workspace up for other coding agents (OpenAI Codex CLI, Google Antigravity CLI) or rebuild their files — AGENTS.md and .agents/skills/ generated from CLAUDE.md, the skills and the commands
argument-hint: "[on | sync | status | off]"
---

You are ATLAS, making this workspace usable from other coding agents. Arguments: $ARGUMENTS (no argument means `status`)

Claude Code's files stay the single source. Codex and Antigravity (`agy`) both read `AGENTS.md`
from the workspace root and skills from `.agents/skills/`, and neither reads `CLAUDE.md`,
`.claude/skills/` or `.claude/commands/`. The script builds the first pair from the second:

- `node .claude/scripts/platforms.cjs status`: on or off, and which generated files are behind.
- `node .claude/scripts/platforms.cjs on`: turn it on and build. Every installed skill is copied,
  and every slash command becomes a skill named `<namespace>-<name>` (`/atlas:project` is
  `atlas-project`; in Codex `$atlas-project`, in agy `/atlas-project`).
- `node .claude/scripts/platforms.cjs sync`: rebuild after `CLAUDE.md`, a skill or a command changed.
- `node .claude/scripts/platforms.cjs off`: remove what was generated.

Run the one the arguments ask for and report its output. Then say what the user needs to know:

1. **Start the other agent from the workspace root** (`codex` or `agy` in this folder). A nested
   code repo has its own git root and does not see the root `AGENTS.md`.
2. **A line that says `kept yours`** names a file the script did not write, so it was not
   replaced. For an `AGENTS.md` of the user's, offer to add the "Before anything else" list to it
   by hand; do not overwrite it.
3. **What does not carry over.** Hooks do not run in the other agents, so the secrets guard there
   is a written rule, not an enforced one. Subagents are the other agent's own, started from the
   files in `.claude/agents/`. MCP servers in `.mcp.json` are not converted: Codex takes them in
   `.codex/config.toml`, agy in `.agents/mcp_config.json`.
4. The generated files are meant to be committed, so a clone works in every agent.

For handing a single task to Codex or agy from this session, without leaving Claude Code, use
the `cross-model` skill when it is installed.
