import { notFound } from 'next/navigation';
import Image from "next/image";
import Link from 'next/link';

const mockPosts = [
  {
    id: 1,
    slug: "introduccion-nextjs-15",
    title: "Introducción a Next.js 15",
    summary: "Descubre las nuevas características y mejoras de Next.js 15",
    image: "/next.svg"
  },
  {
    id: 2,
    slug: "tailwind-css-guia-completa",
    title: "Tailwind CSS: Guía Completa",
    summary: "Todo lo que necesitas saber sobre Tailwind CSS",
    image: "/next.svg"
  },
  {
    id: 3,
    slug: "react-server-components",
    title: "React Server Components",
    summary: "Aprende sobre los componentes del servidor en React",
    image: "/next.svg"
  }
];

// Datos de ejemplo para los posts del blog
const blogPosts = [
  {
    id: 1,
    slug: 'primer-post',
    title: 'Mi Primer Post del Blog',
    content: `
      <p>Bienvenido a nuestro primer post del blog. Este es un ejemplo de cómo se vería un artículo completo en nuestra aplicación Next.js.</p>
      
      <h2>¿Qué encontrarás aquí?</h2>
      <p>En este blog compartiremos:</p>
      <ul>
        <li>Tutoriales de desarrollo web</li>
        <li>Mejores prácticas</li>
        <li>Experiencias y aprendizajes</li>
        <li>Novedades en tecnología</li>
      </ul>
      
      <h2>Nuestro enfoque</h2>
      <p>Creemos en compartir conocimiento de manera clara y práctica. Cada artículo está pensado para aportar valor real a la comunidad de desarrolladores.</p>
      
      <p>¡Esperamos que disfrutes leyendo nuestro contenido!</p>
    `,
    date: '2024-03-07',
    author: 'Autor Ejemplo'
  },
  {
    id: 2,
    slug: 'introduccion-nextjs-15',
    title: 'Introducción a Next.js 15',
    content: `
      <p>Next.js 15 trae consigo una serie de mejoras significativas que revolucionan el desarrollo web moderno. En este artículo exploraremos las características más destacadas.</p>
      
      <h2>Nuevas características principales</h2>
      <p>Las mejoras más importantes incluyen:</p>
      <ul>
        <li>Mejor rendimiento del compilador Turbopack</li>
        <li>Optimizaciones en Server Components</li>
        <li>Nuevas funciones de caching</li>
        <li>Mejoras en el App Router</li>
      </ul>
      
      <h2>Turbopack: El futuro del bundling</h2>
      <p>Turbopack es hasta 10x más rápido que Webpack, proporcionando una experiencia de desarrollo increíblemente fluida.</p>
      
      <h2>Server Components mejorados</h2>
      <p>Los React Server Components ahora ofrecen mejor integración y rendimiento, permitiendo aplicaciones más rápidas y eficientes.</p>
      
      <h2>Conclusión</h2>
      <p>Next.js 15 establece un nuevo estándar para el desarrollo web moderno. ¡Es hora de actualizar tus proyectos!</p>
    `,
    date: '2024-03-08',
    author: 'Tech Expert'
  },
  {
    id: 3,
    slug: 'tailwind-css-guia-completa',
    title: 'Tailwind CSS: Guía Completa',
    content: `
      <p>Tailwind CSS ha revolucionado la forma en que escribimos estilos. Esta guía completa te enseñará todo lo que necesitas saber.</p>
      
      <h2>¿Qué es Tailwind CSS?</h2>
      <p>Tailwind es un framework CSS utility-first que te permite construir interfaces personalizadas rápidamente sin salir de tu HTML.</p>
      
      <h2>Ventajas principales</h2>
      <ul>
        <li>Desarrollo más rápido</li>
        <li>Consistencia en el diseño</li>
        <li>Tamaño optimizado del CSS final</li>
        <li>Altamente personalizable</li>
      </ul>
      
      <h2>Instalación y configuración</h2>
      <p>Para comenzar con Tailwind CSS:</p>
      <pre><code>npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p</code></pre>
      
      <h2>Clases utility más útiles</h2>
      <p>Algunas de las clases más utilizadas incluyen flexbox, grid, spacing, y responsive design utilities.</p>
      
      <h2>Mejores prácticas</h2>
      <p>Aprende a organizar tus clases, usar componentes reutilizables y mantener un código limpio y mantenible.</p>
    `,
    date: '2024-03-09',
    author: 'CSS Master'
  },
  {
    id: 4,
    slug: 'react-server-components',
    title: 'React Server Components',
    content: `
      <p>Los React Server Components representan un cambio paradigmático en cómo construimos aplicaciones React. Descubre su poder.</p>
      
      <h2>¿Qué son los Server Components?</h2>
      <p>Los Server Components se ejecutan en el servidor y permiten renderizar componentes sin enviar JavaScript al cliente.</p>
      
      <h2>Beneficios principales</h2>
      <ul>
        <li>Mejor rendimiento</li>
        <li>Menor bundle size</li>
        <li>Acceso directo a recursos del servidor</li>
        <li>SEO mejorado</li>
      </ul>
      
      <h2>Cuándo usar Server Components</h2>
      <p>Son ideales para:</p>
      <ul>
        <li>Contenido estático</li>
        <li>Fetching de datos</li>
        <li>Componentes que no requieren interactividad</li>
      </ul>
      
      <h2>Ejemplo práctico</h2>
      <p>Un componente servidor típico puede hacer fetch de datos directamente sin necesidad de useEffect o useState.</p>
      
      <h2>Consideraciones importantes</h2>
      <p>Recuerda que los Server Components no pueden usar hooks de React ni manejar eventos del navegador.</p>
    `,
    date: '2024-03-10',
    author: 'React Expert'
  },
  {
    id: 5,
    slug: 'desarrollo-web-moderno',
    title: 'Desarrollo Web Moderno',
    content: `
      <p>El desarrollo web ha evolucionado dramáticamente. Exploremos las tendencias y herramientas que definen el desarrollo moderno.</p>
      
      <h2>Tecnologías fundamentales</h2>
      <p>El stack moderno incluye:</p>
      <ul>
        <li>Frameworks como Next.js, Nuxt.js, SvelteKit</li>
        <li>TypeScript para type safety</li>
        <li>Tailwind CSS para estilos</li>
        <li>Herramientas de build como Vite</li>
      </ul>
      
      <h2>Arquitectura moderna</h2>
      <p>Las aplicaciones modernas adoptan arquitecturas como:</p>
      <ul>
        <li>JAMstack</li>
        <li>Microservicios</li>
        <li>Edge computing</li>
        <li>Serverless functions</li>
      </ul>
      
      <h2>Mejores prácticas</h2>
      <p>El desarrollo moderno enfatiza:</p>
      <ul>
        <li>Performance first</li>
        <li>Accesibilidad</li>
        <li>SEO optimization</li>
        <li>Developer experience</li>
      </ul>
      
      <h2>Herramientas de desarrollo</h2>
      <p>Las herramientas esenciales incluyen linters, formatters, testing frameworks y herramientas de CI/CD.</p>
    `,
    date: '2024-03-11',
    author: 'Web Developer'
  },
  {
    id: 6,
    slug: 'typescript-para-principiantes',
    title: 'TypeScript para Principiantes',
    content: `
      <p>TypeScript ha se ha convertido en el estándar para el desarrollo JavaScript moderno. Aprende desde lo básico hasta conceptos avanzados.</p>
      
      <h2>¿Por qué TypeScript?</h2>
      <p>TypeScript ofrece:</p>
      <ul>
        <li>Type safety en tiempo de compilación</li>
        <li>Mejor IntelliSense y autocompletado</li>
        <li>Refactoring más seguro</li>
        <li>Documentación implícita del código</li>
      </ul>
      
      <h2>Tipos básicos</h2>
      <p>Los tipos fundamentales incluyen:</p>
      <pre><code>let nombre: string = "Juan";
let edad: number = 25;
let activo: boolean = true;</code></pre>
      
      <h2>Interfaces y tipos</h2>
      <p>Define la forma de tus objetos:</p>
      <pre><code>interface Usuario {
  nombre: string;
  edad: number;
  email?: string;
}</code></pre>
      
      <h2>Funciones tipadas</h2>
      <p>Las funciones pueden tener tipos para parámetros y valores de retorno.</p>
      
      <h2>Generics</h2>
      <p>Los generics permiten crear componentes reutilizables que funcionan con múltiples tipos.</p>
    `,
    date: '2024-03-12',
    author: 'TypeScript Guru'
  },
  {
    id: 7,
    slug: 'optimizacion-rendimiento-web',
    title: 'Optimización de Rendimiento Web',
    content: `
      <p>El rendimiento web es crucial para la experiencia del usuario y el SEO. Aprende las técnicas más efectivas para optimizar tu sitio.</p>
      
      <h2>Métricas importantes</h2>
      <p>Las Core Web Vitals incluyen:</p>
      <ul>
        <li>Largest Contentful Paint (LCP)</li>
        <li>First Input Delay (FID)</li>
        <li>Cumulative Layout Shift (CLS)</li>
      </ul>
      
      <h2>Optimización de imágenes</h2>
      <p>Técnicas clave:</p>
      <ul>
        <li>Usar formatos modernos (WebP, AVIF)</li>
        <li>Lazy loading</li>
        <li>Responsive images</li>
        <li>Compresión adecuada</li>
      </ul>
      
      <h2>Optimización de JavaScript</h2>
      <p>Estrategias efectivas:</p>
      <ul>
        <li>Code splitting</li>
        <li>Tree shaking</li>
        <li>Minificación</li>
        <li>Caching estratégico</li>
      </ul>
      
      <h2>Herramientas de medición</h2>
      <p>Usa herramientas como Lighthouse, PageSpeed Insights y Web Vitals para monitorear el rendimiento.</p>
    `,
    date: '2024-03-13',
    author: 'Performance Expert'
  }
];

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPost({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  // Handle both slug and numeric ID routing
  let post = blogPosts.find(p => p.slug === slug);
  
  // If not found by slug, try to find by ID (for numeric routes like /blog/1)
  if (!post && !isNaN(Number(slug))) {
    post = blogPosts.find(p => p.id === Number(slug));
  }
  
  if (!post) {
    notFound();
  }

  return (
    <div>

      {/* Main Content */}
      <main>
        {/* Hero Section - Full Width */}
        <section className="bg-white dark:bg-zinc-900 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <Link 
                  href="/blog"
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                >
                  ← Volver al blog
                </Link>
              </div>
              
              <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
                {post.title}
              </h1>
              
              <div className="flex items-center text-zinc-600 dark:text-zinc-400 text-lg mb-12">
                <span>Por {post.author}</span>
                <span className="mx-3">•</span>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>

              <div className="prose prose-xl dark:prose-invert max-w-none">
                <div 
                  dangerouslySetInnerHTML={{ __html: post.content }}
                  className="text-zinc-900 dark:text-zinc-100 leading-relaxed"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <Image
                    src="/next.svg"
                    alt="About me"
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-lg shadow-lg dark:invert"
                  />
                </div>
                <div className="order-1 lg:order-2">
                  <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
                    About me
                  </h2>
                  <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
                    Soy un desarrollador apasionado por crear experiencias web modernas y funcionales. 
                    Con experiencia en React, Next.js y tecnologías frontend, me enfoco en construir 
                    aplicaciones que sean tanto hermosas como performantes.
                  </p>
                  <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
                    Mi objetivo es siempre mantenerme actualizado con las últimas tendencias y 
                    mejores prácticas del desarrollo web para ofrecer soluciones de calidad.
                  </p>
                  <Link
                    href="/about"
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Ver más
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 text-center mb-4">
                Blog
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 text-center mb-12">
                A la izquierda, un artículo destacado (título, resumen y botón "Leer más"); 
                a la derecha, lista de 3 posts
              </p>
              
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Featured Article */}
                <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
                  <div className="mb-6">
                    <Image
                      src="/next.svg"
                      alt="Featured article"
                      width={600}
                      height={300}
                      className="w-full h-64 object-contain rounded-lg dark:invert"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                    Artículo Destacado: El Futuro del Desarrollo Web
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                    Explora las tendencias emergentes en el desarrollo web y cómo están 
                    transformando la manera en que construimos aplicaciones modernas. 
                    Desde nuevos frameworks hasta mejores prácticas de performance.
                  </p>
                  <Link
                    href="/blog/primer-post"
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Leer más
                  </Link>
                </div>

                {/* Posts List */}
                <div className="space-y-6">
                  {mockPosts.map((blogPost) => (
                    <div key={blogPost.id} className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
                      <div className="flex gap-4">
                        <Image
                          src={blogPost.image}
                          alt={blogPost.title}
                          width={80}
                          height={80}
                          className="w-20 h-20 object-contain rounded-lg dark:invert flex-shrink-0"
                        />
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                            {blogPost.title}
                          </h4>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                            {blogPost.summary}
                          </p>
                          <Link
                            href={`/blog/${blogPost.slug}`}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
                          >
                            Leer →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}

// Generar metadata dinámicamente
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return {
      title: 'Post no encontrado'
    };
  }
  
  return {
    title: post.title,
    description: `Artículo por ${post.author} - ${post.title}`
  };
}
