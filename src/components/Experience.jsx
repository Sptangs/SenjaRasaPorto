import { Briefcase } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolio'

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Perjalanan
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Pengalaman &amp; Pendidikan
        </h2>

        <div className="mt-10 space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
          {EXPERIENCES.map((exp) => (
            <div key={`${exp.period}-${exp.title}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-600 bg-white dark:border-indigo-400 dark:bg-slate-950"
              />
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {exp.place}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
