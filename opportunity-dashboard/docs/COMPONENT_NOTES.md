# Component notes (assignment 2) and worksheet answers

| Component | Inputs / props | Local state | Shared state | Purpose / does NOT know |
|---|---|---|---|---|
| App | none | query, category, selectedId, showSavedOnly | savedIds (from useSavedIds) | Owns shared state, composes everything. |
| SearchBox | value, onChange | none | - | Labelled text input. Does not know what is filtered. |
| CategoryFilter | categories, value, onChange | none | - | Labelled select. Does not know the data. |
| OpportunityCard | opportunity, isSaved, onToggleSave, onOpen | none | - | One `<article>`. Does not know how saving is stored. |
| OpportunityDetail | opportunity, isSaved, onToggleSave, onBack | focus ref only | - | One item's detail. Does not know the list or search. |
| useSavedIds | none | savedIds | localStorage | Only code touching storage. |

| Card / detail | Data field | Element | Keyboard action | State |
|---|---|---|---|---|
| Card | title | h3 | - | - |
| Card | category/mode/days | p | - | - |
| Card | open | button | Enter/Space | selectedId |
| Card/Detail | save | button aria-pressed | Enter/Space | savedIds |
| Detail | fields | dl | - | - |
| Detail | back | button | Enter/Space | selectedId (focus returns to card) |

| Action | Input | State change | Visible feedback | Persistence |
|---|---|---|---|---|
| Search | typing | query | list + live count change | none |
| Filter | select | category | list + live count change | none |
| Save | click/Enter | savedIds toggles | button says Saved, count updates | localStorage |
| Saved only | checkbox | showSavedOnly | list narrows | none |
