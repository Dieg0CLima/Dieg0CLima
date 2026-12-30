---
title: "ISP Hub"
slug: "isp-hub"
locale: "pt-br"
category: "Management systems"
summary: "Protótipo de uma central que conduz cada novo cliente de um provedor de internet por todas as etapas, da consulta de cobertura à visita do técnico, e registra o que aconteceu em cada uma."
role: "Desenvolvedor único"
period: "2026-03 – 2026-04"
status: "Protótipo"
stack: ["Ruby on Rails 8", "PostgreSQL (JSONB)", "Solid Queue", "Vue 3", "TypeScript", "Vue Flow", "TanStack Table", "Tailwind CSS 4", "VitePress", "Docker"]
featured: false
order: 9
highlights:
  - "Se o mesmo pedido chega duas vezes, o cliente não é cadastrado duas vezes"
  - "Trocar de fornecedor, como o de análise de crédito, é só mudar a configuração, sem nova versão"
  - "Uma recusa, como falta de cobertura, segue por outro caminho em vez de virar erro"
screens: []
---
## Contexto
Para cada cliente novo, um provedor de internet repete a mesma sequência: qualificar o interessado, ver se há cobertura no endereço, analisar o crédito, gerar e assinar o contrato, agendar a instalação e cadastrar o cliente no sistema de gestão. Depois vêm a visita do técnico e as pesquisas de satisfação. O ISP Hub é um protótipo que reúne essas etapas num só lugar, para que um chatbot, a equipe interna ou um parceiro possam disparar o processo e acompanhar em que pé ele está.

Cada etapa depende de um serviço de fora diferente (análise de crédito, assinatura eletrônica, sistema de gestão, mapa de cobertura), e cada provedor pode usar fornecedores diferentes. Sem um jeito comum de executar as etapas, uma nova tentativa pode cadastrar o cliente duas vezes, fica difícil saber onde um processo travou e trocar de fornecedor exige mexer no código e publicar uma versão nova.

## O que eu fiz
Construí o protótipo sozinho: o servidor em Ruby on Rails, o painel em Vue 3 e a documentação.

- Um motor que executa as sequências, como "cadastro completo", "análise de crédito" ou "chegada do técnico", na hora ou em segundo plano.
- A nova tentativa de um processo que falhou: ela retoma da primeira etapa que não terminou, sem repetir as que já deram certo.
- O acompanhamento da instalação: chegada e saída do técnico, confirmação do cliente, um botão de pânico para o cliente pedir ajuda durante a visita, uma nota de avaliação do técnico calculada pelo cumprimento do prazo combinado, fotos, teste de velocidade, avaliação do cliente e uma sequência de pesquisas de satisfação agendadas.
- Avisos automáticos para outros sistemas quando um processo avança. Cada aviso vai assinado com uma chave combinada entre os dois sistemas, para que quem recebe saiba que ele veio mesmo do Hub.
- Sequências de etapas que cada provedor pode montar do seu jeito, a partir de uma lista de etapas conhecidas.
- O painel, com o desenho de cada sequência em forma de diagrama.
- Um modo de simulação e um motor de conversa por chat, para demonstrar o atendimento de um cliente novo do começo ao fim.
- Um site de documentação em português, com as decisões de arquitetura e a referência da API. Quando o código muda, um processo automático escreve uma proposta de atualização da documentação, que fica esperando revisão antes de entrar.

## Decisões
**Um sistema só, dividido em partes.** Optei por um único sistema organizado em partes separadas, em vez de vários serviços independentes. Nesse estágio, vários serviços sairiam caros demais para manter.

**O mesmo pedido não cria dois cadastros.** Cada pedido carrega uma identificação. Se ele chega de novo, o Hub devolve o processo que já existe, e o banco de dados barra a duplicata mesmo quando os dois pedidos chegam ao mesmo tempo.

**Quando uma etapa diz não.** Quando uma etapa recusa, por exemplo porque não há cobertura no endereço, o processo segue por outro caminho, como colocar o endereço numa lista de espera, e termina normalmente.

**Fornecedor escolhido na configuração.** Qual serviço de crédito, de assinatura ou de sistema de gestão cada provedor usa fica gravado no banco de dados. Trocar de fornecedor é mudar a configuração, sem publicar uma versão nova.

**A simulação usa o caminho de verdade.** A demonstração percorre o mesmo caminho do uso real e só troca os serviços de fora por simuladores. Assim ela gera as mesmas etapas, os mesmos eventos e o mesmo registro que um processo real.

## Onde está hoje
É um protótipo. A maior parte das ligações com serviços de fora ainda é simulada; a qualificação de clientes já consegue ler planilhas CSV ou XLSX.
