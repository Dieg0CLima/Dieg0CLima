---
title: "Plataforma de emissão de NFS-e"
slug: "nfse-invoicing"
locale: "pt-br"
category: "Business platforms"
summary: "Emite as notas fiscais de serviço de uma empresa a partir dos dados que ela já tem, como o sistema de gestão ou planilhas, e confere cada nota antes de mandar para o sistema fiscal."
role: "Desenvolvedor único"
period: "2026-06 – present"
client: "MCD Telecom"
status: "Em desenvolvimento"
stack: ["Ruby on Rails", "PostgreSQL", "Solid Queue", "Savon (SOAP)", "Nokogiri / XSD validation", "Vue 3", "TypeScript", "Pinia", "Docker", "Caddy"]
featured: true
order: 8
highlights:
  - "Aponta os campos obrigatórios que faltam antes do envio, e não depois da recusa do sistema fiscal"
  - "Fala com o sistema de nota de prefeituras e com o sistema nacional da NFS-e"
  - "O sistema de gestão do provedor pode pedir a nota sozinho, com uma chave de acesso própria e limitada"
screens: []
---
## Contexto
No Brasil, quem vende serviço emite uma nota fiscal de serviço eletrônica, a NFS-e, para cada cobrança. Um provedor de internet, por exemplo, emite uma por mensalidade. A nota vai para o sistema da prefeitura ou para o sistema nacional da NFS-e, e cada um tem o próprio formato e as próprias regras. Esta plataforma fica entre os dados de cobrança da empresa e esses sistemas: o operador configura de onde vêm os dados, confere e manda emitir.

O ponto de partida era um serviço em Ruby on Rails preso a um único sistema de nota municipal. Incluir outra empresa, o sistema nacional ou um tipo novo de nota exigiria mexer em várias partes do código. E havia um problema de rotina: os dados das notas vinham de lugares diferentes (o sistema de gestão do provedor, um banco de dados, planilhas), e um campo obrigatório em branco só aparecia quando o sistema fiscal recusava a nota. Aí já era tarde para o operador corrigir.

## O que eu fiz
Reorganizei o serviço e construí o que faltava, do servidor à tela.

- A emissão, a consulta e o cancelamento de notas em lote, com uma configuração separada para cada empresa atendida: certificado digital, credenciais e regras fiscais.
- A ligação com o Ginfes, sistema de nota usado por várias prefeituras, e com o sistema nacional da NFS-e. Antes do envio, cada nota é conferida contra o formato oficial.
- As automações: o operador escolhe a fonte (consulta ao banco, planilha, lista manual ou o sistema de gestão), diz qual coluna vira qual campo da nota e vê uma prévia antes de emitir. Depois, o lote roda sozinho: busca os dados, confere, envia e consulta o resultado.
- Um conferente que lista, antes do envio, os campos obrigatórios que a configuração não preenche.
- Uma entrada para o sistema de gestão do provedor, o HubSoft, pedir notas sozinho.
- O painel web em Vue 3 e um instalador de um arquivo só, que instala, diagnostica, atualiza, volta versão, faz e restaura backup e desinstala.

## Decisões
**Reorganizar sem reescrever tudo.** O serviço já estava em uso, então optei por não reescrever tudo de uma vez. Primeiro pus o envio antigo dentro da estrutura nova, funcionando como antes. Depois troquei as partes uma a uma, começando pelo envio, pela consulta e pelo cancelamento.

**Um tipo novo de nota não mexe nas integrações.** O sistema primeiro descobre que tipo de documento está emitindo e só então escolhe para qual sistema fiscal ele vai. Na prática, aceitar um tipo novo de nota não obriga a mexer nas ligações com os sistemas fiscais.

**Fontes de dados cadastradas na tela.** O operador escolhe de onde vêm os dados. Banco de dados, planilha e sistema de gestão são cadastrados como fontes, com um teste de conexão. As credenciais ficam criptografadas: são aceitas no cadastro e nunca mais mostradas de volta.

**Uma chave própria para cada integração.** A chave que o sistema de gestão usa vale só para uma empresa e um ambiente. O sistema guarda só uma versão embaralhada da chave, que não dá para desfazer, então nem quem acessa o banco de dados consegue lê-la. A chave tem limite de tentativas erradas e, quando é trocada, a antiga continua valendo por 7 dias para a integração não cair no meio da troca.

## Onde está hoje
Está em desenvolvimento, feito para a MCD Telecom.
