# grill-me as a skill, and three rules for every question ATLAS asks

**Date:** 2026-12-13
**Status:** Implemented and committed on main. Not released to npm yet.
**Source:** Boss asked for research on "grill me", approved adding its useful mechanics to the existing clarify steps, and asked for "individual grill me skill (add something valuable to not copyright the grill me)".

## Context

`grill-me` is a skill by Matt Pocock (github.com/mattpocock/skills, MIT). Read on 2026-12-13: it interviews the user about a plan as a decision tree, in rounds of numbered questions, each with a recommended answer worded so that "yes" accepts it; it looks facts up itself; it stops when no open decision remains and waits for confirmation. It writes no files. Its author says sessions often run about 45 minutes, and warns that nodding along leaves a plan the user did not decide.

ATLAS's stance is the opposite default: clarify only the essentials, then show a prototype. A relentless interview before every build would undo that.

## Decisions

1. **Three rules go into every place ATLAS asks questions** (`super-product-owner`, `/plan:create-phase`, `/plan:visual`, `/brainstorm:prototype`): look up before asking; ask together what can be asked now (questions whose answers do not depend on each other, at most four); a recommended answer with every question, and what it gives up. `super-product-owner` moves from one question per turn to short rounds. The plan commands no longer ask "should I explore the codebase?": they read it.

2. **`grill-me` ships as its own skill, written from scratch, for the plan that is costly to get wrong.** It is not pre-checked in the installer and no command runs it by default. What it adds to the format:
   - **Sized to the stakes** (quick, standard, deep), with the number of rounds said up front, the way `free-will` is sized to its fork.
   - **Who decides what.** Every open decision is a fact (looked up), Boss's decision (asked), ATLAS's decision (made, listed, open to veto) or something to show in a prototype. A person who is not an engineer is never asked to choose a database.
   - **An attack round.** One challenge per round aimed at the weakest point: a pre-mortem, the cut, the existing alternative, the number, the contradiction, the stop signal.
   - **A guard against nodding.** After a round where every recommendation was accepted, the highest-stakes question comes without one; two rounds that change nothing end the session.
   - **A ledger** in `<P>/docs/plans/<slug>-grill.md`, updated each round, which survives a compaction and which the plan commands read so they do not ask again.

3. **The name stays `grill-me`,** because that is what people type and search for. The skill and the README credit the format to Matt Pocock's skill and say this one is an independent implementation. No text was copied from it.

## Rejected

- *Vendoring the original* (it is MIT, so it would be allowed with attribution): it has no ledger, puts engineering calls to the user, and has no depth control, which are the three things ATLAS needs from it.
- *Making it a step of `/plan:create-phase`*: it would turn the lean path into the heavy one.
- *Another name* (`stress-test`, `interrogate`): nobody would find it.

## Not checked

The skill has not been run end to end with a real plan and a real person answering. `npm test` passes (124), which covers its frontmatter and the README tables, not its behaviour.
