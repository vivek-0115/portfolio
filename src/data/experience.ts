import type { ExperienceEntry } from '../types/portfolio'

export const experience: ExperienceEntry[] = [
  {
    id: 'backend-web',
    role: 'Backend & Web Development Practitioner',
    place: 'Self-Driven Projects & Learning',
    duration: '2024 – Present',
    points: [
      'Python, Flask, and FastAPI services with clean RESTful API patterns.',
      'Authentication, sessions, and SQL models (SQL, SQLite).',
      'Caching and async automation with Redis + Celery.',
    ],
  },
  {
    id: 'ai-genai',
    role: 'AI, Deep Learning & GenAI Learner',
    place: 'Self Projects & Research',
    duration: '2025 – Present',
    points: [
      'PyTorch, TensorFlow — CNNs, Transformers, and LLMs.',
      'LangChain, LangGraph, RAG pipelines, and vector databases.',
      'Exploring MCP and LLM-based system integrations.',
    ],
  },
]
