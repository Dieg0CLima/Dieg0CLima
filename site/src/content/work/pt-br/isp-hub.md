---
title: "ISP Hub"
slug: "isp-hub"
locale: "pt-br"
category: "Network & Telecom"
summary: "Um hub de integração multi-tenant que orquestra os fluxos de onboarding e de instalação em campo de provedores de internet como fluxos auditados e idempotentes."
role: "Desenvolvedor único"
period: "2026-03 – 2026-04"
status: "Protótipo"
stack: ["Ruby on Rails 8", "PostgreSQL (JSONB)", "Solid Queue", "Vue 3", "TypeScript", "Vue Flow", "TanStack Table", "Tailwind CSS 4", "VitePress", "Docker"]
featured: false
order: 6
highlights:
  - "Motor de fluxos com registros por etapa, eventos classificados e trilha de auditoria"
  - "Criação idempotente de fluxos pela chave de idempotência + escopo do tenant"
  - "Ramificações condicionais: recusas executam etapas de tratamento em vez de falhar"
  - "Seleção de provedor por capacidade e por tenant em tempo de execução, sem redeploy"
  - "Simulações em sandbox e um motor de chat para demonstrar o onboarding de ponta a ponta"
screens: []
---
## Contexto
Provedores de internet executam a mesma sequência para cada novo cliente: qualificar o lead, verificar a cobertura no endereço, fazer a análise de crédito, gerar e assinar o contrato, agendar a instalação e cadastrar o cliente no ERP. Depois vêm a visita técnica e as pesquisas de acompanhamento. O ISP Hub é uma plataforma que coloca essas etapas atrás de uma única API versionada, para que chatbots, ferramentas de back-office e parceiros possam dispará-las e acompanhá-las.

## O problema
Cada etapa depende de um sistema externo diferente (birô de crédito, assinatura eletrônica, ERP, dados de cobertura), e cada provedor pode usar fornecedores diferentes. Sem um modelo de execução comum, as novas tentativas causam efeitos colaterais duplicados, as falhas são difíceis de rastrear entre sistemas e trocar de fornecedor exige uma alteração de código e um deploy. A documentação de arquitetura também aponta o risco de as regras de negócio se espalharem por controllers e models à medida que mais capacidades são adicionadas.

## O que construí
- **hub_api**: um app Rails 8 somente API com recursos `/api/v1` para fluxos, clientes, contratos, agendamentos, configurações de provedores, webhooks e analytics.
- Um motor de fluxos (`StartFlow`, `EnqueueFlow`, `FlowOrchestrator`, `ProviderResolver`) que executa pipelines nomeados como `full_onboarding`, `credit_check` ou `installation_checkin`, de forma síncrona ou em segundo plano com o Solid Queue.
- Retry e replay de fluxos com falha: um retry reconstrói o contexto a partir das etapas concluídas e retoma da primeira etapa que não terminou, vinculado ao fluxo pai.
- Fluxos de instalação: check-in/check-out do técnico, confirmação do cliente, um botão de pânico para o cliente durante a visita, uma nota do instalador baseada no tempo de SLA, fotos, teste de velocidade e avaliação do cliente, e uma sequência de pesquisas de satisfação agendadas com jobs atrasados.
- Notificações de saída assinadas: callbacks por fluxo e endpoints de webhook cadastrados, ambos assinados com HMAC-SHA256 sobre timestamp e corpo.
- Templates de fluxo armazenados no banco de dados, para que um tenant possa definir sua própria sequência de etapas a partir de um registro de etapas conhecidas.
- **hub_ui**: um console em Vue 3 + TypeScript (dashboards, fluxos, clientes, funil, instaladores, pesquisas, configurações) com grafos de pipeline desenhados no Vue Flow.
- **integration-hub-docs**: um site VitePress em português com documentação de arquitetura, nove ADRs e uma referência da API renderizada a partir de um arquivo OpenAPI com o vitepress-openapi.

## Arquitetura
A API é um monólito modular. Uma requisição para `POST /api/v1/flows` é autenticada (bearer token opcional por consumidor da API), validada contra um contrato canônico e entregue ao `StartFlow`. O `StartFlow` verifica a idempotência (se a mesma requisição já criou um fluxo), cria o `Flow`, escolhe um pipeline para o `flow_type` e o executa. Cada etapa grava um `FlowStep` com sua entrada e saída em JSONB e emite um `FlowEvent` classificado como evento de domínio, de integração ou de auditoria, marcado com os IDs de requisição, fluxo, lead e tenant. As etapas chamam capacidades (crédito, endereço, contrato, agendamento, rede, ERP, qualificação de cliente) por meio de portas, e uma factory de provedores escolhe o adaptador a partir da configuração no banco de dados. A maioria dos adaptadores ainda é simulador. A qualificação de cliente já consegue ler de arquivos CSV ou XLSX.

- O `hub_ui` chama o `hub_api` via REST.
- O CI do `hub_api` envia um evento `repository_dispatch` para o repositório de documentação, onde um workflow redige atualizações da documentação e abre um pull request.

## Decisões-chave
**Monólito modular em vez de microsserviços.** As capacidades são separadas em pastas `application/domain/ports/adapters` dentro de um único app Rails. O plano de reorganização rejeitou microsserviços por serem caros demais neste estágio.

**Idempotência em uma chave composta.** Os fluxos são únicos por `idempotency_key` (vinda de `X-Idempotency-Key` ou do ID da requisição) mais um escopo de tenant. Uma requisição duplicada retorna o fluxo existente, e uma constraint no banco de dados cobre a condição de corrida (ADR-0003).

**Interrupções de negócio são resultados, não falhas.** Uma etapa pode retornar `halt: :reason`. O orquestrador então executa a ramificação para esse motivo, por exemplo adicionando o endereço a uma lista de espera de cobertura, e o fluxo ainda assim é concluído (ADR-0008, ADR-0009).

**Escolha do provedor no banco de dados.** O `ProviderConfig` substituiu variáveis de ambiente, então um provedor pode ser trocado por capacidade e por tenant sem deploy (ADR-0009).

**A simulação reutiliza o pipeline real.** O sandbox injeta adaptadores simuladores no mesmo caminho do `StartFlow`, então as execuções simuladas produzem as mesmas etapas, eventos e trilha de auditoria que as reais (ADR-0008).
