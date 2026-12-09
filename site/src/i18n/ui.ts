// Interface and home copy in the three languages. English is the source (design brief);
// pt-BR and es are translations of it: same facts, nothing added.
import type { Locale } from './config';

const en = {
  meta: {
    homeTitle: 'Diego Costa Lima · Full Stack Developer, software for ISPs',
    homeDescription:
      'Full stack developer: web platforms, business systems and websites in Ruby, Elixir, TypeScript and Vue, specializing in software for internet service providers.',
    workTitle: 'Work · Diego Costa Lima',
    workDescription: (n: number) =>
      `${n} case studies across business platforms, websites, ISP software and side projects, with architecture, decisions and screens.`,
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
    tagline: 'Full Stack Developer · Specialist in software for ISPs',
    lead: "I build web platforms, business systems and websites, from Ruby on Rails and Elixir APIs to Vue 3 and TypeScript interfaces. My specialty is software for internet service providers: systems that switch on and monitor every customer's fiber and show the network on a map to the team that looks after it.",
    meta: 'Elixir · Ruby · TypeScript · Vue | Brasília, DF, Brazil',
    cta: 'See my work',
  },
  selected: {
    title: 'Selected work',
    lead: (n: number) => `${n} case ${n === 1 ? 'study' : 'studies'} picked from the areas I work in.`,
    all: (n: number) => `All case studies (${n})`,
  },
  about: {
    title: 'About',
    bullets: [
      'I build everything from APIs and internal dashboards to public websites: platforms that serve several companies from one installation, NFS-e invoice issuing, a B2G sales CRM and websites for local businesses.',
      'I work across the stack: Ruby on Rails APIs, Elixir/OTP services, Python microservices and Vue 3 / React frontends in TypeScript.',
      'My specialty is software for ISPs: GPON provisioning and OLT/ONT telemetry, fiber plant topology, a NOC network map integrated with Zabbix, DNS and RADIUS.',
      'I integrate with systems that are hard to talk to: network equipment over SNMP and SSH, Zabbix, the municipal and national NFS-e systems and public procurement APIs.',
      'I ship things people can install: Docker images on GHCR, one-command production installers and CI on GitHub Actions.',
      'In my spare time I build Questbound, an offline-first virtual tabletop for RPGs in Rust + Tauri + Vue.',
    ],
    education: 'Technologist degree in Systems Analysis and Development (ADS)',
    // 'Sobre mim' paragraphs; empty = the home keeps the bullets (all three locales must be filled)
    body: [] as string[],
    focus: [
      ['Network & Telecom', 'GPON/OLT provisioning over SNMP, Zabbix integration, DNS (Knot, BIND, RPZ) and FreeRADIUS'],
      ['Backend', 'Ruby on Rails APIs, Elixir/OTP services with Oban, FastAPI/Flask microservices, PostgreSQL'],
      ['Frontend', 'Vue 3 + TypeScript, Nuxt, React, Astro and design systems (IBM Carbon)'],
      ['Websites & product', 'Nuxt and Astro sites with Tailwind, accessibility tests with axe and Playwright, and conversion through WhatsApp'],
      ['Delivery', 'Docker, one-command production installers, GHCR images and GitHub Actions'],
    ] as [string, string][],
  },
  pipeline: {
    title: 'From the OLT to the NOC',
    lead: 'Where the software I build for internet providers does its work: from the fiber equipment to the screen of the team that watches the network.',
    steps: [
      { n: '01', stage: 'SOURCE', title: 'OLT / ONT', detail: 'GPON · SNMP' },
      { n: '02', stage: 'COLLECT', title: 'Elixir/OTP + Oban', detail: 'provisioning · telemetry' },
      { n: '03', stage: 'MONITOR', title: 'Zabbix', detail: 'live status · traffic' },
      { n: '04', stage: 'SERVE', title: 'Rails', detail: 'APIs · real time' },
      { n: '05', stage: 'OPERATE', title: 'NOC map', detail: 'Vue 3 + TypeScript' },
    ],
  },
  principles: {
    title: 'Principles',
    lead: 'How I work.',
    window: 'principles',
    command: 'cat principles.txt',
    lines: [
      'Never make up data: when a value does not exist, the screen says so.',
      'Risky changes go in small steps, with a simulation first and a way back.',
      'Architecture decisions are written down, along with the reason.',
      'Test against real equipment as well as with automated tests.',
    ],
  },
  // 'How I use AI' section; renders only when title and body are filled in all three locales
  ai: { title: '', lead: '', body: [] as string[], example: { label: '', text: '' } },
  stack: {
    title: 'Tech stack',
    rows: { languages: 'Languages', frameworks: 'Frameworks', data: 'Data & infra', network: 'Network' },
  },
  contact: {
    title: 'Contact',
    lead: 'Email is the most direct way to reach me. Most of my work is in private repositories, described in the case studies; the public ones are on GitHub.',
    /** name of the e-mail channel (the other channels are brand names, the same in every language) */
    email: 'Email',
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
      `${n} case studies across business platforms, websites, ISP software and side projects. Screens are captured locally with fictitious data.`,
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
    lead: 'This page is not on the network. Head back home or take a look at the work.',
    home: 'Back to home',
    work: 'Browse the work',
  },
};

export type Dict = typeof en;

const ptBr: Dict = {
  meta: {
    homeTitle: 'Diego Costa Lima · Dev Full Stack, software para provedores',
    homeDescription:
      'Desenvolvedor full stack: plataformas web, sistemas de negócio e sites em Ruby, Elixir, TypeScript e Vue, com especialidade em software para provedores de internet.',
    workTitle: 'Trabalhos · Diego Costa Lima',
    workDescription: (n) =>
      `${n} estudos de caso entre plataformas de negócio, sites, software para provedores e projetos pessoais, com arquitetura, decisões e telas.`,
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
    tagline: 'Desenvolvedor Full Stack · Especialista em software para provedores',
    lead: 'Construo plataformas web, sistemas de negócio e sites, de APIs em Ruby on Rails e Elixir a interfaces em Vue 3 e TypeScript. Minha especialidade é software para provedores de internet: sistemas que ativam e monitoram a fibra de cada cliente e mostram a rede num mapa para a equipe que cuida dela.',
    meta: 'Elixir · Ruby · TypeScript · Vue | Brasília, DF, Brasil',
    cta: 'Ver meus trabalhos',
  },
  selected: {
    title: 'Trabalhos selecionados',
    lead: (n) => `${n} ${n === 1 ? 'estudo de caso escolhido' : 'estudos de caso escolhidos'} entre as áreas em que trabalho.`,
    all: (n) => `Todos os estudos de caso (${n})`,
  },
  about: {
    title: 'Sobre',
    bullets: [
      'Construo de APIs e painéis internos a sites públicos: plataformas que atendem várias empresas numa mesma instalação, emissão de NFS-e, um CRM de vendas B2G e sites para negócios locais.',
      'Trabalho em toda a stack: APIs em Ruby on Rails, serviços em Elixir/OTP, microsserviços em Python e frontends em Vue 3 / React com TypeScript.',
      'Minha especialidade é software para provedores de internet: provisionamento GPON e telemetria de OLT/ONT, topologia da rede de fibra, mapa de rede do NOC integrado ao Zabbix, DNS e RADIUS.',
      'Integro com sistemas difíceis: equipamentos de rede via SNMP e SSH, o Zabbix, os sistemas de NFS-e municipais e nacional e APIs de compras públicas.',
      'Entrego coisas que dá para instalar: imagens Docker no GHCR, instaladores de produção com um só comando e CI no GitHub Actions.',
      'No tempo livre, construo o Questbound, uma mesa virtual offline-first para RPG em Rust + Tauri + Vue.',
    ],
    education: 'Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)',
    // 'Sobre mim' paragraphs; empty = the home keeps the bullets (all three locales must be filled)
    body: [],
    focus: [
      ['Redes e Telecom', 'Provisionamento GPON/OLT via SNMP, integração com Zabbix, DNS (Knot, BIND, RPZ) e FreeRADIUS'],
      ['Backend', 'APIs em Ruby on Rails, serviços Elixir/OTP com Oban, microsserviços FastAPI/Flask, PostgreSQL'],
      ['Frontend', 'Vue 3 + TypeScript, Nuxt, React, Astro e design systems (IBM Carbon)'],
      ['Sites e produto', 'Sites em Nuxt e Astro com Tailwind, testes de acessibilidade com axe e Playwright, e conversão pelo WhatsApp'],
      ['Entrega', 'Docker, instaladores de produção com um só comando, imagens no GHCR e GitHub Actions'],
    ],
  },
  pipeline: {
    title: 'Da OLT ao NOC',
    lead: 'Onde atua o software que faço para provedores de internet: do equipamento de fibra até a tela da equipe que vigia a rede.',
    steps: [
      { n: '01', stage: 'ORIGEM', title: 'OLT / ONT', detail: 'GPON · SNMP' },
      { n: '02', stage: 'COLETA', title: 'Elixir/OTP + Oban', detail: 'provisionamento · telemetria' },
      { n: '03', stage: 'MONITORA', title: 'Zabbix', detail: 'status ao vivo · tráfego' },
      { n: '04', stage: 'SERVE', title: 'Rails', detail: 'APIs · tempo real' },
      { n: '05', stage: 'OPERA', title: 'Mapa do NOC', detail: 'Vue 3 + TypeScript' },
    ],
  },
  principles: {
    title: 'Princípios',
    lead: 'Como eu trabalho.',
    window: 'princípios',
    command: 'cat principios.txt',
    lines: [
      'Nunca inventar dados: quando um valor não existe, a tela diz isso.',
      'Mudança arriscada entra aos poucos, com simulação antes e caminho de volta.',
      'Decisões de arquitetura ficam escritas, junto com o motivo.',
      'Testar no equipamento real, além dos testes automáticos.',
    ],
  },
  // 'How I use AI' section; renders only when title and body are filled in all three locales
  ai: { title: '', lead: '', body: [], example: { label: '', text: '' } },
  stack: {
    title: 'Stack técnica',
    rows: { languages: 'Linguagens', frameworks: 'Frameworks', data: 'Dados e infra', network: 'Redes' },
  },
  contact: {
    title: 'Contato',
    lead: 'O e-mail é o caminho mais direto para falar comigo. A maior parte do meu trabalho está em repositórios privados, descritos nos estudos de caso; os públicos estão no GitHub.',
    email: 'E-mail',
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
      `${n} estudos de caso entre plataformas de negócio, sites, software para provedores e projetos pessoais. As telas foram capturadas localmente com dados fictícios.`,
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
    lead: 'Esta página não está na rede. Volte ao início ou veja os trabalhos.',
    home: 'Voltar ao início',
    work: 'Ver os trabalhos',
  },
};

const es: Dict = {
  meta: {
    homeTitle: 'Diego Costa Lima · Dev Full Stack, software para proveedores',
    homeDescription:
      'Desarrollador full stack: plataformas web, sistemas de negocio y sitios web en Ruby, Elixir, TypeScript y Vue, con especialidad en software para proveedores de internet.',
    workTitle: 'Trabajos · Diego Costa Lima',
    workDescription: (n) =>
      `${n} casos de estudio de plataformas de negocio, sitios web, software para proveedores y proyectos personales, con arquitectura, decisiones y pantallas.`,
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
    tagline: 'Desarrollador Full Stack · Especialista en software para proveedores',
    lead: 'Construyo plataformas web, sistemas de negocio y sitios web, desde APIs en Ruby on Rails y Elixir hasta interfaces en Vue 3 y TypeScript. Mi especialidad es el software para proveedores de internet: sistemas que activan y monitorean la fibra de cada cliente y muestran la red en un mapa al equipo que la cuida.',
    meta: 'Elixir · Ruby · TypeScript · Vue | Brasília, DF, Brasil',
    cta: 'Ver mis trabajos',
  },
  selected: {
    title: 'Trabajos destacados',
    lead: (n) => `${n} ${n === 1 ? 'caso de estudio elegido' : 'casos de estudio elegidos'} entre las áreas en las que trabajo.`,
    all: (n) => `Todos los casos de estudio (${n})`,
  },
  about: {
    title: 'Sobre mí',
    bullets: [
      'Construyo desde APIs y paneles internos hasta sitios públicos: plataformas que atienden a varias empresas en una misma instalación, emisión de NFS-e, un CRM de ventas B2G y sitios web para negocios locales.',
      'Trabajo en todo el stack: APIs en Ruby on Rails, servicios en Elixir/OTP, microservicios en Python y frontends en Vue 3 / React con TypeScript.',
      'Mi especialidad es el software para proveedores de internet: aprovisionamiento GPON y telemetría de OLT/ONT, topología de la red de fibra, mapa de red del NOC integrado con Zabbix, DNS y RADIUS.',
      'Integro con sistemas difíciles: equipos de red vía SNMP y SSH, Zabbix, los sistemas de NFS-e municipales y nacional y APIs de compras públicas.',
      'Entrego cosas que se pueden instalar: imágenes Docker en GHCR, instaladores de producción con un solo comando y CI en GitHub Actions.',
      'En mi tiempo libre construyo Questbound, una mesa virtual offline-first para juegos de rol en Rust + Tauri + Vue.',
    ],
    education: 'Tecnólogo en Análisis y Desarrollo de Sistemas (ADS)',
    // 'Sobre mim' paragraphs; empty = the home keeps the bullets (all three locales must be filled)
    body: [],
    focus: [
      ['Redes y Telecom', 'Aprovisionamiento GPON/OLT vía SNMP, integración con Zabbix, DNS (Knot, BIND, RPZ) y FreeRADIUS'],
      ['Backend', 'APIs en Ruby on Rails, servicios Elixir/OTP con Oban, microservicios FastAPI/Flask, PostgreSQL'],
      ['Frontend', 'Vue 3 + TypeScript, Nuxt, React, Astro y design systems (IBM Carbon)'],
      ['Sitios web y producto', 'Sitios en Nuxt y Astro con Tailwind, pruebas de accesibilidad con axe y Playwright, y conversión por WhatsApp'],
      ['Entrega', 'Docker, instaladores de producción con un solo comando, imágenes en GHCR y GitHub Actions'],
    ],
  },
  pipeline: {
    title: 'De la OLT al NOC',
    lead: 'Dónde actúa el software que hago para proveedores de internet: del equipo de fibra a la pantalla del equipo que vigila la red.',
    steps: [
      { n: '01', stage: 'ORIGEN', title: 'OLT / ONT', detail: 'GPON · SNMP' },
      { n: '02', stage: 'RECOLECTA', title: 'Elixir/OTP + Oban', detail: 'aprovisionamiento · telemetría' },
      { n: '03', stage: 'MONITOREA', title: 'Zabbix', detail: 'estado en vivo · tráfico' },
      { n: '04', stage: 'SIRVE', title: 'Rails', detail: 'APIs · tiempo real' },
      { n: '05', stage: 'OPERA', title: 'Mapa del NOC', detail: 'Vue 3 + TypeScript' },
    ],
  },
  principles: {
    title: 'Principios',
    lead: 'Cómo trabajo.',
    window: 'principios',
    command: 'cat principios.txt',
    lines: [
      'Nunca inventar datos: cuando un valor no existe, la pantalla lo dice.',
      'Los cambios riesgosos entran de a poco, con una simulación antes y un camino de vuelta.',
      'Las decisiones de arquitectura quedan por escrito, junto con el motivo.',
      'Probar en equipos reales, además de las pruebas automáticas.',
    ],
  },
  // 'How I use AI' section; renders only when title and body are filled in all three locales
  ai: { title: '', lead: '', body: [], example: { label: '', text: '' } },
  stack: {
    title: 'Stack técnico',
    rows: { languages: 'Lenguajes', frameworks: 'Frameworks', data: 'Datos e infra', network: 'Redes' },
  },
  contact: {
    title: 'Contacto',
    lead: 'El correo es la vía más directa para contactarme. La mayor parte de mi trabajo está en repositorios privados, descritos en los casos de estudio; los públicos están en GitHub.',
    email: 'Correo',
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
      `${n} casos de estudio de plataformas de negocio, sitios web, software para proveedores y proyectos personales. Las pantallas se capturaron localmente con datos ficticios.`,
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
    lead: 'Esta página no está en la red. Vuelve al inicio o mira los trabajos.',
    home: 'Volver al inicio',
    work: 'Ver los trabajos',
  },
};

const dicts: Record<Locale, Dict> = { 'pt-br': ptBr, en, es };
export const t = (locale: Locale): Dict => dicts[locale];

/** stack rows on the home page: curated in lib/stack.ts (names, official links, logos) */
export { STACK_ROWS } from '../lib/stack';
