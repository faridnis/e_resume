import { Mail } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/resume.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <Reveal>
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
          <h3 className="relative max-w-xl text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Have a role, project or question? I&apos;d love to hear from you.
          </h3>
          <p className="relative mt-3 max-w-xl text-slate-600 dark:text-slate-400">
            I&apos;m always open to new opportunities and interesting conversations.
          </p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary"><Mail size={16} /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon className="h-4 w-4" /> GitHub</a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
