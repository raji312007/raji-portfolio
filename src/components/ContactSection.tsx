import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'
import SocialLinks from './SocialLinks'

export default function ContactSection() {
  const { profile } = usePortfolio()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Get In Touch">
      <Reveal className="card mx-auto max-w-3xl p-8 text-center sm:p-12">
        <h3 className="chrome-text text-2xl font-semibold leading-[1.2] sm:text-4xl">{profile.contactHeading}</h3>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-300">{profile.contactText}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <Mail size={18} aria-hidden="true" /> {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-3 text-slate-200 transition hover:border-accent-magenta/60"
          >
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy email'}
          </button>
        </div>

        <div className="mt-8">
          <SocialLinks variant="icons" />
        </div>
      </Reveal>
    </Section>
  )
}
