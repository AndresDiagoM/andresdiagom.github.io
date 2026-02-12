// Language utilities and translations
export const languages = {
  es: "Español",
  en: "English",
};

export const defaultLang = "es";

export const ui = {
  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.experience": "Experiencia",
    "nav.contact": "Contacto",
    "hero.title": "Hola, soy Andrés",
    "hero.subtitle": "Ingeniero en Electrónica y Telecomunicaciones",
    "hero.description":
      "Desarrollador web especializado en tecnologías modernas y ciberseguridad.",
    "hero.badge": "Disponible para trabajar",
    "hero.greeting": "Hey, soy Andres Diago",
    "hero.experience": "+3 años de experiencia.",
    "hero.location": "de Popayán, Colombia 🇨🇴. Desarrollador web full stack.",
    "hero.contact": "Contáctame",
    "hero.linkedin": "LinkedIn",
    "about.title": "Sobre mí",
    "about.description":
      "¡Soy Leo! Entré al mundo de la Electrónica por mi gusto por la robótica y el IoT, pero me pasé a la Programación y Ciberseguridad. Desde entonces disfruto creando y asegurando experiencias web para los usuarios.",
    "about.paragraph1":
      "¡Soy Andres Diago! Entré al mundo de la Electrónica por mi gusto por la robótica y el IoT, pero me pasé a la Programación y Ciberseguridad. Desde entonces disfruto creando y asegurando experiencias web para los usuarios.",
    "about.paragraph2":
      "Entre mis éxitos destaco que durante la carrera fui monitor de infraestructura de redes. Además, hice una pasantía con la universidad donde aprendí a modelar un problema y entregar una solución tecnológica. Me encanta el testing y el pentesting, creo en su importancia, y me gusta compartir mi conocimiento sobre ello.",
    "about.paragraph3":
      "Cuento con experiencia desarrollando aplicaciones web y haciendo pentesting a aplicaciones web. Con esto he aprendido a identificar las vulnerabilidades comunes y a mitigarlas.",
    "experience.title": "Experiencia laboral",
    "projects.title": "Proyectos",
    "projects.preview": "Vista previa",
    "projects.code": "Código",
    "projects.movies.title": "Movies App",
    "projects.movies.description":
      "Aplicación de películas construida con Next.js 15 y Tailwind CSS. Permite a los usuarios buscar películas, ver detalles y explorar diferentes géneros. Utiliza la API de The Movie Database (TMDB) para obtener información actualizada sobre las películas. Es una PWA (Progressive Web App) que se puede instalar en dispositivos móviles y de escritorio.",
    "projects.todo.title": "TodoApp",
    "projects.todo.description":
      "Este proyecto es una aplicación simple de tareas (Todo) construida con React. Permite a los usuarios crear, eliminar y gestionar sus tareas. La aplicación utiliza hooks de React para la gestión del estado y usa localStorage para persistir las tareas a través de las sesiones del navegador. Usando React 18.",
    "projects.store.title": "Tienda Virtual",
    "projects.store.description":
      "Aplicación de una tienda virtual creada con Angular. Permite a los usuarios ver productos, añadirlos al carrito y realizar compras. La aplicación utiliza servicios de Angular para la gestión de los datos y rutas para la navegación entre las diferentes vistas.",
    "projects.backend.title": "Tienda Virtual - Backend NodeJs",
    "projects.backend.description":
      "REST API para la tienda virtual creada con Node.js 20 y Express 4.18. Permite a la aplicación de la tienda virtual realizar operaciones CRUD en la base de datos. La API utiliza Express para la creación de rutas y PostgreSQL como base de datos.",
    "projects.simplixy.title": "Simplixity Chat",
    "projects.simplixy.description":
      "Plataforma SaaS multi-tenant de mensajería WhatsApp con capacidades de chat en tiempo real. Integra la API de WhatsApp Business de Meta, procesamiento asíncrono con BullMQ y Redis, y respuestas automatizadas mediante bots de OpenAI Assistants. Sistema completo con frontend en React + TypeScript y backend en Node.js + Express con PostgreSQL.",
    "experience.current.date": "Actualmente...",
    "experience.current.title": "Desarrollador Backend",
    "experience.current.company": "TBBC",
    "experience.current.description":
      "Desarrollo de aplicaciones web. Implementación de servicios RESTful. Creación de microservicios con Node.js y Express. Autenticación y autorización con JWT. Implementación de pruebas unitarias y de integración. Integración de servicios cloud con AWS, para aplicaciones serverless.",
    "experience.intern.date": "Septiembre 2023",
    "experience.intern.title": "Practica Profesional - Ciberseguridad",
    "experience.intern.company": "TBBC",
    "experience.intern.description":
      "Apoyo en la implementación de la norma ISO 27001. Creación de políticas de seguridad. Adopción de OWASP Top 10, como guía de buenas prácticas de seguridad. Analisis de vulnerabilidades en aplicaciones web, con SAST, DAST y SCA. Mitiagación de vulnerabilidades.",
    "experience.university.date": "Agosto 2022",
    "experience.university.title": "Practica Laboral - Desarrollo Web",
    "experience.university.company": "Universidad del Cauca",
    "experience.university.description":
      "Modelado de una problemática de la vida real, para la creación de una aplicación web. Desarrollo de una aplicación web con PHP, HTML, CSS y JavaScript. Implementación de una base de datos relacional con MySQL. Despliegue de la aplicación en un servidor on-premise de la universidad.",
    "footer.rights": "Todos los derechos reservados.",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "hero.title": "Hi, I'm Andrés",
    "hero.subtitle": "Electronic and Telecommunications Engineer",
    "hero.description":
      "Web developer specialized in modern technologies and cybersecurity.",
    "hero.badge": "Available for work",
    "hero.greeting": "Hey, I'm Andres Diago",
    "hero.experience": "+3 years of experience.",
    "hero.location": "from Popayán, Colombia 🇨🇴. Full stack web developer.",
    "hero.contact": "Contact me",
    "hero.linkedin": "LinkedIn",
    "about.title": "About me",
    "about.description":
      "I'm Leo! I entered the world of Electronics because of my love for robotics and IoT, but I moved to Programming and Cybersecurity. Since then I enjoy creating and securing web experiences for users.",
    "about.paragraph1":
      "I'm Andres Diago! I entered the world of Electronics because of my love for robotics and IoT, but I moved to Programming and Cybersecurity. Since then I enjoy creating and securing web experiences for users.",
    "about.paragraph2":
      "Among my achievements, I highlight that during my studies I was a network infrastructure monitor. Additionally, I did an internship with the university where I learned to model a problem and deliver a technological solution. I love testing and pentesting, I believe in their importance, and I like to share my knowledge about it.",
    "about.paragraph3":
      "I have experience developing web applications and performing pentesting on web applications. With this I have learned to identify common vulnerabilities and mitigate them.",
    "experience.title": "Work Experience",
    "projects.title": "Projects",
    "projects.preview": "Preview",
    "projects.code": "Code",
    "projects.movies.title": "Movies App",
    "projects.movies.description":
      "Movie application built with Next.js 15 and Tailwind CSS. Allows users to search for movies, view details and explore different genres. Uses The Movie Database (TMDB) API to get updated information about movies. It's a PWA (Progressive Web App) that can be installed on mobile and desktop devices.",
    "projects.todo.title": "TodoApp",
    "projects.todo.description":
      "This project is a simple Todo application built with React. It allows users to create, delete, and manage their todos. The application leverages React hooks for state management and uses localStorage to persist todos across browser sessions. Using React 18.",
    "projects.store.title": "Virtual Store",
    "projects.store.description":
      "Virtual store application created with Angular. Allows users to view products, add them to cart and make purchases. The application uses Angular services for data management and routes for navigation between different views.",
    "projects.backend.title": "Virtual Store - NodeJs Backend",
    "projects.backend.description":
      "REST API for the virtual store created with Node.js 20 and Express 4.18. Allows the virtual store application to perform CRUD operations on the database. The API uses Express for route creation and PostgreSQL as database.",
    "projects.simplixy.title": "Simplixity Chat",
    "projects.simplixy.description":
      "Multi-tenant SaaS WhatsApp messaging platform with real-time chat capabilities. Integrates Meta's WhatsApp Business API, asynchronous processing with BullMQ and Redis, and automated responses using OpenAI Assistants bots. Complete system with React + TypeScript frontend and Node.js + Express backend with PostgreSQL.",
    "experience.current.date": "Currently...",
    "experience.current.title": "Backend Developer",
    "experience.current.company": "TBBC",
    "experience.current.description":
      "Web application development. RESTful services implementation. Microservices creation with Node.js and Express. Authentication and authorization with JWT. Unit and integration testing implementation. Cloud services integration with AWS, for serverless applications.",
    "experience.intern.date": "September 2023",
    "experience.intern.title": "Professional Internship - Cybersecurity",
    "experience.intern.company": "TBBC",
    "experience.intern.description":
      "Support in ISO 27001 standard implementation. Security policy creation. OWASP Top 10 adoption as security best practices guide. Web application vulnerability analysis with SAST, DAST and SCA. Vulnerability mitigation.",
    "experience.university.date": "August 2022",
    "experience.university.title": "Work Internship - Web Development",
    "experience.university.company": "Universidad del Cauca",
    "experience.university.description":
      "Real-life problem modeling for web application creation. Web application development with PHP, HTML, CSS and JavaScript. Relational database implementation with MySQL. Application deployment on university's on-premise server.",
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
