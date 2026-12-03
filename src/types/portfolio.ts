export interface Profile {
  fullName: string
  shortName: string
  department: string
  college: string
  currentYear: string
  degree: string
  facultyName: string
  email: string
  heroHeading: string
  heroSubtitle: string
  heroTagline: string
  /** Path to your photo, e.g. "/avatar.jpg". Leave empty to show the 3D avatar. */
  avatarImage: string
  aboutParagraphs: string[]
  contactHeading: string
  contactText: string
}

export interface Education {
  degree: string
  department: string
  institution: string
  currentYear: string
  facultyName: string
}

export interface SkillCategory {
  category: string
  icon: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  organization: string
  location: string
  collaboration: string
  description: string
  status: 'Completed' | 'Ongoing'
}

export interface Hackathon {
  name: string
  organizer: string | null
  format: string
  status: string
}

export interface Achievement {
  title: string
  institution: string
  event: string
  topic: string
  result: string
}

export interface Project {
  title: string
  subtitle: string | null
  /** Leave empty ("") if the details are not ready yet. */
  description: string
  features: string[]
  tags: string[]
  image: string
  github: string | null
  highlighted: boolean
}

export interface MiniProject {
  title: string
  description: string
  concepts: string[]
  technologies: string[]
}

export interface Service {
  title: string
}

export interface Testimonial {
  name: string
  role: string
  quote: string
}

export interface SocialLinks {
  linkedin: string
  github: string
  email: string
}

export interface PortfolioData {
  profile: Profile
  education: Education
  skills: SkillCategory[]
  experience: ExperienceItem[]
  hackathons: Hackathon[]
  achievements: Achievement[]
  majorProjects: Project[]
  miniProjects: MiniProject[]
  services: Service[]
  testimonials: Testimonial[]
  socialLinks: SocialLinks
}
