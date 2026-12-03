import { GraduationCap } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function EducationSection() {
  const { education } = usePortfolio()
  const rows = [
    ['Department', education.department],
    ['Institution', education.institution],
    ['Faculty Name', education.facultyName],
  ]
  return (
    <Section id="education" eyebrow="Education" title="Academic Journey">
      <Reveal className="mx-auto max-w-3xl">
        <div className="relative border-l border-line pl-8">
          <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-accent-gradient ring-4 ring-ink" />
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-accent-gradient p-2.5 text-white">
                  <GraduationCap size={24} aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-medium text-white">{education.degree}</h3>
              </div>
              <span className="chip border-accent-magenta/50 text-sm text-white">{education.currentYear}</span>
            </div>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs uppercase tracking-widest text-slate-500">{label}</dt>
                  <dd className="mt-1 text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
