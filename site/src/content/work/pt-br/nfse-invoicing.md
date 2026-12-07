---
title: "Plataforma de emissão de NFS-e"
slug: "nfse-invoicing"
locale: "pt-br"
category: "Business platforms"
summary: "Plataforma multi-tenant que automatiza a emissão de notas fiscais de serviço eletrônicas (NFS-e) a partir de ERP e bancos de dados para os sistemas fiscais municipais e nacional."
role: "Desenvolvedor único"
period: "2026-06 – 2026-11"
client: "MCD Telecom"
status: "Em desenvolvimento"
stack: ["Ruby on Rails", "PostgreSQL", "Solid Queue", "Savon (SOAP)", "Nokogiri / XSD validation", "Vue 3", "TypeScript", "Pinia", "Docker", "Caddy"]
featured: false
order: 8
highlights:
  - "Núcleo Rails hexagonal: domínio, casos de uso e adaptadores, decisões registradas em 16 ADRs"
  - "Roteia pelo tipo de nota e depois pelo provedor: SOAP municipal (Ginfes) e API nacional da NFS-e"
  - "Automações versionadas: fonte, mapeamento, documento canônico, pré-visualização, envio"
  - "API de entrada para o ERP com API keys com escopo, rotacionáveis e com rate limits"
  - "Instalador de arquivo único: TLS via Caddy, backups do Postgres, upgrade e rollback"
screens: []
---
## Contexto
No Brasil, uma empresa que vende serviços, como um provedor de internet que cobra planos mensais, precisa emitir uma nota fiscal de serviço eletrônica (NFS-e) para cada cobrança. A nota vai para um sistema fiscal municipal ou para o sistema nacional da NFS-e, e cada um tem seu próprio protocolo, schema XML e regras. Esta plataforma fica entre os dados de faturamento da empresa e esses sistemas, e permite que os operadores configurem e executem a emissão de notas para um ou mais tenants.

## O problema
O ponto de partida era um serviço Rails em que os controllers chamavam diretamente classes de integração concretas, com um provedor municipal fixo no fluxo (ADR 0001). Adicionar tenants, o sistema nacional e novos tipos de documento teria aumentado o acoplamento. Os dados das notas também ficam em lugares diferentes: um ERP, um banco de dados SQL ou planilhas. A falta de um campo obrigatório só aparecia quando o provedor rejeitava o documento, tarde demais para o operador corrigir o mapeamento (ADR 0013).

## O que construí
- **invoice_service**: uma API Rails para enviar, consultar e cancelar lotes de NFS-e, além da gestão de tenants com uma configuração separada por tenant (provedor, referência do certificado, credenciais, regras fiscais).
- Adaptadores de provedor para um web service SOAP municipal (Ginfes, via Savon) e para o sistema nacional da NFS-e, com tradutores de payload canônico e validação do XML contra schemas XSD versionados.
- Um motor de automação: definições de automação versionadas, perfis de fonte de dados (consulta PostgreSQL, XLSX, CSV, lista manual, ERP), mapeamento de campos para um documento fiscal canônico, uma pré-visualização em dry-run e ciclos de execução rodando como jobs em segundo plano.
- Um verificador de cobertura do mapeamento que lista os campos obrigatórios que o mapeamento não preenche antes de um ciclo ser enviado.
- Uma API de integração de entrada para que o ERP do provedor de internet (HubSoft) possa solicitar notas diretamente, autenticado por API keys de máquina vinculadas a um tenant, uma automação e um ambiente.
- **invoice_front**: uma SPA em Vue 3 + TypeScript para lotes, notas, tenants, fontes de dados, definições e ciclos de automação, perfis de provedor e integrações de entrada.
- **invoice_platform** e **invoice_installer**: stacks Docker Compose para desenvolvimento e produção, e um instalador Bash autocontido com `install`, `doctor`, `upgrade`, `backup`, `restore` e `uninstall`.

## Arquitetura
O backend segue um layout hexagonal: `app/domain` (entidades, policies, portas), `app/use_cases` (autenticação, lotes, notas, tenants, automações, integrações de entrada) e `app/adapters` (fontes de entrada e middleware da API, provedores de saída, documentos, persistência, autenticação). Os controllers Rails ficam onde o Rails espera e atuam como adaptadores de entrada enxutos. Um ciclo de automação roda como uma cadeia de jobs do Solid Queue: materializar os registros da fonte, validá-los, processar cada registro, enviar ao provedor, consultar o status e finalizar.

- Em produção, o Caddy serve o front-end compilado e faz proxy de `/api/*` para o backend Rails no mesmo domínio, então não é preciso CORS.
- O Postgres guarda os bancos de dados principal, de cache e de fila. As imagens são publicadas no GHCR.
- O instalador embute o arquivo compose de produção e suporta TLS via Let's Encrypt ou um modo "edge" em que um proxy externo termina o TLS.

## Decisões-chave
**Fatias hexagonais incrementais.** A primeira porta, o primeiro caso de uso e o primeiro adaptador envolveram o despachante de lotes legado em vez de uma reescrita big-bang (ADR 0001). Registries explícitos depois substituíram o despachante para envio, consulta e cancelamento (ADR 0007, 0008).

**Rotear pelo tipo de documento e depois pelo provedor.** O `note_type` é armazenado nos lotes e nos registros de RPS, e uma camada de documentos resolve o tipo antes do provedor, então novos tipos de documento não exigem reescrever o código dos provedores (ADR 0009, 0010).

**Manter os controllers no Rails.** Mover os controllers para uma pasta de adaptadores teria adicionado custo estrutural com pouco benefício, então a fronteira hexagonal cobre apenas domínio, casos de uso e adaptadores (ADR 0011).

**Perfis genéricos de fonte de dados.** As fontes são `source_type` mais configuração em JSON mais credenciais criptografadas, com um endpoint de pré-visualização que testa a conexão. As credenciais são aceitas na escrita, mas nunca retornadas (ADR 0012).

**Credenciais de máquina com escopo para chamadas de entrada.** As API keys do ERP têm prefixo e são armazenadas em hash, vinculadas a um tenant e um ambiente fixos, rotacionadas com período de carência de 7 dias, gerenciadas (escrita) apenas por administradores da plataforma e limitadas em caso de falhas de autenticação (ADR 0015).
