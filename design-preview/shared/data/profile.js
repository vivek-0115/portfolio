import portraitWebp from '../assets/portrait.webp'

export const profile = {
  name: 'Vivek Kumar',
  firstName: 'Vivek',
  lastName: 'Kumar',
  brand: 'Bytes Code',
  brandCompact: 'BytesCode',
  roleLabel: 'Backend & AI Engineer',
  headlinePrefix: 'Backend Developer with',
  typingRoles: ['Machine Learning', 'Deep Learning', 'Generative AI'],
  headlineSuffix: 'Expertise.',
  status: 'Open to work',
  bio: 'I build scalable backend systems and efficient APIs, developing intelligent ML, deep learning, and GenAI solutions that turn data into reliable, real-world AI applications.',
  education: 'Currently — BS Data Science & ML, IIT Madras',
  educationShort: 'BS Data Science & ML, IIT Madras',
  educationRecord: {
    degree: 'BS Degree in Data Science & Machine Learning',
    institution: 'IIT Madras BS Degree Program',
    period: '2023 – Present',
    highlights: [
      'Strong foundations in Data Science, Machine Learning, Statistics, and Python.',
      'Applied coursework and projects covering regression, classification, and data analysis.',
      'Hands-on predictive modeling with real-world datasets.',
    ],
  },
  location: 'Patna, Bihar · India',
  locationShort: 'Patna, India',
  workMode: 'Remote-friendly',
  portrait: portraitWebp,
  portraitAlt: 'Vivek Kumar portrait',
  heroChips: ['Python', 'FastAPI', 'PyTorch', 'RAG / LLMs'],
  cvUrl: null,
  emails: [
    { label: 'Email me', value: 'vivekraj0620@gmail.com', href: 'mailto:vivekraj0620@gmail.com', note: 'Personal' },
    { label: 'Email BytesCode', value: 'bytescode0115@gmail.com', href: 'mailto:bytescode0115@gmail.com', note: 'Work' },
  ],
  whatsapp: {
    label: 'WhatsApp',
    value: '+91 72540 36259',
    href: 'https://wa.me/7254036259',
    note: 'Fastest reply',
  },
  phone: {
    label: 'Call',
    value: '+91 62073 78171',
    href: 'tel:+916207378171',
    note: 'Available Mon–Sat',
  },
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/vivek-0115' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/vivek-0115-kumar/' },
    { id: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/vivek-0115/' },
    { id: 'kaggle', label: 'Kaggle', href: 'https://www.kaggle.com/vivek0620' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@bytescode-21' },
    // Unverified X/Twitter handle intentionally kept null
    { id: 'twitter', label: 'X / Twitter', href: null },
  ],
}

export const aboutSections = [
  {
    id: 1,
    badge: 'Profile',
    title: 'Who I Am',
    desc: 'I build reliable software at the intersection of backend engineering and AI — from APIs that scale to GenAI systems that ship.',
    points: [
      'Backend-first engineering',
      'AI / ML product focus',
      'Clean, maintainable architecture',
    ],
  },
  {
    id: 2,
    badge: 'Expertise',
    title: 'What I Do',
    desc: 'I design scalable backend services and turn raw data into intelligent, production-ready products.',
    points: [
      'REST APIs & backend systems',
      'ML / DL model pipelines',
      'GenAI & LLM applications',
      'RAG & agent workflows (LangChain, LangGraph)',
    ],
  },
  {
    id: 3,
    badge: 'Focus',
    title: 'Current Focus',
    desc: 'Going past demos — building dependable AI systems with real engineering discipline.',
    points: [
      'Deep learning & LLMs',
      'RAG & agentic systems',
      'Evaluation, reliability & scaling',
    ],
  },
  {
    id: 4,
    badge: 'Direction',
    title: 'Goal',
    desc: 'Become an AI engineer who can own intelligent products end to end.',
    points: [
      'End-to-end product ownership',
      'Hybrid backend + AI engineering',
      'Scalable, real-world impact',
    ],
  },
]

export const arsenal = [
  'Backend',
  'Python',
  'APIs',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'LLMs',
  'Data',
  'Problem Solving',
]
