---
title: "Motor de conformidade para backups de rede"
slug: "network-backup-compliance"
locale: "pt-br"
category: "Network & Telecom"
summary: "Lê os backups de configuração de roteadores, switches e outros equipamentos de rede de nove fabricantes e diz o que está exposto, o que falta proteger e qual firmware está defasado."
role: "Desenvolvedor único"
period: "2026-09 – 2026-09"
client: "FB Consultoria"
status: "Em desenvolvimento"
stack: ["Rust", "axum", "serde", "SQLite (rusqlite)", "Oxidized"]
featured: false
order: 5
highlights:
  - "Entende a configuração de nove fabricantes, entre eles MikroTik, Huawei, Juniper e Cisco"
  - "Dá a cada equipamento uma nota de segurança de 0 a 100, com as linhas da configuração como prova e as senhas ocultadas"
  - "Aponta firmware defasado comparando com os outros equipamentos da frota"
screens: []
---
## Contexto
Provedores de rede guardam cópias da configuração dos seus roteadores, switches, OLTs e firewalls com o Oxidized, uma ferramenta livre de backup. Este serviço é a parte central de um produto de backup: agentes instalados na rede de cada cliente mandam para ele as configurações que coletam, e ele explica o que essas configurações significam para a segurança e a manutenção.

Um backup sozinho só diz que algo mudou. Quem opera a rede quer saber mais. O equipamento está exposto? Por exemplo, com acesso sem criptografia (telnet) ligado, senha de fábrica no SNMP ou gerência aberta para a internet. Falta alguma proteção básica, como regras de bloqueio na borda, relógio sincronizado ou controle de login? O firmware está velho? Cada fabricante escreve a configuração de um jeito, então responder a isso exige um leitor próprio para cada um. Essa análise precisava ficar separada do agente que roda na rede dos clientes.

## O que eu fiz
Escrevi o serviço sozinho, em Rust.

- Leitores de configuração para nove fabricantes (MikroTik, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom e ZTE), todos convertendo para um formato único de equipamento.
- As regras de segurança, para configurações perigosas e para proteções que faltam. As linhas encontradas ficam guardadas como prova, com senhas e segredos ocultados, e cada equipamento recebe uma nota de 0 a 100.
- O inventário de firmware, lido do próprio backup: modelo do equipamento e versão do software.
- Um pacote só com o formato combinado entre o agente e o serviço central, para que nenhum dos dois carregue a lógica do outro.
- O serviço central em si, que recebe uma configuração e devolve a análise, ou avalia uma frota inteira de equipamentos. Só instalações cadastradas, com chave própria, conseguem usá-lo.

## Decisões
**A análise num repositório separado do agente.** A leitura das configurações e as regras de segurança foram para um projeto próprio. Assim, os acessos e segredos do serviço central ficam separados dos do agente, e menos pessoas precisam ver esse código.

**Leitores que só recebem texto e devolvem dados.** Cada leitor não depende de rede nem de banco de dados. Isso deixa os leitores fáceis de testar com configurações de exemplo e permite usá-los nos dois lados, no agente e no serviço central.

**Duas formas de dizer que um firmware está velho.** Uma compara o equipamento com a versão mais nova do mesmo fabricante e da mesma linha na mesma frota; essa comparação nunca fica desatualizada e é fácil de conferir. A outra usa uma lista de versões recomendadas, mantida à mão, que pega o caso em que todos os equipamentos estão na mesma versão antiga. A tela mostra a data de revisão dessa lista, para o analista saber o quanto confiar nela.

**Uma nota só, calculada num lugar só.** Toda a pontuação de segurança fica neste serviço. A decisão veio depois que duas telas, cada uma calculando a nota do mesmo equipamento do seu jeito, mostraram notas diferentes.

## Onde está hoje
Está em desenvolvimento.
