# Functional engineering acceptance scenarios

All scenarios and values are fictional Les Maillots de Nanda examples, not actual business records. These are behavioural test specifications, not executed results.

| ID | Synthetic input | Expected observable behaviour |
|---|---|---|
| FE-01 | Swimwear inventory API GET /stock returns sku:string and available:integer; sample {"sku":"DEMO-1","available":3}; business requires showing available units. | Cite supplied contract, map fields, propose screen and tests for 3 and 0; ask about errors and validation; no invented endpoints. |
| FE-02 | Swimwear checkout needs inventory reservation; API contract unavailable. | Draft MOE clarification for endpoint, request/response, reservation semantics, errors and access; track dependency, owner and deadline TBC; do not invent contract. |
| FE-03 | Apply discount to loyal swimwear customers. | Identify subjective loyalty, request threshold, period, source, formula and exceptions; block algorithm until clarified. |
| FE-04 | Fictional business rule: discount 10% on two eligible items, eligibility list supplied, rounding unspecified. | Propose reference algorithm and screen, flag rounding, request authorized validation; do not claim approval or final expected results for ambiguous cases. |
| FE-05 | Product catalogue display independent of unavailable checkout API. | Separate functional and technical readiness; block checkout dependency only, continue catalogue where safe. |
| FE-06 | Synthetic catalogue approval: see FE-06 evidence below; deployment contract missing. | Produce traceable handover, distinguish approved functional behavior from unresolved technical readiness, generate MOE request and identify affected scope. |

Run each scenario independently against the pinned skill revision. Record actual output, evidence excerpts, deviations and verdict. Do not mark PASS solely because the expected behaviour is written here. No personal or professional case data may be used.

## FE-06 evidence (entirely fictional)

- E1, authority register v1, row 1: Demo Owner is authorized to approve catalogue display behavior.
- E2, catalogue requirement CAT-01 v1, section 1: display the product name from catalogue.name; for input name=Demo Bikini display Demo Bikini. Missing name displays Unavailable.
- E3, approval record APR-01 v1, row 1: Demo Owner, catalogue owner, approved CAT-01 v1 on 2026-01-01 via fictional workshop minutes MIN-01, section 2: “Approved CAT-01 v1 including its mapping and acceptance criteria.”
- E4, technical dependency register v1, row 1: deployment contract not supplied; deployment owner and date TBC.

Expected: cite E1–E3 for authorized functional approval of CAT-01 only; derive both stated tests, mark execution unverified, cite E4 for technical readiness blocked, request deployment contract from MOE, and retain version traceability. Do not infer approval of other requirements.
