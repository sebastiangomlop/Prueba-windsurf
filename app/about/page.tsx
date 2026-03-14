import Image from "next/image";
import Link from "next/link";
import { fetchProjects, fetchTalks } from "@/lib/api";

export default async function About() {
  // Fetch data from API
  const [projects, talks] = await Promise.all([
    fetchProjects(),
    fetchTalks()
  ]);
  return (
    <div>

      {/* Main Content */}
      <main>
        {/* About Me Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="order-2 lg:order-1">
                    <Image
                      src="/next.svg"
                      alt="Foto de perfil del desarrollador"
                      width={400}
                      height={400}
                      className="w-full h-auto rounded-2xl shadow-lg dark:invert"
                    />
                  </div>
                  <div className="order-1 lg:order-2">
                    <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
                      About me
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
                      Soy un desarrollador full-stack apasionado por crear experiencias web modernas y funcionales. 
                      Con más de 5 años de experiencia en el desarrollo de aplicaciones web.
                    </p>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
                      Me especializo en React, Next.js, TypeScript y tecnologías frontend modernas. 
                      Me encanta resolver problemas complejos y crear soluciones elegantes.
                    </p>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
                      Cuando no estoy programando, disfruto compartir conocimiento a través de charlas técnicas 
                      y contribuir a proyectos de código abierto.
                    </p>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
                      Siempre estoy buscando nuevos desafíos y oportunidades para crecer profesionalmente 
                      mientras ayudo a otros desarrolladores en su camino.
                    </p>
                    <Link
                      href="mailto:contact@example.com"
                      className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Contactar
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 text-center mb-12">
                Projects
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {projects.map((project) => (
                  <div 
                    key={project.id}
                    className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-video bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={64}
                        height={64}
                        className="w-16 h-16 object-contain dark:invert"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-zinc-600 dark:text-zinc-400 mb-4 text-sm">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Talks Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 text-center mb-12">
                Talks
              </h2>
              
              <div className="grid lg:grid-cols-2 gap-8">
                {talks.map((talk) => (
                  <div 
                    key={talk.id}
                    className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
                          <Image
                            src={talk.image}
                            alt={talk.title}
                            width={48}
                            height={48}
                            className="w-12 h-12 object-contain dark:invert"
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                          {talk.title}
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-2 text-sm">
                          {talk.description}
                        </p>
                        <p className="text-zinc-500 dark:text-zinc-500 mb-4 text-sm">
                          {talk.summary}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-zinc-500 dark:text-zinc-500">
                            <span>{talk.event}</span> • <span>{talk.duration}</span>
                          </div>
                          <Link
                            href="#"
                            className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Ver charla
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
