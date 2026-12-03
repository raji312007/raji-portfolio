import { Trophy } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function AchievementsSection() {
  const { achievements } = usePortfolio()
  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements">
      <div className="mx-auto max-w-3xl space-y-6">
        {achievements.map((a) => (
          <Reveal key={a.title}>
            <div className="rounded-2xl bg-accent-gradient p-[1.5px]">
              <div className="relative overflow-hidden rounded-2xl bg-card p-6 sm:p-9">
                <div aria-hidden="true" className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent-orange/20 blur-3xl" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-accent-gradient text-white">
                    <Trophy size={40} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="chip border-accent-orange/50 text-accent-orange">{a.result}</span>
                    <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{a.title}</h3>
                    <p className="mt-2 text-slate-300">{a.institution}</p>
                    <p className="text-slate-400">
                      {a.event} · Topic: {a.topic}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
