import Image from "next/image";
import Link from "next/link";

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
  },
  {
    id: 4,
    slug: "desarrollo-web-moderno",
    title: "Desarrollo Web Moderno",
    summary: "Las mejores prácticas para el desarrollo web actual",
    image: "/next.svg"
  },
  {
    id: 5,
    slug: "typescript-para-principiantes",
    title: "TypeScript para Principiantes",
    summary: "Aprende TypeScript desde cero con ejemplos prácticos",
    image: "/next.svg"
  },
  {
    id: 6,
    slug: "optimizacion-rendimiento-web",
    title: "Optimización de Rendimiento Web",
    summary: "Técnicas para mejorar la velocidad de tu sitio web",
    image: "/next.svg"
  }
];

export default function Blog() {
  return (
    <div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Featured Post Section */}
          <section className="mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <Image
                  src="/next.svg"
                  alt="Featured post"
                  width={600}
                  height={400}
                  className="w-full h-64 object-contain rounded-lg shadow-lg dark:invert"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
                  El Futuro del Desarrollo Web: Tendencias 2024
                </h1>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
                  Explora las tendencias emergentes en el desarrollo web y cómo están 
                  transformando la manera en que construimos aplicaciones modernas.
                </p>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
                  Desde nuevos frameworks hasta mejores prácticas de performance, 
                  descubre todo lo que necesitas saber para mantenerte actualizado.
                </p>
                <Link
                  href="/blog/primer-post"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Leer más
                </Link>
              </div>
            </div>
          </section>

          {/* Posts Grid */}
          <section>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-12 text-center">
              Últimos Artículos
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {mockPosts.map((post) => (
                <article 
                  key={post.id}
                  className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={120}
                      height={120}
                      className="w-24 h-24 object-contain rounded-lg dark:invert flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                        {post.title}
                      </h3>
                      <p className="text-zinc-600 dark:text-zinc-400 mb-4 text-sm leading-relaxed">
                        {post.summary}
                      </p>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm"
                      >
                        Leer →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

    </div>
  );
}
