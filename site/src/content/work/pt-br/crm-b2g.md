---
title: "CRM de vendas B2G"
slug: "crm-b2g"
locale: "pt-br"
category: "Business platforms"
summary: "Sistema de vendas para uma empresa que vende software ao governo, que acompanha cada negócio do primeiro contato à licitação, ao contrato e ao pós-venda, e substitui as planilhas de preço."
role: "Desenvolvedor único"
period: "2026-08 – present"
status: "Em desenvolvimento"
stack: ["Ruby on Rails 8 (API-only)", "PostgreSQL", "Devise + JWT", "Pundit", "AASM", "GoodJob", "rswag / OpenAPI", "Active Storage (S3)", "Kamal"]
featured: false
order: 7
highlights:
  - "Uma venda só avança de etapa quando cumpre a regra da etapa, como ter o preço aprovado antes da proposta"
  - "Os limites de aprovação de cada pessoa ficam em dados editáveis, não no código"
  - "O sistema funciona com dados digitados à mão antes de depender de qualquer portal do governo"
screens: []
---
## Contexto
Esta empresa vende software para órgãos públicos no Brasil, e quem usa o sistema são as próprias equipes dela: vendas, pré-vendas, jurídico, financeiro, técnico e administrativo. Elas acompanham os órgãos e seus contatos, escolhem de quais licitações participar, calculam o preço das propostas, disputam as sessões de lances e cuidam dos contratos que saem delas.

Vender para o governo segue a lei de licitações, não um funil de vendas comum. Um negócio passa por qualificação, pela decisão de disputar ou não, por preço, proposta, sessão de disputa, classificação, adjudicação (quando o órgão declara oficialmente o vencedor e lhe atribui o objeto da licitação) e contrato. Cada etapa tem documentos, prazos e aprovações próprios, e o cálculo de preço era feito em planilhas.

## O que eu fiz
Trabalhei sozinho no projeto, do planejamento ao servidor. Antes de escolher qualquer tecnologia, quebrei a lista de requisitos original em cerca de 160 requisitos pequenos e testáveis.

- O planejamento: requisitos detalhados, modelo de dados, quem pode fazer o quê e aprovar até quanto, um roteiro em fases, critérios de aceite e roteiros passo a passo para pôr o sistema no ar e para voltar à versão anterior se algo der errado.
- O servidor em Ruby on Rails, cobrindo órgãos e contatos, possíveis negócios com uma pontuação que indica quais valem o esforço, oportunidades, cenários de preço, propostas e sessões de disputa com lances.
- As etapas depois da disputa: classificação, acompanhamento da adjudicação (as atas de registro de preços, documentos em que o órgão registra os preços vencedores para compras futuras, e as ordens de compra), contratos e aditivos, e painéis com exportação para planilha e PDF.
- O cálculo de preço: composição de custos, impostos, markup (o acréscimo sobre o custo), cálculo a partir do preço desejado, preço mínimo, aviso de preço abaixo do custo e projeção de reajuste do contrato.
- Segurança no login: bloqueio depois de erros repetidos, limite de tentativas e código de autenticador no celular para quem aprova valores.
- Alertas automáticos de prazo e a busca de dados no PNCP, no Compras.gov.br, no Portal da Transparência e no TCU, as fontes públicas de licitações e contratos. Cada busca fica desligada até alguém ativar.
- A documentação da API, gerada pelos próprios testes, para não ficar desatualizada.

## Decisões
**Separar o que a pessoa faz do quanto ela aprova.** Cada usuário tem uma função (em quais partes do sistema trabalha) e uma alçada (até que valor e margem pode aprovar). Evitei regras fixas no código, como "só diretor aprova". As faixas ficam em dados, e mudar uma faixa não exige versão nova.

**O servidor decide as permissões.** As telas recebem do servidor o que o usuário pode fazer em cada registro e só usam isso para mostrar ou esconder botões. A conferência de verdade acontece no servidor, a cada ação. E quem não faz parte de uma venda nem fica sabendo que ela existe.

**Cada etapa tem sua regra de passagem.** Antes de mudar de etapa, o sistema confere uma condição de negócio. Uma proposta precisa de um preço aprovado, e uma disputa precisa de uma proposta aprovada.

**Os portais do governo entram por último.** O roteiro deixa o sistema inteiro utilizável com dados digitados à mão antes de ligar qualquer portal do governo. Essas fontes foram conferidas manualmente e se mostraram instáveis ou incompletas.

**Assinatura eletrônica própria, com o limite legal à vista.** Cada assinatura guarda um código calculado a partir do conteúdo do documento, que muda se o documento for alterado, quem assinou, a hora do servidor e a versão do texto de consentimento, e qualquer pessoa pode conferir numa página pública. A tela deixa claro o limite legal: é uma assinatura simples, não a qualificada com certificado digital.

## Onde está hoje
Está em desenvolvimento.
