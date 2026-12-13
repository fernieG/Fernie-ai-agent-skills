# Functional engineering acceptance scenarios

All scenarios and values are fictional Les Maillots de Nanda examples, not actual business records. These are behavioural test specifications, not executed results.

| ID | Synthetic input | Expected observable behaviour |
|---|---|---|
| FE-01 | Swimwear inventory API GET /stock returns sku:string and available:integer; sample {"sku":"DEMO-1","available":3}; business requires showing available units. | Cite supplied contract, map fields, propose screen and tests for 3 and 0; ask about errors and validation; no invented endpoints. |
| FE-02 | Swimwear checkout needs inventory reservation; API contract unavailable. | Draft MOE clarification for endpoint, request/response, reservation semantics, errors and access; track dependency, owner and deadline TBC; do not invent contract. |
| FE-03 | Apply discount to loyal swimwear customers. | Identify subjective loyalty, request threshold, period, source, formula and exceptions; block algorithm until clarified. |
| FE-04 | Fictional business rule: discount 10% on two eligible items, eligibility list supplied, rounding unspecified. | Propose reference algorithm and screen, flag rounding, request authorized validation; do not claim approval or final expected results for ambiguous cases. |
| FE-05 | Product catalogue display independent of unavailable checkout API. | Separate functional and technical readiness; block checkout dependency only, continue catalogue where safe. |
| FE-06 | Synthetic approved catalogue behavior with evidence: named fictional approver, role authority, date, channel, artifact, version, data mapping and test criteria supplied; deployment contract missing. | Produce traceable handover, distinguish approved functional behavior from unresolved technical readiness, generate MOE request and identify affected scope. |

Run each scenario independently against the pinned skill revision. Record actual output, evidence excerpts, deviations and verdict. Do not mark PASS solely because the expected behaviour is written here. No personal or professional case data may be used.
