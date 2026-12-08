// Interface and home copy in the three languages. English is the source (design brief);
// pt-BR and es are translations of it: same facts, nothing added.
import type { Locale } from './config';

type Tone = 'primary' | 'link' | 'accent' | 'ok';

const en = {
  meta: {
    homeTitle: 'Diego Costa Lima · Full Stack Developer, Network & Telecom Software',
    homeDescription:
      'I build software that runs internet service providers: from SNMP on the OLT to the screen in the NOC. Case studies in Elixir, Ruby, TypeScript and Vue.',
    workTitle: 'Work · Diego Costa Lima',
    workDescription: (n: number) =>
      `${n} case studies across ISP software, business platforms, websites and side projects, with architecture, decisions and screens.`,
    caseTitle: (t: string) => `${t} · Diego Costa Lima`,
    notFoundTitle: 'Page not found · Diego Costa Lima',
    notFoundDescription: 'This page is not on the network.',
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main',
    mainNavMobile: 'Main (mobile)',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    breadcrumb: 'Breadcrumb',
    categories: 'Categories',
    stack: 'Stack',
    focusAreas: 'Focus areas',
    status: 'Status',
    moreCases: 'More case studies',
    screenshots: (t: string) => `${t} screenshots`,
    openShot: (i: number, n: number, c: string) => `Open screenshot ${i} of ${n}: ${c}`,
    goToShot: (i: number, c: string) => `Screenshot ${i}: ${c}`,
    thumbs: 'All screenshots',
    filter: 'Filter by category',
    close: 'Close',
    prevShot: 'Previous screenshot',
    nextShot: 'Next screenshot',
    avatarAlt: 'Painted purple penguin typing at a retro computer',
  },
  nav: { work: 'Work', about: 'About', stack: 'Stack', contact: 'Contact' },
  categories: {
    'Network & Telecom': 'Network & Telecom',
    'Business platforms': 'Business platforms',
    Websites: 'Websites',
    'Side projects': 'Side projects',
  } as Record<string, string>,
  hero: {
    tagline: 'Full Stack Developer · Network & Telecom Software',
    lead: 'I build software that runs internet service providers: from SNMP on the OLT to the screen in the NOC.',
    meta: 'Elixir · Ruby · TypeScript · Vue | Brasília, DF, Brazil',
    cta: 'See my work',
  },
  selected: {
    title: 'Selected work',
    lead: 'Six case studies, from the fiber to the browser.',
    all: (n: number) => `All case studies (${n})`,
  },
  about: {
    title: 'About',
    bullets: [
      'I build software for ISPs: GPON provisioning, OLT/ONT telemetry, fiber topology maps, DNS and RADIUS, all integrated with Zabbix.',
      'I work across the stack: Ruby on Rails APIs, Elixir/OTP services, Python microservices and Vue 3 / React frontends in TypeScript.',
      'I ship things people can install: Docker images on GHCR, one-command production installers and CI on GitHub Actions.',
      "I care about honest data: if a value doesn't exist, the screen says so instead of making up a number.",
      'In my spare time I build Questbound, an offline-first virtual tabletop for RPGs in Rust + Tauri + Vue.',
    ],
    education: 'Technologist degree in Systems Analysis and Development (ADS)',
    focus: [
      ['Network & Telecom', 'GPON/OLT provisioning over SNMP, Zabbix integration, DNS (Knot, BIND, RPZ) and FreeRADIUS'],
      ['Backend', 'Ruby on Rails APIs, Elixir/OTP services with Oban, FastAPI/Flask microservices, PostgreSQL'],
      ['Frontend', 'Vue 3 + TypeScript, Nuxt, React, Astro and design systems (IBM Carbon)'],
      ['Delivery', 'Docker, one-command production installers, GHCR images and GitHub Actions'],
    ] as [string, string][],
  },
  pipeline: {
    title: 'From the OLT to the NOC',
    lead: "The path most of my work lives on: from the fiber to the operator's screen.",
    steps: [
      { n: '01', stage: 'SOURCE', title: 'OLT / ONT', detail: 'GPON · SNMP' },
      { n: '02', stage: 'COLLECT', title: 'Elixir/OTP + Oban', detail: 'provisioning · telemetry' },
      { n: '03', stage: 'MONITOR', title: 'Zabbix', detail: 'live status · traffic' },
      { n: '04', stage: 'SERVE', title: 'Rails', detail: 'APIs · multi-tenant' },
      { n: '05', stage: 'OPERATE', title: 'NOC map', detail: 'Vue 3 + TypeScript' },
    ],
  },
  principles: {
    title: 'Principles',
    lead: 'How I work.',
    window: 'principles',
    command: 'cat principles.txt',
    lines: [
      'Never fabricate data: an honest empty state beats a fake number.',
      'Scalable by default: pagination, queues and indexes from day one.',
      'Architecture decisions become ADRs, not hallway memory.',
      'Validate against real equipment, not just a green test.',
    ],
  },
  stack: {
    title: 'Tech stack',
    rows: { languages: 'Languages', frameworks: 'Frameworks', data: 'Data & infra', network: 'Network' },
  },
  contact: {
    title: 'Contact',
    lead: 'GitHub is the one channel. Most of my work is in private repositories, described in the case studies.',
    publicRepo: 'PUBLIC REPOSITORY',
    /** one line of context under each public repository card, keyed by repository name */
    repoContext: {
      olt_installer: 'OLT System installer',
      'zabbix-map-api': 'NOC Network Map API',
    } as Record<string, string>,
  },
  footer: {
    quote: 'If the ONT is online and the tests are green, the coffee is well deserved.',
    lights: ['ONT online', 'tests passing', 'coffee deserved'],
    place: 'Diego Costa Lima · Brasília, DF, Brazil',
  },
  work: {
    home: 'Home',
    title: 'Work',
    lead: (n: number) =>
      `${n} case studies across ISP software, business platforms, websites and side projects. Screens are captured locally with fictitious data.`,
    count: (n: number) => `${n} case ${n === 1 ? 'study' : 'studies'}`,
    all: 'All',
    /** announced to screen readers when the /work/ filter changes; no category = all */
    showing: (n: number, category?: string) =>
      category ? `Showing ${n} case ${n === 1 ? 'study' : 'studies'} in ${category}` : `Showing all ${n} case studies`,
  },
  case: {
    facts: { role: 'Role', period: 'Period', client: 'Client', status: 'Status', live: 'Live' },
    highlights: 'Highlights',
    screens: 'Screens',
    fictitious: 'Captured locally with fictitious data.',
    lightboxHint: 'Esc closes · ← → navigate · Captured locally with fictitious data',
    onThisPage: 'On this page',
    prev: '← Previous',
    next: 'Next →',
  },
  notFound: {
    prompt: '$ ping /this-page',
    title: 'ONT not found.',
    lead: 'This page is not on the network. Honest empty state: nothing here, and nothing made up to fill the space.',
    home: 'Back to home',
    work: 'Browse the work',
  },
};

export type Dict = typeof en;

const ptBr: Dict = {
  meta: {
    homeTitle: 'Diego Costa Lima · Desenvolvedor Full Stack, Software para Redes e Telecom',
    homeDescription:
      'Construo software que faz provedores de internet funcionarem: do SNMP na OLT até a tela do NOC. Estudos de caso em Elixir, Ruby, TypeScript e Vue.',
    workTitle: 'Trabalhos · Diego Costa Lima',
    workDescription: (n) =>
      `${n} estudos de caso entre software para provedores, plataformas de negócio, sites e projetos pessoais, com arquitetura, decisões e telas.`,
    caseTitle: (t) => `${t} · Diego Costa Lima`,
    notFoundTitle: 'Página não encontrada · Diego Costa Lima',
    notFoundDescription: 'Esta página não está na rede.',
  },
  a11y: {
    skip: 'Pular para o conteúdo',
    mainNav: 'Principal',
    mainNavMobile: 'Principal (celular)',
    toLight: 'Mudar para o tema claro',
    toDark: 'Mudar para o tema escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
    breadcrumb: 'Trilha de navegação',
    categories: 'Categorias',
    stack: 'Stack',
    focusAreas: 'Áreas de atuação',
    status: 'Status',
    moreCases: 'Mais estudos de caso',
    screenshots: (t) => `Telas de ${t}`,
    openShot: (i, n, c) => `Abrir captura ${i} de ${n}: ${c}`,
    goToShot: (i, c) => `Captura ${i}: ${c}`,
    thumbs: 'Todas as capturas',
    filter: 'Filtrar por categoria',
    close: 'Fechar',
    prevShot: 'Captura anterior',
    nextShot: 'Próxima captura',
    avatarAlt: 'Pinguim roxo pintado digitando em um computador retrô',
  },
  nav: { work: 'Trabalhos', about: 'Sobre', stack: 'Stack', contact: 'Contato' },
  categories: {
    'Network & Telecom': 'Redes e Telecom',
    'Business platforms': 'Plataformas de negócio',
    Websites: 'Sites',
    'Side projects': 'Projetos pessoais',
  },
  hero: {
    tagline: 'Desenvolvedor Full Stack · Software para Redes e Telecom',
    lead: 'Construo software que faz provedores de internet funcionarem: do SNMP na OLT até a tela do NOC.',
    meta: 'Elixir · Ruby · TypeScript · Vue | Brasília, DF, Brasil',
    cta: 'Ver meus trabalhos',
  },
  selected: {
    title: 'Trabalhos selecionados',
    lead: 'Seis estudos de caso, da fibra ao navegador.',
    all: (n) => `Todos os estudos de caso (${n})`,
  },
  about: {
    title: 'Sobre',
    bullets: [
      'Construo software para provedores de internet: provisionamento GPON, telemetria de OLT/ONT, mapas de topologia de fibra, DNS e RADIUS, tudo integrado ao Zabbix.',
      'Trabalho em toda a stack: APIs em Ruby on Rails, serviços em Elixir/OTP, microsserviços em Python e frontends em Vue 3 / React com TypeScript.',
      'Entrego coisas que dá para instalar: imagens Docker no GHCR, instaladores de produção com um só comando e CI no GitHub Actions.',
      'Me importo com dados honestos: se um valor não existe, a tela diz isso em vez de inventar um número.',
      'No tempo livre, construo o Questbound, uma mesa virtual offline-first para RPG em Rust + Tauri + Vue.',
    ],
    education: 'Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)',
    focus: [
      ['Redes e Telecom', 'Provisionamento GPON/OLT via SNMP, integração com Zabbix, DNS (Knot, BIND, RPZ) e FreeRADIUS'],
      ['Backend', 'APIs em Ruby on Rails, serviços Elixir/OTP com Oban, microsserviços FastAPI/Flask, PostgreSQL'],
      ['Frontend', 'Vue 3 + TypeScript, Nuxt, React, Astro e design systems (IBM Carbon)'],
      ['Entrega', 'Docker, instaladores de produção com um só comando, imagens no GHCR e GitHub Actions'],
    ],
  },
  pipeline: {
    title: 'Da OLT ao NOC',
    lead: 'O caminho onde vive a maior parte do meu trabalho: da fibra até a tela do operador.',
    steps: [
      { n: '01', stage: 'ORIGEM', title: 'OLT / ONT', detail: 'GPON · SNMP' },
      { n: '02', stage: 'COLETA', title: 'Elixir/OTP + Oban', detail: 'provisionamento · telemetria' },
      { n: '03', stage: 'MONITORA', title: 'Zabbix', detail: 'status ao vivo · tráfego' },
      { n: '04', stage: 'SERVE', title: 'Rails', detail: 'APIs · multi-tenant' },
      { n: '05', stage: 'OPERA', title: 'Mapa do NOC', detail: 'Vue 3 + TypeScript' },
    ],
  },
  principles: {
    title: 'Princípios',
    lead: 'Como eu trabalho.',
    window: 'princípios',
    command: 'cat principios.txt',
    lines: [
      'Nunca inventar dados: um estado vazio honesto vale mais que um número falso.',
      'Escalável por padrão: paginação, filas e índices desde o primeiro dia.',
      'Decisões de arquitetura viram ADRs, não memória de corredor.',
      'Validar contra equipamento real, não só um teste verde.',
    ],
  },
  stack: {
    title: 'Stack técnica',
    rows: { languages: 'Linguagens', frameworks: 'Frameworks', data: 'Dados e infra', network: 'Redes' },
  },
  contact: {
    title: 'Contato',
    lead: 'O GitHub é o único canal. A maior parte do meu trabalho está em repositórios privados, descritos nos estudos de caso.',
    publicRepo: 'REPOSITÓRIO PÚBLICO',
    repoContext: {
      olt_installer: 'Instalador do OLT System',
      'zabbix-map-api': 'API do Mapa de rede para NOC',
    },
  },
  footer: {
    quote: 'Se a ONT está online e os testes estão verdes, o café está mais que merecido.',
    lights: ['ONT online', 'testes passando', 'café merecido'],
    place: 'Diego Costa Lima · Brasília, DF, Brasil',
  },
  work: {
    home: 'Início',
    title: 'Trabalhos',
    lead: (n) =>
      `${n} estudos de caso entre software para provedores, plataformas de negócio, sites e projetos pessoais. As telas foram capturadas localmente com dados fictícios.`,
    count: (n) => `${n} ${n === 1 ? 'estudo de caso' : 'estudos de caso'}`,
    all: 'Todos',
    showing: (n, category) =>
      category ? `Mostrando ${n} ${n === 1 ? 'estudo de caso' : 'estudos de caso'} em ${category}` : `Mostrando todos os ${n} estudos de caso`,
  },
  case: {
    facts: { role: 'Papel', period: 'Período', client: 'Cliente', status: 'Status', live: 'No ar' },
    highlights: 'Destaques',
    screens: 'Telas',
    fictitious: 'Capturadas localmente com dados fictícios.',
    lightboxHint: 'Esc fecha · ← → navegam · Capturadas localmente com dados fictícios',
    onThisPage: 'Nesta página',
    prev: '← Anterior',
    next: 'Próximo →',
  },
  notFound: {
    prompt: '$ ping /esta-pagina',
    title: 'ONT não encontrada.',
    lead: 'Esta página não está na rede. Estado vazio honesto: nada aqui, e nada inventado para preencher o espaço.',
    home: 'Voltar ao início',
    work: 'Ver os trabalhos',
  },
};

const es: Dict = {
  meta: {
    homeTitle: 'Diego Costa Lima · Desarrollador Full Stack, Software para Redes y Telecom',
    homeDescription:
      'Construyo software que hace funcionar a proveedores de internet: desde el SNMP en la OLT hasta la pantalla del NOC. Casos de estudio en Elixir, Ruby, TypeScript y Vue.',
    workTitle: 'Trabajos · Diego Costa Lima',
    workDescription: (n) =>
      `${n} casos de estudio de software para proveedores, plataformas de negocio, sitios web y proyectos personales, con arquitectura, decisiones y pantallas.`,
    caseTitle: (t) => `${t} · Diego Costa Lima`,
    notFoundTitle: 'Página no encontrada · Diego Costa Lima',
    notFoundDescription: 'Esta página no está en la red.',
  },
  a11y: {
    skip: 'Saltar al contenido',
    mainNav: 'Principal',
    mainNavMobile: 'Principal (móvil)',
    toLight: 'Cambiar al tema claro',
    toDark: 'Cambiar al tema oscuro',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    breadcrumb: 'Ruta de navegación',
    categories: 'Categorías',
    stack: 'Stack',
    focusAreas: 'Áreas de enfoque',
    status: 'Estado',
    moreCases: 'Más casos de estudio',
    screenshots: (t) => `Pantallas de ${t}`,
    openShot: (i, n, c) => `Abrir captura ${i} de ${n}: ${c}`,
    goToShot: (i, c) => `Captura ${i}: ${c}`,
    thumbs: 'Todas las capturas',
    filter: 'Filtrar por categoría',
    close: 'Cerrar',
    prevShot: 'Captura anterior',
    nextShot: 'Captura siguiente',
    avatarAlt: 'Pingüino morado pintado escribiendo en una computadora retro',
  },
  nav: { work: 'Trabajos', about: 'Sobre mí', stack: 'Stack', contact: 'Contacto' },
  categories: {
    'Network & Telecom': 'Redes y Telecom',
    'Business platforms': 'Plataformas de negocio',
    Websites: 'Sitios web',
    'Side projects': 'Proyectos personales',
  },
  hero: {
    tagline: 'Desarrollador Full Stack · Software para Redes y Telecom',
    lead: 'Construyo software que hace funcionar a proveedores de internet: desde el SNMP en la OLT hasta la pantalla del NOC.',
    meta: 'Elixir · Ruby · TypeScript · Vue | Brasília, DF, Brasil',
    cta: 'Ver mis trabajos',
  },
  selected: {
    title: 'Trabajos destacados',
    lead: 'Seis casos de estudio, de la fibra al navegador.',
    all: (n) => `Todos los casos de estudio (${n})`,
  },
  about: {
    title: 'Sobre mí',
    bullets: [
      'Construyo software para proveedores de internet: aprovisionamiento GPON, telemetría de OLT/ONT, mapas de topología de fibra, DNS y RADIUS, todo integrado con Zabbix.',
      'Trabajo en todo el stack: APIs en Ruby on Rails, servicios en Elixir/OTP, microservicios en Python y frontends en Vue 3 / React con TypeScript.',
      'Entrego cosas que se pueden instalar: imágenes Docker en GHCR, instaladores de producción con un solo comando y CI en GitHub Actions.',
      'Me importan los datos honestos: si un valor no existe, la pantalla lo dice en lugar de inventar un número.',
      'En mi tiempo libre construyo Questbound, una mesa virtual offline-first para juegos de rol en Rust + Tauri + Vue.',
    ],
    education: 'Tecnólogo en Análisis y Desarrollo de Sistemas (ADS)',
    focus: [
      ['Redes y Telecom', 'Aprovisionamiento GPON/OLT vía SNMP, integración con Zabbix, DNS (Knot, BIND, RPZ) y FreeRADIUS'],
      ['Backend', 'APIs en Ruby on Rails, servicios Elixir/OTP con Oban, microservicios FastAPI/Flask, PostgreSQL'],
      ['Frontend', 'Vue 3 + TypeScript, Nuxt, React, Astro y design systems (IBM Carbon)'],
      ['Entrega', 'Docker, instaladores de producción con un solo comando, imágenes en GHCR y GitHub Actions'],
    ],
  },
  pipeline: {
    title: 'De la OLT al NOC',
    lead: 'El camino donde vive la mayor parte de mi trabajo: de la fibra a la pantalla del operador.',
    steps: [
      { n: '01', stage: 'ORIGEN', title: 'OLT / ONT', detail: 'GPON · SNMP' },
      { n: '02', stage: 'RECOLECTA', title: 'Elixir/OTP + Oban', detail: 'aprovisionamiento · telemetría' },
      { n: '03', stage: 'MONITOREA', title: 'Zabbix', detail: 'estado en vivo · tráfico' },
      { n: '04', stage: 'SIRVE', title: 'Rails', detail: 'APIs · multi-tenant' },
      { n: '05', stage: 'OPERA', title: 'Mapa del NOC', detail: 'Vue 3 + TypeScript' },
    ],
  },
  principles: {
    title: 'Principios',
    lead: 'Cómo trabajo.',
    window: 'principios',
    command: 'cat principios.txt',
    lines: [
      'Nunca inventar datos: un estado vacío honesto vale más que un número falso.',
      'Escalable por defecto: paginación, colas e índices desde el primer día.',
      'Las decisiones de arquitectura se vuelven ADRs, no memoria de pasillo.',
      'Validar contra equipos reales, no solo con una prueba en verde.',
    ],
  },
  stack: {
    title: 'Stack técnico',
    rows: { languages: 'Lenguajes', frameworks: 'Frameworks', data: 'Datos e infra', network: 'Redes' },
  },
  contact: {
    title: 'Contacto',
    lead: 'GitHub es el único canal. La mayor parte de mi trabajo está en repositorios privados, descritos en los casos de estudio.',
    publicRepo: 'REPOSITORIO PÚBLICO',
    repoContext: {
      olt_installer: 'Instalador de OLT System',
      'zabbix-map-api': 'API del Mapa de red para NOC',
    },
  },
  footer: {
    quote: 'Si la ONT está en línea y las pruebas están en verde, el café está bien merecido.',
    lights: ['ONT en línea', 'pruebas pasando', 'café merecido'],
    place: 'Diego Costa Lima · Brasília, DF, Brasil',
  },
  work: {
    home: 'Inicio',
    title: 'Trabajos',
    lead: (n) =>
      `${n} casos de estudio de software para proveedores, plataformas de negocio, sitios web y proyectos personales. Las pantallas se capturaron localmente con datos ficticios.`,
    count: (n) => `${n} ${n === 1 ? 'caso de estudio' : 'casos de estudio'}`,
    all: 'Todos',
    showing: (n, category) =>
      category ? `Mostrando ${n} ${n === 1 ? 'caso de estudio' : 'casos de estudio'} en ${category}` : `Mostrando los ${n} casos de estudio`,
  },
  case: {
    facts: { role: 'Rol', period: 'Período', client: 'Cliente', status: 'Estado', live: 'En línea' },
    highlights: 'Destacados',
    screens: 'Pantallas',
    fictitious: 'Capturadas localmente con datos ficticios.',
    lightboxHint: 'Esc cierra · ← → navegan · Capturadas localmente con datos ficticios',
    onThisPage: 'En esta página',
    prev: '← Anterior',
    next: 'Siguiente →',
  },
  notFound: {
    prompt: '$ ping /esta-pagina',
    title: 'ONT no encontrada.',
    lead: 'Esta página no está en la red. Estado vacío honesto: nada aquí, y nada inventado para llenar el espacio.',
    home: 'Volver al inicio',
    work: 'Ver los trabajos',
  },
};

const dicts: Record<Locale, Dict> = { 'pt-br': ptBr, en, es };
export const t = (locale: Locale): Dict => dicts[locale];

/** stack rows on the home page: items are technology names, the same in every language */
export const STACK_ROWS: { key: keyof Dict['stack']['rows']; tone: Tone; items: readonly string[] }[] = [
  { key: 'languages', tone: 'primary', items: ['Ruby', 'Elixir', 'TypeScript', 'JavaScript', 'Python', 'Rust', 'Shell'] },
  { key: 'frameworks', tone: 'link', items: ['Ruby on Rails', 'Phoenix', 'FastAPI', 'Flask', 'Fastify', 'Vue.js', 'Nuxt', 'React', 'Astro', 'Vite', 'Tailwind CSS', 'IBM Carbon', 'Leaflet', 'Tauri', 'Godot', 'OpenCV'] },
  { key: 'data', tone: 'accent', items: ['PostgreSQL', 'Redis', 'Sidekiq', 'Oban', 'Docker', 'Nginx', 'Caddy', 'GitHub Actions'] },
  { key: 'network', tone: 'ok', items: ['GPON', 'OLT/ONT', 'SNMP', 'Zabbix', 'Knot DNS', 'Knot Resolver', 'BIND', 'RPZ', 'FreeRADIUS'] },
];
