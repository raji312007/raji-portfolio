import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function ServicesSection() {
  const { services } = usePortfolio()
  return (
    <Section id="services" eyebrow="Interests" title="Areas of Interest & Learning">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.08}>
            <div className="card flex h-full items-center gap-5 p-6 transition hover:-translate-y-1 hover:border-accent-magenta/60">
              <span className="accent-text text-4xl font-semibold">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-lg font-medium text-white">{s.title}</h3>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
