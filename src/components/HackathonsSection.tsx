import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function HackathonsSection() {
  const { hackathons } = usePortfolio()
  return (
    <Section id="hackathons" eyebrow="Participation" title="Hackathons & Events">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hackathons.map((h, i) => (
          <Reveal key={h.name} delay={(i % 3) * 0.08}>
            <article className="card group h-full p-6 transition hover:-translate-y-1 hover:border-accent-magenta/60">
              <span className="accent-text text-3xl font-semibold">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-medium text-white">{h.name}</h3>
              {h.organizer && <p className="mt-2 text-sm text-slate-400">Organized by {h.organizer}</p>}
              <p className="mt-1 text-sm text-slate-300">{h.format}</p>
              <span className="chip mt-4 inline-block">{h.status}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
