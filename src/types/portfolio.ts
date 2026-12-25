export interface ContactChannel {
  id: string
  label: string
  value: string
  href: string | null
  note: string
  kind: 'email' | 'whatsapp' | 'phone' | 'location'
}

export interface AboutCard {
  id: number
  badge: string
  title: string
  desc: string
  points: string[]
}

export interface ProfileData {
  name: string
  firstName: string
  lastName: string
  brand: string
  brandCompact: string
  roleLabel: string
  introTagline: string
  introSubline: string
  headline: string
  shortBio: string
  fullBio: string
  status: string
  location: string
  locationShort: string
  workMode: string
  portrait: string
  portraitAlt: string
  heroChips: string[]
  typingRoles: string[]
  arsenal: string[]
  cvUrl: string | null
  primaryEmail: string
  contacts: ContactChannel[]
  aboutCards: AboutCard[]
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  shortLabel: string
  period: string
  highlights: string[]
}

export interface ExperienceEntry {
  id: string
  role: string
  place: string
  duration: string
  points: string[]
}

export type SkillLevel = 'Advanced' | 'Proficient'

export interface SkillCategory {
  id: string
  name: string
  level: SkillLevel
  focusIndex: number
  desc: string
  skills: string[]
}

export interface ProjectEntry {
  id: string
  index: string
  title: string
  tagline: string
  description: string
  tech: string[]
  repoUrl: string | null
  liveUrl: string | null
  image: string | null
}

export interface AchievementEntry {
  id: string
  title: string
  issuer: string
  year: string
  detail: string
  href: string | null
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'kaggle' | 'youtube' | 'twitter'
  label: string
  href: string | null
}

export interface ToolEntry {
  slug: string
  title: string
  desc: string
  tech: string
  route: string
  apiHost: string
}

export interface NavSection {
  id: string
  label: string
  href: string
}

export interface PortfolioData {
  profile: ProfileData
  education: EducationEntry[]
  experience: ExperienceEntry[]
  skillCategories: SkillCategory[]
  skillMarquee: string[]
  projects: ProjectEntry[]
  achievements: AchievementEntry[]
  socialLinks: SocialLink[]
  tools: ToolEntry[]
  comingSoonTools: string[]
  navigation: NavSection[]
}
