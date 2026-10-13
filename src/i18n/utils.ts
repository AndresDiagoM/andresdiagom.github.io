// Language utilities and translations
export const languages = {
  es: "Español",
  en: "English",
};

export const defaultLang = "es";

export const ui = {
  es: {
    "meta.title": "Andres Diago — Ingeniero full-stack y sistemas de IA",
    "meta.description":
      "Ingeniero full-stack en Popayán, Colombia. Backends event-driven con Node.js/NestJS y Go, Next.js, PostgreSQL y AWS; integraciones de IA (RAG, LLMs). Contribuidor open source en graphify y herdr.",

    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.opensource": "Open source",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",

    "hero.badge": "Disponible para proyectos",
    "hero.greeting": "Hey, soy Andres Diago",
    "hero.experience": "+3 años construyendo backends y productos.",
    "hero.subtitle": "Ingeniero full-stack y de sistemas de IA",
    "hero.location":
      "desde Popayán, Colombia 🇨🇴. Node.js/NestJS, Go, Next.js, PostgreSQL y AWS.",
    "hero.contact": "Contáctame",
    "hero.linkedin": "LinkedIn",
    "hero.github": "GitHub",

    "experience.title": "Experiencia",
    "experience.tbbc_senior.date": "Enero 2025 — Actualidad",
    "experience.tbbc_senior.title": "Senior Backend Developer",
    "experience.tbbc_senior.company": "TBBC · Popayán",
    "experience.tbbc_senior.description":
      "Microservicios event-driven para sistemas bancarios: integración con core banking (SOAP), pasarela de pagos PSE, notificaciones (Twilio SMS, FCM) y Active Directory/LDAP. Autenticación JWT + OAuth2, AWS Secrets Manager y API Gateway, MongoDB de alto throughput, despliegues blue-green con auto-scaling en AWS ECS, observabilidad con CloudWatch y microservicios Python/FastAPI para funciones de IA.",
    "experience.simplixity.date": "2025 — Actualidad · Remoto",
    "experience.simplixity.title": "Backend Engineer",
    "experience.simplixity.company": "Simplixity",
    "experience.simplixity.description":
      "Backend multi-servicio de una plataforma de mensajería WhatsApp multi-tenant. Arquitectura event-driven con BullMQ/Redis, integración con Meta WhatsApp Business Cloud API y OpenAI Assistants API, MongoDB multi-tenant, despliegue en AWS EC2 con Docker y PM2, CI/CD con GitHub Actions.",
    "experience.tbbc_backend.date": "Noviembre 2023 — Diciembre 2024",
    "experience.tbbc_backend.title": "Backend Developer · Data Integration",
    "experience.tbbc_backend.company": "TBBC · Popayán",
    "experience.tbbc_backend.description":
      "Pipelines ETL con Node.js/Express y servicios sobre MongoDB/Mongoose con agregaciones complejas. Integración con AWS (S3, SNS, SQS, Lambda) y patrones de resiliencia: backoff exponencial, idempotencia y circuit breakers.",
    "experience.unicauca.date": "Marzo 2022 — Enero 2023",
    "experience.unicauca.title": "Backend → Full Stack Developer (prácticas)",
    "experience.unicauca.company": "Universidad del Cauca",
    "experience.unicauca.description":
      "Dos periodos de práctica: primero en backend (03/2022 – 08/2022) y luego full stack (08/2022 – 01/2023). Modelado de un problema real de la universidad y entrega de una aplicación web desplegada en servidores on-premise.",

    "projects.title": "Proyectos",
    "projects.preview": "Ver",
    "projects.code": "Código",
    "projects.nda": "Cliente bajo NDA",
    "projects.connecthub.title": "connectHUB — The Unconnected Foundation",
    "projects.connecthub.description":
      "Portal multi-tenant para gestionar conectividad Starlink en despliegues humanitarios de seis países. Monorepo Turborepo con Next.js (App Router) y NestJS sobre AWS, Row-Level Security por organización y RBAC, integrado con la API de Starlink. Sirve entre 3.000 y 4.600 líneas de servicio.",
    "projects.bookkeeping.title": "SaaS de contabilidad con IA",
    "projects.bookkeeping.description":
      "Producto en beta para dueños de pequeños negocios y firmas contables. Construí la integración del pipeline de extractos bancarios: el PDF sube a S3, se extrae con AWS Bedrock y cada transacción se categoriza contra el plan de cuentas con cuatro motores en paralelo (reglas aprendidas, dos backends RAG sobre pgvector y un clasificador LLM), con vista de revisión por transacción y un trainer interno que devuelve las correcciones al vector store. También el modelo de 6 roles con permisos de dinero auditados, el dashboard multi-cliente para firmas y el registro de +160 escenarios de notificaciones. NestJS 11, TypeORM, PostgreSQL 16, Next.js 16, Plaid, Stripe, Everee.",
    "projects.crm.title": "CRM de leads con Power Dialer",
    "projects.crm.description":
      "Plataforma SaaS de gestión de leads (formularios, llamadas y SMS automatizados, suscripciones) en producción. Integré el módulo Power Dialer al dashboard (campañas, llamadas en vivo, grabaciones, ACL por rol) y desplegué el sistema en AWS EC2 con Docker Compose, Nginx + TLS y GitHub Container Registry. NestJS 10, MySQL con replicación, Bull + Redis, Socket.IO, Twilio (voz, SMS, A2P 10DLC), Stripe, microservicio de scraping con Puppeteer y librería de contratos compartida en AWS CodeArtifact.",
    "projects.simplixity.title": "Simplixity Chat",
    "projects.simplixity.description":
      "Plataforma SaaS multi-tenant de mensajería WhatsApp con chat en tiempo real. Integra la API de WhatsApp Business de Meta, procesamiento asíncrono con BullMQ y Redis, y respuestas automatizadas con bots de OpenAI Assistants. Frontend en React + TypeScript, backend en Node.js + Express con PostgreSQL.",
    "projects.movies.title": "Movies App",
    "projects.movies.description":
      "PWA de películas con Next.js 15 y Tailwind sobre la API de TMDB: búsqueda, detalles y exploración por género. Proyecto personal.",

    "opensource.title": "Open source",
    "opensource.intro":
      "Contribuciones aceptadas en proyectos de tooling para agentes de código.",
    "opensource.graphify.description":
      "Convierte código, documentación y esquemas en un grafo de conocimiento consultable por agentes. Python.",
    "opensource.graphify.pr4391":
      "#4391 — el shrink guard descartaba nodos semánticos deduplicados contra su gemelo AST al reconstruir el grafo; se corrigió la exención, se plegaron alias de campos de nodos/aristas del LLM y se añadieron pruebas de regresión end-to-end con control negativo.",
    "opensource.herdr.description":
      "Controla agentes de código (Claude Code, Codex, opencode) desde Telegram. Go.",
    "opensource.herdr.pr13":
      "#13 — CodexReader: localiza el rollout del hilo de Codex y devuelve la respuesta final del último turno en lugar de la cola del terminal (~2.000 líneas con pruebas).",
    "opensource.herdr.pr11":
      "#11 — el daemon abría una ventana de consola por cada proceso hijo en Windows; helper con CREATE_NO_WINDOW y un check de CI que impide nuevos exec.Command directos.",
    "opensource.herdr.pr9":
      "#9 — el instalador de PowerShell fallaba al calcular el hash cuando se lanzaba desde pwsh; se calcula vía .NET.",
    "opensource.view": "Ver PR",

    "about.title": "Sobre mí",
    "about.paragraph1":
      "Soy ingeniero en Electrónica y Telecomunicaciones de la Universidad del Cauca, y llevo más de tres años construyendo software: hoy backends event-driven para banca en TBBC, una plataforma de mensajería en Simplixity y productos para clientes en Estados Unidos como freelance.",
    "about.paragraph2":
      "Lo que más hago: diseñar servicios que integran sistemas de terceros (pagos, telefonía, bancos, APIs de IA) sin que se rompan bajo carga, y llevar funciones de IA a producción con RAG, evaluación por motores y revisión humana. Trabajo con TypeScript, Go y Python; PostgreSQL, MongoDB y Redis; AWS y Docker.",
    "about.paragraph3":
      "Contribuyo a herramientas open source para agentes de código (graphify, herdr) y fundé Apolocode SAS, desde donde entrego proyectos con un equipo pequeño y distribuido. Trabajo en español e inglés.",

    "footer.rights": "Todos los derechos reservados.",
  },
  en: {
    "meta.title": "Andres Diago — Full-stack & AI systems engineer",
    "meta.description":
      "Full-stack engineer in Popayán, Colombia. Event-driven backends with Node.js/NestJS and Go, Next.js, PostgreSQL and AWS; AI integrations (RAG, LLMs). Open-source contributor to graphify and herdr.",

    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.opensource": "Open source",
    "nav.about": "About",
    "nav.contact": "Contact",

    "hero.badge": "Available for projects",
    "hero.greeting": "Hey, I'm Andres Diago",
    "hero.experience": "+3 years building backends and products.",
    "hero.subtitle": "Full-stack & AI systems engineer",
    "hero.location":
      "from Popayán, Colombia 🇨🇴. Node.js/NestJS, Go, Next.js, PostgreSQL and AWS.",
    "hero.contact": "Contact me",
    "hero.linkedin": "LinkedIn",
    "hero.github": "GitHub",

    "experience.title": "Experience",
    "experience.tbbc_senior.date": "January 2025 — Present",
    "experience.tbbc_senior.title": "Senior Backend Developer",
    "experience.tbbc_senior.company": "TBBC · Popayán",
    "experience.tbbc_senior.description":
      "Event-driven microservices for banking systems: core banking integration (SOAP), the PSE payment gateway, notifications (Twilio SMS, FCM) and Active Directory/LDAP. JWT + OAuth2 auth, AWS Secrets Manager and API Gateway, high-throughput MongoDB, blue-green auto-scaled deployments on AWS ECS, CloudWatch observability and Python/FastAPI microservices for AI features.",
    "experience.simplixity.date": "2025 — Present · Remote",
    "experience.simplixity.title": "Backend Engineer",
    "experience.simplixity.company": "Simplixity",
    "experience.simplixity.description":
      "Multi-service backend for a multi-tenant WhatsApp messaging platform. Event-driven architecture with BullMQ/Redis, Meta WhatsApp Business Cloud API and OpenAI Assistants API integrations, multi-tenant MongoDB, deployment on AWS EC2 with Docker and PM2, CI/CD with GitHub Actions.",
    "experience.tbbc_backend.date": "November 2023 — December 2024",
    "experience.tbbc_backend.title": "Backend Developer · Data Integration",
    "experience.tbbc_backend.company": "TBBC · Popayán",
    "experience.tbbc_backend.description":
      "ETL pipelines with Node.js/Express and MongoDB/Mongoose services with complex aggregations. AWS integration (S3, SNS, SQS, Lambda) and resilience patterns: exponential backoff, idempotency and circuit breakers.",
    "experience.unicauca.date": "March 2022 — January 2023",
    "experience.unicauca.title": "Backend → Full Stack Developer (internships)",
    "experience.unicauca.company": "Universidad del Cauca",
    "experience.unicauca.description":
      "Two internship periods: backend first (03/2022 – 08/2022), then full stack (08/2022 – 01/2023). Modeled a real problem at the university and delivered a web application deployed on on-premise servers.",

    "projects.title": "Projects",
    "projects.preview": "Visit",
    "projects.code": "Code",
    "projects.nda": "Client under NDA",
    "projects.connecthub.title": "connectHUB — The Unconnected Foundation",
    "projects.connecthub.description":
      "Multi-tenant portal to manage Starlink connectivity for humanitarian deployments across six countries. Turborepo monorepo with Next.js (App Router) and NestJS on AWS, per-organization Row-Level Security and RBAC, integrated with the Starlink API. Serves 3,000–4,600 service lines.",
    "projects.bookkeeping.title": "AI-assisted bookkeeping SaaS",
    "projects.bookkeeping.description":
      "Beta product for small-business owners and accounting firms. I built the bank-statement pipeline integration: the PDF lands in S3, is extracted with AWS Bedrock, and every transaction is categorized against the chart of accounts by four engines in parallel (learned rules, two RAG backends on pgvector and an LLM classifier), with a per-transaction review view and an internal trainer that feeds corrections back into the vector store. Also the 6-role permission model with audited money permissions, the multi-client dashboard for firms and the registry of 160+ notification scenarios. NestJS 11, TypeORM, PostgreSQL 16, Next.js 16, Plaid, Stripe, Everee.",
    "projects.crm.title": "Lead-management CRM with Power Dialer",
    "projects.crm.description":
      "Production SaaS for lead management (forms, automated calls and SMS, subscriptions). I integrated the Power Dialer module into the dashboard (campaigns, live calls, recordings, role-based ACL) and deployed the system on AWS EC2 with Docker Compose, Nginx + TLS and GitHub Container Registry. NestJS 10, replicated MySQL, Bull + Redis, Socket.IO, Twilio (voice, SMS, A2P 10DLC), Stripe, a Puppeteer scraping microservice and a shared contracts library on AWS CodeArtifact.",
    "projects.simplixity.title": "Simplixity Chat",
    "projects.simplixity.description":
      "Multi-tenant SaaS WhatsApp messaging platform with real-time chat. Integrates Meta's WhatsApp Business API, asynchronous processing with BullMQ and Redis, and automated replies with OpenAI Assistants bots. React + TypeScript frontend, Node.js + Express backend with PostgreSQL.",
    "projects.movies.title": "Movies App",
    "projects.movies.description":
      "Movie PWA built with Next.js 15 and Tailwind on top of the TMDB API: search, details and browsing by genre. Personal project.",

    "opensource.title": "Open source",
    "opensource.intro":
      "Merged contributions to tooling for coding agents.",
    "opensource.graphify.description":
      "Turns codebases, docs and schemas into a knowledge graph that agents can query. Python.",
    "opensource.graphify.pr4391":
      "#4391 — the shrink guard dropped semantic nodes that had been deduplicated into their AST twin on rebuild; tightened the exemption, folded LLM node/edge field aliases and added end-to-end regression tests with a negative control.",
    "opensource.herdr.description":
      "Control coding agents (Claude Code, Codex, opencode) from Telegram. Go.",
    "opensource.herdr.pr13":
      "#13 — CodexReader: locates the Codex thread's rollout file and returns the last turn's final answer instead of the terminal tail (~2,000 lines incl. tests).",
    "opensource.herdr.pr11":
      "#11 — the daemon opened a console window per child process on Windows; CREATE_NO_WINDOW helper plus a CI check that rejects new direct exec.Command calls.",
    "opensource.herdr.pr9":
      "#9 — the PowerShell installer failed to hash the release when launched from pwsh; hash via .NET instead.",
    "opensource.view": "View PR",

    "about.title": "About me",
    "about.paragraph1":
      "I'm an Electronics and Telecommunications engineer from Universidad del Cauca, and I've spent the last three-plus years building software: today, event-driven banking backends at TBBC, a messaging platform at Simplixity, and products for US clients as a freelancer.",
    "about.paragraph2":
      "Most of my work is designing services that integrate third-party systems (payments, telephony, banks, AI APIs) without breaking under load, and taking AI features to production with RAG, multi-engine scoring and human review. I work in TypeScript, Go and Python; PostgreSQL, MongoDB and Redis; AWS and Docker.",
    "about.paragraph3":
      "I contribute to open-source tooling for coding agents (graphify, herdr) and founded Apolocode SAS, through which I deliver projects with a small distributed team. I work in English and Spanish.",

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
