# Histórico de versões

## 0.12.1 — 2026-12-03

- Colunas com altura limitada, rolagem vertical independente, cabeçalhos fixos e setas para navegação horizontal.
- Uma única coluna Sem sinal para estados desconhecidos e último sinal de dias anteriores; Respondido exige atividade de hoje, pela data local.
- Leitura pendente permanece explícita, sem alterar o estado real nem resolver pendências humanas; Stand-by e histórico são preservados.
- Chats encerrados elegíveis podem entrar em Stand-by sem exigir uma confirmação recente.

## 0.12.0 — 2026-10-14

- Página Tarefas com Kanban por situação de negócio, busca, filtro por projeto e edição em painel lateral.
- Menu na ordem Tarefas → Monitor Codex → Uso do Codex.
- Cadastrar nova tarefa no Monitor abre cadastro lateral na mesma coleção.
- Situação da tarefa independente da execução do chat; concluir preserva vínculo e consumo.
- Migração de instalação anterior adiciona somente status, preservando registros.

## 0.11.0 — 2026-10-13

- Cadastro básico de tarefas no Monitor, com nome obrigatório, projeto e link opcionais.
- Modelo vazio de coleção incluído e fontes padrão alinhadas nos dois painéis.
- Instalação via Codex e manual contemplam criação do modelo, permissões e testes de persistência; integração com coleções existentes permanece disponível.

## 0.10.0 — 2026-10-13

- Filtros por tipo de projeto e classificação manual por chat, sem inferência.
- Arquivar/Restaurar a análise de consumo preservando coleta, histórico, links e Kanban.
- Preferências privadas persistentes, migração de histórico anterior e CSV do subconjunto exibido.

## 0.9.0 — 2026-10-13

- Abas Acumulado, Hoje, 07 dias, 30 dias e Personalizado para conta e chats.
- Histórico numérico privado com baseline, variações diárias, lacunas, fuso e retenção após desvincular.
- Coleta local por minuto enquanto conectado, sem serviço adicional; datas e cobertura explícitas nas exportações.

## 0.8.0 — 2026-10-09

- Analytics na página Uso do Codex: resumo da conta, histórico diário, seleção de período, comparação e tabela de chats vinculados, com CSV.
- Fontes separadas: account/usage/read para conta e metadados locais numéricos somente para chats vinculados.
- Consulta transitória com timeout e cancelamento ao desconectar, cache em memória, ausência distinta de zero e preservação de última leitura.
- Demonstração fictícia, tema responsivo e testes de privacidade/leitura/parada; sem transcrições ou dados pessoais no pacote.

## 0.7.2 — 2026-10-09

- Redefinições disponíveis listadas individualmente com validade, em caixinha ao lado da próxima renovação e empilhada em telas menores.
- Total continua baseado em availableCount, incluindo listas parciais; IDs e conteúdo bruto dos créditos não são expostos. Somente consulta da lista, sem histórico nem botão para utilizar redefinições.

## 0.7.1 — 2026-10-09

- Contador Redefinições disponíveis na página Uso do Codex, com atualização automática e leitura exclusiva de availableCount.
- Dado ausente aparece como Não informado; zero explícito é preservado. Nenhuma redefinição é consumida, e detalhes/IDs não são expostos nem persistidos.

## 0.7.0 — 2026-10-09

- Página Uso do Codex no menu esquerdo, abaixo de Monitor Codex, com cota consumida/disponível e próxima renovação, seguindo o tema do NocoBase.
- Leitura real por get_usage_limits, atualização automática, cache em memória e estado de leitura não confirmada. Limites da conta não são atribuídos a tarefas.
- Demonstração fictícia e proteção de identidade, credenciais e conteúdo; Kanban e Stand-by preservados.

## 0.6.8 — 2026-10-09

- README esclarece quando Docker Desktop é necessário para instalar e executar o NocoBase e quando uma instalação existente pode ser aproveitada.
- Distinção entre NocoBase no Docker e coletor Node.js local, com orientação para os caminhos via Codex e manual e links oficiais.
- Código e funcionamento do monitor preservados.

## 0.6.7 — 2026-10-09

- README reorganizado para apresentar instalação automática assistida pelo Codex via .md e instalação manual como duas opções explícitas.
- Configurações manuais em bloco recolhível, com orientação específica para cada caminho; conexão com/sem extensão separada da forma de instalação.
- Código, guia de instalação e licença preservados.

## 0.6.6 — 2026-10-09

- Guia INSTALAR-COM-CODEX.md para instalação assistida: descoberta de requisitos, instalação de componentes ausentes, configuração do coletor/painel, intervenções humanas e testes reais.
- Entrada curta no README e roteiro incluído no manifesto de exportação.
- Regras do agente distinguem preparação da distribuição de instalação explicitamente autorizada. Código e funcionamento do monitor preservados.

## 0.6.5 — 2026-10-08

- Adoção da licença MIT por escolha da proprietária, com aviso de autoria magalisantosdesign-stack.
- LICENSE incluído no manifesto de exportação e documentação de uso e redistribuição atualizada.
- Código e funcionamento do monitor preservados.

## 0.6.4 — 2026-10-08

- Separação de código, testes, scripts, extensões e documentação em pastas.
- Caminhos de inicialização, hooks, Native Messaging e exportação atualizados; configuração e dados privados permanecem na raiz.
- Atalhos CMD preservados e guia de atualização da instalação anterior.

## 0.6.3 — 08/10/2026

- Separa estado observado da confirmação atual da captura; sinaliza Estado não confirmado e preserva o último estado sem inventar conclusão ou pedido pendente.
- Recupera automaticamente leituras, usa contexto do próprio chat quando necessário e evita que uma conexão indisponível bloqueie os outros cartões.
- Acrescenta Tentar novamente no cartão, com leitura restrita ao vínculo/instância, sem terminal, reinstalação ou autorização de ferramentas.
- Recupera início de turno não observado a partir de metadados atuais, descartando snapshots antigos e turnos aposentados.
- Revalida estados depois de reiniciar e testa compactação sem IDs, falha/retorno da fonte, Stand-by, privacidade e ciclo manual.

## 0.6.2 — 08/10/2026

- Acrescenta `PreCompact` e `PostCompact` para preservar uma confirmação observada de resposta antes de resumir o chat.
- Guarda somente IDs, estado do turno e horário em um comprovante interno, recuperável após reiniciar o coletor; funciona para chats vinculados mesmo com o coletor desligado.
- Mantém perguntas pendentes se não houver confirmação, se a ponte falhar ou se a consulta exceder 900 ms; compactação e ausência de IDs não liberam pendências.
- Inclui testes de captura pelo hook real em ponte sintética, compactação com coletor desligado, reinício sem os IDs e preservação de handlers de terceiros.
- Os novos hooks precisam ser carregados e confiados no Codex; a validação sintética não comprova sua ativação no aplicativo real.

## 0.6.1 — 08/10/2026

- Corrige perguntas respondidas dentro do mesmo turno que permaneciam como Aguardando resposta.
- Acrescenta reconciliação automática com os estados do Codex desktop pela ponte local, com proteção contra snapshots antigos e sem guardar conteúdo das conversas.
- Confirma respostas pela ordem dos IDs de pergunta e entrada humana; trabalho paralelo e compactação não comprovam uma resposta.
- A compatibilidade dessa ponte depende da versão do Codex desktop; sem ela, permanecem os eventos dos hooks. Nenhum serviço adicional ou início com Windows é instalado.

## 0.6.0 — 08/10/2026

- Conexão manual por botão com extensão opcional e ponte Native Messaging no Windows.
- Pacotes Chromium (Chrome, Edge, Brave, Opera/GX) e Firefox; instalação permanente Firefox depende de assinatura ainda não fornecida.
- Script local inicia o Node em segundo plano e encerra após a inicialização. Sem início automático com o Windows ou controlador residente.
- Desconectar monitor encerra somente o coletor da instância confirmada, preservando vínculos, estados e Stand-by.
- Uso sem extensão por `Iniciar-Monitor.cmd` ou `node scripts/Iniciar-Monitor.mjs`. Atualizar retoma consultas após um início manual, sem executar comandos locais.
- Orientações separadas para os dois caminhos, diagnóstico e remoção da ponte.
- Testes de ciclo de vida, ponte, APIs dos navegadores e persistência do Node no Job Object Firefox. Teste real isolado Edge e confirmação de uso no Chrome; reinício físico com a ponte atual ainda pendente.
- Distribuição com demonstração fictícia e exportação por manifesto explícito, sem dados ou configurações pessoais.

