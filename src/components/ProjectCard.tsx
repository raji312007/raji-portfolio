import { ExternalLink, Github, Rocket, Star } from 'lucide-react'
import type { Project } from '../types/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { title, subtitle, description, features, tags, image, github, highlighted } = project

  return (
    <article
      className={`card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 ${
        highlighted
          ? 'border-accent-magenta/60 shadow-[0_0_40px_rgba(217,70,239,0.18)]'
          : 'hover:border-accent-purple/60'
      }`}
    >
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-accent-purple/25 via-accent-magenta/15 to-accent-orange/20">
        {image ? (
          <img src={image} alt={`${title} preview`} className="h-full w-full object-cover" />
        ) : (
          <Rocket size={44} className="text-white/60 transition group-hover:scale-110" aria-hidden="true" />
        )}
        <span className="absolute left-4 top-3 text-3xl font-semibold text-white/80">
          {String(index + 1).padStart(2, '0')}
        </span>
        {highlighted && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-ink/80 px-3 py-1 text-xs text-white">
            <Star size={12} aria-hidden="true" /> Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        {subtitle && <p className="accent-text mt-1 text-sm font-medium">{subtitle}</p>}

        <p className="mt-3 text-sm leading-7 text-slate-300">
          {description || 'Project details will be added soon. See the GitHub repository for the latest information.'}
        </p>

        {features.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
            {features.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-magenta" />
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          {tags.length > 0 && (
            <ul className="mb-4 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white"
            >
              <Github size={16} aria-hidden="true" /> View on GitHub
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
