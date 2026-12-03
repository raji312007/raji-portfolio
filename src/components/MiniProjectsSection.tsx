import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function MiniProjectsSection() {
  const { miniProjects } = usePortfolio()
  return (
    <Section id="mini-projects" eyebrow="Practice" title="Mini Projects">
      <div className="grid gap-5 md:grid-cols-3">
        {miniProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <article className="card flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-accent-orange/60">
              <span className="accent-text text-3xl font-semibold">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-medium text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{p.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {[...p.concepts, ...p.technologies].map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
