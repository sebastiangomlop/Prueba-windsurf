// Bun.js HTTP Server
// Data extracted from app/about/page.tsx

const mockProjects = [
  {
    id: 1,
    title: "Terrabonga - S408 E-commerce Platform",
    description: " Plataforma de comercio electrónico moderna con Next.js",
    image: "/next.svg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    type: "project"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Aplicación de gestión de tareas con funcionalidades avanzadas",
    image: "/next.svg",
    technologies: ["React", "Node.js", "MongoDB"],
    type: "project"
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Sitio web de portafolio personal con diseño responsivo",
    image: "/next.svg",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    type: "project"
  },
  {
    id: 4,
    title: "Blog Platform",
    description: "Plataforma de blog con CMS integrado y SEO optimizado",
    image: "/next.svg",
    technologies: ["Next.js", "Sanity", "Vercel"],
    type: "project"
  }
];

const mockTalks = [
  {
    id: 5,
    title: "El Futuro del Desarrollo Web con Next.js",
    description: "Exploramos las últimas tendencias y características de Next.js 15, incluyendo Server Components y Turbopack.",
    summary: "Una charla completa sobre las innovaciones más recientes en el ecosistema de Next.js y su impacto en el desarrollo moderno.",
    image: "/next.svg",
    event: "React Conference 2024",
    duration: "45 min",
    type: "talk"
  },
  {
    id: 6,
    title: "TypeScript: Más Allá de los Tipos Básicos",
    description: "Técnicas avanzadas de TypeScript para crear aplicaciones más robustas y mantenibles.",
    summary: "Descubre patrones avanzados, utility types, y mejores prácticas para aprovechar al máximo TypeScript en proyectos reales.",
    image: "/next.svg",
    event: "TypeScript Meetup",
    duration: "30 min",
    type: "talk"
  }
];

// Combine all posts (projects + talks)
const allPosts = [...mockProjects, ...mockTalks];

// Create Bun HTTP server
const server = Bun.serve({
  port: 3001,
  routes: {
    "/posts": {
      GET: () => {
        return Response.json({
          success: true,
          data: allPosts,
          total: allPosts.length
        });
      }
    }
  }
});

console.log(`🚀 Bun server running at ${server.url}`);
console.log(`📝 Posts endpoint: ${server.url}posts`);
