import type { PortfolioData } from '../types/portfolio'
import { profile } from './profile'
import { education } from './education'
import { experience } from './experience'
import { skillCategories, skillMarquee } from './skills'
import { projects } from './projects'
import { achievements } from './achievements'
import { socialLinks } from './social-links'
import { tools, comingSoonTools } from './tools'
import { navigation } from './navigation'

export const PORTFOLIO_DATA: PortfolioData = {
  profile,
  education,
  experience,
  skillCategories,
  skillMarquee,
  projects,
  achievements,
  socialLinks,
  tools,
  comingSoonTools,
  navigation,
}

export {
  profile,
  education,
  experience,
  skillCategories,
  skillMarquee,
  projects,
  achievements,
  socialLinks,
  tools,
  comingSoonTools,
  navigation,
}
