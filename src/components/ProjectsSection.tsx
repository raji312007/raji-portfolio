import { usePortfolio } from '../hooks/usePortfolio'
import Section from './Section'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'

export default function ProjectsSection() {
  const { majorProjects } = usePortfolio()

  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Projects That Solve Real Problems"
    >
      <div className="mb-12 max-w-2xl">
        <p className="text-lg leading-relaxed text-slate-400 sm:text-xl">
          Exploring ideas through technology, building practical solutions
          and turning concepts into meaningful projects.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {majorProjects.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 0.12}>
            <div className="group h-full">
              <ProjectCard project={project} index={index} />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500" />
        <p className="text-sm tracking-widest text-slate-500">
          BUILT WITH CURIOSITY & CODE
        </p>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500" />
      </div>
    </Section>
  )
}