import { Check } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data/resume.js'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Skills & qualifications">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.07}>
            <div className="card card-hover h-full p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white">{g.group}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {g.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-500" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
