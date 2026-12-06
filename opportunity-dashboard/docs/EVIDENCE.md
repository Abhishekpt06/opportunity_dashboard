# Evidence

Format: expected -> actual -> evidence -> conclusion -> what it does NOT establish.

## Already run (real output)
Filter logic was executed with Node v22 (`docs/logic-test-output.txt`): blank search shows 6; "LIBRARY" matches id 2 only; "audit" + Design gives none (AND); Tech gives ids 3 and 5; "xyz" gives none; "remote" gives ids 1,3,5,6. All 6 PASS.
*Does not establish:* anything about the browser, layout, focus, screen readers or storage. Those were NOT tested by the author of this file.

## 10 tests - YOU run these, then fill "Actual" and add a screenshot
| ID | Viewport / state | Steps | Expected | Actual | Evidence file |
|---|---|---|---|---|---|
| T1 | 320px | Load, scroll | No sideways scroll, everything reachable | | |
| T2 | Desktop | Search LIBRARY | Library cleanup only | | |
| T3 | Any | Search 3 spaces | All 6 | | |
| T4 | Any | Search xyz | Empty message, count 0 | | |
| T5 | Any | audit + Design | 0 results | | |
| T6 | Any | Save 2, reload | Still saved | | |
| T7 | Any | Delete storage key in DevTools, reload | Renders, nothing saved, no errors | | |
| T8 | Keyboard | Tab through app | Everything reachable, focus visible | | |
| T9 | Keyboard | Open detail, Back | Focus to heading, then to opened card | | |
| T10 | Screen reader | Tab to Save buttons | "Save <title>, toggle button, pressed/not pressed" | | |
Extra: very long title (edit data.js temporarily); console free of errors.

## Keyboard pass
Order Tab went: ____  Problems: ____  Fixes: ____

## Bug log
| # | What happened | Impact | Fix | Retest |
|---|---|---|---|---|

## Change log (Day 35): three fixes, before/after, one simplicity trade-off
(Candidate trade-off: no router; Saved only is a checkbox, not a page.)

## AI disclosure
AI assistance drafted the code and docs. I personally checked: ____
