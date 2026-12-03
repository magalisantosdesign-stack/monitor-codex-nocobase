# Monitor Codex para NocoBase

> [!NOTE]
> **Versão independente disponível:** conheça o [Monitor Codex Local](https://github.com/magalisantosdesign-stack/monitor-codex-local), que funciona no navegador, com cadastro próprio de tarefas e sem depender de NocoBase, Docker ou extensão. Este repositório mantém a versão integrada ao NocoBase.

Kanban local para acompanhar chats vinculados a tarefas ou projetos: **Processando**, **Aguardando aprovação**, **Aguardando resposta**, **Respondido**, **Interrompido** e **Sem sinal**. Respondido mostra chats com último sinal de hoje; sinais de dias anteriores ficam em Sem sinal, pela data local do computador. Leituras pendentes são identificadas no cartão, sem coluna adicional. Oferece Stand-by, atualização automática e suporte aos temas claro e escuro. O estado do chat é independente da situação da tarefa ou projeto.

O quadro tem altura limitada, rolagem vertical por coluna, cabeçalhos fixos e setas acima dele para navegar horizontalmente, sem precisar descer até o último cartão. A virada do dia muda somente a organização visual; vínculos, histórico, pendências e Stand-by permanecem preservados.

Inclui a página **Tarefas**, com Kanban para cadastrar, consultar e editar o trabalho, mesmo sem chat vinculado. O menu fica na ordem **Tarefas → Monitor Codex → Uso do Codex**. No Monitor, **Cadastrar nova tarefa** abre o cadastro pela lateral. Os dois lugares usam a mesma coleção, sem duplicar tarefas. Também pode integrar coleções que já utiliza no NocoBase.

A página **Uso do Codex** reúne:

- **Consumo e limites da conta:** cota disponível, próxima renovação e redefinições disponíveis com suas datas de validade.
- **Tokens por período:** acumulado, Hoje, 07 dias, 30 dias e intervalo Personalizado, com histórico diário da conta e consumo registrado por chat.
- **Filtros por tipo de projeto:** classificação manual em Pessoal ou Profissional, com a opção Não classificado para organizar os chats sem misturar os projetos.
- **Arquivar e restaurar:** retire registros da análise principal e consulte-os em Arquivados, preservando o histórico. Remover ou trocar um vínculo também mantém o consumo já registrado.
- **Exportação CSV:** baixe o histórico diário da conta no período selecionado ou os registros dos chats filtrados por período, tipo de projeto e aba.

O histórico por chat começa na primeira coleta, com indicação de lacunas quando não é possível atribuir o consumo a uma data. Os filtros por tipo de projeto e arquivamento organizam somente os registros dos chats; o consumo geral da conta continua mostrando tudo.

O pacote começa **em demonstração, com seis cartões fictícios**. Nesse modo não lê cadastros, chama o coletor ou salva vínculos. Dados pessoais, conversas e configurações de conta não acompanham a distribuição. Este é um projeto independente, sem vínculo oficial com Codex ou NocoBase.

## Veja o painel

Capturas dos componentes reais em modo de demonstração e tema escuro. Todos os nomes, números, datas e vínculos mostrados são fictícios; as imagens não acessam contas nem cadastros pessoais. Clique em uma imagem para ampliá-la.

### Kanban de tarefas

Cadastre e edite tarefas, encontre-as pela busca ou pelo projeto e organize a situação do trabalho. O cadastro continua acessível mesmo sem chat vinculado.

![Kanban de Tarefas em demonstração, com cinco situações de negócio e botões para cadastrar e editar.](docs/images/tarefas-demo.png)

### Kanban de acompanhamento

Estados dos chats, contadores, vinculação e acesso ao Stand-by em uma única tela.

![Kanban do Monitor Codex em tema escuro, com seis chats fictícios distribuídos por estado de execução.](docs/images/kanban-demo.png)

### Consumo de tokens e filtros

Exemplo de análise dos últimos 30 dias, com filtro por tipo de projeto, gráficos, tabela por chat, exportação CSV e acesso aos registros arquivados. O consumo geral da conta permanece separado dos registros locais dos chats.

![Uso do Codex em demonstração, com filtro de projeto, período de 30 dias, gráficos de tokens, chats pessoais e profissionais e aba de arquivados.](docs/images/consumo-filtros-demo.png)

## Escolha como instalar

Você pode escolher **um dos dois caminhos**. Ambos entregam o mesmo monitor e permitem usar a conexão com ou sem extensão.

| Instalação | Quem faz a preparação | Como começar |
| --- | --- | --- |
| **Automática assistida pelo Codex via .md** | O Codex verifica requisitos, instala componentes ausentes, configura e testa | Abra a pasta no Codex e peça para executar [INSTALAR-COM-CODEX.md](docs/INSTALAR-COM-CODEX.md) |
| **Manual** | Você executa os comandos e configura o painel | Siga a seção [Instalação manual](#instalação-manual) deste README |

### Opção 1 — instalação automática assistida pelo Codex (.md)

1. Baixe e extraia o projeto em uma pasta permanente no computador onde usa o Codex.
2. Abra essa pasta como projeto no **Codex local**.
3. Envie o pedido abaixo. Se souber, acrescente o endereço do NocoBase e seu navegador.

> Leia docs/INSTALAR-COM-CODEX.md e execute a instalação do monitor neste computador. Verifique os requisitos, instale o que faltar, faça as configurações e os testes e me oriente nas etapas que exigirem minha ação. Preserve meu ambiente e não configure início automático com o Windows.

O [arquivo de instalação](docs/INSTALAR-COM-CODEX.md) orienta o Codex a aproveitar componentes existentes, preparar o coletor e o painel no NocoBase e verificar a atualização automática dos estados. O agente deve informar resultados e pendências e pode retomar a instalação após uma interrupção.

Você acompanha o processo e realiza as intervenções solicitadas, como login, permissões do sistema, confiança dos hooks e carregamento da extensão, caso escolha usá-la. O .md é o roteiro que o Codex executa com suas ferramentas; não é um executável. As etapas automáticas dependem de acesso autorizado ao computador e ao NocoBase.

**Neste caminho, o Codex conduz a preparação. Os comandos da seção manual são uma alternativa, não uma etapa adicional obrigatória.**

### Opção 2 — instalação manual

Se preferir fazer a preparação por conta própria, confira os requisitos abaixo e abra os passos recolhidos em [Instalação manual](#instalação-manual). Esse caminho mantém os comandos e configurações detalhados para o coletor, o painel e os hooks.

## Como iniciar e encerrar depois da instalação

A extensão é **opcional**, tanto na instalação pelo Codex quanto na manual. Escolha como quer iniciar o monitor no dia a dia; essa escolha é independente de quem fez a instalação. As duas opções usam o mesmo coletor e oferecem a mesma atualização automática dos estados.

| | Sem extensão | Com extensão |
| --- | --- | --- |
| Iniciar o monitor | Abrir `Iniciar-Monitor.cmd` ou executar `node scripts/Iniciar-Monitor.mjs` | Clicar em **Conectar monitor** no NocoBase |
| Preparação adicional | Nenhuma instalação de ponte ou extensão | Instalar a ponte local e carregar a extensão no navegador |
| Encerrar o Node do monitor | **Desconectar monitor**, no painel | **Desconectar monitor**, no painel |
| Após reiniciar o Windows | Abrir o iniciador novamente | Clicar em **Conectar monitor** novamente |
| Início automático com o Windows | Desativado | Desativado |

**Fechar a página, o navegador ou o Docker não encerra o coletor.** Ao terminar o trabalho, use **Desconectar monitor** antes de fechar o NocoBase. Isso encerra somente o processo do monitor e preserva vínculos, estados e Stand-by.

## Requisitos

Na instalação via .md, o Codex verifica estes requisitos e prepara os componentes ausentes. Na instalação manual, faça essa verificação antes dos passos abaixo.

- Node.js **22 ou superior** para estados; **Node.js 24 recomendado para tokens por chat** (usa `node:sqlite`); testes executados com Node.js 24. O coletor não exige `npm install`.
- NocoBase **2**, com bloco JavaScript/RunJS que disponibilize `ctx.libs.React`, `ctx.libs.antd` e `MultiRecordResource`.
- **Docker Desktop**, no Windows, se o NocoBase for instalado pelo Docker. Nesse caso, o Docker precisa estar instalado e em execução para usar o painel.
- Codex local com os eventos de hooks necessários disponíveis e confiados pelo usuário.
- Windows e PowerShell para os iniciadores `.cmd` e a ponte do navegador. Outros sistemas não foram validados nesta versão.

### Quando preciso do Docker?

**Se já tem NocoBase 2 funcionando**, aproveite essa instalação. Não precisa reinstalar o NocoBase nem instalar Docker apenas para adicionar o monitor.

**Se vai instalar o NocoBase do zero pelo Docker**, precisa do Docker Desktop no Windows. Na instalação via .md, o Codex verifica se ele está instalado e funcionando, prepara o que faltar e orienta nas intervenções necessárias. Na instalação manual, prepare o Docker e siga o [guia oficial de instalação do NocoBase](https://docs.nocobase.com/get-started/installation/docker), usando a versão 2 compatível com este painel. O Docker é o método padrão do CLI do NocoBase; também existem opções por npm e Git, com seus próprios requisitos de aplicação e banco de dados. Veja a [referência oficial do CLI](https://docs.nocobase.com/api/cli/init).

São dois componentes: **o NocoBase hospeda o painel** e pode rodar no Docker; **o coletor do monitor roda pelo Node.js no Windows**, fora do container, no computador onde você usa o Codex. Ele não exige Docker. Para acompanhar os estados, os dois precisam estar em execução.

O botão via extensão foi verificado no Chrome e no Edge no Windows. Brave, Opera/GX e Firefox têm pacotes e testes isolados, mas ainda precisam de validação no navegador real. A instalação permanente no Firefox exige assinatura Mozilla, ainda não fornecida. Safari e navegadores móveis não têm ponte neste pacote. Detalhes em [docs/NAVEGADORES.md](docs/NAVEGADORES.md).

## Instalação manual

**Somente para quem escolheu instalar manualmente.** Se escolheu a instalação pelo Codex via .md, deixe o agente conduzir a configuração.

<details>
<summary><strong>Abrir os passos e comandos da instalação manual</strong></summary>

Siga esta seção se escolheu a **Opção 2 — instalação manual**. Na opção via .md, o Codex conduz essas tarefas pelo roteiro de instalação.

Execute os comandos na raiz do projeto. As etapas 1 a 3 preparam o monitor; na etapa 4, escolha apenas uma opção de conexão.

### 1. Guardar e configurar o pacote

Extraia o pacote ou clone este repositório em uma **pasta permanente**, na qual sua conta possa gravar arquivos. Copie `config.example.json` para `config.local.json`:

```powershell
Copy-Item config.example.json config.local.json
```

A porta padrão do coletor é **13011**. Configure `origins` com os endereços locais exatos do NocoBase, sem caminho ou barra final. O servidor atende somente em loopback; não use `*`. Dados privados ficam em `.local/data`.

Se necessário, configure `codexHome` para a pasta Codex da conta. Sem essa opção, usa `CODEX_HOME` ou `.codex` na pasta da conta. `CODEX_MONITOR_PORT`, `CODEX_MONITOR_DATA`, `CODEX_MONITOR_SETTINGS` e `CODEX_MONITOR_CONFIG` permitem configurações específicas. Consulte `src/config.mjs` antes de alterar essas opções.

### 2. Preparar o painel

Prepare o [cadastro básico de tarefas](docs/CADASTRO-TAREFAS.md) com o modelo `config/nocobase-tasks.json`. Ele cria uma coleção vazia, sem dados de exemplo ou cadastros pessoais. Em instalações anteriores, adicione somente o campo de situação conforme o guia, preservando tarefas e links. Se preferir aproveitar suas coleções existentes, siga a alternativa no mesmo guia.

No mesmo grupo do menu esquerdo, crie **Tarefas → Monitor Codex → Uso do Codex**, nessa ordem. Em **Tarefas**, adicione um bloco JavaScript/RunJS com `src/panel-tasks.jsx`; configure `TASKS_CONFIG.demo: false` para usar o cadastro básico, ou mantenha `true` para demonstrar sem gravar.

Na página **Monitor Codex**, adicione um bloco JavaScript e cole `src/panel.jsx`. Mantenha `demo: true` para experimentar os seis cartões fictícios e abrir o formulário, sem acesso à rede ou gravação.

Para uso real, ajuste `MONITOR_CONFIG` no início do bloco:

- `demo: false`.
- `endpoint`: endereço local e porta do coletor, normalmente `http://127.0.0.1:13011`.
- `sources`: mantenha a coleção básica `codex_monitor_tasks` ou configure suas coleções e respectivos campos.
- `taskCreation`: mantenha o cadastro básico para habilitar **Nova tarefa**; use `false` se preferir cadastrar somente nos formulários que já possui.
- `idField`, `titleField` e `linkField`: chave primária, título e campo de texto/URL usado para guardar `codex://threads/ID`.
- `sectorPath` e `appends`: caminho do setor e relações necessárias para lê-lo.
- `statusField`: situação de negócio, que o monitor não modifica.
- `label`: tipo de cadastro exibido no cartão.

O painel depende das bibliotecas do NocoBase; não é uma página HTML independente. Sua conta precisa poder ler, criar e editar os campos da coleção básica para cadastrar/editar tarefas e mudar a situação. Para fontes externas usadas só como vínculo, leitura e edição do campo de link bastam.

Para incluir a página, crie um item **Uso do Codex** no mesmo grupo do menu esquerdo, abaixo de **Monitor Codex**, adicione um bloco JavaScript/RunJS e use `src/panel-usage.jsx`. Configure `USAGE_CONFIG` na sua cópia: `demo: false` e o `endpoint` do seu coletor. Mantenha a mesma coleção básica ou alinhe `sources` com as coleções e campos `titleField`/`linkField` usados no Monitor. Essa página não exige outra coleção nem cadastro da conta.

### 3. Instalar e confiar nos hooks

Na pasta do monitor, execute primeiro a prévia:

```powershell
node scripts/Install-Hooks.mjs
```

Revise o destino e o comando. Para gravar:

```powershell
node scripts/Install-Hooks.mjs --apply
```

O instalador preserva outros handlers e guarda backups em `.local/backups`. Revise os hooks no Codex e conceda confiança (no CLI, `/hooks`). O instalador não concede confiança nem aprova ferramentas. Pode ser necessário recarregar o Codex para ler a configuração.

São registrados nove eventos, incluindo `PreCompact` e `PostCompact`, para compactações manuais e automáticas. Ao atualizar uma instalação, revise a confiança nos novos handlers; uma definição não confiada não será executada.

Evite manter handlers de duas cópias do monitor para o mesmo uso. Se mover a pasta ou substituir uma instalação, revise os hooks antigos; instalar esta cópia não remove automaticamente os anteriores.

### 4A. Conexão sem extensão

1. Abra `Iniciar-Monitor.cmd` na pasta instalada. Alternativamente, execute `node scripts/Iniciar-Monitor.mjs` nessa pasta.
2. Abra o painel do NocoBase e confira **Coletor conectado**. Se ele já estava aberto ou havia sido desconectado, clique em **Atualizar** para retomar a consulta.
3. Vincule seus chats e acompanhe os estados. As mudanças passam a aparecer automaticamente.
4. Ao terminar, clique em **Desconectar monitor** para encerrar o Node do coletor.

Para iniciar novamente, repita os passos 1 e 2. **Atualizar** consulta o serviço; não inicia um processo local. **Conectar monitor** é destinado ao caminho com extensão e informa o iniciador manual quando a extensão não está disponível.

Esse caminho não exige instalar a ponte, registrar um protocolo, instalar extensão ou criar uma entrada de inicialização do Windows. O Node precisa estar disponível no PATH para usar o iniciador diretamente.

### 4B. Conexão com extensão

Depois das etapas 1 a 3, execute no PowerShell, dentro da pasta permanente do monitor:

```powershell
.\scripts/Instalar-Ponte-Navegadores.ps1 -Browsers Chrome,Edge -Preview
.\scripts/Instalar-Ponte-Navegadores.ps1 -Browsers Chrome,Edge
```

Substitua a seleção pelos navegadores usados: `Chrome`, `Edge`, `Brave`, `Opera` ou `Firefox`. Sem `-Browsers`, o instalador prepara todos esses hosts. A prévia não grava nada; a instalação registra a ponte somente na conta atual, sem administrador. Ela salva o caminho absoluto do Node e as opções privadas do iniciador em `.local/`.

Carregue a extensão explicitamente, conforme [docs/NAVEGADORES.md](docs/NAVEGADORES.md). Instalar a ponte **não instala a extensão**. Chrome/Edge/Brave/Opera usam `extensions/chromium`; Firefox usa `extensions/firefox`.

1. Com a extensão carregada, atualize a página do NocoBase.
2. Clique em **Conectar monitor**. O script local inicia em segundo plano e termina após iniciar o Node. A confirmação é **Coletor conectado** no painel.
3. Ao terminar, clique em **Desconectar monitor**. O Node do coletor encerra; nenhum controlador fica residente para reconectar.
4. Depois de reiniciar o Windows, abra o NocoBase e use **Conectar monitor** novamente.

A extensão encaminha somente a ação fixa de iniciar a partir do botão nas origens locais configuradas. Não lê cartões, conversas ou outros sites. A comunicação usa Native Messaging. O instalador não altera políticas do navegador nem configura início automático.

Se Node ou a pasta instalada mudar, refaça a ponte. Antes de mover a pasta, remova os registros da instalação antiga. Os arquivos privados da ponte não acompanham a exportação. Políticas corporativas podem impedir scripts ou extensões; o pacote não as modifica.

</details>

## Cadastrar tarefas, vincular chats e usar Stand-by

1. Abra **Tarefas** e clique em **Cadastrar nova tarefa**, ou use o mesmo botão no **Monitor Codex**.
2. Informe o nome da tarefa. O nome do projeto é opcional e serve para identificar o cartão.
3. Se já tiver o ID local ou link `codex://threads/ID`, informe-o no formulário.
4. Clique em **Cadastrar tarefa**. Ela aparece no Kanban de Tarefas; com link, aparece também no Monitor. Sem link, continua em Tarefas e na lista de seleção para vincular depois.

Em **Tarefas**, use **Editar tarefa** para alterar nome, projeto, situação ou link. O seletor do cartão move a tarefa entre **Não iniciado**, **Em andamento**, **Aguardando**, **Pausado** e **Concluído**. Busca e filtro por projeto ajudam a reencontrar os cadastros. Concluir o trabalho não encerra o chat nem remove seu consumo.

O cadastro é salvo no NocoBase, inclusive com o coletor desligado. Os estados precisam do coletor conectado. Na demonstração, o formulário pode ser aberto, mas a gravação fica desabilitada. Se usa apenas coleções externas com `taskCreation: false`, cadastre nos seus formulários habituais antes de vincular.

Em **Vincular um chat**, escolha a tarefa ou projeto e informe o ID local ou `codex://threads/ID`. Links de compartilhamento não identificam o chat local. Vários cadastros podem acompanhar o mesmo chat.

**Atualizar link** substitui o vínculo do cadastro escolhido. Salvar vazio deixa de acompanhar sem excluir a tarefa ou projeto. O aviso de link inválido mostra título, tipo, setor e link, com opção de corrigir; vínculos inválidos não entram no Kanban nem são enviados ao coletor.

Use **Colocar em Stand-by** para guardar um chat já revisado. Ele sai das colunas e contadores ativos e aparece na aba **Stand-by**. **Retomar acompanhamento** o devolve à aba ativa. O link e a situação de negócio permanecem.

Stand-by fica salvo após reiniciar. Uma nova execução principal observada devolve automaticamente o chat ao acompanhamento; eventos atrasados e subagentes não o retomam. Não é possível guardar um chat em processamento ou com pergunta/aprovação pendente. Os botões exigem coletor conectado e ficam desabilitados na demonstração. Vários vínculos do mesmo chat compartilham essa escolha; remover o último elimina seu marcador de Stand-by.

## Se não conectar

1. Abra `Iniciar-Monitor.cmd` diretamente e clique em **Atualizar** no painel. Isso testa o coletor sem depender da extensão.
2. Abra `Diagnosticar-Monitor.cmd`. Ele verifica a instância e a última tentativa, sem listar chats.
3. Confira a mesma porta em `config.local.json` e `MONITOR_CONFIG.endpoint`, além da origem correta do NocoBase.
4. No caminho com extensão, confira o host instalado, a extensão carregada e a origem permitida em [docs/NAVEGADORES.md](docs/NAVEGADORES.md).
5. Logs privados ficam em `.local/windows-launcher.log`, `.local/startup-result.json` ou na pasta de dados (`service-error.log`). Não publique esses arquivos.

O iniciador detecta configuração inválida, porta ocupada, trava antiga e falha ao criar o processo. Outra instalação na mesma porta não é considerada a instância correta. A tentativa pelo botão termina com orientação após 45 segundos se o coletor não confirmar.

Instalações antigas que ativaram início com o Windows podem remover somente essa entrada com:

```powershell
.\scripts/Remover-Integracao-Windows.ps1 -OnlyAutoStart
```

O protocolo externo `codex-monitor://reconnect` permanece uma alternativa de compatibilidade, registrada por `scripts/Instalar-Reconexao.ps1`; ele não é usado pelo botão atual e não é necessário no caminho sem extensão.

## Limites e validação

- O painel consulta estados a cada **3 segundos** e vínculos a cada **30 segundos**, enquanto estiver aberto e conectado.
- Apenas chats vinculados são acompanhados. Não há reconstrução de eventos anteriores à ativação/vinculação nem estado separado para pensamento.
- Perguntas exigem `request_user_input` ou `request_user_input_async`. Perguntas em texto livre podem aparecer como Respondido.
- `PermissionRequest` sozinho não comprova pedido humano. A classificação consulta `approvalsReviewer` no snapshot interno de configurações por chat. Revisão automática permanece Processando; configuração desconhecida mostra Sem sinal para esse pedido.
- Esse snapshot não é uma fila de aprovações ao vivo e precisa ser revalidado se o Codex mudar sua estrutura.
- Subagentes e resultados tardios não reabrem o turno principal encerrado. Não se infere conclusão por tempo ou silêncio.

O clique real foi confirmado no Chrome; a desconexão foi verificada pela ausência do processo do coletor, PID e listener. O teste isolado com navegador real passou no Edge. O Firefox foi testado em Job Object sintético para confirmar que o Node sobrevive ao host. Esses resultados não comprovam funcionamento em todos os computadores. Um reinício físico do Windows com a ponte atual ainda precisa ser validado.

Referências: [Hooks do Codex](https://learn.chatgpt.com/docs/hooks) e [revisão automática](https://learn.chatgpt.com/docs/sandboxing/auto-review).

## Organização do projeto

```text
monitor-codex-nocobase/
├── src/          Código do coletor e painel JSX
├── tests/        Testes com dados fictícios
├── scripts/      Instalação, inicialização, diagnóstico e exportação
├── extensions/  Extensões Chromium e Firefox
├── docs/         Guias de navegadores, privacidade e histórico
├── Iniciar-Monitor.cmd
├── Diagnosticar-Monitor.cmd
├── LICENSE
├── config.example.json
└── package.json
```

Execute os comandos deste guia na raiz do projeto. `config.local.json` e `.local/` continuam nessa raiz e não são publicados.

## Desenvolvimento e publicação

```powershell
npm test
node scripts/check-distribution.mjs
node scripts/export.mjs
```

Os testes usam dados fictícios e serviços isolados. O teste opcional `npm run test:edge` usa o Edge instalado, um perfil exclusivo e um host temporário. Não usa o perfil pessoal; quando não há Edge, informa SKIP.

`scripts/export.mjs` cria uma pasta nova em `release/` com somente os arquivos públicos listados em `package.json`. Configurações locais, dados, logs, backups e histórico Git da pasta de trabalho ficam de fora. Use essa exportação para iniciar ou atualizar o **repositório dedicado ao monitor**; nunca publique o repositório de trabalho que contém dados pessoais.

Distribuído sob a [licença MIT](LICENSE). Você pode usar, modificar e redistribuir o monitor, inclusive comercialmente, preservando o aviso de autoria e a licença. Copyright (c) 2026 magalisantosdesign-stack. Consulte [docs/PRIVACIDADE.md](docs/PRIVACIDADE.md), [docs/CHANGELOG.md](docs/CHANGELOG.md) e [AGENTS.md](AGENTS.md).
O coletor também confere o estado do Codex desktop a cada 3 segundos para reconhecer respostas recebidas dentro do mesmo turno. A ponte local é descoberta automaticamente pelos hooks de chats vinculados; precisa de uma versão compatível do aplicativo desktop no Windows. Uma atualização do Codex pode exigir ajuste dessa integração. Sem ponte disponível, a coleta continua pelos hooks, e perguntas assíncronas podem permanecer pendentes até uma nova entrada. Não há leitura de arquivos de transcrição nem uso do texto das conversas.

A ponte é opcional e depende da versão do Codex desktop. A consulta geral de status exige o contexto de outro chat vinculado; quando há apenas um contexto disponível, esse chat usa os hooks para execução e a consulta de metadados para perguntas. Contextos de chats desvinculados não são usados. Essa ponte local ainda não é uma API estável de integração pública.

Perguntas pendentes são reconciliadas por IDs e tipos dos itens, usando uma consulta de um turno com saídas desativadas. O monitor não examina textos, argumentos ou respostas. Uma entrada humana posterior ao ID da pergunta libera a pendência, inclusive no mesmo turno. Flags vazias de um agente trabalhando não bastam para liberar uma pergunta.

Antes de compactar, `PreCompact` tenta confirmar essa entrada e salva um comprovante mínimo `QuestionResolved` na fila privada. O comprovante permanece após a compactação e o reinício do coletor, mesmo se os IDs desaparecerem do histórico resumido. Essa captura também funciona com o coletor desligado, para chats já vinculados. O hook termina após a consulta, limitada a 900 ms; não instala um serviço permanente e não bloqueia a compactação.

Isso exige hooks carregados e confiados e uma ponte desktop compatível. Se a consulta falhar, exceder o limite ou já não encontrar os IDs, a compactação sozinha não comprova uma resposta: a pendência permanece até nova confirmação ou entrada detectada pelos hooks. Os testes simulam a confirmação antes da compactação, o coletor desligado e a retomada com os IDs removidos; não substituem a validação do evento no aplicativo real.


## Recuperação de estados

O monitor relê os chats automaticamente enquanto conectado. Cada confirmação tem validade de 30 segundos. Esse prazo mede a confiança da exibição; não conclui chats nem responde perguntas. Se faltar confirmação, o cartão vai para **Estado não confirmado** e informa o último estado observado. Uma pergunta cujos IDs foram removidos sem comprovante não aparece como uma espera comprovada. Quando a fonte retornar, o cartão volta à coluna correta automaticamente.

**Tentar novamente**, no cartão, prioriza uma nova leitura. Não reinicia o coletor, não envia mensagens, não concede aprovações e não exige terminal ou reinstalação de hooks. Depois de reconectar ou reiniciar o coletor, os estados salvos passam por nova verificação. A leitura também funciona com apenas um chat vinculado; conexões indisponíveis usam outros contextos locais reais quando disponíveis. Um novo turno principal observado pela fonte recupera um início cujo hook não chegou, respeitando proteção contra eventos antigos.

A confirmação de captura é mantida em memória e não é exportada. Enquanto um estado estiver sem confirmação, ele não pode ser colocado em Stand-by; marcadores já existentes são preservados. Uma ponte incompatível ou uma instalação sem captura ativa continua sendo uma limitação de instalação, sinalizada no painel. A recuperação não contorna a confiança exigida pelo Codex nem promete estados que a fonte não forneceu.

## Atualizar uma instalação anterior a 0.6.4

Desconecte o coletor antes de atualizar os arquivos. Preserve `config.local.json` e `.local/` na raiz, reinstale os hooks com `npm run hooks:install` e revise a confiança solicitada pelo Codex. Se usa extensão, execute novamente `scripts/Instalar-Ponte-Navegadores.ps1` e carregue `extensions/chromium` ou `extensions/firefox` no navegador. O bloco do NocoBase usa agora `src/panel.jsx`. A atualização não instala nada automaticamente.

## Uso do Codex

A nova página **Uso do Codex**, no menu esquerdo abaixo de **Monitor Codex**, mostra consumo, percentual disponível, próxima renovação das janelas e redefinições disponíveis retornadas pela conta conectada. As redefinições disponíveis aparecem em uma caixinha ao lado da próxima renovação, com a validade individual quando fornecida. Em telas menores, ficam abaixo da renovação. A quantidade de redefinições é apenas consultada; o painel não utiliza esse benefício. Quando o contador não for fornecido, aparece Não informado. Atualiza automaticamente a cada minuto enquanto aberta e oferece **Atualizar uso**. O Kanban e o Stand-by continuam na página Monitor Codex.

Esses limites são compartilhados pela conta inteira, incluindo chats não vinculados. Não são tokens por tarefa nem uma estimativa de custo. Quando a fonte não responder, a aba sinaliza leitura não confirmada e preserva a última leitura com seu horário; ausência de dados nunca significa zero. A integração usa a ponte opcional do desktop e requer pelo menos um contexto real de chat vinculado disponível; alterações no aplicativo podem afetar sua compatibilidade. O modo de demonstração mostra apenas números fictícios, sem consultas.


## Analytics de tokens

Em **Uso do Codex**, o monitor apresenta cards de resumo, gráfico diário da conta, participação entre os chats vinculados e uma tabela ordenável, com exportação CSV por clique. As abas Acumulado, Hoje, 07 dias, 30 dias e Personalizado filtram os números da conta, a comparação e a tabela dos chats. Dias ausentes não são zero. O histórico inclui Stand-by e acompanhamentos encerrados.

As fontes são independentes: o Codex fornece o total da conta e seu histórico diário por [`account/usage/read`](https://learn.chatgpt.com/docs/app-server); o total local por chat vem exclusivamente do campo numérico `tokens_used` nos metadados locais. O histórico da conta pode cobrir só parte do acumulado. Tokens não são porcentagem de cota, créditos ou dinheiro. Esta versão não fornece divisão confirmada de entrada/saída/cache nem custos. A consulta experimental pode ficar indisponível conforme a versão do Codex; nesse caso o painel mostra **Não confirmado** e preserva a última leitura.

Requer Codex local compatível e conectado, além de Node com `node:sqlite` para a leitura por chat (Node 24 recomendado). O monitor procura `codex.exe` no PATH e na instalação do desktop. Se necessário, defina **somente na sua configuração privada** `codexExecutable` com o caminho absoluto do binário, ou `CODEX_MONITOR_CODEX_EXECUTABLE`. A conta não é cadastrada no painel: a consulta usa o login existente do Codex. Não há instalação de outra extensão nem serviço permanente para tokens.

A conta é consultada a cada minuto enquanto a página está aberta. Os chats ativos são amostrados enquanto o coletor está conectado. O subprocesso da consulta termina após a leitura; Desconectar também cancela a consulta pendente. O banco não é modificado nem exportado, transcrições não são lidas, e os snapshots da conta ficam somente em memória; o histórico numérico autorizado dos chats fica no arquivo privado token-history.json. CSVs podem conter nomes das suas tarefas e métricas; compartilhe-os apenas quando desejar.

### Tokens por período

Em Uso do Codex, escolha Acumulado, Hoje, 07 dias, 30 dias ou Personalizado; no último caso, selecione as duas datas e clique em Aplicar período. O filtro atualiza conta, comparação e tabela por chat. Hoje/7/30 incluem o dia atual; o acumulado anterior ao início da coleta continua em Acumulado. O histórico dos chats começa na primeira leitura e registra apenas variações observadas enquanto o monitor está conectado, mesmo com a página fechada. Não é um relatório de cobrança. Pausas e viradas de dia podem deixar tokens sem data definida. Remover/trocar o link mantém o histórico antigo com indicação de acompanhamento encerrado. Dados privados ficam em data/token-history.json e não devem ser enviados ao GitHub. Não é necessário instalar extensão ou serviço adicional para este recurso.

### Separar projetos pessoais e profissionais

Em Uso do Codex → Tokens em perspectiva, use **Tipo de projeto** para selecionar Todos, Profissionais, Pessoais ou Não classificados. Na tabela, escolha a classificação de cada chat; registros existentes começam como Não classificado. A classificação pertence à visualização de consumo e não altera os cadastros do NocoBase. O filtro afeta a comparação entre chats, os totais locais, a tabela e seu CSV; o consumo geral e o gráfico diário da conta continuam globais.

Use **Arquivar** na tabela para retirar um registro da aba Em análise. Ele ficará em **Arquivados**, com **Restaurar** para trazê-lo de volta. Arquivar não apaga o histórico, não remove o vínculo, não muda o Kanban/Stand-by e não interrompe a coleta dos chats vinculados. Tipo e arquivamento continuam salvos após reiniciar ou remover o vínculo. Nenhuma ação de exclusão foi adicionada. Essas preferências ficam somente no arquivo privado data/token-history.json.
