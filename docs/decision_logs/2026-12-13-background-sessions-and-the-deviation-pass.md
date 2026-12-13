# Background sessions edit the working copy; human-writing gets a deviation pass

**Date:** 2026-12-13
**Status:** Implemented and committed on main. Not released to npm yet.
**Source:** Boss: "let's make background isolation none for the template", and "enhance our human writing to be like more human, Human write in Rythim often, also instruct write default, find deviation of sentences and words (akin like free-will but for human-writing)".

## 1. `worktree.bgIsolation: "none"` in the shared settings

**Context.** Claude Code (2.1.143 and later) blocks Edit and Write for a background session until it moves into a git worktree, unless `worktree.bgIsolation` is `"none"`. Checked in the settings reference and the agent-view documentation: the values are `"worktree"` (default) and `"none"`, and the key is honoured in any settings file, the shared project one included.

**Decision.** `sharedSettings()` in `bin/install.js` writes `worktree: { bgIsolation: "none" }` into `.claude/settings.json`, in every mode. An update adds the key where it is missing and leaves a value the user set (the same rule as `defaultMode`).

**Why.** A worktree holds only what git tracks. In an ATLAS workspace the things a session works with are ignored on purpose: the code repos of project and multi mode (each is its own git), the secret store, env files, `gitignored/`. A background session moved into a worktree of the workspace cannot build, run or test the project. Multi mode is the default since today, and in it parallel sessions are already separated by project folder.

**What it gives up.** Two background sessions on the same code repo can edit the same files. The workspace rule says so and tells them to use a worktree of that repo, made on purpose. Claude Code still asks before a session that did not isolate itself commits or switches branches.

**Rejected.**
- *Only in project and multi mode*: repo mode has the same gap for secrets and env files, and one behaviour is easier to explain than two.
- *In the personal settings file*: it would differ between people on the same workspace, and a missing worktree fails for all of them alike.
- *A question in the installer*: one more question for a setting most people have never heard of. The README says how to turn it back.

**Checked.** `npm test` (124 pass). The scaffold test asserts the key; the update test gives a workspace `bgIsolation: "worktree"` and asserts it survives, and was seen failing with the exception removed. Not checked: a live background session in a scaffolded workspace.

## 2. human-writing: write the default, then deviate; rhythm

**Decision.** The skill gains two sections before its word lists. "Write the Default, Then Deviate" is the `free-will` procedure applied to prose: draft the probable text, mark the defaults at five levels (word, phrase, sentence, paragraph, whole text), put alternatives beside each (cut, name the specific, change the shape, take the more exact word, keep it on purpose) and choose. "Rhythm" replaces a one-line instruction with six rules a writer can apply by ear.

**Why.** The skill had a list of words to avoid and one line about varying sentences. A list of tells treats symptoms: remove them and the text is still the average text. The cause is that every choice is the most probable one, and the remedy is to make some choices on purpose.

**Guard rails written into it.** Deviation has a budget (one or two per paragraph, on the words that carry meaning), a specific is never invented, and the pass is sized to the text, as `free-will` is sized to the fork.

**Rejected.** *Numeric targets* (a burstiness score, a share of short sentences): a quota produces its own detectable pattern.

**Not checked.** No detector or reader study was run on text written with the new sections.
