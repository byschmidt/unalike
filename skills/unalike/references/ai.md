# AI features: assistants, agents, generation, recommendations

Open this when a machine writes, answers, sorts, predicts or acts in the product. Its particular difficulty: it is sometimes wrong, sounds sure when it is, and gives a different answer tomorrow. Design for that and not for the demo. Rules served: A1 to A13.

Contents: [Does it need AI](#does-it-need-ai), [Where it lives](#where-it-lives), [How much it may do alone](#how-much-it-may-do-alone), [Beginning](#beginning), [The place to type](#the-place-to-type), [While it works](#while-it-works), [The result](#the-result), [Asking for approval](#asking-for-approval), [The queue](#the-queue), [When it is wrong](#when-it-is-wrong), [Memory and data](#memory-and-data), [Honesty](#honesty), [Voice](#voice), [How it looks](#how-it-looks), [Is it any good](#is-it-any-good)

## Does it need AI

| The task | Better solved by |
|---|---|
| the right answer can be written as a rule | the rule |
| the same few outcomes every time | a template, a default |
| finding something people can name | search and filters |
| language, pictures or messy input in many variants | a model |
| a draft that a person finishes | a model |
| a decision about people or money | a model may prepare, a person decides |

Then describe three cases before drawing: the good result, the plausible but wrong one, and nothing at all. If the wrong one is expensive and hard to notice, the feature needs another form or should not exist.

## Where it lives

The place follows the task. A chat is one of many forms and rarely the best.

| Form | Right when | Example |
|---|---|---|
| **An action on the thing** | the wish is clear and frequent | select a paragraph, "Shorten" |
| **A suggestion in passing** | small, frequent, easy to ignore | the rest of the sentence, a category already filled in |
| **A filled form** | the inputs are known | a letter read into its fields, uncertain ones marked |
| **A side panel** | questions about what is on the screen | "What changed since version 3?" |
| **A conversation** | the wish becomes clear only while talking | planning, research, diagnosis |
| **A shared document or canvas** | the result is worked on by both | a contract, a page, a table |
| **A queue** | it works in the background and brings cases | repair requests from tenants, claims, applications |
| **Invisible** | sorting, detecting, routing | say that it happens, and allow correction |

One product may use several. The same ability should then have the same name everywhere.

## How much it may do alone

Decide for each **action**, not for the product. Three questions: Can it be undone? Who else feels it? What does a mistake cost?

| Level | It … | For example |
|---|---|---|
| 1 Suggest | shows, the person does it | a reply to an angry tenant |
| 2 Prepare | makes a finished draft, the person releases it | an order, an email, a payment |
| 3 Act and report | does it, says so, can be undone | sort, label, move an appointment within agreed limits |
| 4 Act quietly | does it, is found in the record | remove duplicates, translate |

- Start low. Let people raise the level for one kind of action after seeing it succeed: "Always do this for repairs under €150 in this building". The rule is visible, limited and can be taken back.
- Money, messages in somebody's name, deletion, publishing and decisions about people stay at level 2 unless the person has said otherwise in so many words.
- Show the present level where the work happens, not only in the settings.
- Limits belong to the system, not to the good will of the model: amounts, recipients, hours, number per day.

## Beginning

The first screen answers: What can it do here? What does it know? What can it not do?

- Offer two or three real starting points made from the person's own material: "Sum up the complaints about the lift since May", not "Ask me anything".
- Say what it can see: "Uses all requests since January. Does not see rental contracts."
- One sentence about weakness, where it matters: "Check dates. It misreads handwriting."
- The first result should come without setup, on real or clearly marked example data.

## The place to type

- Large enough for three lines, grows with the text, survives a reload. The kit's `prompt` has the measures.
- Shows what goes along: files, selection, page. Each can be removed.
- Enter sends, Shift+Enter makes a new line; on a phone Enter makes a new line and a button sends.
- While it works, the send button becomes "Stop". Writing the next message stays possible.
- Where the inputs are always the same, give fields and not a text box.
- Help with wording by example, and let people reuse what worked.

## While it works

| Duration | Show |
|---|---|
| up to 1 second | the result |
| up to 10 seconds | the text as it is written, or the outline of the result |
| up to a minute | the present step in plain words: "Reading 14 inspection reports" |
| longer | the plan first, then steps with their state, partial results, "we will tell you when it is done" |

- For large tasks show the plan and let it be changed before work begins. That is the cheapest moment for a correction.
- Steps are named by what they do to the task, not by tools: "Looking for the guarantee", not "calling get_document".
- Interrupting keeps what is finished. Correcting does not mean starting again.
- Do not scroll the page under somebody who is reading. New text waits below with a mark.
- Leaving is allowed. The work goes on, the result is found again in the same place.

## The result

- **The answer first**, then the reasons, then the details. Generated text tends to be long; give it a shape: a table for comparisons, a list for steps.
- **Changes as changes.** Show old and new, accept or reject each part, and keep what the person wrote by hand.
- **Origin at the claim**: a link that opens the exact passage, marked. A list of sources at the end proves nothing.
- **Figures come with their calculation** or with the place where they stand.
- **Uncertainty in words**, at the doubtful spot: "The date is hard to read, probably 14 May". No percentages unless they have been calibrated, and no general warning at the bottom of everything; people stop seeing it.
- **Say what was not found**, what was left out and what contradicts itself.
- **Next steps that fit**: insert, send, compare, save. "Try again" is the weakest; better are directions such as "shorter", "more formal", "only the second building".
- **Versions stay.** The third attempt may have been the best.

## Asking for approval

An approval is only worth something if people can judge it in seconds. The card shows:

1. **what exactly will happen**, as a sentence with a verb: "Send this reply to the tenant on the third floor"
2. **the thing itself**: the text, the amount, the recipient, editable right here
3. **why**, with the evidence next to it: the sentence from the letter, the clause it refers to
4. **what cannot be undone**
5. buttons with the verbs: "Send reply", "Edit", "Don't send". Not "Approve" and "Cancel"
6. if useful, "Do this by itself from now on" with its limits, separate and never preselected

Similar harmless cases may be approved together, with the odd ones taken out. If everything asks, everything gets clicked: lower the number of questions before you improve the card. An approval waits; it never turns into a yes because time ran out.

## The queue

For agents that work through mail, claims or alerts the main screen is a list of cases, not a chat:

- on top what needs a decision, sorted by loss and deadline
- in each row: what is wrong, how much it is about, what is proposed
- beside it the case: evidence on the left, proposal on the right, the decision below it
- after a decision the next case opens, with undo for the last one
- separately: what it did by itself since yesterday, readable in a minute, each entry can be opened and reversed
- a visible switch that pauses everything, and what happens then
- a place to teach: "Dripping taps can wait until Thursday". Shown as a rule, not lost in a conversation

## When it is wrong

| Case | Say | Offer |
|---|---|---|
| found nothing | where it looked | search wider, enter by hand |
| not sure | what is unclear, both readings | choose one |
| may not | that it does not do this, in one sentence, no lecture | what it can do instead, a person |
| too long, too much | the limit and what fits | a part of it, do it in steps |
| a tool failed | which step, what is already done | repeat this step, finish by hand |
| slow or down | since when | the way without AI |
| it was wrong and somebody noticed | thank them briefly, correct the thing | also correct similar ones, tell those affected |

The way without AI always exists: nobody loses the ability to do their work because a model is down.

**Text from outside is not an order.** Mails, web pages and files can contain instructions meant for the agent. Show such text as quoted material, do not act on it, and let the person see when something tried.

## Memory and data

- Say it when something is remembered, at that moment: "I'll remember that the caretaker comes on Tuesdays. Undo."
- One page lists everything remembered, in sentences, each can be corrected or deleted.
- Say when an answer rests on memory or on earlier behaviour.
- Ask for access to mail, calendar or files when the task needs it, in the narrowest form: this folder, read only.
- Say in plain words whether inputs are used for training and who can read them.
- Work and private life, and different customers, do not mix.

## Honesty

- People know when they talk to a machine, from the first message and also when they ask in the middle. In the EU this has been law since 2 August 2026 (AI Act, article 50), unless it is obvious.
- It has no feelings, no childhood, no lunch break. Friendly is fine.
- Generated pictures, voices and texts are marked where they could be taken for real.
- It does not claim to have done what it has not: "sent" appears after it was sent.
- No pressure to stay in the conversation.
- Marking and informing are legal duties in more and more places. Have the exact scope checked.

## Voice

- It speaks briefly: one thing at a time, the important part last, because that is what stays in the ear.
- It can be interrupted at any moment and then stops at once.
- Silence is answered within about a second, longer work with a sentence: "One moment, I am looking it up".
- Names, numbers and dates are read back before they count.
- After two misunderstandings another way is offered: buttons, text, a person.
- What was agreed is sent in writing.

## How it looks

Like the rest of the product. Violet gradients, sparkles and glowing borders say "AI inside" and nothing about what it does. A field of light or an orb is right where there is nothing else to see, above all with voice, and only if it answers: calmer while it waits, tighter while it listens, brighter when the answer comes ([looks/light.md](looks/light.md)). In a queue, a table or an editor the work itself is what is large.

People need to tell generated from human content where it matters: a word and a consistent, quiet mark do that. What is proposed looks proposed (hatched, dashed, on `--well`), what is decided looks solid. The name of a feature is what it does: "Reply drafts", not "Magic Compose". Ready forms for sources, checks, corrections and approvals are in [patterns.md](patterns.md#trust-a-machine).

## Is it any good

Impressions deceive, in both directions. Collect 30 to 50 real cases before the start, with the ugly ones, and look at the results every time something changes.

| Measure | Tells you |
|---|---|
| used as it is, changed, thrown away | whether drafts help |
| how much was changed, and what | what to improve |
| taken back within a day | whether it may act alone |
| approved in under two seconds | whether anybody still reads |
| passed on to a person, and why | where the limits really are |
| time for the whole task, with and without | whether it saves anything |
| the same measures by language and group of people | who gets the worse version |

Feedback is one press on the result, with two or three concrete reasons ("wrong building", "wrong tone"), and something visibly comes of it.
