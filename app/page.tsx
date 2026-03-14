import Image from "next/image";
import Link from "next/link";

const mockPosts = [
  {
    id: 1,
    title: "Introducción a Next.js 15",
    summary: "Descubre las nuevas características y mejoras de Next.js 15",
    image: "/next.svg"
  },
  {
    id: 2,
    title: "Tailwind CSS: Guía Completa",
    summary: "Todo lo que necesitas saber sobre Tailwind CSS",
    image: "/next.svg"
  },
  {
    id: 3,
    title: "React Server Components",
    summary: "Aprende sobre los componentes del servidor en React",
    image: "/next.svg"
  }
];

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Image
            className="dark:invert mx-auto mb-8"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={36}
            priority
          />
          
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            Bienvenido a Mi Aplicación
          </h1>
          
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-2xl mx-auto">
            Una aplicación web moderna construida con Next.js, React y Tailwind CSS.
            Explora nuestras páginas y descubre todo lo que tenemos para ofrecer.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
            >
              Ver Blog
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-medium rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Conocer Más
            </Link>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="bg-white dark:bg-zinc-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <Image
                  src="/next.svg"
                  alt="About me"
                  width={600}
                  height={400}
                  className="w-full h-80 object-contain rounded-lg shadow-lg dark:invert"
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
                    width={500}
                    height={250}
                    className="w-full h-48 object-contain rounded-lg dark:invert"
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
                  href="/blog/featured"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Leer más
                </Link>
              </div>

              {/* Posts List */}
              <div className="space-y-6">
                {mockPosts.map((post) => (
                  <div key={post.id} className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800">
                    <div className="flex gap-4">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={80}
                        height={80}
                        className="w-20 h-20 object-contain rounded-lg dark:invert flex-shrink-0"
                      />
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                          {post.title}
                        </h4>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                          {post.summary}
                        </p>
                        <Link
                          href={`/blog/${post.id}`}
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

    </div>
  );
}
