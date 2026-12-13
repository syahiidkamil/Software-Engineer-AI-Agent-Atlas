# New defaults: the `mlp` stage, multi mode, and tests that do not block a release

**Date:** 2026-12-13
**Status:** Implemented and committed on main. Not released to npm yet (the version bump and `npm publish` are Boss's steps).
**Source:** Boss asked for the template to offer an MLP stage and not just MVP: "Not for scale yet the product User Experience is good, also the testing is only critical path only (avoiding bureaucratic process that slowing down the development), make it default", and to present it in the README as a selling point.

## Context

The stage line had three values: `toy`, `mvp`, `production`. `mvp` was the default and says the surface "can be plain". In practice that left a gap. A young product that has to win its first users needs a good experience before it needs scale, and `mvp` permits a plain one while `production` brings the whole engineering bar and its process with it.

## Decisions

1. **`mlp` is added between `mvp` and `production`.** It means: an mvp's sound core (data model, auth, anything hard to undo), plus a finished experience for the few flows that exist (empty, loading and error states, clear copy, usable on a phone when it is a screen). Scale work (caching, queues, load, heavy observability) waits and is written down as a known gap. Process stays light: tests on the critical path only, one review round, no document written for its own sake.

2. **`mlp` is the default** in three places that must agree: `DEFAULT_STAGE` in `.claude/scripts/lib/workspace.cjs` (so `project.cjs add` without `--stage`), the stage question in `bin/install.js` (Enter takes it), and "No stage line means I ask, or assume mlp" in `misc/self/engineering.md`. `/atlas:oneshotapp` creates its project with `--stage mlp`.

3. **`mvp` stays valid and keeps its meaning.** Existing project maps say `Stage: mvp` and nothing rewrites them. *Rejected: renaming mvp to mlp.* It would change the bar of every existing project without its owner deciding, and a plain-surfaced internal tool is still a real case.

4. **"Critical path" for an mlp includes anything that can lose a user's data.** Boss's wording was critical path only. The loaded text spells out that the critical path is the flows a user came for and anything that can lose their data, so "only" does not get read as permission to leave a migration or a payment unchecked.

5. **The README presents it as section 3 of "What ATLAS does instead"**, with a stage table and an FAQ entry. The later sections moved from 3-7 to 4-8.

6. **Multi mode is the default workspace mode, also inside a code repo.** Boss: "make the Multi Projects to be default as well". `detectMode` used to offer repo mode when the folder held a build file or a `.git`. It now returns the mode a workspace already has, otherwise multi. Inside a code repo the mode question prints one line saying Repo keeps ATLAS inside it. *Rejected: keeping the repo guess.* Boss decided the default; the hint covers the person who wanted repo mode and would otherwise get a `projects/` folder in their app by pressing Enter.

7. **Tests run in the background and do not block a commit, a push or a deploy.** Boss: "the default loop is develop -> testing in background / async -> commit (can be pushed and deployed, so reviewing the deployment did not blocked by the testing (IMPORTANT default behavior)) -> testing done with report -> fix -> commit push". It is written as "The Development Loop" in `misc/self/engineering.md` (always loaded), and as a `Tests:` line in the project map: `background` (the default, also when the line is missing) or `gate`. The deploy gate (`/deploy:check`, the `deploy` skill) reads that line: in `background` the test run is reported, not required.

8. **One exception, added by ATLAS and open to Boss's veto: a release that cannot be taken back waits for the run** (a version published to a registry, a store build, a destructive migration). A deploy that can be rolled back costs little when a test fails after it. A published version number cannot be reused, and the deploy skill already treats those releases as "always ask first".

## Tradeoffs

- **A failing test can reach a deployed environment.** That is the accepted cost of not blocking: the report follows and the fix is a follow-up commit. A project that cannot accept it sets `Tests: gate`.
- **Enter at the mode question inside an app now gives multi mode.** The hint line is the mitigation; `/atlas:mode` can switch afterwards.

- **A new default changes behaviour for new projects.** More effort goes into the surface than under `mvp`, and less into tests of things that are not on the critical path. That is the intent.
- **`engineering.md` grows by one long bullet** in always-loaded text. It earns the place: it is the definition the model acts on in every project without a different stage.
- **Four stages are harder to tell apart than three.** The one-line difference: `mvp` allows a plain surface, `mlp` does not.

## Checked

`npm test`: 120 pass. With `DEFAULT_STAGE` set back to `mvp` on purpose, two tests fail (the default in `projectFiles` and the registry row from `project.cjs add`), then pass again when restored.
