import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile, stack } from '../data/resume.js'

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineering that keeps the factory floor moving">
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="space-y-5 text-lg leading-relaxed lg:col-span-3">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="card p-6">
            <h3 className="font-semibold text-slate-900 dark:text-white">Tech stack & tools</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {stack.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
