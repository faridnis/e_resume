import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { experience } from '../data/resume.js'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative ml-3 border-l border-slate-200 dark:border-white/10">
        {experience.map((job) => (
          <li key={job.role + job.period} className="mb-10 ml-8 last:mb-0">
            <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full border-2 border-brand-500 bg-slate-50 dark:bg-[#0b0f19]" />
            <Reveal>
              <div className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{job.role}</h3>
                    <p className="font-medium text-brand-500">{job.company}</p>
                    <p className="text-sm text-slate-500">{job.place}</p>
                  </div>
                  <span className="chip">{job.period}</span>
                </div>
                <p className="mt-4 text-slate-600 dark:text-slate-400">{job.summary}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm marker:text-brand-500">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
