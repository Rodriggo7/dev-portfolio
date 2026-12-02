export const personalInfo = {
  name: "Rodrigo Rivera",
  role: "Desarrollador Full Stack orientado a Backend",
  location: "San Juan, Argentina · Remoto",
  email: "rodriggo5r17@gmail.com",
  github: "https://github.com/Rodriggo7",
  linkedin: "https://linkedin.com/in/rodrigo-lucero-dev",
  about:
    "Desarrollador Full Stack orientado a Backend, con experiencia en una plataforma SaaS multi-tenant en .NET 8 (Clean Architecture, JWT con RBAC, integración de la API de Anthropic y Docker) y proyectos full stack con el stack MERN y PostgreSQL. Trabajo con herramientas de desarrollo asistido por IA, revisando y entendiendo el código que produzco. Mis 6 años en atención al cliente y gestión administrativa me aportaron comunicación, organización y resolución de problemas para integrarme rápidamente a equipos de desarrollo.",
  contactIntro:
    "Actualmente estoy abierto a nuevas oportunidades profesionales en desarrollo Backend o Full Stack. Ya sea que tengas una propuesta, una consulta o simplemente quieras saludar, ¡intentaré responderte lo antes posible!",
  focusAreas: [
    { icon: "terminal", label: "Lógica Backend & APIs REST" },
    { icon: "architecture", label: "Clean Architecture & CQRS" },
    { icon: "database", label: "Bases de Datos SQL & NoSQL" },
    { icon: "design_services", label: "Integración UI/UX" },
  ],
};

export const stack = [
  { name: "C# / .NET 8", icon: "code" },
  { name: "Node.js / Express", icon: "javascript" },
  { name: "React / React Native", icon: "web" },
  { name: "PostgreSQL / SQL Server", icon: "storage" },
  { name: "MongoDB", icon: "database" },
  { name: "Docker", icon: "dock" },
  { name: "Clean Architecture / CQRS", icon: "account_tree" },
  { name: "Integración de IA (LLM)", icon: "smart_toy" },
];

// type: "Proyecto profesional" | "Proyecto académico" | "Challenge de práctica"
// icon: ícono de Material Symbols para el placeholder cuando falta la imagen
// demoLabel / demoNote: texto opcional del CTA y aclaración bajo la tarjeta
export const projects = [
  {
    title: "Growli",
    type: "Proyecto profesional",
    icon: "cloud",
    description:
      "Plataforma SaaS multi-tenant de microlearning corporativo con integración de IA. Como desarrollador backend, diseñé la base en .NET 8 con Clean Architecture y CQRS, la autenticación JWT con RBAC, el aislamiento multi-tenant, las invitaciones con correo transaccional, el motor de quizzes y la integración de la API de Anthropic con auditoría de costos.",
    tags: ["C#", ".NET 8", "PostgreSQL", "Docker", "Anthropic API"],
    github: null, // repositorio privado de la empresa
    demo: "https://growli-lab.site/login",
    demoLabel: "Ver sitio",
    demoNote:
      "Desarrollado para Corpintec. El acceso requiere credenciales corporativas.",
    image: "/projects/growli.webp",
  },
  {
    title: "E-Commerce API RESTful",
    type: "Proyecto académico",
    icon: "shopping_cart",
    description:
      "API REST para gestionar operaciones de compra garantizando la consistencia del stock y el cumplimiento de las reglas de negocio, mediante un modelo de dominio rico (DDD) y transacciones que abortan las operaciones inválidas. Clean Architecture en cuatro capas, CQRS con MediatR, JWT con RBAC y manejo de errores con ProblemDetails.",
    tags: ["C#", ".NET 8", "CQRS", "EF Core", "SQLite"],
    github: "https://github.com/Rodriggo7/ecommerce",
    demo: null,
    image: "/projects/ecommerce.webp",
  },
  {
    title: "Sistema de Gestión de Notas",
    type: "Challenge de práctica",
    icon: "note_alt",
    description:
      "Aplicación full stack para centralizar la gestión de notas, con operaciones CRUD y filtrado. SPA con React, Tailwind CSS y Context API, API RESTful con Node.js, Express y Prisma ORM sobre PostgreSQL, y entorno de desarrollo automatizado con Docker.",
    tags: ["React", "Node.js", "PostgreSQL", "Prisma", "Docker"],
    github: "https://github.com/Rodriggo7/notes-app",
    demo: null,
    image: "/projects/notes.webp",
  },
  {
    title: "Proyecto Coffee (Web & Mobile)",
    type: "Proyecto académico",
    icon: "local_cafe",
    description:
      "Ecosistema web y mobile para centralizar la gestión de una cafetería y mejorar la fidelización de sus clientes, integrado con una API REST que cubre productos, usuarios, autenticación por roles y un sistema de puntos y niveles. Incluye panel administrativo web y app mobile con persistencia de sesión.",
    tags: ["React", "React Native", "Expo", "Express", "MongoDB"],
    github: "https://github.com/Rodriggo7/coffee-project",
    demo: null,
    image: "/projects/coffee.webp",
  },
];

export const experience = [
  {
    role: "Desarrollador Backend",
    company: "Corpintec (Growli)",
    date: "Ago 2026 - Nov 2026",
    description:
      "Backend de una plataforma SaaS multi-tenant de microlearning corporativo en .NET 8 / ASP.NET Core con Clean Architecture, CQRS/MediatR, EF Core y PostgreSQL. Diseñé la base del backend, la autenticación JWT con RBAC y el aislamiento multi-tenant; desarrollé la gestión de tenants, las invitaciones con correo transaccional, el motor de quizzes y la integración de la API de Anthropic con patrón adapter/facade. Trabajo en equipo con ramas por feature y pull requests.",
  },
  {
    role: "Asistente Administrativo y Ventas",
    company: "Ángeles (Negocio Familiar)",
    date: "Jul 2019 - Presente",
    description:
      "Implementación de herramientas digitales para optimizar procesos internos e inventario. Atención al cliente personalizada, resolución de conflictos y coordinación de tareas manejando múltiples prioridades.",
  },
  {
    role: "Mozo",
    company: "Resto Bar (Flores)",
    date: "Ene 2019 - Jul 2019",
    description:
      "Servicio de atención al cliente en entorno dinámico y de alta rotación. Coordinación eficaz con áreas de cocina y barra, y manejo de cobro con precisión financiera.",
  },
];

export const education = [
  {
    degree: "Certificación Avanzada Full Stack Developer",
    institution: "ITBA | Instituto Tecnológico de Buenos Aires · Remoto",
    date: "Ago 2026 - Nov 2026",
    description:
      "Cursado finalizado; certificado en emisión. Formación full stack con el stack MERN.",
  },
  {
    degree: "Tecnicatura Universitaria en Desarrollo de Software",
    institution: "Universidad Católica de Cuyo",
    date: "2024 - Presente",
    description:
      "Cursado completo; proyecto final en curso. Formación en programación orientada a objetos, bases de datos y desarrollo de sistemas.",
  },
  {
    degree: "Diplomatura en Manejo de Versiones Git y GitHub",
    institution: "Universidad Católica de Cuyo",
    date: "2024",
    description:
      "Especialización en control de versiones y flujos de trabajo colaborativos.",
  },
];
