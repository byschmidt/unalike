# Flow: from the job to screens that work

Open this for a flow, a form, navigation, onboarding, checkout, search, settings, or whenever the question is *what screens and in which order* and not yet *what they look like*. Rules served: F, S, W.

Contents: [The job](#the-job), [What you know and what you guess](#what-you-know-and-what-you-guess), [Things before screens](#things-before-screens), [Write the path](#write-the-path), [Choose the pattern](#choose-the-pattern), [Forms](#forms), [Common flows](#common-flows), [States](#states), [Words in the interface](#words-in-the-interface), [Check it without users, then with them](#check-it-without-users-then-with-them), [Behaviour as sentences](#behaviour-as-sentences)

## The job

Write this before drawing:

```
When     <the situation, with its pressure>
I want   <what they are trying to get done, without naming a feature>
so that  <what is better afterwards>

It worked if   <behaviour you could see>
It failed if   <behaviour you could see: gives up, undoes it, asks support>
One rate       <share, not a raw count: counts grow with traffic>
```

If the sentence contains your solution ("I want a dashboard"), it is not the job yet. Ask what they would do with it.

## What you know and what you guess

Sort every statement about users into **seen**, **told** and **assumed**. Only the first two may be written as facts.

No research and no time? There is nearly always something: support messages, reviews of similar products, what people type into the search field, sales calls, the paper form this replaces, two hours next to someone who does the job. Take the assumption that would hurt most if it were wrong, and find the cheapest way to disprove it.

With an hour, spend it like this: fifteen minutes as a customer of what exists today, from the first message to the support page; fifteen on four or five comparable services, all judged by the same questions; fifteen on complaints and reviews; ten on limits set by law, platform, data and brand; five to write down what you know, what you assume and which assumption is the riskiest.

When nobody answers, these defaults do the least harm. Write down which ones you used:

| Question | Assume |
|---|---|
| Who is it for? | the most frequent user that data or existing texts point to; otherwise a first-time visitor with an average phone |
| When is it a success? | one named task, finished without help |
| What does it compete with? | what people do today, including nothing |
| How big should it be? | the smallest version that finishes the task; mark everything else as extra |
| What may not change? | brand, existing parts, data, legal texts |

Never fill the gap with invented personas, quotes or percentages. "Assumption: most arrive on a phone from a message" is honest and can be tested.

## Things before screens

1. **List the nouns** people use: booking, guest, room, invoice. For each: what identifies it, what else matters, what it is connected to, what one can do with it, and which states it can be in.
2. **The nouns people come looking for become navigation.** Departments, features and internal names do not.
3. **What one can do with a noun belongs on the noun**, not on a page called "Actions".
4. **Name things in the words of the people who search for them**, the distinguishing word first. Test the names alone, as a plain list, before any layout: "Where would you look to change the delivery address?" Do not use the label's words in the question.
5. **Depth over tricks.** Three to seven visible entries at the top. Do not cut the list because of a rule about memory: a menu is read, not remembered. Group by meaning.

Keep the main navigation visible where there is room; hidden navigation gets used less. On phones, three to five destinations with words at the bottom. In a straight-line task such as a checkout, take the navigation away and leave one way out.

## Write the path

Text first. It is faster to change than boxes and shows the gaps:

```
Message "Your boiler check is due" (text message, 9:00)
  → Pick a time            sees: next free slot, price, name of the engineer
      no slot suits         → Leave three times that suit, we confirm by 17:00
  → Confirm                sees: address already filled in, total, how to cancel
      card declined         → same page, everything kept, other ways to pay
  → Done                   sees: date, what to prepare, add to calendar, change
Day before: reminder with the engineer's name and a two-hour window
      engineer is late      → message before the window ends, with the new time
```

Then shorten it. For each step and each field ask, in this order:

1. Can it go? Who uses the answer?
2. Do we know it already, or can we find it out?
3. Can it wait until after the goal is reached?
4. Can it be combined with its neighbour?

Do not count clicks; no evidence supports a limit of three. Count what people have to *think about*: decisions, things to look up, things to remember from one screen to the next.

## Choose the pattern

| Question | Choose |
|---|---|
| Page, panel or dialog? | Ask what must stay visible. **Page** if it deserves an address, takes more than a minute or leads onwards. **Side panel** if the list beside it stays useful. **Dialog** for one short decision that blocks everything else. **In place** for changing one value |
| One long page or steps? | **Steps** for rare, weighty tasks, or when answers change later questions. **One page** for people who do it often |
| Tabs, sections or pages? | **Tabs** for views of one thing, one at a time. **Sections** if people compare or read on. **Pages** if they need an address |
| Search, filter or sort? | Up to about 20 items: a good order. Dozens with clear attributes: filters. Hundreds, or people know the name: search |
| Save by itself or with a button? | **By itself** for single settings and drafts. **With a button** when values belong together, cost money or reach other people |
| Pages, "show more" or endless? | **Endless** only for browsing without a goal. **"Show more"** for most lists, the footer stays reachable. **Pages** when people return to a position |
| Show all or a little at a time? | First what nine of ten need. The rest behind a link that names what is there, not "Advanced" |
| Confirm or undo? | **Undo** wherever possible. **Confirm** only what is serious and final (F7) |

Behaviour should be familiar, so spend originality on the look and the content (F10). How these forms look and behave in detail, for some thirty everyday needs, is in [patterns.md](patterns.md).

## Forms

- **One column.** Side by side only for parts of one thing: expiry date and security code.
- **Order**: easy before sensitive, a question before those that depend on it. If people copy from a card or a passport, use the order on the card.
- **Label above, always visible.** The hint under it in one sentence: format, or where to find it. Never the label inside the field.
- **The width of a field hints at the answer.** A postcode field is not as wide as a street.
- **One field for a name** unless you truly need the parts. One field for a card number, with spaces allowed.
- **Accept what people type** and tidy it yourself: spaces, dashes, +44 or 0044, capital letters.
- **Remembered dates** such as a birthday: three short text fields. **Dates to choose**: a calendar that shows what is free.
- **Say what is required and what is optional.** Marking both is safest. Better still, delete what is optional.
- **Let the browser help**: `autocomplete` (`name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `one-time-code`), `inputmode="numeric"` for codes and cards instead of `type="number"`, paste always allowed.
- **Errors**: never before the person has finished the field. Always when they press the button. Keep every entry. Put the message at the field and, in long forms, a summary with links on top that receives focus. Clear it as soon as it is fixed.
- **The button stays active** on the web. Pressing it with something missing leads to the missing thing. On iOS a disabled "Next" is customary; then say what is still needed.
- **Never punish a double press.** Take the second one as the same one.
- **The same error three times** in one attempt is your fault. Offer another way.

A checkout needs about eight fields. If yours has fifteen, the form is the problem, not the layout.

## Common flows

**Landing page.** The first screen gets more than half of the attention, so it says what this is, for whom and what to do next, and shows the real thing. Then the order of the visitor's questions, not of your departments. Usually: What does it do exactly, shown? What does it cost? Can I trust it? What if something goes wrong? What happens when I press the button? Publish a price; if it varies, a range or three typical cases with what changes it. Proof is what a stranger can check: a name, a place, a date, terms. Badges prove little. One main action, repeated under the same label. Skeletons: [layouts.md](layouts.md#front-doors-1440-wide).

**Sign-up and sign-in.** As late as possible: let people see the value first. Passkey first, then other sign-in methods, a password last with paste and password managers allowed. Ask for the email once. "If there is an account for this address, we have sent a link" protects people better than "unknown email".

**First run.** Open on the first useful action, not on a tour; tours are skipped and forgotten. Set good defaults, fill with an example only if it is clearly marked and one press removes it. Show a tip when the thing it explains is on screen.

**Permissions.** Ask at the moment the feature is used, after a sentence that says what it is for. Design the refusal: the product still works, and there is a way to change one's mind.

**Search.** Forgive spelling. Show the query, the number of results and each active filter with its own remove control. Nothing found: say so where the results would be, keep the query editable, offer the nearest matches or the filter to drop.

**Booking.** Availability first, details later. Show the time zone if the two sides could differ. Hold the chosen slot for a few minutes, and say so only when it is about to run out.

**Checkout.** Guest first, account offered afterwards. The total including fees from the first page on. Billing address equals delivery address by default. The voucher field folded away, so that people without one do not go hunting. The last button says that it costs money: "Pay €48.00".

**Settings.** What changes rarely. Something used daily belongs in the task itself. Offer a choice only where habits really differ; decide the rest well. Group by what people look for, keep personal and shared ones apart. Take effect at once, or have one button that saves, never both on one page. Dangerous things last, apart, described by their consequence.

**Commands and shortcuts.** Every command has a visible place first. A shortcut and a command palette come on top of it, for people who do this all day.

**Roles and rights.** Hide what somebody can never get. Disable, with the reason, what somebody else can grant. Show as read only what they have to see. If the existence itself is private, answer "not found".

**Deleting and leaving.** Say what goes, what stays, by when, and how to get the data out. Details in [journey.md](journey.md).

**Several people on one thing.** Show who is here. If two edited the same field, show both versions; do not let the last one win silently.

## States

Fill in this table before drawing the pretty case. Skip rows only when they cannot happen.

| State | What people need |
|---|---|
| **First time** | what will be here, and the one action that begins it |
| **Empty** | which kind: nothing yet, all done, or nothing matches. Three different messages |
| **Loading** | under a second: nothing. Up to ten: one stand-in shaped like the result. Longer: progress, a way to cancel or to leave and be told. What was there before stays, dimmed, until the new is ready |
| **Partly loaded** | what is here, and what is missing by name |
| **Failed** | what happened to their work, what to do now. It must never look like "empty": an empty list during an outage reads as lost data |
| **Offline** | what still works and what will be sent later |
| **Out of date** | the old content with its time; do not swap what is being read |
| **No permission** | who can grant it, and how to ask |
| **Limit reached** | which limit, until when, what still works. Warn before it happens |
| **Too much, too long, just one** | the longest name, a thousand rows, one row |
| **Changed meanwhile** | what changed, and a choice |
| **Done** | the changed thing itself; for larger things a page with a reference, what happens next and when |

## Words in the interface

- Key word first, one thought per sentence, sentence case.
- Buttons say the result. Read each one alone (F3).
- Errors: **what happened, what about my work, what now.** No "oops", no "invalid", no blame, no code unless support asks for it, and then last and small.
- Confirmations name the object and the loss: "Delete the Atlas project? Its 14 files go for all members." Buttons: "Delete project" and "Keep project".
- Empty states and errors carry the product's voice least of all. People there are not in the mood.
- If a text has to explain the interface, change the interface.
- Short labels can double or triple in other languages. Try it with German or Finnish.

## Check it without users, then with them

**Without.** Walk every step as a first-timer and ask four questions: Will they try to do the right thing? Will they see the control? Will they connect it with what they want? Will they see that it worked? What fails is a *finding by inspection*. Report it as "likely", never as "users said".

**With.** Five people per group, in rounds with fixes in between, find most of the coarse problems; no number finds all. Give tasks, not questions about taste: "Your train leaves at six, change your pickup." Watch, stay silent, ask "What did you expect?" afterwards.

| Question | Quick method |
|---|---|
| Do they understand what this is? | show it for five seconds, then ask what it was |
| Would they start in the right place? | one task, first click only |
| Do they find things? | the names as a bare list, "where would you look?" |
| Can they do it? | five people, real tasks |
| How many can? | about forty people, or your analytics |
| Where do they drop out? | analytics; it says where, not why |

A language model cannot replace this. It can walk through, compare with guidelines and write the test plan.

## Behaviour as sentences

Someone will build and test it, so write what must happen, one sentence each:

- **When** the bank declines the card, the page keeps order and address, says that the card was declined and offers another way to pay.
- **While** there is no connection, "Send" is replaced by "Send when online", and the message appears in the list as waiting.
- **If** the order list fails to load, **then** the page says so and offers to try again; it does not show the empty state.

A sentence that cannot be tested, such as "the form is intuitive", is a wish. Replace it with a trigger and a visible result. The specification form is in [present.md](present.md).
