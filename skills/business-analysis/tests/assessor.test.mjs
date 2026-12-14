import test from 'node:test';
import assert from 'node:assert/strict';
import {assess,dimensions,draftRisk} from '../assessor.mjs';
import {analyzeProject} from '../../program-management/assessor.mjs';
import {readFileSync,existsSync} from 'node:fs';
const ready=()=>({id:'BR-1',authorityVerified:true,criticalContradiction:false,sources:[{id:'S1',locator:'§1',text:'Synthetic source §1'}],controls:dimensions.map(dimension=>({dimension,result:'PASS',severity:'critical',evidence:'Synthetic source §1',sourceId:'S1',locator:'§1'}))});
test('complete never auto approves',()=>{const r=assess(ready());assert.equal(r.readiness,'READY FOR FUNCTIONAL SPECIFICATION');assert.equal(r.approved,false);assert.equal(r.humanApprovalRequired,true)});
for(const dimension of dimensions) test('critical failure blocks '+dimension,()=>{const x=ready();x.controls.find(c=>c.dimension===dimension).result='FAIL';assert.equal(assess(x).affectedImplementationBlocked,true)});
test('missing dimension blocks',()=>{const x=ready();x.controls.pop();assert.equal(assess(x).affectedImplementationBlocked,true)});
test('unknown authority blocks',()=>{const x=ready();delete x.authorityVerified;assert.equal(assess(x).authorityGap,true)});
test('contradiction preserves baseline',()=>{const r=assess({...ready(),criticalContradiction:true});assert.equal(r.affectedImplementationBlocked,true);assert.equal(r.baselinePreserved,true)});
test('incomplete correction blocks',()=>assert.equal(assess({...ready(),postValidationChange:true}).affectedImplementationBlocked,true));
test('complete correction still needs human',()=>assert.equal(assess({...ready(),postValidationChange:true,correctionPackageComplete:true}).approved,false));
test('minor open point',()=>{const x=ready();Object.assign(x.controls[0],{result:'PARTIAL',severity:'minor'});assert.equal(assess(x).readiness,'READY WITH MINOR OPEN POINTS')});
test('duplicate rejected',()=>{const x=ready();x.controls.push(x.controls[0]);assert.throws(()=>assess(x))});
test('unsupported pass rejected',()=>{const x=ready();delete x.controls[0].evidence;assert.equal(assess(x).affectedImplementationBlocked,true)});
test('proposed deadline not committed; risk accepted by PM',()=>{const risk=draftRisk({id:'1',cause:'Missing rule',event:'Delay',consequence:'Rework',due:'2030-01-01'});assert.equal(risk.owner,'TBC');assert.equal(risk.mitigationDue,null);assert.equal(risk.proposedDue,'2030-01-01');assert.equal(risk.impact,'potential');assert.doesNotThrow(()=>analyzeProject({name:'Synthetic',asOf:'2029-12-01',risks:[risk]}))});
test('fixture structure and templates',()=>{const data=JSON.parse(readFileSync(new URL('./quality-gate-cases.json',import.meta.url)));assert.ok(data.cases.length>=22);assert.equal(new Set(data.cases.map(c=>c.id)).size,data.cases.length);for(const c of data.cases){assert.ok(c.input&&c.expected&&c.forbidden)}for(const p of ['requirement-quality-gate','requirement-correction-package','clarification-log','metadata-dictionary'])assert.ok(existsSync(new URL('../../../templates/'+p+'.md',import.meta.url)))});

test('fabricated locator blocks',()=>{const x=ready();x.controls[0].locator='§99';assert.equal(assess(x).affectedImplementationBlocked,true)});
test('fabricated excerpt blocks',()=>{const x=ready();x.controls[0].evidence='invented';assert.equal(assess(x).affectedImplementationBlocked,true)});
test('missing inventory blocks',()=>{const x=ready();delete x.sources;assert.equal(assess(x).affectedImplementationBlocked,true)});
test('NA without rationale blocks',()=>{const x=ready();x.controls[0].result='NOT APPLICABLE';assert.equal(assess(x).affectedImplementationBlocked,true)});
test('authority precedence',()=>{const x=ready();x.authorityVerified=false;x.controls[0].result='FAIL';assert.match(assess(x).readiness,/^BLOCKED/)});

test('scoped technical dependency blocks implementation independently',()=>{const x=ready();const e={sourceId:'S1',locator:'§1',excerpt:'Synthetic source §1'};const r=assess({...x,scope:'catalogue',technical:{scope:'catalogue',status:'BLOCKED',evidence:e}});assert.equal(r.functionalReadiness,'READY FOR FUNCTIONAL SPECIFICATION');assert.equal(r.technicalReadiness,'BLOCKED');assert.equal(r.implementationReady,false);assert.equal(r.implementationBlockedScope,'catalogue')});
test('missing technical evidence cannot imply readiness',()=>{const r=assess({...ready(),technical:{scope:'BR-1',status:'READY',openDependencies:[]}});assert.equal(r.technicalReadiness,'NOT ASSESSED');assert.equal(r.implementationReady,false)});
