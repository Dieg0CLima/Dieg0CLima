---
title: "Motor de conformidade para backups de rede"
slug: "network-backup-compliance"
locale: "pt-br"
category: "Network & Telecom"
summary: "Um serviço em Rust que faz o parsing de backups de configuração de dispositivos de rede de nove fabricantes e retorna conformidade de segurança e status de firmware a agentes locais."
role: "Desenvolvedor único"
period: "2026-09 – 2026-09"
client: "FB Consultoria"
status: "Em desenvolvimento"
stack: ["Rust", "axum", "serde", "SQLite (rusqlite)", "Oxidized"]
featured: false
order: 5
highlights:
  - "Parsers de configuração para nove fabricantes: MikroTik, Huawei, Juniper, Cisco, A10 e outros"
  - "Varredura de conformidade para configurações inseguras e proteções ausentes, com nota de 0 a 100"
  - "Inventário de firmware lido do próprio backup, comparado com o restante da frota"
  - "Autenticação por token por instalação, com tokens em hash e comparação em tempo constante"
screens: []
---
## Contexto
Provedores de rede fazem backup da configuração em execução de seus roteadores, switches, OLTs e firewalls com o Oxidized. Este serviço é a parte central de um produto de backup: agentes nas instalações dos clientes enviam a ele as configurações que coletam, e ele explica o que essas configurações significam para segurança e manutenção.

## O problema
Um backup bruto de configuração só diz que algo mudou. Os operadores também querem saber se um dispositivo está exposto (telnet ativo, community SNMP padrão, gerência acessível pela WAN), se lhe faltam proteções básicas (sem regra de drop na borda, sem NTP, sem AAA) e se o firmware está defasado. Cada fabricante escreve sua configuração de um jeito, então essa análise precisa de um parser de verdade para cada um. Essa lógica é a parte mais valiosa do produto, por isso precisava ficar separada do agente que roda nas instalações dos clientes.

## O que construí
- **`fb-backup-parse-intel`:** funções puras sobre o texto da configuração, com parsers para MikroTik RouterOS, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom e ZTE, todos mapeados para um único modelo `Device`.
- **Motor de conformidade:** regras para configurações inseguras e para proteções ausentes. As linhas encontradas são guardadas como evidência, com senhas, segredos e communities SNMP ocultados, e cada dispositivo recebe uma nota de 0 a 100.
- **Inventário de firmware:** lê o modelo de hardware e a versão de software a partir do backup. Um dispositivo conta como desatualizado em relação à versão mais nova do mesmo fabricante e da mesma linha de release na frota, ou em relação a uma baseline curada que mostra sua data de revisão.
- **`fb-backup-contract`:** um crate só de tipos compartilhado pelo agente e pela central, para que nenhum dos lados carregue a lógica do outro.
- **`fb-backup-central-api` (axum):** `POST /v1/analyze`, `POST /v1/assess-fleet` e um health check, protegidos por headers de ID de instalação e token. As instalações são registradas em SQLite por meio de uma CLI administrativa.

## Arquitetura
É um workspace Cargo com três crates. O crate de parsers não tem dependências de rede, git ou banco de dados, então o agente local ainda pode usá-lo como dependência git. O serviço HTTP é stateless, exceto pela tabela de instalações. A classificação de mudanças (o que mudou em um diff) voltou para o motor local, e a central cuida da análise da configuração completa e da avaliação de firmware no nível da frota.

## Decisões-chave
**Separar a análise do repositório do agente.** O parsing e a conformidade viraram um repositório próprio, para que os segredos de deploy e os acessos do serviço central fiquem separados dos do agente, e menos pessoas precisem ver o código de parsing.

**Parsers como funções puras.** Receber texto e devolver um `Device` mantém os parsers fáceis de testar com configurações de exemplo e reutilizáveis dos dois lados da separação.

**Duas definições de "firmware desatualizado".** Comparar com a própria frota nunca fica obsoleto e é fácil de conferir. Uma baseline curada pega o caso em que todos os dispositivos estão na mesma versão antiga, e a UI mostra a data de revisão da baseline para que os analistas saibam o quanto confiar nela.

**Um único motor de conformidade.** Toda a pontuação de postura fica neste motor, depois que duas telas pontuando o mesmo dispositivo separadamente mostraram notas contraditórias.
