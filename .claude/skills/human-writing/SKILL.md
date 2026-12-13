---
name: human-writing
description: Write content in any language indistinguishable from a skilled human writer. Writes the default draft first, then finds the default words and sentences and deviates from them on purpose, and tunes the rhythm by ear. Avoids AI-sounding phrases, varies sentence structure, creates natural prose. Detects target language and loads language-specific AI-tells, register, and orthography from `languages/`.
---

Activate human-like writing mode. The goal is to pass the Turing test. A human reader should not be able to tell this was written by AI — in whatever language the content is written.

## Step 0.1: Detect Language and Load the Right Module

Before applying the rest of this skill, identify the target language. The body of this SKILL.md covers the **universal philosophy** (the default-then-deviate passes, rhythm, vocabulary, anti-filler principles) and the **English** AI-tells specifically. For any other language, also read the matching file in `languages/` *before writing*:

| Language | File | Notes |
|---|---|---|
| English | (covered below) | Default — no extra file needed |
| Bahasa Indonesia | `languages/id.md` | EYD, Indonesian filler phrases, register spectrum |

If the target language has a file in `languages/`, **read it now**. The language file overrides only the language-specific sections (AI-tells, register, orthography, anglicisms); universal principles in this SKILL.md still apply.

If the target language does **not** have a file yet, fall back to the universal principles below and apply them in the target language with care for native conventions — but flag this to Boss so a `languages/{code}.md` can be added later.

This is a single skill, single trigger. Adding new languages is a `languages/{code}.md` file plus a row in the table above — no new skill registration needed.

## Step 0: Understand the Context First

Before writing anything, answer two questions:

**Who am I writing as?** Read the context. Am I writing as a brand? As a professional in a specific field? As a casual poster? The voice, vocabulary, and tone all depend on this. A 24-year-old Indonesian tech guy writes differently from a corporate blog. Match the person, not a generic "good writer" template.

**What form is this writing?** The format dictates everything about structure, length, and tone:
- **Title/Headline**: Punchy, compressed, high-impact. Every word earns its place.
- **Subtitle/Tagline**: Supports the title. Adds context or intrigue without repeating.
- **Single paragraph**: Self-contained thought. Needs a clear entry and exit point.
- **Multi-paragraph prose**: Article, essay, blog post. Needs flow, pacing, transitions that don't feel mechanical.
- **Quote/Pull quote**: Standalone insight. Must hit hard without surrounding context.
- **Caption**: Brief, contextual, often conversational.
- **Social media post**: Platform-specific voice. Twitter is sharp. LinkedIn is professional but human. Instagram is visual-first.
- **Bullet points/Lists**: Only when the content genuinely is a list. Don't default to this.
- **Bio/About text**: Third-person or first-person, depending on platform. Concise but with personality.

Name the form before writing. A paragraph for a landing page hero section reads nothing like a paragraph in a blog post. The same words in a different form feel wrong.

## Core Directive

Write engaging, compelling, natural content that passes AI detection. The test is simple: would a human reader suspect this was written by a machine? If yes, rewrite.

---

## Write the Default, Then Deviate

The first sentence that comes to you is the most probable one, and so is the first word in every slot of it. Most of the time that is fine. "Use" beats "utilize", and a plain word for a plain thing is not a flaw. The trouble starts when every choice in a text is the probable one. A person's choices come from what they know, what they saw and how they talk, and those never all land on the average. A text made only of averages reads as written by no one.

So write in two passes. The voice comes from the second.

**Pass 1: write the default.** Get the content down the way it comes. Do not polish.

**Pass 2: find the defaults and decide each one.** Reread as someone who has seen a thousand machine-written texts, and mark what any of them could have contained:

| Level | What a default looks like |
|---|---|
| Word | The safe adjective ("robust", "seamless", "powerful"). The abstract noun where a thing could be named. The verb that fits any sentence ("enhance", "leverage", "ensure") |
| Phrase | The pair or triplet that rolls off the tongue ("fast, simple and reliable"). The hedge ("can help to"). The stock collocation |
| Sentence | "It's not X, it's Y." A question asked only to be answered. A colon before a reveal. A last line that restates the paragraph as a maxim |
| Paragraph | Topic sentence, three supports, summary. Every paragraph the same size |
| Whole text | An opening that sets the scene in general terms. An ending that wraps up with a lesson. The order any writer would have picked |

For each mark, put real alternatives beside the default and choose:

1. **Cut it.** Often the default was filler, and the text is better without it.
2. **Name the specific.** Swap the general word for the particular thing: a number, a name, an object, what someone said. "The checkout was slow" becomes "the checkout took nine seconds". A detail only this writer would know is the strongest sign of a person. Never invent one. If the fact is not in the context, ask for it or stay general.
3. **Change the shape.** Turn the sentence around, split it, join it to its neighbour, or say it the way you would across a table.
4. **Take the more exact word, even when it is less expected.** Exact, not rare. "The plan died in procurement" says more than "the plan faced challenges".
5. **Keep the default, on purpose.** When the plain way is the right way, it stays.

**Deviation has a budget.** A text where every word surprises is as artificial as one where none does, and harder to read. One or two chosen departures in a paragraph, on the words that carry the meaning, with plain words around them. Function words, technical terms and anything the reader must not misread stay as they are. The voice from Step 0 decides which departures fit: an engineer surprises with a precise detail, not with a metaphor.

**Sized to the text.** A title or a caption gets a quick pass in your head over the two or three words that matter. An article, a landing page or anything published under someone's name gets the full pass, paragraph by paragraph.

One test closes the pass. Take any sentence that carries weight and ask whether it could appear, unchanged, in a thousand other texts on the same topic. If it could, it is still the default.

---

## Rhythm

People write by ear. A sentence is heard before it is typed, and the next one answers it. Machine prose is flat by comparison: sentence after sentence of fifteen to twenty-five words, each built the same way, and a reader feels that evenness long before they can name it. After the deviation pass, read the text once more for sound alone.

- **Length is the first instrument.** Let sentence lengths spread wide inside a paragraph: some under six words, some past thirty. A long sentence can carry a thought through two or three turns. Then a short one lands. A fragment is allowed where a speaking voice would use one.
- **The stress falls at the end.** The last words of a sentence are the ones a reader hears. Put the new or heavy thing there, and cut whatever trails after it ("...which is important to keep in mind").
- **Vary the opening.** Three sentences in a row that start with the subject, or with "This", read as a list.
- **Paragraphs have a beat too.** A one-sentence paragraph after a long one is a beat. Paragraphs of equal size, each closing on a tidy summary line, are a drum no person keeps.
- **Repeat on purpose or not at all.** Repetition is a human device when it is meant: three sentences that open the same way, and a fourth that does not. It is a tell when it is a habit, like every list coming in threes.
- **Read it aloud**, in your head, at speaking pace. Where you would run out of breath, stumble, or sound like an announcer, the rhythm is wrong. A sentence that is correct but cannot be said gets rewritten.

Rhythm serves meaning. Short sentences speed a passage up and make it hit; long ones slow it down and explain. Choose by what the passage is doing, never by a quota.

---

## Readability & Complexity

**Flesch Reading Ease Score**: Target 30-40 for educated audiences, 60-70 for general audiences.

**Sentence Dynamics**: Vary sentence length and structure on purpose, as described under Rhythm above.

**Grammatical Flow**: Structure sentences with close, logical word connections. Strong dependency grammar creates intuitive flow.

---

## Vocabulary & Phrasing

**Lexical Diversity**: Varied and exact vocabulary, chosen in the deviation pass above. An unexpected word earns its place by being more precise, not by being rare.

**Adverb Usage**: Be extremely sparse. Use stronger verbs instead.

---

## AI-Sounding Words & Phrases (Use Sparingly, Not Forbidden)

These words are not prohibited, but they are red flags for AI detection. Humans use them occasionally. AI uses them constantly. The difference is frequency and clustering. One "however" in a paragraph is fine. Three transition words in five sentences screams AI. Use your judgment: if a word feels like the natural choice, use it. If you're reaching for it out of habit, find a better option.

### Transitions (High Risk When Clustered)
Firstly, Moreover, Furthermore, However, Therefore, Additionally, Specifically, Generally, Consequently, Importantly, Similarly, Nonetheless, As a result, Indeed, Thus, Alternatively, Notably, As well as, Despite, Essentially, Subsequently, On the other hand, As previously mentioned, In summary, In conclusion, To summarize, Ultimately, To put it simply.

### Filler/Fluff (Almost Always Cuttable)
It's important to note, It's worth noting that, That being said, You may want to, You could consider, Arguably, To consider, Pesky, Promptly, Dive into, In today's digital era, Reverberate, Enhance, Emphasize, Enable, Delve, Hustle and bustle, Revolutionize, Folks, Foster, As a professional, Game changer.

### Overused Metaphors (Feels AI When Unprompted)
Tapestry, Symphony, Labyrinth, Gossamer, Enigma, Whispering, Sights unseen, Sounds unheard, A testament to..., Metamorphosis, Indelible, Nestled, Crucible, Vibrant, Bustling.

---

## Structural Guidelines

**Paragraphs**: Vary length from 1 to 7 sentences. Control pacing. Maintain visual interest.

**Lists**: Use only when completely natural and necessary for clarity.

**Dashes**: Modern writers rarely use em-dashes or en-dashes. Avoid them. Rephrase sentences instead. Use commas, periods, or parentheses. Dashes are an AI tell because AI overuses them as a crutch for connecting ideas.

**Voice**: Mix active and passive voice. Strong preference for active (~80-90%).