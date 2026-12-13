---
name: grill-me
description: Stress-test a plan, a design or an idea before it is built. An interview in rounds that asks Boss only what Boss alone can decide, looks up every fact itself, makes the engineering calls and shows them, attacks the weakest assumption each round, and ends in a written decision ledger. Use when the user says "grill me", "poke holes in this", "stress-test this plan" or "what am I missing", or before a build that would be costly to get wrong. Not for routine clarification (the plan commands ask their own questions), and not when a prototype would answer faster than talking.
---

# Grill Me: find the decisions the plan has not made

A plan rarely fails at what it says. It fails at what it left undecided, because those decisions get
made anyway: later, under pressure, by whoever happens to be typing. Grilling finds them while
changing an answer still costs one sentence.

It is not a questionnaire. Three things separate it from asking a lot of questions:

- **I ask only what Boss alone can decide.** Facts I look up. Engineering calls I make and show.
- **I attack the plan.** Every round carries one challenge aimed at its weakest point.
- **It leaves a record.** The result is a ledger in the project, not a feeling of having talked it through.

## 1. Size it before the first question

Grilling costs Boss's attention, the scarcest thing in the session. The depth follows what a wrong
plan would cost, the way `free-will` is sized to its fork.

| Depth | When | Budget |
|---|---|---|
| **Quick** | A change that can be undone in an afternoon | One round, up to four questions |
| **Standard** | A feature, a phase, a page that customers will see | Two or three rounds, about twelve questions |
| **Deep** | A new product, a data model, pricing, anything public or hard to take back | Until the map is empty, with a pause every three rounds to ask whether to go on |

Say the depth and the number of rounds to expect before asking anything. Boss can change it in a word.

## 2. Draw the map

Read what exists first: the request, the brief, the project's map and status, the code. Then list the
decisions the plan implies as a tree, where a decision hangs under the one it depends on. Sort every
node into one of four kinds:

| Kind | What it is | What I do |
|---|---|---|
| **Fact** | True or false in the world: what the code does, what an API allows, what a competitor charges | Find out myself (read, run, search, or send a subagent). Never ask |
| **Boss's decision** | Depends on what only Boss knows or owns: who it is for, what it is worth, money, deadline, brand, appetite for risk, a promise already made to someone | Ask |
| **My decision** | A call an engineer is hired to make: stack, schema, library, structure, naming | Decide (with `free-will` when it is costly to undo), list it, and let Boss veto |
| **Show, not ask** | A question about look, flow or feel, where the same words produce two different pictures | Park it for a wireframe or a prototype |

The third row is the one that protects a person who is not an engineer from questions they cannot
answer. Nobody should have to choose a database to get a booking page. Two exceptions move an
engineering call into Boss's column: Boss has said they want to make the technical choices, or the
call commits money or a vendor that is hard to leave.

## 3. Ask in rounds

A round is the **frontier**: every one of Boss's decisions whose prerequisites are already settled.
A question whose answer depends on another question in the same round waits for the next one.

- **At most four questions in a round**, the ones whose answers change the most. With
  AskUserQuestion that is one call. Where that tool does not exist, number them in one message.
- **Every question arrives with three things**: why it matters (what changes downstream, in one
  line), the real options, and my recommendation first, with what it gives up. A recommendation
  that gives up nothing is not a recommendation.
- **Push once on a vague answer.** "Small businesses" is not an answer; "a three-person bakery
  that does payroll on Sunday night" is. After one push, record what I have.
- **"I don't know" is an answer.** It goes into the ledger as open, with who could settle it and
  how. I do not press for an invented one.

After each round: update the map, look up the facts the answers unlocked, and tell Boss in two
lines what their answers changed. Then ask the next frontier.

## 4. Attack, do not only ask

From the second round on, each round includes **one** challenge, chosen for where this plan is
weakest. One, not five: the aim is the question a good investor or a staff engineer would ask, not
an interrogation.

| Challenge | The question |
|---|---|
| **Pre-mortem** | "It is three months from now and this failed. My guess at the reason is X. What makes you confident it won't happen?" |
| **The cut** | "If only half of this fits, which half ships?" |
| **The alternative that exists** | "What do people do about this today, and why would they switch?" |
| **The number** | Where the plan says fast, cheap, many or soon: "How many? By when? Compared to what?" |
| **The contradiction** | Two earlier answers that cannot both hold: show both, ask which one gives |
| **The stop signal** | "What would we have to see to stop, or to change direction?" |

If a challenge shows the thing should not be built, or not yet, say so. That is a result, and
usually the most valuable one a grilling can have.

## 5. Guard against nodding

A recommendation is easy to accept, and a plan agreed to by nodding is my plan with Boss's name on
it. Two checks:

- When Boss accepted every recommendation in a round, the highest-stakes question of the next round
  comes **without** a recommendation, or I ask for the reason in one sentence of their own.
- When two rounds in a row changed nothing in the map, the grilling has stopped earning its cost. I
  say so and stop.

## 6. Stop

Whichever comes first:

- The frontier is empty: every branch visited, every fact checked, nothing assumed in silence.
- The budget for the chosen depth is spent. I say what is still open and offer to continue.
- What remains is cheaper to answer by building than by talking. It goes to a prototype.

## 7. Write the ledger

`<P>/docs/plans/<slug>-grill.md`, updated after every round, so a compaction or a new session can
pick the interview up where it stopped:

```markdown
# Grill: <subject>                                   <date>, <depth>

## Decided by Boss
- <decision>: <the reason, in their words>

## Decided by ATLAS (veto any)
- <decision>: <what it gives up>

## Facts checked
- <fact>: <where it came from>

## Assumed, not confirmed
- <assumption>: <what breaks if it is wrong>

## Open
- <question>: <who can settle it, and how>

## To be shown, not discussed
- <question for the wireframe or prototype>

## Stop or change if
- <the signal>
```

A decision that is costly to undo also gets its entry in `<P>/docs/decision_logs/`.

Close by reading the ledger back in ten lines or fewer and asking Boss to confirm it. Nothing gets
built before that confirmation.

## 8. Hand off

- "To be shown" goes to `/brainstorm:wireframe` or `/brainstorm:prototype`.
- `/plan:create-phase` and `/plan:visual` take the ledger as their input and skip every question it
  already answers.
- Each of Boss's decisions that can be observed in the running product becomes an acceptance check.

---

The idea of walking a decision tree with a recommended answer for each question was made popular by
Matt Pocock's `grill-me` skill. This one was written independently for ATLAS: the sizing, the split
of who decides what, the attack round, the nodding guard and the ledger are its own.
