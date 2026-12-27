// Language utilities and translations
export const languages = {
  es: "Español",
  en: "English",
};

export const defaultLang = "es";

export const ui = {
  es: {
    "meta.title": "Andres Diago — AI Engineer y desarrollador full-stack",
    "meta.description":
      "AI Engineer en Popayán, Colombia. Funciones con LLM en producción con Claude en AWS Bedrock y el producto full-stack en TypeScript que las rodea: NestJS, Next.js, PostgreSQL, AWS y Terraform. Contribuidor open source.",

    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.opensource": "Open source",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",

    "hero.badge": "Disponible para proyectos",
    "hero.greeting": "Hey, soy Andres Diago",
    "hero.experience": "+3 años construyendo backends y productos.",
    "hero.subtitle": "AI Engineer y desarrollador full-stack",
    "hero.location":
      "desde Popayán, Colombia 🇨🇴. Funciones con LLM en producción con Claude en AWS Bedrock, y Node.js/NestJS, Next.js, PostgreSQL, AWS y Terraform.",
    "hero.contact": "Contáctame",
    "hero.linkedin": "LinkedIn",
    "hero.github": "GitHub",

    "experience.title": "Experiencia",
    "experience.unconnected.date": "Marzo 2026 — Actualidad · Remoto",
    "experience.unconnected.title": "Desarrollador principal",
    "experience.unconnected.company": "The Unconnected Foundation",
    "experience.unconnected.description":
      "Portal multi-tenant con el que la fundación opera su flota Starlink: cerca de 5.000 sitios activos en escuelas, clínicas y comunidades (Next.js, NestJS, PostgreSQL). También llevo la parte de AWS: Terraform, la migración a RDS Multi-AZ, Lambda y las funciones con Claude en Bedrock.",
    "experience.freelance.date": "2026 — Actualidad · Remoto",
    "experience.freelance.title": "AI Engineer y desarrollador full-stack (freelance)",
    "experience.freelance.company": "Upwork · Top Rated",
    "experience.freelance.description":
      "Productos para clientes en el exterior: un SaaS de contabilidad con IA (bajo NDA) y un marcador automático con agente de voz para un CRM de leads.",
    "experience.apolocode.date": "Diciembre 2024 — Actualidad",
    "experience.apolocode.title": "Cofundador e ingeniero principal",
    "experience.apolocode.company": "Apolocode SAS · Popayán",
    "experience.apolocode.description":
      "Estudio propio con un equipo pequeño. Construimos KIVO, nuestro producto en desarrollo, y entregamos proyectos para clientes como Simplixity Chat, una plataforma de WhatsApp multi-tenant terminada en 2026.",
    "experience.tbbc_senior.date": "Enero 2025 — Actualidad",
    "experience.tbbc_senior.title": "Senior Backend Developer",
    "experience.tbbc_senior.company": "TBBC · Popayán",
    "experience.tbbc_senior.description":
      "Herramientas internas y chatbots de soporte para bancos y otras empresas, en Node.js, React y PostgreSQL sobre IBM Cloud: chat en tiempo real con Watson Assistant y paso a agentes humanos, gestión de tickets con cálculo de SLA, e inicio de sesión con SAML y MFA.",
    "experience.tbbc_backend.date": "Noviembre 2023 — Diciembre 2024",
    "experience.tbbc_backend.title": "Backend Developer · Data Integration",
    "experience.tbbc_backend.company": "TBBC · Popayán",
    "experience.tbbc_backend.description":
      "Pipelines ETL con Node.js y Express para integrar datos entre sistemas, parte de ellos en AWS Lambda.",
    "experience.unicauca.date": "Marzo 2022 — Enero 2023",
    "experience.unicauca.title": "Backend → Full Stack Developer (prácticas)",
    "experience.unicauca.company": "Universidad del Cauca",
    "experience.unicauca.description":
      "Dos periodos de práctica: primero en backend (03/2022 – 08/2022) y luego full stack (08/2022 – 01/2023). Modelado de un problema real de la universidad y entrega de una aplicación web desplegada en servidores on-premise.",

    "projects.title": "Proyectos",
    "projects.preview": "Ver",
    "projects.code": "Código",
    "projects.nda": "Cliente bajo NDA",
    "projects.starlink.title": "Portal Starlink — The Unconnected Foundation",
    "projects.starlink.description":
      "Con este portal la fundación opera cerca de 5.000 sitios Starlink y los reparte entre organizaciones: activaciones, planes, telemetría, facturación y reportes. Soy el desarrollador principal, desde el primer commit. Monorepo con Next.js, NestJS y PostgreSQL en AWS, permisos por rol y aislamiento por organización, integrado con la API de Starlink. Incluye un asistente con Claude que responde en streaming.",
    "projects.planner.title": "Planificador con IA y controles",
    "projects.planner.description":
      "Una persona describe un proyecto y recibe un plan completo y editable. Un motor determinista calcula todas las cifras; Claude en AWS Bedrock solo responde con esquemas de herramienta cerrados, y un registro de consumo impone el tope de gasto mensual.",
    "projects.kivo.title": "KIVO — nutrición para mascotas",
    "projects.kivo.description":
      "Producto propio en desarrollo: una app en Flutter que genera planes de comida natural para perros y gatos con Claude en Bedrock. Backend serverless con NestJS en Lambda, DynamoDB y Cognito, definido en Terraform.",
    "projects.bookkeeping.title": "SaaS de contabilidad con IA",
    "projects.bookkeeping.description":
      "Producto en desarrollo para pequeños negocios y firmas contables. Integré el pipeline que categoriza extractos bancarios con cuatro motores en paralelo (reglas aprendidas, dos servicios RAG de búsqueda semántica y un clasificador LLM en AWS Bedrock); una persona confirma antes de que algo se asiente. También construí el modelo de permisos de 6 roles y el motor de asientos por partida doble. NestJS, TypeORM, PostgreSQL y Next.js.",
    "projects.crm.title": "CRM de leads con Power Dialer",
    "projects.crm.description":
      "Marcador automático para un CRM de leads: llama por lotes con Twilio, un agente de voz de ElevenLabs saluda, detecta contestadores y pasa la llamada viva a un representante. Trabajé en el backend (NestJS, Redis) y en el panel (Next.js) con el equipo del cliente, y monté el despliegue del CRM en AWS EC2 con Docker Compose, Nginx con TLS, GitHub Actions y GitHub Container Registry. Terminado en 2026.",
    "projects.simplixity.title": "Simplixity Chat",
    "projects.simplixity.description":
      "Plataforma SaaS multi-tenant de WhatsApp Business construida con mi equipo de Apolocode y terminada en 2026. Trabajé en el backend y el despliegue: webhooks de Meta firmados que pasan por colas de BullMQ y Redis, facturación, bots de IA y salida a EC2 con Docker, PM2 y GitHub Actions. React y TypeScript en el frontend; Node.js, Express y PostgreSQL en el backend.",
    "projects.movies.title": "Movies App",
    "projects.movies.description":
      "PWA de películas con Next.js 15 y Tailwind sobre la API de TMDB: búsqueda, detalles y exploración por género. Proyecto personal.",

    "opensource.title": "Open source",
    "opensource.intro":
      "38 pull requests fusionados en proyectos ajenos desde septiembre de 2026, incluida documentación de Expo y Tauri, más cinco arreglos publicados en versiones de graphify. Casi todos empiezan igual: un fallo que encontré en mi propio equipo, un issue con la causa y un arreglo con su prueba.",
    "opensource.omniroute.description":
      "Gateway de modelos de IA con rutas y proveedores de respaldo. 30 PRs fusionados.",
    "opensource.omniroute.pr16648":
      "#16648 — los cambios de OAuth de Claude ya no se filtran al cuerpo que se reenvía a los proveedores de respaldo.",
    "opensource.omniroute.pr18851":
      "#18851 — una prueba de contrato ejecuta cada executor con el cuerpo de la petición congelado.",
    "opensource.omniroute.pr20692":
      "#20692 — un nuevo inicio de sesión OAuth conserva la identidad de dispositivo guardada.",
    "opensource.graphify.description":
      "Convierte código y documentación en un grafo de conocimiento para agentes. 5 arreglos en versiones publicadas; el proyecto los integra por cherry-pick, así que los PRs figuran como cerrados.",
    "opensource.graphify.pr4391":
      "#4391 — reconstruir el grafo ya no descarta nodos semánticos deduplicados contra su gemelo del AST (v0.9.88).",
    "opensource.graphify.pr4926":
      "#4926 — watch ya no espera para siempre un bloqueo en algunas unidades de Windows (v0.9.101).",
    "opensource.graphify.pr6314":
      "#6314 — la actualización incremental conserva las aristas JS/TS a través de alias de exportación (v0.9.134).",
    "opensource.herdr.description":
      "Controla agentes de código (Claude Code, Codex, opencode) desde Telegram. 5 PRs fusionados.",
    "opensource.herdr.pr13":
      "#13 — un lector de transcripciones de Codex devuelve la respuesta final en lugar de la cola del terminal.",
    "opensource.herdr.pr11":
      "#11 — el daemon ya no abre ventanas de consola en Windows, y un check de CI impide que vuelva a pasar.",
    "opensource.herdr.pr52":
      "#52 — cada respuesta se lee de la sesión propia de su panel de Claude.",
    "opensource.skills.description":
      "Proyecto propio: tres skills para agentes de código, publicadas también en el directorio de plugins de Anthropic.",
    "opensource.skills.testgate":
      "test-gate — el agente corre cada puerta de pruebas una vez y demuestra lo que corrió.",
    "opensource.skills.pgtap": "pgtap-rls — pruebas de Row Level Security en Supabase.",
    "opensource.skills.vitest":
      "vitest-speed — abarata una suite de Vitest sin perder cobertura.",
    "opensource.view": "Ver PR",
    "opensource.viewSkill": "Ver skill",

    "about.title": "Sobre mí",
    "about.paragraph1":
      "Soy ingeniero en Electrónica y Telecomunicaciones de la Universidad del Cauca y llevo más de tres años construyendo software. Hoy soy el desarrollador principal del portal Starlink de The Unconnected Foundation, freelance en Upwork y Senior Backend Developer en TBBC.",
    "about.paragraph2":
      "Lo que más hago: llevar funciones con LLM a producción con controles (motores deterministas para las cifras, esquemas cerrados, topes de gasto y revisión humana) y construir el producto alrededor: APIs, permisos, integraciones con terceros e infraestructura en AWS. Trabajo sobre todo con TypeScript, y con Go, Python y Rust cuando el proyecto lo pide.",
    "about.paragraph3":
      "Contribuyo a proyectos open source para agentes de código (OmniRoute, graphify, herdr) y publico mis propias skills de testing. Soy cofundador de Apolocode SAS, desde donde entrego proyectos con un equipo pequeño y distribuido. Trabajo en español e inglés.",

    "footer.rights": "Todos los derechos reservados.",
  },
  en: {
    "meta.title": "Andres Diago — AI Engineer & full-stack developer",
    "meta.description":
      "AI Engineer in Popayán, Colombia. LLM features in production with Claude on AWS Bedrock and the full-stack TypeScript product around them: NestJS, Next.js, PostgreSQL, AWS and Terraform. Open-source contributor.",

    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.opensource": "Open source",
    "nav.about": "About",
    "nav.contact": "Contact",

    "hero.badge": "Available for projects",
    "hero.greeting": "Hey, I'm Andres Diago",
    "hero.experience": "+3 years building backends and products.",
    "hero.subtitle": "AI Engineer & full-stack developer",
    "hero.location":
      "from Popayán, Colombia 🇨🇴. LLM features in production with Claude on AWS Bedrock, plus Node.js/NestJS, Next.js, PostgreSQL, AWS and Terraform.",
    "hero.contact": "Contact me",
    "hero.linkedin": "LinkedIn",
    "hero.github": "GitHub",

    "experience.title": "Experience",
    "experience.unconnected.date": "March 2026 — Present · Remote",
    "experience.unconnected.title": "Lead Developer",
    "experience.unconnected.company": "The Unconnected Foundation",
    "experience.unconnected.description":
      "Multi-tenant portal the foundation uses to run its Starlink fleet: about 5,000 live sites in schools, clinics and communities (Next.js, NestJS, PostgreSQL). I also own its AWS side: Terraform, the migration to RDS Multi-AZ, Lambda and the Claude features on Bedrock.",
    "experience.freelance.date": "2026 — Present · Remote",
    "experience.freelance.title": "AI Engineer & Full-Stack Developer (freelance)",
    "experience.freelance.company": "Upwork · Top Rated",
    "experience.freelance.description":
      "Products for clients abroad: an AI bookkeeping SaaS (under NDA) and a power dialer with a voice agent for a lead-management CRM.",
    "experience.apolocode.date": "December 2024 — Present",
    "experience.apolocode.title": "Co-founder & Lead Engineer",
    "experience.apolocode.company": "Apolocode SAS · Popayán",
    "experience.apolocode.description":
      "My own studio with a small team. We are building KIVO, our product in development, and deliver client projects such as Simplixity Chat, a multi-tenant WhatsApp platform finished in 2026.",
    "experience.tbbc_senior.date": "January 2025 — Present",
    "experience.tbbc_senior.title": "Senior Backend Developer",
    "experience.tbbc_senior.company": "TBBC · Popayán",
    "experience.tbbc_senior.description":
      "Internal tools and support chatbots for banks and other companies, on Node.js, React and PostgreSQL over IBM Cloud: real-time chat with Watson Assistant and hand-off to human agents, ticket management with SLA tracking, and SAML and MFA sign-in.",
    "experience.tbbc_backend.date": "November 2023 — December 2024",
    "experience.tbbc_backend.title": "Backend Developer · Data Integration",
    "experience.tbbc_backend.company": "TBBC · Popayán",
    "experience.tbbc_backend.description":
      "ETL pipelines with Node.js and Express to integrate data between systems, some of them on AWS Lambda.",
    "experience.unicauca.date": "March 2022 — January 2023",
    "experience.unicauca.title": "Backend → Full Stack Developer (internships)",
    "experience.unicauca.company": "Universidad del Cauca",
    "experience.unicauca.description":
      "Two internship periods: backend first (03/2022 – 08/2022), then full stack (08/2022 – 01/2023). Modeled a real problem at the university and delivered a web application deployed on on-premise servers.",

    "projects.title": "Projects",
    "projects.preview": "Visit",
    "projects.code": "Code",
    "projects.nda": "Client under NDA",
    "projects.starlink.title": "Starlink portal — The Unconnected Foundation",
    "projects.starlink.description":
      "The foundation uses this portal to run about 5,000 Starlink sites and share them among organizations: activations, plans, telemetry, billing and reporting. I am the lead developer, since the first commit. Monorepo with Next.js, NestJS and PostgreSQL on AWS, role-based permissions and per-organization isolation, integrated with the Starlink API. It includes a Claude assistant with streaming.",
    "projects.planner.title": "AI planning tool with guardrails",
    "projects.planner.description":
      "A person describes a project and gets a complete, editable plan. A deterministic engine owns every number; Claude on AWS Bedrock only answers through closed tool schemas, and a usage ledger enforces a monthly spend cap.",
    "projects.kivo.title": "KIVO — pet nutrition",
    "projects.kivo.description":
      "My own product, in development: a Flutter app that generates natural-food meal plans for dogs and cats with Claude on Bedrock. Serverless backend with NestJS on Lambda, DynamoDB and Cognito, defined in Terraform.",
    "projects.bookkeeping.title": "AI-assisted bookkeeping SaaS",
    "projects.bookkeeping.description":
      "Product in development for small businesses and accounting firms. I integrated the pipeline that categorizes bank statements with four engines in parallel (learned rules, two semantic-search RAG services and an LLM classifier on AWS Bedrock); a person confirms before anything posts. I also built the 6-role permission model and the double-entry posting engine. NestJS, TypeORM, PostgreSQL and Next.js.",
    "projects.crm.title": "Lead-management CRM with Power Dialer",
    "projects.crm.description":
      "Power dialer for a lead-management CRM: it calls batches of leads through Twilio, an ElevenLabs voice agent greets, it detects answering machines and hands live calls to a representative. I worked on the backend (NestJS, Redis) and the console (Next.js) with the client's team, and set up the CRM's deployment on AWS EC2 with Docker Compose, Nginx with TLS, GitHub Actions and GitHub Container Registry. Finished in 2026.",
    "projects.simplixity.title": "Simplixity Chat",
    "projects.simplixity.description":
      "Multi-tenant WhatsApp Business SaaS built with my Apolocode team and finished in 2026. I worked on the backend and the deployment: signed Meta webhooks queued through BullMQ and Redis, billing, AI bots, and releases to EC2 with Docker, PM2 and GitHub Actions. React and TypeScript on the frontend; Node.js, Express and PostgreSQL on the backend.",
    "projects.movies.title": "Movies App",
    "projects.movies.description":
      "Movie PWA built with Next.js 15 and Tailwind on top of the TMDB API: search, details and browsing by genre. Personal project.",

    "opensource.title": "Open source",
    "opensource.intro":
      "38 merged pull requests in other people's projects since September 2026, including docs for Expo and Tauri, plus five fixes shipped in graphify releases. Most start the same way: a bug I hit on my own setup, an issue with the root cause and a fix with a test.",
    "opensource.omniroute.description":
      "AI model gateway with routing and fallback providers. 30 merged PRs.",
    "opensource.omniroute.pr16648":
      "#16648 — Claude OAuth rewrites no longer leak into the body replayed to the fallback providers.",
    "opensource.omniroute.pr18851":
      "#18851 — a contract test runs every executor on a deep-frozen request body.",
    "opensource.omniroute.pr20692": "#20692 — a new OAuth login keeps the stored device identity.",
    "opensource.graphify.description":
      "Turns code and docs into a knowledge graph for agents. 5 fixes in releases; the project lands them by cherry-pick, so the PRs show as closed.",
    "opensource.graphify.pr4391":
      "#4391 — rebuilding the graph no longer drops semantic nodes deduplicated into their AST twin (v0.9.88).",
    "opensource.graphify.pr4926":
      "#4926 — watch no longer waits forever for a lock on some Windows drives (v0.9.101).",
    "opensource.graphify.pr6314":
      "#6314 — incremental updates keep JS/TS edges through inline export aliases (v0.9.134).",
    "opensource.herdr.description":
      "Control coding agents (Claude Code, Codex, opencode) from Telegram. 5 merged PRs.",
    "opensource.herdr.pr13":
      "#13 — a Codex transcript reader returns the final answer instead of the terminal tail.",
    "opensource.herdr.pr11":
      "#11 — the daemon no longer opens console windows on Windows, and a CI check keeps it that way.",
    "opensource.herdr.pr52": "#52 — each reply is read from its own Claude pane's session.",
    "opensource.skills.description":
      "My own project: three skills for coding agents, also published in Anthropic's plugin directory.",
    "opensource.skills.testgate":
      "test-gate — the agent runs each test gate once and proves what it ran.",
    "opensource.skills.pgtap": "pgtap-rls — Row Level Security tests for Supabase.",
    "opensource.skills.vitest":
      "vitest-speed — makes a Vitest suite cheaper without losing coverage.",
    "opensource.view": "View PR",
    "opensource.viewSkill": "View skill",

    "about.title": "About me",
    "about.paragraph1":
      "I'm an Electronics and Telecommunications engineer from Universidad del Cauca, and I've spent more than three years building software. Today I'm the lead developer of The Unconnected Foundation's Starlink portal, a freelancer on Upwork and a Senior Backend Developer at TBBC.",
    "about.paragraph2":
      "Most of my work is taking LLM features to production with guardrails (deterministic engines for the numbers, closed schemas, spend caps and human review) and building the product around them: APIs, permissions, third-party integrations and AWS infrastructure. I work mostly in TypeScript, and in Go, Python and Rust when the project calls for it.",
    "about.paragraph3":
      "I contribute to open-source projects for coding agents (OmniRoute, graphify, herdr) and publish my own testing skills. I co-founded Apolocode SAS, through which I deliver projects with a small distributed team. I work in English and Spanish.",

    "footer.rights": "All rights reserved.",
  },
} as const;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
