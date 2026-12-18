import Reveal from './Reveal.jsx'

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{title}</h2>
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  )
}
