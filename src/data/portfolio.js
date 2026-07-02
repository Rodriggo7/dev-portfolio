export const personalInfo = {
  name: "Rodrigo Rivera",
  role: "Junior Full Stack / Backend Developer",
  location: "San Juan, Argentina",
  email: "rodriggo5r17@gmail.com",
  github: "https://github.com/Rodriggo7",
  linkedin: "https://linkedin.com/in/rodrigo-lucero-dev",
  about: "Desarrollador enfocado en Backend y Full-Stack con formación académica en Desarrollo de Software. Poseo conocimientos sólidos en diseño de APIs REST, programación orientada a objetos (POO) y Arquitectura Limpia. Mi historial laboral de 6 años en atención al cliente y gestión me ha brindado excelentes habilidades de comunicación, organización y resolución de problemas para integrarme rápidamente a equipos de desarrollo IT.",
};

export const stack = [
  { name: "C# / .NET 8", icon: "code" },
  { name: "Node.js / Express", icon: "javascript" },
  { name: "React / Native", icon: "web" },
  { name: "SQL (PostgreSQL)", icon: "storage" },
  { name: "MongoDB", icon: "database" },
  { name: "Docker", icon: "dock" }
];

export const projects = [
  {
    title: "E-Commerce API RESTful",
    description: "API escalable utilizando .NET 8. Sistema separado en capas siguiendo Clean Architecture y Domain-Driven Design (DDD). Implementación de patrón CQRS y MediatR, junto con seguridad JWT y control de acceso basado en roles.",
    tags: ["C#", ".NET 8", "CQRS", "SQL Server"],
    github: "https://github.com/Rodriggo7/ecommerce.git",
    demo: "#",
    image: "/ecommerce.jpg"
  },
  {
    title: "Sistema de Gestión de Notas",
    description: "Single Page Application (SPA) full stack. Backend API RESTful escalable con Node.js, Express y Prisma ORM. Entorno automatizado con Docker y frontend con React, Tailwind CSS y Context API.",
    tags: ["React", "Node.js", "PostgreSQL", "Docker"],
    github: "https://github.com/Rodriggo7/notes-app.git",
    demo: "#",
    image: "/notes.jpg"
  },
  {
    title: "Proyecto Coffee (Web & Mobile)",
    description: "Aplicación full stack para una cafetería que permite gestionar productos y fidelización de clientes. Incluye un panel administrativo web y una app mobile con persistencia de sesión.",
    tags: ["React Native", "Expo", "Express", "MongoDB"],
    github: "https://github.com/Rodriggo7",
    demo: "#",
    image: "/coffee.jpg"
  },
  {
    title: "Duelus",
    description: "Aplicación web y móvil diseñada específicamente para brindar apoyo integral y acompañamiento a personas que atraviesan un proceso de duelo. (En desarrollo).",
    tags: ["React", "Node.js", "UI/UX"],
    github: "https://github.com/Rodriggo7",
    demo: "#",
    image: "/duelus.jpg"
  }
];

export const experience = [
  {
    role: "Asistente Administrativo y Ventas",
    company: "Ángeles (Negocio Familiar)",
    date: "Jul 2019 - Presente",
    description: "Implementación de herramientas digitales para optimizar procesos internos e inventario. Atención al cliente personalizada, resolución de conflictos y coordinación de tareas manejando múltiples prioridades."
  },
  {
    role: "Mozo",
    company: "Resto Bar (Flores)",
    date: "Ene 2019 - Jul 2019",
    description: "Servicio de atención al cliente en entorno dinámico y de alta rotación. Coordinación eficaz con áreas de cocina y barra, y manejo de cobro con precisión financiera."
  }
];

export const education = [
  {
    degree: "Tecnicatura Universitaria en Desarrollo de Software",
    institution: "Universidad Católica de Cuyo",
    date: "2024 - Presente",
    description: "3° año en curso. Formación sólida en programación orientada a objetos, bases de datos y desarrollo de sistemas."
  },
  {
    degree: "Diplomatura en Manejo de Versiones Git y GitHub",
    institution: "Universidad Católica de Cuyo",
    date: "2024",
    description: "Especialización en control de versiones y flujos de trabajo colaborativos."
  }
];