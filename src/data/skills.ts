import type { SkillCategory } from '../types/portfolio'

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    name: 'Backend Engineering',
    level: 'Advanced',
    focusIndex: 92,
    desc: 'Designing reliable APIs and services that power data-heavy products.',
    skills: ['Flask', 'FastAPI', 'Django', 'REST APIs'],
  },
  {
    id: 'languages',
    name: 'Languages',
    level: 'Proficient',
    focusIndex: 76,
    desc: 'Writing clean, maintainable code across the data and web stack.',
    skills: ['Python', 'JavaScript', 'C Programming', 'HTML / CSS'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    level: 'Advanced',
    focusIndex: 88,
    desc: 'Turning raw data into trained, evaluated models end to end.',
    skills: ['NumPy', 'Pandas', 'Scikit-Learn', 'Jupyter'],
  },
  {
    id: 'dl',
    name: 'Deep Learning',
    level: 'Proficient',
    focusIndex: 78,
    desc: 'Building neural networks that learn from complex, real-world data.',
    skills: ['PyTorch', 'TensorFlow', 'CNNs / RNNs', 'Transformers'],
  },
  {
    id: 'genai',
    name: 'GenAI / LLM Ecosystem',
    level: 'Advanced',
    focusIndex: 90,
    desc: 'Composing LLMs into useful products — retrieval, agents, and workflows.',
    skills: ['LLMs', 'RAG Systems', 'LangChain', 'Prompt Engineering'],
  },
  {
    id: 'web',
    name: 'Web Development',
    level: 'Proficient',
    focusIndex: 72,
    desc: 'Shipping responsive interfaces that talk to real backends.',
    skills: ['Vue.js', 'Tailwind CSS', 'Responsive UI', 'Vite'],
  },
  {
    id: 'devops',
    name: 'Tools & DevOps',
    level: 'Proficient',
    focusIndex: 74,
    desc: 'Keeping projects reproducible, testable, and deployable.',
    skills: ['Git / GitHub', 'Docker', 'VS Code', 'Linux'],
  },
]

export const skillMarquee: string[] = [
  'Backend Development',
  'REST APIs',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'LLMOps',
  'RAG Systems',
  'Python',
  'FastAPI',
  'Problem Solving',
]
