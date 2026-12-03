import assert from 'node:assert/strict';
import {displayState,boardStatus,hookConfirmation,runtimeConfirmation,CONFIRMATION_TTL} from '../src/health.mjs';
import {reconcileRuntime,runtimeCandidates,selectRuntime} from '../src/runtime.mjs';
const id='00000000-0000-4000-8000-000000000001',turn='00000000-0000-4000-8000-000000000002',nextTurn='00000000-0000-4000-8000-000000000003';
const old={sessionId:id,turnId:turn,status:'aguardando_resposta',at:10,questionPending:true,questionToolId:'q',approvalPending:false};
assert.equal(displayState(old,null,20).displayStatus,'nao_confirmado');
assert.equal(old.status,'aguardando_resposta');assert.equal(old.questionPending,true);
const hook=hookConfirmation(null,old,{subagent:false,event:'PreToolUse',question:true},20);
assert.equal(displayState(old,hook,20).displayStatus,'aguardando_resposta');
assert.equal(displayState(old,hook,20+CONFIRMATION_TTL+1).displayStatus,'nao_confirmado','Age is freshness, never completion.');
assert.equal(hookConfirmation(old,{...old,at:30},{subagent:false,event:'PreToolUse',question:false}),null,'Independent work does not renew an unanswered question.');
const missing={sessionId:id,turnId:turn,type:'active',flags:[],turnStatus:'inProgress',at:40,questionToolId:'q',questionResolved:false,questionPresent:false};
const unchanged=reconcileRuntime(old,missing);assert.equal(unchanged.questionPending,true);
const unknown=runtimeConfirmation(unchanged,missing,41);
assert.equal(displayState(unchanged,{...hook,...unknown},41).displayStatus,'nao_confirmado','A compacted question cannot be displayed as confirmed.');
const realPending={...missing,questionPresent:true};
assert.equal(displayState(unchanged,runtimeConfirmation(unchanged,realPending,42),42).displayStatus,'aguardando_resposta');
const replied={...realPending,at:43,questionResolved:true};const resumed=reconcileRuntime(unchanged,replied);
assert.equal(resumed.status,'processando');assert.equal(resumed.questionPending,false);
assert.equal(displayState(resumed,{...unknown,...runtimeConfirmation(resumed,replied,44)},44).displayStatus,'processando','Successful verification clears uncertainty.');
const newRun=reconcileRuntime(old,{...missing,turnId:nextTurn,currentTurn:true});
assert.equal(newRun.turnId,nextTurn);assert.equal(newRun.status,'processando');assert.ok(newRun.retiredTurns.includes(turn));
assert.equal(reconcileRuntime(newRun,{...missing,at:50,currentTurn:true}),newRun,'Retired snapshots cannot reappear.');
const one={pipe:'\\\\.\\pipe\\fake',threadId:id,turnId:turn};assert.equal(runtimeCandidates(id,[one]).length,1,'Single linked chat can use its own metadata read.');
const result={success:true,contentItems:[{type:'inputText',text:JSON.stringify({thread:{id,hostId:'local',status:{type:'active',activeFlags:[]}},turns:[{id:turn,status:'inProgress',items:[{id:'compact',type:'contextCompaction',text:'PRIVATE_MUST_NOT_PERSIST'}]}]})}]};
const rows=selectRuntime(result,[id],60,{metadata:true,questionToolId:'q'});assert.equal(rows[0].questionPresent,false);assert.equal(rows[0].currentTurn,true);assert.ok(!JSON.stringify(rows).includes('PRIVATE'));
console.log('PASS: unknown display, expiry without inferred completion, compacted IDs, verified recovery, single-chat metadata and missed-turn protection.');

for(const status of ['processando','aguardando_aprovacao','aguardando_resposta','respondido','interrompido','sem_sinal']){
 const stale=displayState({status,turnId:turn,at:10,sessionEnded:true},null,50);
 assert.equal(stale.displayStatus,'nao_confirmado','API still reports unconfirmed readings truthfully');
 assert.equal(boardStatus(stale,true,50),status,'Known cards stay in their last observed column within the same day');
 assert.equal(boardStatus(stale,false,50),status,'Connection loss does not move known cards within the same day');
 assert.equal(boardStatus({...stale,standby:true},false),'stand_by');
}
assert.equal(boardStatus(undefined),'sem_sinal');
assert.equal(boardStatus(undefined,false),'sem_sinal','Unknown and missing readings use a single Sem sinal column');
assert.equal(boardStatus({status:'unsupported',at:10}),'sem_sinal','Unrecognized states cannot disappear between columns');
console.log('PASS: last-observed board columns survive expiry, SessionEnd, connection loss and Stand-by.');

const today=new Date(2026,11,3,12).getTime(),todayStart=new Date(2026,11,3).getTime(),yesterdayLate=todayStart-60000;
for(const status of ['processando','aguardando_aprovacao','aguardando_resposta','respondido','interrompido','sem_sinal']){
 const previousDay={status,at:yesterdayLate,questionPending:status==='aguardando_resposta',approvalPending:status==='aguardando_aprovacao',verification:{confirmed:true,verifiedAt:today}};
 assert.equal(boardStatus(previousDay,true,today),'sem_sinal','A fresh verification cannot renew the last signal');
 assert.equal(boardStatus({...previousDay,at:todayStart},true,today),status,'Today starts at local midnight');
 assert.equal(boardStatus({...previousDay,standby:true},true,today),'stand_by','Stand-by is not changed by the calendar rule');
 assert.equal(previousDay.status,status,'Date grouping cannot rewrite the execution state');
 assert.equal(previousDay.questionPending,status==='aguardando_resposta');
 assert.equal(previousDay.approvalPending,status==='aguardando_aprovacao');
}
assert.equal(boardStatus({status:'respondido'},true,today),'sem_sinal');
assert.equal(boardStatus({status:'respondido',at:yesterdayLate},true,todayStart+60000),'sem_sinal','A two-minute midnight crossing belongs to the previous day, not a rolling 24-hour window');
assert.equal(boardStatus({status:'respondido',at:new Date(2026,11,31,23,59).getTime()},true,new Date(2027,0,1,0,1).getTime()),'sem_sinal');
console.log('PASS: local-day grouping, midnight/year rollover, unchanged Stand-by and preservation of pending requests.');

const {readFile}=await import('node:fs/promises');
const vm=await import('node:vm');
const panelSource=await readFile(new URL('../src/panel.jsx',import.meta.url),'utf8');
const panelContext={ctx:{libs:{React:{},antd:{}}},Date};
vm.runInNewContext(panelSource.slice(0,panelSource.indexOf('function Monitor(){'))+';globalThis.classify=monitorBoardStatus;globalThis.canStandby=monitorCanStandby;',panelContext);
for(const status of ['processando','aguardando_aprovacao','aguardando_resposta','respondido','interrompido','sem_sinal']){
 for(const at of [today,todayStart,yesterdayLate,undefined]){
  const state={status,at,verification:{confirmed:false}};assert.equal(panelContext.classify(state,today),boardStatus(state,true,today));
  assert.equal(panelContext.classify({...state,standby:true},today),'stand_by');
 }
}
assert.equal(panelContext.canStandby({status:'processando',at:yesterdayLate}),false);
assert.equal(panelContext.canStandby({status:'respondido',questionPending:true}),false);
assert.equal(panelContext.canStandby({status:'respondido',at:yesterdayLate}),true);
console.log('PASS: self-contained NocoBase component matches board rules and preserves pending execution.');
