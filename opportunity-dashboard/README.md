# Opportunity Board (CareerSwami Project 1 – Frontend Development, React)

A responsive, keyboard- and screen-reader-friendly dashboard of six fictional opportunities: search, category filter, detail view, and saved items that persist.

**Start here:** this README → `src/` (the app) → `docs/` (tests, keyboard pass, bug log, change log).

## Setup
Requires Node.js 18+ and npm 9+ (record your actual versions with `node -v` / `npm -v`: ______).
```
npm install
npm run dev      # open the printed http://localhost:5173
npm test         # unit tests for the filter logic (vitest)
npm run build    # production build check
```
No backend, login, secrets or hosting needed. Data is fictional (`src/data.js`).

## Decisions the brief left open
| Question | Decision | Why |
|---|---|---|
| Search + filter | **AND** | Narrowing both ways matches how people expect filters to work |
| Search scope | title, category, mode; case-insensitive; whitespace trimmed | Blank search shows everything |
| Empty result | Message telling the user how to recover | A blank screen is a bug |
| Saved view | "Saved only" checkbox, also ANDed with search/filter | Simple, no extra route |
| Storage | `localStorage` key `opportunity-board:saved`; null, bad JSON or blocked storage fall back to `[]` | First render reads null |
| Detail view | Replaces the list (no router); focus moves to the heading, returns to the opened card on Back | Keeps keyboard users oriented |

## Component tree and ownership
```
App                         OWNS: query, category, selectedId, showSavedOnly; savedIds via useSavedIds
├─ SearchBox                gets value, onChange                      (no state)
├─ CategoryFilter           gets categories, value, onChange          (no state)
├─ <p role="status">        live result count, announced politely
├─ <ul> → OpportunityCard   gets opportunity, isSaved, onToggleSave, onOpen  (no state)
└─ OpportunityDetail        gets opportunity, isSaved, onToggleSave, onBack    (only a focus ref)
utils/filterOpportunities   pure function (unit-tested)
hooks/useSavedIds           the only code that knows about localStorage
```
**Where state lives (a decision, not an accident):** query and category are in `App` because both the list and the count read them. `savedIds` is in `App` (via the hook) because the list *and* the detail view both need it. Nothing lower needs to own anything, so cards stay stateless.

## Component notes
- **OpportunityCard**: renders an `<article>` with heading, meta and two real buttons. Does not know how saving is stored or what else is in the list. Save button name: "Save Library cleanup", with `aria-pressed`.
- **OpportunityDetail**: shows one opportunity's fields in a `<dl>`. Does not know about the list, search or storage.
- **SearchBox / CategoryFilter**: labelled controls; do not know what is being filtered.
- **useSavedIds**: owns read/write/toggle of saved ids. Components never touch `localStorage`.
- **filterOpportunities**: pure logic, no React.

Adding a seventh field: add it to `data.js`, render it in the card/detail, and (if searchable) add it to the array in `filterOpportunities.js`. Three places, none structural.

## Wireframes (ASCII)
Phone (320px)             Desktop
```
[Opportunity Board]       [Opportunity Board]
Search [__________]       Search [_______] Category [All v] [ ] Saved only (0)
Category [All v]          6 opportunities shown
[ ] Saved only (0)        +---------+ +---------+ +---------+
6 opportunities shown     | Title   | | Title   | | Title   |
+-----------------+       | meta    | | meta    | | meta    |
| Title           |       |[View][Save]| ...
| meta            |       +---------+
| [View][Save]    |
+-----------------+       Detail: [Back to list] / Title / Category / Mode / Duration / [Save]
(cards stack 1 column)    Phone: same, single column
```
(Redraw these as images/Figma if you prefer; the brief asks for list + detail at both widths.)

## Honest status
Written with AI assistance (disclosed). The code was **not run or browser-tested by the assistant**. All results in `docs/` must be filled in by you after running the app. Do not submit unfilled or invented evidence.

## Repository map
| Path | What it is |
|---|---|
| `src/` | The React app (components, hook, filter util, tests) |
| `demo/index.html` | Single-file version, open directly with internet access (also usable on GitHub Pages) |
| `data/opportunities.csv` | The six listings |
| `docs/wireframes.svg` | Phone + desktop wireframes, list and detail |
| `docs/COMPONENT_NOTES.md` | Component notes and worksheet answers |
| `docs/EVIDENCE.md` | Tests, keyboard pass, bug log, change log, AI disclosure |
| `docs/logic-test-output.txt` | Real output of the filter-logic checks |
| `docs/DEMO_SCRIPT.md` | 3-minute demo and peer-review task |
| `docs/screenshots/` | Your screenshots go here |
