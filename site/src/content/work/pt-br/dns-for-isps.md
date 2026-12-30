---
title: "DNS gerenciado para provedores"
slug: "dns-for-isps"
locale: "pt-br"
category: "Dashboards & platforms"
summary: "DNS vendido como produto pronto a provedores de internet: cada provedor roda o próprio servidor, e uma central cuida das licenças e das listas de bloqueio de todos eles."
role: "Desenvolvedor único"
period: "2025-11 – 2026-10"
client: "Uma consultoria de redes"
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Knot Resolver", "Knot DNS", "PostgreSQL", "Sidekiq", "Docker"]
featured: false
order: 11
highlights:
  - "Cada instalação prova à central que tem licença válida, e toda decisão de licença fica registrada"
  - "O painel de cada servidor mostra só o que aquele servidor sabe fazer"
  - "Só um pequeno agente, com uma lista fechada de comandos, pode mexer no servidor de DNS"
screens: []
---
## Contexto
O DNS é o catálogo da internet: traduz um nome, como um endereço de site, no número do servidor que responde por ele. Todo provedor de internet precisa de servidores de DNS. Uns respondem às consultas dos próprios assinantes, outros guardam os nomes do próprio provedor.

Uma consultoria de redes vende esse DNS a provedores regionais como um produto pronto. Cada provedor roda um ou mais servidores na própria rede, e a consultoria administra de um lugar só as licenças, as regras dos servidores e as listas de bloqueio de domínios de todos os clientes. Essas listas são aplicadas no próprio DNS, num formato chamado RPZ.

## O que eu fiz
Construí sozinho as duas camadas de gestão: a central, que a consultoria usa, e a local, que roda em cada provedor. Quem responde às consultas de DNS é o Knot, um software livre; o resto é meu:

- A central, em Ruby on Rails: clientes, usuários, licenças, instalações, configurações dos servidores e catálogo de listas de bloqueio, com tarefas automáticas que sincronizam essas listas.
- O licenciamento: quando uma instalação se conecta, a central confere se a licença está ativa, em carência, suspensa, revogada ou vencida, se o limite de instalações foi respeitado e se a máquina é a mesma, por uma comparação com pontuação que tolera pequenas diferenças. Cada decisão fica registrada.
- O painel da central, em Vue 3.
- A API local, em Python, que roda em cada servidor do provedor: primeira instalação, login local, aplicação e conferência da configuração do DNS, listas de bloqueio, métricas e a gestão dos nomes próprios do provedor, inclusive a cópia segura entre servidores e a assinatura digital do DNS (DNSSEC) com troca periódica das chaves.
- O painel local, com um formulário para a configuração do DNS, um editor de texto para quem prefere escrever a configuração, a comparação entre versões e gráficos.
- O agente local, em Go, e um instalador de um arquivo só que instala, diagnostica, atualiza, faz e restaura backup, volta versão e desinstala.

## Decisões
**O servidor de DNS fica atrás de um agente.** A API local nunca mexe no DNS diretamente. Ela pede a um agente pequeno, que só reinicia os serviços e executa comandos de uma lista fechada. Assim, mesmo que a API local tenha uma falha, ela não consegue fazer no servidor nada além de reiniciar os serviços e rodar os comandos da lista.

**Um painel só para servidores em versões diferentes.** Cada servidor informa as funções que tem, e o painel mostra só as telas correspondentes, sem depender de saber qual versão do sistema está instalada em cada provedor.

**Licença presa à máquina, mas com tolerância.** A central compara a máquina com a registrada por pontuação, e não por igualdade exata, então uma pequena diferença não derruba a licença.
