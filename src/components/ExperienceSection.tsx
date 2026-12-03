import { CheckCircle2 } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function ExperienceSection() {
  const { experience } = usePortfolio()
  return (
    <Section id="experience" eyebrow="Experience" title="Internship">
      <ol className="mx-auto max-w-3xl space-y-8">
        {experience.map((item, i) => (
          <Reveal key={item.role} delay={i * 0.1}>
            <li className="flex gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-lg font-semibold text-white">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="card flex-1 p-6 transition hover:border-accent-purple/60">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-medium text-white">{item.role}</h3>
                  <span className="chip inline-flex items-center gap-1.5 text-emerald-300">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-slate-200">{item.organization}</p>
                <p className="mt-1 text-sm text-slate-400">Conducted at {item.location}</p>
                <p className="text-sm text-slate-400">In collaboration with {item.collaboration}</p>
                <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
