---
title: "OLT System"
slug: "olt-system"
locale: "pt-br"
category: "Dashboards & platforms"
summary: "Produto para provedores de internet ativarem e acompanharem a fibra de cada cliente. Substitui aos poucos a primeira versão, que também fiz."
role: "Desenvolvedor único"
period: "2026-08 – present"
client: "MCD Telecom"
status: "Em produção parcial"
stack: ["Elixir/OTP", "Phoenix", "PostgreSQL", "Oban", "SNMP", "Vue 3", "TypeScript", "IBM Carbon", "Docker"]
featured: false
order: 8
cover: "../../../assets/work/olt-system/06-ont-detail.webp"
highlights:
  - "Toda alteração nos comandos cadastrados passa por uma simulação, que nunca toca uma OLT de produção"
  - "A versão antiga sai função por função, com as duas rodando lado a lado antes de cada virada"
  - "Os comandos de cada marca e modelo de OLT ficam cadastrados no sistema e mudam sem nova versão"
screens:
  - file: "../../../assets/work/olt-system/06-ont-detail.webp"
    caption: "Detalhe da ONT: sinal óptico, distância e tráfego, com o histórico de cada medida. Sem leitura ao vivo da OLT, o campo avisa que não há leitura."
  - file: "../../../assets/work/olt-system/05-topology-map.webp"
    caption: "Mapa da rede de fibra de uma localidade: pontos de presença, caixas de emenda e caixas de atendimento, com os alertas."
  - file: "../../../assets/work/olt-system/02-olts.webp"
    caption: "Lista de OLTs, com equipamentos e endereços fictícios."
  - file: "../../../assets/work/olt-system/03-olt-detail.webp"
    caption: "Detalhe da OLT: total de ONTs, medições e histórico."
  - file: "../../../assets/work/olt-system/04-onts.webp"
    caption: "ONTs ativadas, cada uma com a etapa em que está."
  - file: "../../../assets/work/olt-system/07-ctos.webp"
    caption: "Caixas de atendimento de uma localidade, com as portas livres e ocupadas."
  - file: "../../../assets/work/olt-system/08-ceos.webp"
    caption: "Caixas de emenda ligadas à porta da OLT de onde sai a fibra."
  - file: "../../../assets/work/olt-system/13-alerts.webp"
    caption: "Alertas de rede, com reconhecimento e silenciamento."
  - file: "../../../assets/work/olt-system/14-access-profiles.webp"
    caption: "Perfis de acesso: quem pode ver e fazer o quê."
  - file: "../../../assets/work/olt-system/15-audit.webp"
    caption: "Registro de cada alteração e de quem a fez."
  - file: "../../../assets/work/olt-system/16-branding.webp"
    caption: "Cada instalação usa a marca do provedor."
  - file: "../../../assets/work/olt-system/00-login.webp"
    caption: "Login."
---
## Contexto
Um provedor de internet por fibra liga cada cliente a um equipamento central, a OLT. Na casa do cliente fica a ONT, o aparelho de fibra. Para o cliente navegar, alguém precisa autorizar a ONT na OLT. Depois, a equipe acompanha o sinal, o tráfego e o caminho físico da fibra até a casa. O OLT System é o sistema web para esse trabalho, usado pela equipe que monitora a rede (o NOC) e pelos técnicos de campo. É um produto para vender a provedores, e cada um recebe a própria instalação, com a própria marca. Hoje atende a MCD Telecom.

A primeira versão, que eu mesmo fiz em Ruby on Rails, já estava em uso. Ela funcionava, mas tinha problemas de estrutura: dois jeitos paralelos de representar a mesma coisa, permissões conferidas só em parte do sistema e comandos ao equipamento misturados com gravações no banco de dados. Trocar tudo de uma vez era arriscado: esse código manda comandos para equipamento de verdade, e um erro tira clientes do ar.

## O que eu fiz
Escrevi a nova versão inteira, do servidor à tela. O servidor é em Elixir, uma linguagem pensada para sistemas que fazem muitas coisas ao mesmo tempo e isolam falhas, de modo que o problema de uma OLT não derruba as outras.

- A conversa com as OLTs, por dois caminhos: comandos de terminal (SSH ou Telnet) para configurar, e SNMP, o protocolo padrão de leitura de equipamentos de rede, para medir sinal e tráfego.
- Tarefas automáticas: coleta periódica de medições, conferência entre o que o sistema registra e o que está de fato na OLT, importação das redes virtuais (VLANs) configuradas nela. Todas começam desligadas, e o operador liga, reagenda ou dispara cada uma pela tela.
- Login próprio ou pelo diretório da empresa (LDAP), perfis que limitam cada usuário a uma região ou a um parceiro, e registro de toda ação negada.
- O painel em Vue 3, com as telas de OLT e ONT, o fluxo de autorização, o mapa da rede de fibra, os alertas e a administração de usuários.
- Um instalador de um arquivo só, que também diagnostica a instalação, atualiza, volta versão, faz e restaura backup.

## Decisões
**A troca é feita função por função.** Optei por migrar uma função de cada vez, em vez de virar tudo num dia. Cada função passa por três estados: a versão antiga responde; as duas rodam juntas para comparar os resultados; a nova assume. As leituras, como medições e mapa, migram antes das ações que mudam o equipamento, e a passagem de cada função para a versão nova é feita por uma pessoa, à mão, e fica registrada na configuração.

**Comandos testados antes de chegar ao equipamento.** Os comandos de cada marca e modelo de OLT ficam cadastrados no sistema, e o provedor pode ajustá-los. Por isso, qualquer alteração nesses comandos passa antes por uma simulação. O sistema confere se o comando está bem escrito, mostra como ele fica com os valores preenchidos e, se o provedor tiver uma OLT de laboratório, roda o comando nela. A simulação nunca usa uma OLT de produção, então erros de escrita e de valores aparecem antes de chegar a um cliente.

**Quando uma ativação para no meio.** Ativar uma ONT envolve vários comandos em sequência, e às vezes um deles falha no meio. O sistema registra exatamente quais etapas foram concluídas. Ele só desfaz sozinho quando sabe o que foi aplicado; se não souber, marca a operação para alguém revisar.

**Um código só para todas as marcas de OLT.** A parte que conversa com as OLTs fica separada das regras de negócio. Em vez de um código para cada marca, há um só, e o que muda de uma marca para outra são os comandos cadastrados. Cada conversa com uma OLT também tem o próprio tempo limite: se uma OLT travar, só aquela operação cai, e as outras seguem.

## Onde está hoje
Já está em produção na MCD Telecom na ativação de clientes e no mapeamento das caixas de emenda e de atendimento. O resto segue em desenvolvimento, migrando função por função a partir da primeira versão.
