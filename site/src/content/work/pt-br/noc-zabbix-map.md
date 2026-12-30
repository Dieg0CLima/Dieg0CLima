---
title: "Mapa de rede para NOC"
slug: "noc-zabbix-map"
locale: "pt-br"
category: "Dashboards & platforms"
summary: "Um mapa para o NOC, a equipe que monitora a rede de um provedor, ver, num só lugar, por onde passa cada fibra e qual enlace está lotado ou caído."
role: "Desenvolvedor único"
period: "2026-02 – present"
client: "MCD Telecom"
status: "Em produção"
stack: ["Ruby on Rails", "Vue 3", "TypeScript", "PostgreSQL", "Zabbix API", "Action Cable", "IBM Carbon", "Leaflet", "Playwright", "Docker"]
featured: true
order: 3
cover: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
highlights:
  - "O estado de cada cabo de fibra no mapa (tráfego, queda, erros) vem das medições do Zabbix"
  - "Importa a rede que o provedor já tinha desenhada em arquivos KMZ, o formato do Google Earth, com prévia antes de aplicar"
  - "Roda dentro da rede interna do provedor, sem buscar nada na internet"
screens:
  - file: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
    caption: "Editor do mapa: pontos de presença e cabos de fibra de uma rede metropolitana fictícia."
  - file: "../../../assets/work/noc-zabbix-map/03b-site-inspector.webp"
    caption: "Ao clicar num ponto de presença, aparecem os equipamentos dele e se cada um responde na rede agora."
  - file: "../../../assets/work/noc-zabbix-map/02-network-maps.webp"
    caption: "Os mapas de trabalho, com importação de arquivos do Google Earth (KMZ)."
  - file: "../../../assets/work/noc-zabbix-map/04-sites.webp"
    caption: "Cadastro dos locais da rede, que alimenta o mapa."
  - file: "../../../assets/work/noc-zabbix-map/06-devices.webp"
    caption: "Equipamentos de cada local, ligados ao que o Zabbix monitora."
  - file: "../../../assets/work/noc-zabbix-map/07-device-detail.webp"
    caption: "Detalhe do equipamento, com as portas e o monitoramento do Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/08-zabbix-connections.webp"
    caption: "Conexões com o Zabbix, pela API ou direto pelo banco de dados."
  - file: "../../../assets/work/noc-zabbix-map/05-site-detail.webp"
    caption: "Detalhe de um local."
---
## Contexto
O NOC é a equipe que vigia a rede de um provedor de internet. Neste provedor regional, o NOC acompanhava a rede no Zabbix, uma ferramenta de monitoramento que mede tráfego e avisa quando um equipamento cai. Só que o Zabbix não sabe por onde a fibra passa na rua nem qual cabo liga um prédio a outro. Essa parte ficava em outros lugares. Quando um enlace caía ou lotava, ninguém tinha uma tela que respondesse de uma vez: qual é o problema, e onde ele está.

Havia três exigências. O mapa precisava aceitar os desenhos de rede que o provedor já tinha em arquivos KMZ, o formato do Google Earth, usar o mesmo login da empresa e funcionar dentro da rede interna, sem buscar nada na internet.

## O que eu fiz
Construí o sistema inteiro: o servidor em Ruby on Rails e a tela em Vue 3.

- O cadastro da rede: pontos de presença (os prédios ou abrigos com equipamento do provedor), equipamentos, portas e cabos de fibra, todos desenhados num mapa.
- A ligação com o Zabbix: cada cabo é associado às medições do Zabbix que dizem como ele está (tráfego de entrada e saída, porta caída, erros de transmissão). O mapa se atualiza sozinho, sem recarregar a página.
- Os diagramas de fusão, que mostram qual fibra de um cabo está emendada em qual fibra do outro. São editados como rascunho, conferidos, publicados e guardados por versão. Escrevi o desenho desses diagramas do zero.
- A importação dos arquivos do Google Earth, com prévia do que vai mudar antes de aplicar.
- Login pelo Active Directory da empresa, com acesso local de reserva, e três níveis de permissão: administrar, editar e só ver.
- Testes automáticos que abrem o sistema num navegador de verdade e percorrem os fluxos principais.

Junto com o mapa, fiz um serviço de relatórios: ele liga cada cliente do sistema de gestão do provedor às portas que o atendem no Zabbix e gera PDFs de tráfego, de equipamentos e de ataques de negação de serviço (DDoS).

## Decisões
**Ler o Zabbix por dois caminhos.** Cada conexão pode usar a API oficial do Zabbix, ler direto o banco de dados dele, ou os dois. Uma cópia local da lista de equipamentos e medições evita que abrir o mapa sobrecarregue o Zabbix.

**Calcular a saúde do cabo no servidor.** O servidor decide se cada cabo está bem, carregado ou com problema e manda o resultado pronto. A tela só mostra o resultado. Assim a regra fica num lugar só.

**Arquivos do Google Earth passam por um tradutor.** O arquivo do Google Earth é traduzido para um formato próprio antes de entrar no mapa. Se amanhã chegar outro tipo de arquivo, basta um tradutor novo; o resto não muda.

**Fontes e bibliotecas dentro do pacote.** A produção roda numa rede interna, então tudo o que a tela usa, inclusive as fontes, vai junto na instalação. A troca da biblioteca de componentes visuais, do PrimeVue para o IBM Carbon, foi feita em etapas.

## Onde está hoje
Está em uso no NOC da MCD Telecom desde o início de 2026, e os relatórios em PDF também estão em uso lá. O sistema nasceu para atender várias empresas numa mesma instalação e está sendo ajustado para uma instalação por cliente, sem quebrar o modo antigo durante a transição.
