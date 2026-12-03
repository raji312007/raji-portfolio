import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'

export default function AboutSection() {
  const { profile } = usePortfolio()
  return (
    <Section id="about" eyebrow="About" title="About Me">
      <Reveal className="card mx-auto max-w-3xl p-6 sm:p-10">
        <div className="space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
          {profile.aboutParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
