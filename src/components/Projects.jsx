import { useState } from 'react'
import { ExternalLink, Eye, Layers } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio'

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Semua')

  const filteredProjects =
    activeCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Portofolio Pilihan
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Proyek &amp; Eksplorasi Desain
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter kategori proyek"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isExternalDemo = project.demoUrl.startsWith('http')
            const isExternalRepo = project.repoUrl.startsWith('http')

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/40"
              >
                <div>
                  <div className="mb-5 h-36 overflow-hidden rounded-xl border border-slate-200/80 bg-[#fcebde] dark:border-slate-800">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <span className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {project.category}
                  </span>

                  <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 text-xs font-semibold dark:border-slate-800">
                    <a
                      href={project.demoUrl}
                      target={isExternalDemo ? '_blank' : undefined}
                      rel={isExternalDemo ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Buka Prototype
                    </a>
                    <a
                      href={project.repoUrl}
                      target={isExternalRepo ? '_blank' : undefined}
                      rel={isExternalRepo ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    >
                      {isExternalRepo ? (
                        <Layers className="h-3.5 w-3.5" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" />
                      )}
                      {isExternalRepo ? 'Lihat Figma' : 'Hubungi'}
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
