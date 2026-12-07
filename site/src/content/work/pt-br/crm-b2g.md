---
title: "CRM de vendas B2G"
slug: "crm-b2g"
locale: "pt-br"
category: "Business platforms"
summary: "Um CRM de vendas para uma empresa que vende software para órgãos públicos, cobrindo o negócio do lead e da precificação à licitação, ao contrato e ao pós-venda."
role: "Desenvolvedor back-end e responsável pelo planejamento"
period: "2026-08 – 2026-11"
status: "Em desenvolvimento"
stack: ["Ruby on Rails 8 (API-only)", "PostgreSQL", "Devise + JWT", "Pundit", "AASM", "GoodJob", "rswag / OpenAPI", "Active Storage (S3)", "Kamal"]
featured: false
order: 7
highlights:
  - "Funil de vendas como máquina de estados, com uma guarda de regra de negócio em cada transição de etapa"
  - "Alçadas de aprovação armazenadas como dados: um fluxo de aprovação polimórfico para quatro tipos de registro"
  - "Motor de precificação: markup, cálculo reverso, preço mínimo, projeção de reajuste"
  - "Assinatura eletrônica própria com hashes SHA-256 dos documentos e uma página pública de verificação"
  - "Clientes para APIs de compras públicas brasileiras, com retentativas, logs e feature flags"
screens: []
---
## Contexto
Este é um CRM de vendas B2G para uma empresa que vende software para órgãos públicos no Brasil. Seus usuários são as próprias equipes da empresa (vendas, pré-vendas, jurídico, financeiro, técnico e administrativo). Eles acompanham órgãos públicos e seus contatos, qualificam licitações, precificam propostas, participam de sessões de licitação e gerenciam os contratos que resultam delas.

## O problema
Vender para o governo segue a lei de licitações, não um pipeline de vendas genérico. Um negócio precisa passar por qualificação, decisão bid/no-bid, precificação, proposta, sessão de disputa, classificação, acompanhamento da adjudicação e contrato. Cada etapa tem seus próprios documentos, prazos e aprovações, e o trabalho de precificação era feito em planilhas. Quebrei a matriz de requisitos original em cerca de 160 requisitos atômicos e testáveis antes de escolher uma stack.

## O que construí
- O repositório de planejamento: detalhamento dos requisitos, modelo de dados, matriz de papéis e alçadas, roadmap em fases, critérios de aceite e runbooks de lançamento/rollback.
- Uma API Rails 8 cobrindo órgãos públicos e contatos, leads, pontuação de qualificação, oportunidades, cenários de precificação, propostas e sessões de disputa com lances.
- As etapas posteriores na mesma API: classificação, acompanhamento da adjudicação (atas de registro de preços, ordens de compra), contratos e aditivos, e dashboards com exportação em CSV/XLSX/PDF.
- Um motor de precificação com composição de custos, impostos, markup, cálculo reverso, preço mínimo, detecção de preço abaixo do custo e projeção de reajuste contratual.
- Hardening da autenticação: JWT apenas no header `Authorization`, bloqueio de conta, rate limiting de login e MFA TOTP para usuários que podem aprovar.
- Jobs em segundo plano com GoodJob para alertas de prazo e para sincronização com PNCP, Compras.gov.br, Portal da Transparência e TCU. Todas as sincronizações ficam desligadas por padrão atrás de flags de ambiente.

## Arquitetura
O sistema tem um repositório de planejamento que é a fonte da verdade para as decisões e um backend Rails somente API. Uma single-page app separada consome a API por meio de um contrato OpenAPI gerado a partir das request specs do RSpec (rswag).
- **API:** PostgreSQL, Devise + devise-jwt, policies do Pundit por recurso, AASM em `Oportunidade`, serializers Alba, Active Storage no S3 e GoodJob para jobs e cron no Postgres, então não há Redis.
- **Deploy:** uma configuração do Kamal com papéis web e de jobs separados atrás de um proxy TLS.

## Decisões-chave
**Dois tipos de acesso, mantidos separados.** Cada usuário tem um papel funcional (em quais módulos trabalha) e uma alçada de aprovação (quais faixas de valor e margem pode aprovar). Regras fixas no código como "só diretores aprovam X" são evitadas. As faixas de alçada ficam em uma tabela `regras_alcada`, então mudar uma faixa não exige deploy.

**Permissões calculadas no backend, em duas camadas.** As permissões gerais vêm uma vez com `/me`. As permissões por registro vêm no JSON de cada registro como `permitted_actions`, calculadas pelo Pundit. Os clientes apenas as leem para decidir o que mostrar; o Pundit as aplica em toda requisição.

**Guardas nas transições do funil.** Cada mudança de etapa no funil AASM verifica antes uma condição de negócio. Por exemplo, uma proposta precisa de um cenário de precificação aprovado, e uma disputa precisa de uma proposta aprovada. Usuários fora da carteira de um negócio recebem 404 em vez de 403.

**Risco externo isolado na última fase.** O roadmap torna o sistema totalmente utilizável com entrada manual de dados antes que qualquer API do governo seja ligada, porque essas fontes foram verificadas manualmente e se mostraram instáveis ou incompletas.

**Construir uma assinatura eletrônica simples internamente.** Uma `Signature` polimórfica armazena um hash SHA-256 gerado no servidor, o signatário, o horário do servidor e a versão do texto de consentimento, com uma página pública de verificação. Seu limite legal (assinatura simples, não qualificada) é mostrado na UI.
