// Deterministic guardrail over supplied assessments, not an AI evaluator.
export const dimensions = ['objective','scope','process','ownership','rules','metadata','consistency','exceptions','acceptance','traceability','dependencies','delivery'];
const statuses = new Set(['PASS','PARTIAL','FAIL','NOT APPLICABLE','NOT ASSESSED']);
const nonblank = x => typeof x === 'string' && x.trim().length > 0;
export function assess(input) {
  if (!input || !nonblank(input.id) || !Array.isArray(input.controls)) throw Error('Invalid assessment');
  const seen = new Set();
  const inventory = Array.isArray(input.sources) ? input.sources : [];
  const controls = [];
  for (const c of input.controls) {
    if (!c || !dimensions.includes(c.dimension) || seen.has(c.dimension) || !statuses.has(c.result) || !['critical','major','minor'].includes(c.severity)) throw Error('Invalid control');
    const supported = inventory.some(s => s && nonblank(s.id) && s.id === c.sourceId && nonblank(s.locator) && s.locator === c.locator && nonblank(s.text) && nonblank(c.evidence) && s.text.includes(c.evidence));
    controls.push(['PASS','NOT APPLICABLE'].includes(c.result) && (!supported || (c.result === 'NOT APPLICABLE' && !nonblank(c.rationale))) ? {...c,result:'NOT ASSESSED'} : c);
    seen.add(c.dimension);
  }
  const missing = dimensions.filter(d => !seen.has(d));
  const open = controls.filter(c => !['PASS','NOT APPLICABLE'].includes(c.result));
  const authorityGap = input.authorityVerified !== true || missing.includes('ownership') || open.some(c => c.dimension === 'ownership');
  const blocked = missing.length > 0 || open.some(c => c.severity !== 'minor' || c.result === 'NOT ASSESSED') || input.criticalContradiction !== false || (input.postValidationChange === true && input.correctionPackageComplete !== true);
  const readiness = authorityGap ? 'BLOCKED — ACCOUNTABILITY / OWNERSHIP DECISION REQUIRED' : blocked ? 'NOT READY — BUSINESS CLARIFICATION REQUIRED' : open.length ? 'READY WITH MINOR OPEN POINTS' : 'READY FOR FUNCTIONAL SPECIFICATION';
  const scope = nonblank(input.scope) ? input.scope : input.id;
  const matches = e => e && inventory.some(s => s && s.id === e.sourceId && s.locator === e.locator && nonblank(s.text) && nonblank(e.excerpt) && s.text.includes(e.excerpt));
  const approval = input.approval;
  const approvalVerified = !authorityGap && approval && ['approver','date','channel','artifact','version'].every(k=>nonblank(approval[k])) && approval.scope===scope && matches(approval.evidence) && matches(approval.authorityEvidence);
  const technical = input.technical;
  const technicalReadiness = technical?.scope===scope && technical.status==='BLOCKED' && matches(technical.evidence) ? 'BLOCKED' : technical?.scope===scope && technical.status==='READY' && matches(technical.evidence) && Array.isArray(technical.openDependencies) && technical.openDependencies.length===0 ? 'READY' : 'NOT ASSESSED';
  const implementationReady = !authorityGap && !blocked && !!approvalVerified && technicalReadiness==='READY';
  return {scope,functionalReadiness:readiness,businessApproval:approvalVerified?'VERIFIED':'NOT VERIFIED',technicalReadiness,implementationReady,implementationBlockedScope:implementationReady?null:scope,id:input.id,readiness,missing,open,authorityGap,affectedImplementationBlocked:authorityGap||blocked,baselinePreserved:true,humanApprovalRequired:true,approved:false};
}
export function draftRisk(input) {
  if (!input || !nonblank(input.id) || !nonblank(input.cause) || !nonblank(input.event) || !nonblank(input.consequence)) throw Error('Risk evidence required');
  return {id:'BA-RISK-'+input.id,status:'open',cause:input.cause,event:input.event,consequence:input.consequence,owner:nonblank(input.owner)?input.owner:'TBC',mitigation:nonblank(input.mitigation)?input.mitigation:'TBC',mitigationDue:input.deadlineConfirmed===true?input.due??null:null,proposedDue:input.deadlineConfirmed===true?null:input.due??null,impact:input.impactConfirmed===true?'confirmed':'potential'};
}
