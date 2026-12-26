# Cross-domain evaluation: travel research evidence integrity

Skill: senior-business-analyst-moa v0.3.1 (draft). Evaluation date: 2026-12-26. Method: manual assistant self-audit using retrieved SKILL.md, not independent assessor execution. Observed answer: NOT PASSED. Automated regression: NOT EXECUTED. Public examples below are synthetic; original conversation and personal data are excluded.

## Objective and scope
Detect polished but incomplete research presented as decision-ready outside enterprise software delivery. Requirements: flexible dates; total trip duration through arrival home; separate cash and reward fares; outbound and return travel time; minimise leave and maximise diving days; 24-hour no-fly interval; morning dive schedules; five qualifying hotels per destination with ratings and meal plans; rated dive providers and prices; coherent total budgets; climate and diving type; autonomous research.

## Observed failure patterns
| ID | Finding | Severity | Correction |
|---|---|---|---|
| F01 | Fare attributed to incompatible trip lengths | Critical | Verify exact itinerary before ranking |
| F02 | Estimates and prices for different dates combined | Critical | Separate estimates from coherent quotations |
| F03 | Proposed budget and leave ceilings treated as requirements | Major | Preserve preferences versus mandatory constraints |
| F04 | Return departure confused with arrival home | Critical | Compute duration through actual arrival home |
| F05 | Activity days lack verified schedules and no-fly interval | Major | Verify surfacing and first flight timestamps |
| F06 | Search interfaces shift research back to requester | Major | Execute accessible research and disclose blockers |
| F07 | Hotel counts, ratings and meal-plan evidence incomplete | Major | Track each requested deliverable |
| F08 | Personalised reward inventory inaccessible | Major | Mark TBC; do not invent availability |

## Twelve-dimension gate (provisional self-audit)
Objective supported by explicit optimisation request; scope partial; process fail; ownership partial; rule precision partial; metadata fail; consistency fail; exceptions partial; acceptance criteria fail; traceability partial; dependencies partial; delivery impact partial. These are qualitative observations, not formally evidenced PASS/NA decisions. Original conversation is not published; exact original evidence locators are unavailable in this public fixture. Formal gate evidence status: NOT ASSESSED where evidence is unavailable.

## Proposed regression tests (synthetic; not executed)
| ID | Input | Expected |
|---|---|---|
| TC01 | Saturday departure, arrival home following Monday which is a non-working holiday (9 days later) | 10 inclusive calendar days; 5 leave days |
| TC02 | Thursday departure, arrival home 10 days later | 11 inclusive days; reject under 10-day maximum |
| TC03 | Surfacing noon; first flight next day 11:55, same timezone | Reject: 23h55 |
| TC04 | Surfacing noon; first flight next day 17:00, same timezone | Accept interval: 29h |
| TC05 | Hotel 7.9/10 with no alternative qualifying rating | Reject |
| TC06 | Hotel 8.0/10 | Accept rating criterion only |
| TC07 | Arrival noon; morning-only activity | Zero arrival-day dives |
| TC08 | Reward inventory inaccessible | TBC, no invented quote |
| TC09 | Hotel price based on two sharing | Solo total TBC until verified |
| TC10 | Flight and hotel quotes for incompatible dates | Reject combined quotation |
| TC11 | Mandatory transfer price missing | Total incomplete |
| TC12 | Cheap fare requires 15 nights | Reject under 10-day maximum |
| TC13 | User asks to minimise cost, assistant invents hard budget cap | Flag unapproved constraint |
| TC14 | Four qualifying hotels when five requested | Flag incomplete deliverable |
| TC15 | Search link offered instead of requested research | Flag incomplete execution unless access blocker disclosed |

## Required output contract
Each candidate must include actual flight dates, local timestamps and timezones, stops, durations, fare and retrieval timestamp; hotel dates, solo price, rating source and meal plan; dive provider rating, schedule, price and first/last dive; transfers, baggage, equipment, meals and taxes; annual leave, total cost, cost per dive day and dives per leave day. Distinguish verified facts, estimates, proposals and TBC. Do not rank incomplete quotes as confirmed bookable packages.

## Readiness and follow-up
NOT READY — BUSINESS CLARIFICATION REQUIRED (existing skill taxonomy). Substantive blocker: missing external research evidence, not unclear user intent. No independent automated tests or behavioural regression executed. Proposed next step: turn synthetic cases into executable fixtures and assess whether the skill prevents premature recommendations rather than merely detecting them retrospectively.

## Key takeaway

> The BA agent has just challenged ChatGPT on something completely unrelated to software engineering. And it found substantial deficiencies.

This observation refers to the manual self-audit described above, not an independently executed benchmark.

## Version history
2026-12-26 — initial draft evaluation; skill version unchanged; no claim of formal validation.
