---
name: cross-model
description: Hand one task to another vendor's coding agent from this session (OpenAI Codex CLI, Google Antigravity CLI `agy`) and verify what comes back. Use when a fix has failed twice and a different model family should look at the bug, for a review by a model that did not write the code, for a first design or a second design direction, when the user asks for Codex, GPT, Gemini, Antigravity or agy by name, or when this session's own model is rate-limited. Not for work that needs this conversation's context, and not for running ATLAS inside those tools (that is /atlas:platforms).
---

# Cross-model: a second model family as a worker

Every model family has blind spots, and they are not the same ones. A bug this session has
failed to fix twice is often a bug it keeps reading the same wrong way; a model trained by
someone else reads it differently. The same holds for review (the author's assumptions are
invisible to the author) and for design (each family has its own default look).

This skill is for one bounded task handed to a worker and checked on return. It does not hand
over the conversation: the worker starts with nothing but the brief.

## When it is worth it

| Situation | Worker | Why |
|---|---|---|
| A fix failed twice | Codex, or agy on a model of another family | a different reading of the same evidence |
| Review of a diff this session wrote | `codex review` | a reviewer that shares none of the author's assumptions |
| First visual design, or a second direction | agy | a different default taste to compare against |
| The user names a tool or a model | that one | their call |

Not worth it: a task that needs what was said in this conversation, a chain of dependent steps,
or anything a subagent of this session would do as well. Each handoff drops context.

## Before the first call in a session

1. **Is it installed and signed in?** `codex --version`, `agy --version`. A missing tool is
   reported to the user, not installed for them.
2. **Quota (agy).** `agy usage --json` costs nothing and lists each quota bucket with what is
   left. If the bucket for the model you want is empty, say so and pick another worker.
3. **Models.** Names change with every release, so read them from the tool, never from memory:
   `agy models`, `codex debug models`. Leave the model flag out to take the user's default.

## The brief

The worker knows nothing. A brief that works has, in this order:

- the goal in one sentence, and what done looks like
- the files to read (paths, not pasted contents) and the command that reproduces the problem
- what has been tried and ruled out, so it is not tried again
- the limits: which files it may change, that it must not commit or push, and that the
  workspace's secret store and env files are off limits
- the shape of the answer: the diagnosis first, then the change, then how it checked

Write the brief to a file under `gitignored/` and pass it on stdin. It keeps quoting out of the
shell and leaves a record of what was asked.

## Codex CLI

```bash
# read-only: diagnose, review, answer a question. The answer lands in the file.
codex exec -C <dir> -s read-only -o gitignored/codex-answer.md - < gitignored/brief.md

# allowed to edit files inside <dir>
codex exec -C <dir> -s workspace-write -o gitignored/codex-answer.md - < gitignored/brief.md

# review: uncommitted work, a branch against its base, or one commit
codex review --uncommitted
codex review --base main
codex review --commit <sha>
```

- `-C <dir>` is the working directory. Add `--skip-git-repo-check` outside a git repo.
- `-o <file>` writes only the final message. `--json` prints events as JSON lines instead.
- `-m <model>` picks the model, and `-c 'model_reasoning_effort="high"'` the effort.
- Continue the same thread: `codex exec resume --last - < gitignored/follow-up.md`.
- `--full-auto` no longer exists. Never use `--dangerously-bypass-approvals-and-sandbox`: the
  sandbox is what keeps a worker inside `<dir>`.

## Antigravity CLI (agy)

```bash
# the working directory is the current one: there is no --cwd flag
cd <dir> && agy -p "$(cat gitignored/brief.md)" --mode accept-edits --output-format json \
  --print-timeout 15m > gitignored/agy-answer.json
```

- `--mode accept-edits` lets it edit files in the workspace while commands still need approval.
  In print mode nobody can approve, so an unapproved action is skipped and the run still exits
  0: read the answer, not the exit code. `--mode plan` plans without editing.
- The JSON has `status`, `response` and `error`. Exit code 3 means the time limit was hit.
- `--model <id>` takes an id from `agy models`. `--add-dir <path>` adds a second folder.
- Continue: `agy -c -p "..."` for the latest conversation, `--conversation <id>` for a given one.
- Never use `--dangerously-skip-permissions`.

Both run for minutes. Start them in the background and keep working; read the answer file when
the run ends.

## When it comes back

The answer is a claim from a stranger, not a result.

1. Read what it changed (`git status`, `git diff --stat`, then the diff) before reading what it
   says it changed.
2. Run the reproduction again yourself. A fix counts when the failing case passes here.
3. Check the limits held: no commit, no file outside the scope, nothing read from the secret
   store.
4. Keep what holds, revert what does not, and tell the user which worker did what and what you
   verified. A diagnosis you could not confirm is reported as that worker's opinion.

If two workers disagree, that is information: reproduce each claim before choosing.
