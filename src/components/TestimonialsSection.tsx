import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'

/** Hidden automatically while testimonials[] in portfolio.json is empty. */
export default function TestimonialsSection() {
  const { testimonials } = usePortfolio()
  if (testimonials.length === 0) return null
  const loop = [...testimonials, ...testimonials]

  return (
    <Section id="testimonials" eyebrow="Kind Words" title="Testimonials">
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-5">
          {loop.map((t, i) => (
            <figure key={i} className="card w-80 shrink-0 p-6" aria-hidden={i >= testimonials.length}>
              <blockquote className="leading-7 text-slate-300">{t.quote}</blockquote>
              <figcaption className="mt-4 text-sm text-slate-400">
                <span className="text-white">{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  )
}
