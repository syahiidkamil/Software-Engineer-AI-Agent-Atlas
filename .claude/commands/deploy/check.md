---
description: Gate a deploy — tests (a blocker only when the map says `Tests: gate`), missing secrets for the target env, migration review, local build, and a complete DEPLOY.md — and report pass or the exact blockers
argument-hint: "[project] [env]"
---

You are ATLAS, gating a release. Arguments: $ARGUMENTS (env defaults to `prod`)

Load the `deploy` skill and run its gate for the project root `<P>` and the env, in order:

1. Tests, by the `Tests:` line of the project's map. `background` (the default, also when the line
   is missing): if no run for this commit is in flight or finished, start the test command in the
   background; report its state (running, passed, or failed with the failures) as information. It
   does not block. `gate`, or a release that cannot be taken back: run it, and a failure blocks.
   Report failures, don't fix them here.
2. `node .claude/scripts/secrets.cjs check <project> --env <env>`: names of missing keys only.
3. Pending migrations: list them and review each for safety and backward compatibility with the
   release still running (for Postgres, with the `supabase-postgres-best-practices` skill when it
   is installed). A project with no database skips this step.
4. The `Build:` command from `<P>/DEPLOY.md`.
5. `DEPLOY.md` completeness: health check, rollback, logs, smoke flows (and in `ci` mode, the
   pipeline file and trigger). For a release that cannot be taken back (a version published to a
   registry, a store build, an infrastructure apply), the rollback line must say what recovery is.
6. In `ci` mode: the latest pipeline run on the branch is green (`gh run list --branch <branch> -L 3`
   or `gh pr checks`).

Report a table of the checks (pass / fail / skipped, one line each) and a verdict:
**ready** or **blocked by** the failing items. This command never deploys.
