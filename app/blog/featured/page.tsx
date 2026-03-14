import Image from "next/image";
import Link from "next/link";

export default function FeaturedPost() {
  return (
    <div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link 
            href="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-8"
          >
            ← Volver al Blog
          </Link>

          {/* Article Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              El Futuro del Desarrollo Web
            </h1>
            <div className="flex items-center text-zinc-600 dark:text-zinc-400 mb-6">
              <span>Publicado el 15 de marzo, 2024</span>
              <span className="mx-2">•</span>
              <span>8 min de lectura</span>
            </div>
            <Image
              src="/next.svg"
              alt="El Futuro del Desarrollo Web"
              width={800}
              height={400}
              className="w-full h-64 object-contain rounded-lg dark:invert"
            />
          </header>

          {/* Article Content */}
          <article className="prose prose-zinc dark:prose-invert max-w-none">
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6">
              El desarrollo web está evolucionando a un ritmo acelerado. Las nuevas tecnologías, 
              frameworks y metodologías están transformando la manera en que construimos aplicaciones 
              web modernas.
            </p>

            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-8 mb-4">
              Tendencias Emergentes
            </h2>
            
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Entre las tendencias más importantes que estamos viendo actualmente se encuentran:
            </p>

            <ul className="list-disc pl-6 text-zinc-600 dark:text-zinc-400 mb-6">
              <li>Server Components y renderizado híbrido</li>
              <li>Edge Computing y CDN inteligentes</li>
              <li>WebAssembly para aplicaciones de alto rendimiento</li>
              <li>Micro-frontends y arquitecturas distribuidas</li>
              <li>AI/ML integrado en el desarrollo frontend</li>
            </ul>

            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-8 mb-4">
              El Impacto de Next.js 15
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Next.js 15 ha introducido cambios revolucionarios que están redefiniendo el desarrollo 
              de aplicaciones React. Con mejoras en el App Router, Server Components más eficientes 
              y un mejor soporte para TypeScript, estamos viendo una nueva era en el desarrollo web.
            </p>

            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-8 mb-4">
              Mejores Prácticas para el Futuro
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Para mantenerse relevante en este panorama cambiante, es importante:
            </p>

            <ol className="list-decimal pl-6 text-zinc-600 dark:text-zinc-400 mb-6">
              <li>Adoptar un enfoque de desarrollo centrado en la performance</li>
              <li>Implementar estrategias de caching inteligentes</li>
              <li>Utilizar TypeScript para mayor robustez del código</li>
              <li>Optimizar para Core Web Vitals desde el inicio</li>
              <li>Considerar la accesibilidad como una prioridad, no una adición</li>
            </ol>

            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-8 mb-4">
              Conclusión
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              El futuro del desarrollo web es emocionante y lleno de oportunidades. Las herramientas 
              y tecnologías que tenemos a nuestra disposición nos permiten crear experiencias web 
              más rápidas, más accesibles y más engaging que nunca antes.
            </p>

            <p className="text-zinc-600 dark:text-zinc-400">
              Mantenerse actualizado con estas tendencias y adoptar las mejores prácticas nos 
              permitirá construir aplicaciones web que no solo cumplan con las expectativas 
              actuales, sino que también estén preparadas para el futuro.
            </p>
          </article>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between">
              <Link 
                href="/blog"
                className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
              >
                ← Volver al Blog
              </Link>
              <Link 
                href="/blog/1"
                className="inline-flex items-center px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-medium rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Siguiente Artículo →
              </Link>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
