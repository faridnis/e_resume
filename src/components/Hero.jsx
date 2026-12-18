import { motion } from 'framer-motion'
import { ArrowUpRight, Download, MapPin } from 'lucide-react'
import { profile, stats } from '../data/resume.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden">
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute top-40 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(100,116,139,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,.08)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:pt-44 sm:pb-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="chip gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl dark:text-white">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="mt-4 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">{profile.title}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">Get in touch <ArrowUpRight size={16} /></a>
            <a href={profile.cv} download className="btn-ghost"><Download size={16} /> Download CV</a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-lg p-2.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"><GithubIcon className="h-5 w-5" /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-lg p-2.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"><LinkedinIcon className="h-5 w-5" /></a>
            </div>
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-slate-500"><MapPin size={16} /> {profile.location}</p>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 grid max-w-3xl gap-4 sm:grid-cols-3"
        >
          {stats.map((s) => (
            <div key={s.label} className="card flex flex-col p-5">
              <dt className="order-2 mt-1 text-sm text-slate-500">{s.label}</dt>
              <dd className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </header>
  )
}
