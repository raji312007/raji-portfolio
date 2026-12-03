import { BrainCircuit, Cloud, Code2, Layers, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

const icons: Record<string, LucideIcon> = { Code2, BrainCircuit, Layers, Cloud }

export default function SkillsSection() {
  const { skills } = usePortfolio()
  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I'm Learning & Using">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, i) => {
          const Icon = icons[group.icon] ?? Sparkles
          return (
            <Reveal key={group.category} delay={i * 0.08}>
              <div className="card h-full p-6 transition hover:-translate-y-1 hover:border-accent-purple/60">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-accent-gradient p-2.5 text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-medium text-white">{group.category}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
