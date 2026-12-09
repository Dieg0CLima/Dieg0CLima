---
title: "RadiusHub"
slug: "radiushub"
locale: "pt-br"
category: "Network & Telecom"
summary: "Controla quem entra na rede de um provedor e quem administra os equipamentos dela, e junta num só lugar os registros que esses equipamentos geram, para a equipe investigar um incidente."
role: "Desenvolvedor full stack"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "Em desenvolvimento"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
featured: false
order: 4
highlights:
  - "Uma mudança de acesso feita no painel vale na hora, sem reconfigurar servidor"
  - "Busca nos registros dos equipamentos, inclusive por endereço IP"
  - "Cada cliente fica isolado dos outros, e esse isolamento é conferido e corrigido em revisões de código repetidas"
screens: []
---
## Contexto
Um provedor de rede precisa controlar dois tipos de acesso. Um é o de assinantes e funcionários que entram na rede por roteadores, switches e pontos de Wi-Fi; o padrão para isso se chama RADIUS. O outro é o de administradores que entram nesses próprios equipamentos para configurá-los, controlado pelo padrão TACACS+. O RadiusHub cuida dos dois. Ele é feito para as equipes de operação de rede (o NOC) e de segurança e atende vários clientes isolados entre si. Além do controle de acesso, junta os registros que os equipamentos emitem, para que a equipe possa investigar o que aconteceu.

## Como foi construído
Trabalhei como desenvolvedor full stack no produto. O servidor é em Ruby on Rails e o painel em Vue 3, e o trabalho incluiu:

- A especificação do produto: os requisitos e as primeiras decisões de arquitetura.
- A ligação com o FreeRADIUS, o servidor de RADIUS, e com o tac_plus-ng, o de TACACS+. Os dois leem usuários, grupos e equipamentos do mesmo banco de dados do painel.
- O caminho dos registros: os equipamentos mandam os registros, que são reunidos num banco próprio para busca (OpenSearch). Os mais antigos saem automaticamente, e há um alerta quando um equipamento para de mandar registro.
- As telas de investigação: busca nos registros, investigação por endereço IP, o resultado de cada tentativa de login e a auditoria do que os administradores fizeram.
- A parte de TACACS+: grupos, usuários e as listas de comandos que cada administrador pode digitar em cada equipamento.
- O endurecimento da segurança dos servidores e das dependências, incluindo a correção de vazamentos de dados entre clientes.
- O dia a dia de quem opera: o padrão visual da empresa, o painel todo em português e um roteiro de primeiros passos.
- O catálogo de fabricantes de equipamentos, que saiu de arquivos de configuração e passou a ser editável numa tela.

## Decisões
**O painel e os servidores de acesso usam o mesmo banco.** O FreeRADIUS e o tac_plus-ng leem direto os dados que o painel grava. Uma mudança feita no painel vale na hora, sem gerar arquivos de configuração de novo.

**Registros de todos os equipamentos num lugar só.** Os registros de rede e de acesso vão para o mesmo banco de busca. A equipe cruza uma sessão de login com o que o equipamento registrou e pode investigar por endereço IP.

**O isolamento entre clientes é conferido de novo.** Como vários clientes dividem a mesma instalação, o código passou por revisões repetidas para garantir que um cliente não veja os dados de outro. Essas revisões acharam vazamentos, que foram corrigidos.

## Onde está hoje
Está em desenvolvimento.
