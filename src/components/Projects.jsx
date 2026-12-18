import { Cloud, Cog, Database, Factory, Plug, Wrench } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { projects } from '../data/resume.js'

const icons = { cog: Cog, factory: Factory, plug: Plug, database: Database, cloud: Cloud, wrench: Wrench }

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Projects & accomplishments">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const Icon = icons[p.icon] ?? Cog
          return (
            <Reveal key={p.title} delay={(i % 3) * 0.07}>
              <article className="card card-hover h-full p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
