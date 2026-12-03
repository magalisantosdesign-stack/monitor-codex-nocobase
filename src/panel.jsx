// RunJS surface: js-model.render / JSBlockModel. No record context required.
const React = ctx.libs.React;
const {Alert,Button,Card,Col,Drawer,Empty,Input,List,Row,Select,Space,Statistic,Tag,Tabs,Typography,theme} = ctx.libs.antd;
// Configure este bloco antes de usar dados reais. A demonstração não faz chamadas de rede.
const MONITOR_CONFIG = {
 demo: true,
 endpoint: 'http://127.0.0.1:13011',
 reconnectUri: 'codex-monitor://reconnect',
 pollMs: 3000,
 linksPollMs: 30000,
 // Cadastro básico preparado na instalação. Use false para usar somente cadastros externos.
 taskCreation: {collection:'codex_monitor_tasks',titleField:'title',projectField:'project',linkField:'linkCodex',statusField:'status'},
 sources: [
  {collection:'codex_monitor_tasks',label:'Tarefa',idField:'id',titleField:'title',linkField:'linkCodex',sectorPath:'project',appends:[]},
 ],
};
const endpoint=MONITOR_CONFIG.endpoint.replace(/\/$/,'');
const DEMO_CARDS=['processando','aguardando_aprovacao','aguardando_resposta','respondido','interrompido','sem_sinal'].map((status,i)=>({
 key:'demo:'+i,id:i+1,collection:'demo',label:'Exemplo',title:['Preparar campanha fictícia','Revisar proposta fictícia','Escolher formato de exemplo','Gerar resumo de exemplo','Execução interrompida de exemplo','Chat de exemplo sem eventos'][i],sector:'Demonstração',
 chat:'00000000-0000-4000-8000-'+String(i+1).padStart(12,'0'),link:'',business:'',demoStatus:status,
}));
const DEMO_STATES=Object.fromEntries(DEMO_CARDS.filter(row=>row.demoStatus!=='sem_sinal').map(row=>[row.chat,{status:row.demoStatus,at:Date.parse('2026-01-01T12:00:00Z')}]));
function fieldValue(record,path){return String(path||'').split('.').reduce((value,key)=>value?.[key],record);}
const statusNames={processando:'Processando',aguardando_aprovacao:'Aguardando aprovação',aguardando_resposta:'Aguardando resposta',respondido:'Respondido',interrompido:'Interrompido',sem_sinal:'Sem sinal',nao_confirmado:'Estado não confirmado',stand_by:'Stand-by'};
const colors={processando:'processing',aguardando_aprovacao:'orange',aguardando_resposta:'gold',respondido:'green',interrompido:'red',sem_sinal:'default',nao_confirmado:'default',stand_by:'purple'};
const boardStatuses=['processando','aguardando_aprovacao','aguardando_resposta','respondido','interrompido','sem_sinal'];
const columnColors={processando:'#1677ff',aguardando_aprovacao:'#fa8c16',aguardando_resposta:'#d4a106',respondido:'#52c41a',interrompido:'#ff4d4f',sem_sinal:'#8c8c8c',nao_confirmado:'#8c8c8c',stand_by:'#722ed1'};
const uuid='[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
function chatId(value){
 const text=String(value||'').trim();
 const match=text.match(new RegExp('^(?:codex://threads/)?('+uuid+')(?:[?#].*)?$','i'));
 return match?match[1].toLowerCase():null;
}
async function records(source){
 const collection=source.collection;
 const resource=ctx.makeResource('MultiRecordResource');resource.setResourceName(collection);
 resource.setPageSize(200);resource.setAppends(source.appends||[]);
 let rows=[];let page=1;
 do{resource.setPage(page);await resource.refresh();rows.push(...resource.getData());page++;}
 while(page<=resource.getTotalPage());
 return rows.map(r=>({key:collection+':'+fieldValue(r,source.idField),id:fieldValue(r,source.idField),collection,label:source.label,linkField:source.linkField,title:fieldValue(r,source.titleField)||String(fieldValue(r,source.idField)),sector:fieldValue(r,source.sectorPath)||'Sem setor',link:fieldValue(r,source.linkField)||'',business:fieldValue(r,source.statusField)||'',chat:chatId(fieldValue(r,source.linkField))}));
}
function monitorBoardStatus(state,now=Date.now()){
 if(state?.standby)return 'stand_by';
 const at=state?.at;
 if(Number.isFinite(at)&&at<=now){
  const last=new Date(at),today=new Date(now);
  if(last.getFullYear()!==today.getFullYear()||last.getMonth()!==today.getMonth()||last.getDate()!==today.getDate())return 'sem_sinal';
 }
 if(state?.status==='respondido'&&!Number.isFinite(at))return 'sem_sinal';
 return boardStatuses.includes(state?.status)?state.status:'sem_sinal';
}
function monitorCanStandby(state){
 return !state?.questionPending&&!state?.approvalPending&&['respondido','interrompido','sem_sinal'].includes(state?.status||'sem_sinal');
}
function Monitor(){
 const {token}=theme.useToken();
 const columnBackgrounds={processando:token.colorInfoBg,aguardando_aprovacao:token.colorWarningBg,aguardando_resposta:token.colorWarningBg,respondido:token.colorSuccessBg,interrompido:token.colorErrorBg,sem_sinal:token.colorFillAlter,nao_confirmado:token.colorFillAlter,stand_by:token.colorFillAlter};
 const [bindings,setBindings]=React.useState([]),[states,setStates]=React.useState({}),[online,setOnline]=React.useState(false);
 const [error,setError]=React.useState(''),[filter,setFilter]=React.useState('todos'),[selected,setSelected]=React.useState(),[link,setLink]=React.useState(''),[busy,setBusy]=React.useState(false);
 const [editingKey, setEditingKey] = React.useState(null);
 const [editingLink, setEditingLink] = React.useState('');
 const [updatingLink, setUpdatingLink] = React.useState(false);
 const [view,setView]=React.useState('ativos'),[movingChat,setMovingChat]=React.useState(null);
 const [recheckingChat,setRecheckingChat]=React.useState(null);
 const bindingsRef=React.useRef([]);
 const mounted=React.useRef(true);
 const [reconnecting,setReconnecting]=React.useState(false),[reconnectError,setReconnectError]=React.useState('');
 const reconnectTimer=React.useRef(null);
 const [disconnecting,setDisconnecting]=React.useState(false);
 const paused=React.useRef(false),connectionEpoch=React.useRef(0),collectorInstance=React.useRef('');
 const [taskForm,setTaskForm]=React.useState(false),[taskTitle,setTaskTitle]=React.useState(''),[taskProject,setTaskProject]=React.useState(''),[taskLink,setTaskLink]=React.useState('');
 const [creatingTask,setCreatingTask]=React.useState(false),[taskError,setTaskError]=React.useState(''),[taskNotice,setTaskNotice]=React.useState('');
 const creationPending=React.useRef(false);
 const boardRef=React.useRef(null),[clock,setClock]=React.useState(Date.now());
 const creation=MONITOR_CONFIG.taskCreation;
 const creationSource=creation&&MONITOR_CONFIG.sources.find(source=>source.collection===creation.collection&&source.titleField===creation.titleField&&source.linkField===creation.linkField);
 function openTask(){if(creationPending.current)return;setTaskError('');setTaskForm(true);}
 function cancelTask(){if(creationPending.current)return;setTaskForm(false);setTaskError('');}
 async function createTask(){
  if(MONITOR_CONFIG.demo||creationPending.current)return;
  if(!creationSource){setTaskError('O cadastro básico não está configurado nas fontes do monitor. Consulte docs/CADASTRO-TAREFAS.md.');return;}
  const title=taskTitle.trim(),project=taskProject.trim(),enteredLink=taskLink.trim(),id=enteredLink?chatId(enteredLink):null;
  if(!title||title.length>200){setTaskError('Informe um nome de tarefa com até 200 caracteres.');return;}
  if(project.length>120){setTaskError('O nome do projeto deve ter até 120 caracteres.');return;}
  if(enteredLink&&!id){setTaskError('Informe um link codex://threads/ID ou o ID local do chat. Você também pode deixar o link vazio.');return;}
  creationPending.current=true;setCreatingTask(true);setTaskError('');
  try{
   const resource=ctx.makeResource('MultiRecordResource');resource.setResourceName(creation.collection);
   const values={[creation.titleField]:title,[creation.linkField]:id?'codex://threads/'+id:''};
   if(creation.projectField)values[creation.projectField]=project;
   if(creation.statusField)values[creation.statusField]='nao_iniciado';
   await resource.create(values,{refresh:false});
  }catch{
   if(mounted.current)setTaskError('Não foi possível confirmar o cadastro. Confira a coleção codex_monitor_tasks e a permissão de criação. Se a conexão caiu durante o envio, clique em Atualizar e procure a tarefa antes de tentar novamente.');
   creationPending.current=false;if(mounted.current)setCreatingTask(false);return;
  }
  // The NocoBase save is confirmed independently of the local collector/reload.
  if(mounted.current){setTaskForm(false);setTaskTitle('');setTaskProject('');setTaskLink('');setTaskNotice(id?'Tarefa cadastrada com o chat vinculado. Os estados serão confirmados quando o coletor estiver conectado.':'Tarefa cadastrada. Escolha seu nome em Vincular um chat quando quiser acompanhá-la.');}
  try{await reload();}finally{creationPending.current=false;if(mounted.current)setCreatingTask(false);}
 }
 async function local(path,options={}){
  const response=await window.fetch(endpoint+path,{...options,signal:window.AbortSignal.timeout(3500)});
  if(!response.ok)throw new Error('Coletor local indisponível');return response.json();
 }
 async function poll(){
  if(paused.current)return;
  const epoch=connectionEpoch.current;
  if(MONITOR_CONFIG.demo){if(mounted.current){setStates(DEMO_STATES);setOnline(true);}return;}
  try{const data=await local('/states');if(data.service!=='codex-monitor')throw new Error('Coletor não reconhecido');if(mounted.current&&!paused.current&&epoch===connectionEpoch.current){collectorInstance.current=data.instanceId||'';setStates(data.states||{});setOnline(true);}}
  catch{if(mounted.current&&!paused.current&&epoch===connectionEpoch.current){
   setOnline(false);
   const result=typeof document==='undefined'?null:document.querySelector('[data-codex-monitor-control="connect"]')?.getAttribute('data-codex-monitor-result');
   if(result==='BRIDGE_UNAVAILABLE'||result==='START_FAILED'){
    window.clearTimeout(reconnectTimer.current);setReconnecting(false);
    setReconnectError(result==='START_FAILED'?'O script local falhou ao iniciar. Confira Diagnosticar-Monitor.cmd nesta pasta.':'A extensão não conseguiu acessar o script local. Execute scripts/Instalar-Ponte-Navegadores.ps1 nesta pasta e recarregue a extensão.');
   }
  }}
 }
 async function reload(){
  if(MONITOR_CONFIG.demo){bindingsRef.current=DEMO_CARDS;if(mounted.current){setBindings(DEMO_CARDS);setError('');}await poll();return;}
  try{
   const groups=await Promise.all(MONITOR_CONFIG.sources.map(records));
   const rows=groups.flat();bindingsRef.current=rows;if(mounted.current){setBindings(rows);setError('');}
   try{await local('/linked',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:[...new Set(rows.filter(r=>r.chat).map(r=>r.chat))],labels:[...new Set(rows.filter(r=>r.chat).map(r=>r.chat))].map(id=>({id,title:[...new Set(rows.filter(r=>r.chat===id).map(r=>r.title))].join(' · ').slice(0,512)}))})});}
   catch{if(mounted.current)setOnline(false);}
   await poll();
  }catch{if(mounted.current)setError('Não foi possível carregar os vínculos. Confira seu acesso e se as coleções configuradas existem. Na instalação básica, prepare codex_monitor_tasks conforme docs/CADASTRO-TAREFAS.md.');}
 }
 async function refresh(){
  if(disconnecting||reconnecting)return;
  // Resume observation after a manual start; never launch a local process here.
  paused.current=false;connectionEpoch.current++;
  await reload();
 }
 React.useEffect(()=>{
  mounted.current=true;let inFlight=false;
  reload();
  const timer=window.setInterval(async()=>{setClock(Date.now());if(inFlight)return;inFlight=true;try{await poll();}finally{inFlight=false;}},MONITOR_CONFIG.pollMs);
  const linksTimer=window.setInterval(()=>reload(),MONITOR_CONFIG.linksPollMs);
  return()=>{mounted.current=false;window.clearInterval(timer);window.clearInterval(linksTimer);window.clearTimeout(reconnectTimer.current);};
 },[]);
 React.useEffect(()=>{
  if(!online)return;
  setReconnectError('');
  if(reconnecting){window.clearTimeout(reconnectTimer.current);setReconnecting(false);reload();ctx.message.success('Monitor reconectado.');}
 },[online,reconnecting]);
 function reconnect(event){
  if(MONITOR_CONFIG.demo)return;
  if(reconnecting)return;
  if(event?.currentTarget?.getAttribute('data-codex-monitor-bridge')!=='ready'){
   setReconnectError('Sem extensão: abra Iniciar-Monitor.cmd na pasta do monitor e clique em Atualizar. Para iniciar pelo botão, instale a ponte e ative a extensão conforme docs/NAVEGADORES.md.');return;
  }
  // The installed content script handles the trusted click before React.
  // No URI, window.open, shell command or permanent controller is used.
  window.setTimeout(()=>{
   if(!mounted.current)return;
   paused.current=false;connectionEpoch.current++;
   setReconnectError('');setReconnecting(true);
   window.clearTimeout(reconnectTimer.current);
   reconnectTimer.current=window.setTimeout(()=>{
    if(mounted.current){setReconnecting(false);setReconnectError('O script local não confirmou a conexão. Confira se scripts/Instalar-Ponte-Navegadores.ps1 foi executado nesta instalação e se a extensão está ativa. Diagnosticar-Monitor.cmd informa a última tentativa.');}
   },45000);
  },0);
 }
 async function disconnect(){
  if(MONITOR_CONFIG.demo)return;
  if(disconnecting||!collectorInstance.current)return;
  setDisconnecting(true);paused.current=true;connectionEpoch.current++;
  window.clearTimeout(reconnectTimer.current);setReconnecting(false);
  try{
   const result=await local('/shutdown',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({instanceId:collectorInstance.current})});
   if(result.ok!==true)throw new Error('Encerramento não confirmado');
   const deadline=Date.now()+8000;let ended=false;
   while(Date.now()<deadline){
    await new Promise(resolve=>window.setTimeout(resolve,250));
    try{await local('/states');}catch{ended=true;break;}
   }
   if(!ended)throw new Error('O coletor ainda responde');
   if(mounted.current){collectorInstance.current='';setOnline(false);setReconnectError('');ctx.message.success('Monitor desconectado. O coletor foi encerrado; vínculos e Stand-by foram preservados.');}
  }catch{
   paused.current=false;connectionEpoch.current++;
   if(mounted.current){setReconnectError('Não foi possível confirmar o encerramento do coletor. Tente desconectar novamente.');await poll();ctx.message.error('Encerramento não confirmado.');}
  }finally{if(mounted.current)setDisconnecting(false);}
 }
 async function bind(){
  if(MONITOR_CONFIG.demo){ctx.message.info('A demonstração não grava vínculos.');return;}
  const id=chatId(link),row=bindingsRef.current.find(r=>r.key===selected);
  if(!id||!row){ctx.message.warning('Escolha uma tarefa ou projeto e informe o link local ou ID do chat.');return;}
  setBusy(true);
  try{const resource=ctx.makeResource('MultiRecordResource');resource.setResourceName(row.collection);
   await resource.update(row.id,{[row.linkField]:'codex://threads/'+id},{refresh:false});setLink('');setSelected(undefined);await reload();ctx.message.success('Chat vinculado.');
  }catch{ctx.message.error('Não foi possível salvar o vínculo. Confira sua permissão de edição.');}
  finally{setBusy(false);}
 }
 function editLink(binding) {
  if (updatingLink) return;
  setEditingKey(binding.key);
  setEditingLink(binding.link);
 }
 async function updateLink() {
  if(MONITOR_CONFIG.demo){ctx.message.info('A demonstração não grava vínculos.');return;}
  if (updatingLink) return;
  const binding = bindingsRef.current.find(item => item.key === editingKey);
  const enteredLink = editingLink.trim();
  const id = enteredLink ? chatId(enteredLink) : null;
  if (!binding) {
   ctx.message.warning('O cadastro não está mais disponível. Atualize o painel.');
   return;
  }
  if (enteredLink && !id) {
   ctx.message.warning('Informe um link codex://threads/ID ou o ID do chat. Para remover o vínculo, deixe o campo vazio.');
   return;
  }
  setUpdatingLink(true);
  try {
   const resource = ctx.makeResource('MultiRecordResource');
   resource.setResourceName(binding.collection);
   await resource.update(binding.id, { [binding.linkField]: id ? 'codex://threads/' + id : '' }, { refresh: false });
   setEditingKey(null);
   setEditingLink('');
   await reload();
   ctx.message.success(id ? 'Link atualizado. O monitor acompanha o chat informado.' : 'Link removido. Este cadastro deixou de acompanhar o chat.');
  } catch {
   ctx.message.error('Não foi possível atualizar o link. Confira sua permissão de edição.');
  } finally {
   setUpdatingLink(false);
  }
 }
 async function moveStandby(chat,enabled){
  if(MONITOR_CONFIG.demo)return;
  if(movingChat)return;
  setMovingChat(chat);
  try{
   await local('/standby',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:chat,enabled})});
   await poll();
   if(!enabled){setView('ativos');setFilter('todos');}
   ctx.message.success(enabled?'Chat guardado em Stand-by.':'Chat voltou ao acompanhamento.');
  }catch{ctx.message.error('Não foi possível mover o chat. Ele pode ter retomado a execução; confira a conexão e tente novamente.');}
  finally{if(mounted.current)setMovingChat(null);}
 }
 async function recheck(chat){
  if(MONITOR_CONFIG.demo)return;
  if(!online||disconnecting||recheckingChat||!collectorInstance.current)return;
  const epoch=connectionEpoch.current;setRecheckingChat(chat);
  try{
   await local('/recheck',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:chat,instanceId:collectorInstance.current})});
   if(mounted.current&&!paused.current&&epoch===connectionEpoch.current){await poll();ctx.message.success('Nova verificação solicitada. O acompanhamento continua automático.');}
  }catch{if(mounted.current&&epoch===connectionEpoch.current)ctx.message.error('Não foi possível solicitar a verificação. Confira a conexão do coletor.');}
  finally{if(mounted.current)setRecheckingChat(null);}
 }
 const grouped=new Map();
 for(const row of bindings.filter(r=>r.chat)){if(!grouped.has(row.chat))grouped.set(row.chat,{chat:row.chat,bindings:[]});grouped.get(row.chat).bindings.push(row);}
 const chats=[...grouped.values()].map(row=>({...row,state:states[row.chat],status:monitorBoardStatus(states[row.chat],MONITOR_CONFIG.demo?Date.parse('2026-01-01T12:00:00Z'):clock)}));
 const order={aguardando_aprovacao:0,aguardando_resposta:1,processando:2,interrompido:3,respondido:4,sem_sinal:5};
 chats.sort((a,b)=>(order[a.status]??5)-(order[b.status]??5));
 const unconfirmed=chats.filter(row=>row.status!=='stand_by'&&row.state?.at&&(!online||row.state?.verification?.confirmed===false));
 const invalidBindings=bindings.filter(r=>r.link&&!r.chat);
 return <Space direction="vertical" size="large" style={{width:'100%'}}>
  <Space wrap><Typography.Title level={3} style={{margin:0}}>Monitor Codex</Typography.Title><Tag color={online?'green':'default'}>{MONITOR_CONFIG.demo?'Demonstração · dados fictícios':online?'Coletor conectado':'Coletor desconectado'}</Tag>{!online&&<Button type="primary" data-codex-monitor-control="connect" data-codex-monitor-demo={String(MONITOR_CONFIG.demo)} aria-busy={reconnecting} disabled={MONITOR_CONFIG.demo||disconnecting} onClick={reconnect}>{reconnecting?'Conectando…':'Conectar monitor'}</Button>}{online&&<Button loading={disconnecting} disabled={MONITOR_CONFIG.demo||Boolean(movingChat)} onClick={disconnect}>{disconnecting?'Desconectando…':'Desconectar monitor'}</Button>}<Button disabled={disconnecting||reconnecting} onClick={refresh}>Atualizar</Button></Space>
  {error&&<Alert type="error" showIcon message={error}/>}
  {!online&&<Alert type="warning" showIcon message={reconnecting?'Conectando monitor…':'Coletor local desconectado'} description={reconnectError||'Com extensão, clique em Conectar monitor. Sem extensão, abra Iniciar-Monitor.cmd e clique em Atualizar. Após conectar, os estados atualizam automaticamente.'}/>}
  {online&&unconfirmed.length>0&&<Alert type="warning" showIcon message={unconfirmed.length+' chat(s) com leitura pendente'} description="O último estado observado aparece no cartão. Chats com sinal de dias anteriores ficam em Sem sinal; o monitor tenta confirmar automaticamente. Chats encerrados podem ser colocados em Stand-by."/>}
  <Row gutter={[16,16]}>{['processando','aguardando_aprovacao','aguardando_resposta','respondido'].map(status=><Col xs={24} sm={12} xl={6} key={status}><Card><Statistic title={statusNames[status]} value={chats.filter(r=>r.status===status).length}/></Card></Col>)}</Row>
  <Card title="Vincular um chat" extra={creationSource&&<Button onClick={openTask} disabled={creatingTask}>Cadastrar nova tarefa</Button>}>
   {taskNotice&&<Alert type="success" showIcon message={taskNotice} closable onClose={()=>setTaskNotice('')} style={{marginBottom:16}}/>}
   {bindings.length===0&&!error&&<Typography.Paragraph type="secondary">{creationSource?'Comece pelo botão Cadastrar nova tarefa. Depois, selecione o cadastro abaixo e informe o link do chat.':'Cadastre uma tarefa ou projeto no seu formulário do NocoBase e clique em Atualizar para selecioná-lo aqui.'}</Typography.Paragraph>}
   <Space wrap><Select showSearch optionFilterProp="label" placeholder="Escolha uma tarefa ou projeto" value={selected} onChange={setSelected} style={{minWidth:300}} options={bindings.map(r=>({value:r.key,label:(r.label+': ')+r.title+' · '+r.sector}))}/><Input placeholder="codex://threads/… ou ID do chat" value={link} onChange={e=>setLink(e.target.value)} style={{width:340}}/><Button type="primary" disabled={MONITOR_CONFIG.demo} loading={busy} onClick={bind}>Vincular</Button></Space>
   <Typography.Paragraph type="secondary" style={{marginTop:12,marginBottom:0}}>Cada tarefa ou projeto acompanha um chat. Vincular outro chat substitui o vínculo anterior.</Typography.Paragraph>
  </Card>
  <Drawer title="Nova tarefa" open={taskForm} onClose={cancelTask} width="min(480px, 100vw)" closable={!creatingTask} maskClosable={!creatingTask} keyboard={!creatingTask}>
    <Space direction="vertical" size={12} style={{width:'100%'}}>
     <label style={{width:'100%'}}>Nome da tarefa *<Input aria-label="Nome da tarefa" value={taskTitle} maxLength={200} onChange={event=>setTaskTitle(event.target.value)} disabled={creatingTask} placeholder="Ex.: Revisar apresentação"/></label>
     <label style={{width:'100%'}}>Projeto (opcional)<Input aria-label="Projeto da tarefa" value={taskProject} maxLength={120} onChange={event=>setTaskProject(event.target.value)} disabled={creatingTask} placeholder="Ex.: Site institucional"/></label>
     <label style={{width:'100%'}}>Link do chat (opcional)<Input aria-label="Link do chat da nova tarefa" value={taskLink} onChange={event=>setTaskLink(event.target.value)} disabled={creatingTask} placeholder="codex://threads/… ou ID do chat"/></label>
     <Typography.Text type="secondary">Com link, a tarefa entra no acompanhamento. Sem link, fica salva em Tarefas e na lista para vincular depois.</Typography.Text>
     {MONITOR_CONFIG.demo&&<Alert type="info" showIcon message="Demonstração: nenhum cadastro será gravado."/>}
     {taskError&&<Alert type="error" showIcon message={taskError}/>}
     <Space wrap><Button type="primary" disabled={MONITOR_CONFIG.demo} loading={creatingTask} onClick={createTask}>Cadastrar tarefa</Button><Button disabled={creatingTask} onClick={cancelTask}>Cancelar</Button></Space>
    </Space>
  </Drawer>
  {invalidBindings.length>0&&<Alert type="warning" showIcon message={invalidBindings.length+' vínculo(s) com link não reconhecido'} description={
   <Space direction="vertical" size={12} style={{width:'100%'}}>
    <Typography.Text>Use o ID do chat ou um link codex://threads/ID. Links de compartilhamento não identificam um chat local para este monitor.</Typography.Text>
    {invalidBindings.map(binding=><Space direction="vertical" size={4} key={binding.key} style={{width:'100%'}}>
     <Typography.Text strong>{binding.label+': '+binding.title+' · '+binding.sector}</Typography.Text>
     <Typography.Text style={{overflowWrap:'anywhere'}}>Link cadastrado: {binding.link}</Typography.Text>
     {editingKey===binding.key?<Space direction="vertical" size={6} style={{width:'100%'}}>
      <Input aria-label={'Link do chat de '+binding.title} value={editingLink} onChange={event=>setEditingLink(event.target.value)} placeholder="codex://threads/… ou ID do chat" disabled={updatingLink} onPressEnter={updateLink}/>
      <Typography.Text type="secondary">Troque o link para acompanhar outro chat. Deixe vazio para remover o vínculo.</Typography.Text>
      <Space>
       <Button size="small" type="primary" loading={updatingLink} onClick={updateLink}>Salvar link</Button>
       <Button size="small" disabled={updatingLink} onClick={()=>setEditingKey(null)}>Cancelar</Button>
      </Space>
     </Space>:<Button type="link" size="small" style={{padding:0}} disabled={MONITOR_CONFIG.demo||updatingLink} onClick={()=>editLink(binding)}>Atualizar link</Button>}
    </Space>)}
   </Space>
  }/>}
  <Typography.Text type="secondary">{chats.length+' chats vinculados · '+chats.filter(row=>row.status!=='stand_by').length+' em acompanhamento · '+chats.filter(row=>row.status==='stand_by').length+' em Stand-by'}</Typography.Text>
  <Tabs activeKey={view} onChange={key=>{setView(key);setFilter('todos');}} items={[{key:'ativos',label:'Em acompanhamento ('+chats.filter(row=>row.status!=='stand_by').length+')'},{key:'stand_by',label:<Space>Stand-by<Tag>{chats.filter(row=>row.status==='stand_by').length}</Tag></Space>}]}/>
  <Space wrap style={{width:'100%',justifyContent:'space-between'}}>
   {view==='ativos'&&<Space><Typography.Text>Mostrar:</Typography.Text><Select aria-label="Filtrar estados dos chats" value={filter} onChange={setFilter} style={{minWidth:210}} options={[{value:'todos',label:'Todos os vinculados'},...boardStatuses.map(value=>({value,label:statusNames[value]}))]}/></Space>}
   {view==='ativos'&&<Space><Button aria-label="Colunas anteriores" onClick={()=>boardRef.current?.scrollBy({left:-270,behavior:'smooth'})}>← Colunas</Button><Button aria-label="Próximas colunas" onClick={()=>boardRef.current?.scrollBy({left:270,behavior:'smooth'})}>Colunas →</Button></Space>}
  </Space>
  <Typography.Text type="secondary">Role dentro de cada coluna para ver mais cartões. Use as setas ou a barra inferior para ver as outras colunas.</Typography.Text>
  <Row ref={boardRef} wrap={false} gutter={12} tabIndex={0} role="region" style={{height:'clamp(320px,65vh,600px)',overflowX:'auto',overflowY:'hidden',paddingBottom:14,scrollbarColor:token.colorTextSecondary+' transparent'}} aria-label="Kanban de chats do Codex">
   {(view==='stand_by'?['stand_by']:boardStatuses.filter(status=>filter==='todos'||status===filter)).map(status=>{
    const cards=chats.filter(row=>row.status===status);
    return <Col flex="0 0 260px" key={status} style={{height:'100%',minHeight:0}}>
     <Card size="small" title={<Space><Typography.Text strong>{statusNames[status]}</Typography.Text><Tag color={colors[status]}>{cards.length}</Tag></Space>}
      styles={{header:{flexShrink:0},body:{flex:1,minHeight:0,overflowY:'auto',overflowX:'hidden',overscrollBehaviorY:'contain',scrollbarGutter:'stable',scrollbarColor:token.colorTextSecondary+' transparent'}}}
      style={{minHeight:0,height:'100%',display:'flex',flexDirection:'column',background:columnBackgrounds[status],color:token.colorText,borderColor:token.colorBorderSecondary,borderTop:'3px solid '+columnColors[status]}}>
      <List split={false} dataSource={cards} locale={{emptyText:<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nenhum chat"/>}}
       renderItem={row=><List.Item key={row.chat} style={{padding:'0 0 12px',display:'block'}}>
        <Card size="small" style={{background:token.colorBgContainer}}>
         <Space direction="vertical" size={8} style={{width:'100%'}}>
          <Typography.Text strong style={{overflowWrap:'anywhere'}}>{row.bindings.map(b=>b.title).join(' / ')}</Typography.Text>
          {row.bindings.map(binding => (
           <Space direction="vertical" size={4} key={binding.key} style={{width:'100%'}}>
            <Typography.Text type="secondary">
             {binding.label+' · '+binding.sector}
             {row.bindings.length > 1 ? ' · ' + binding.title : ''}
            </Typography.Text>
            {editingKey === binding.key ? (
             <Space direction="vertical" size={6} style={{width:'100%'}}>
              <Input
               aria-label={'Link do chat de ' + binding.title}
               value={editingLink}
               onChange={event => setEditingLink(event.target.value)}
               placeholder="codex://threads/… ou ID do chat"
               disabled={updatingLink}
               onPressEnter={updateLink}
              />
              <Typography.Text type="secondary" style={{fontSize:12}}>
               Troque o link para acompanhar outro chat. Deixe vazio para remover o vínculo.
              </Typography.Text>
              <Space>
               <Button size="small" type="primary" loading={updatingLink} onClick={updateLink}>Salvar link</Button>
               <Button size="small" disabled={updatingLink} onClick={() => setEditingKey(null)}>Cancelar</Button>
              </Space>
             </Space>
            ) : (
             <Button type="link" size="small" style={{padding:0}} disabled={updatingLink||MONITOR_CONFIG.demo} onClick={() => editLink(binding)}>
              Atualizar link
             </Button>
            )}
           </Space>
          ))}
          {(row.status==='stand_by'||monitorCanStandby(row.state))&&<Button size="small" disabled={!online||MONITOR_CONFIG.demo||Boolean(movingChat)} loading={movingChat===row.chat} onClick={()=>moveStandby(row.chat,row.status!=='stand_by')}>
           {row.status==='stand_by'?'Retomar acompanhamento':'Colocar em Stand-by'}
          </Button>}
          <Typography.Text type="secondary" style={{fontSize:12}}>
           {row.state?.at?'Último sinal: '+new Date(row.state.at).toLocaleString('pt-BR'):'Aguardando o primeiro evento deste chat'}
          </Typography.Text>
          {(!online||row.state?.verification?.confirmed===false)&&<Space direction="vertical" size={6}>
           <Tag color="gold">Leitura pendente</Tag>
           <Typography.Text type="secondary" style={{fontSize:12}}>{'Último estado observado: '+(statusNames[row.state?.status]||'Sem sinal')}</Typography.Text>
           <Typography.Text type="secondary" style={{fontSize:12}}>Conferindo automaticamente.</Typography.Text>
           <Button size="small" disabled={!online||disconnecting||Boolean(recheckingChat)||MONITOR_CONFIG.demo} loading={recheckingChat===row.chat} onClick={()=>recheck(row.chat)}>Tentar novamente</Button>
          </Space>}
          <Typography.Link disabled={MONITOR_CONFIG.demo} href={MONITOR_CONFIG.demo?undefined:'codex://threads/'+row.chat}>Abrir chat</Typography.Link>
         </Space>
        </Card>
       </List.Item>}/>
     </Card>
    </Col>;
   })}
  </Row>
  <Typography.Paragraph type="secondary">Respondido mostra respostas com último sinal de hoje. Sinais de dias anteriores ficam em Sem sinal, considerando a data local do computador. A situação da tarefa continua independente. Perguntas feitas apenas em texto livre podem aparecer como Respondido.</Typography.Paragraph>
 </Space>;
}
ctx.render(<Monitor/>);
