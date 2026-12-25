import type { ProjectEntry } from '../types/portfolio'

export const projects: ProjectEntry[] = [
  {
    id: 'quiz-master',
    index: '01',
    title: 'Quiz Master',
    tagline: 'Intelligent quiz & learning platform',
    description:
      'A full-stack quiz management platform that lets users take quizzes, track progress, and receive automated reminders and performance reports — built for real learners, not demos.',
    tech: ['Vue.js', 'Bootstrap 5', 'Flask', 'REST API', 'SQLite', 'Redis + Celery', 'SMTP'],
    // Replace null values with verified GitHub/demo URLs and screenshots when ready
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
  {
    id: 'homeease',
    index: '02',
    title: 'HomeEase',
    tagline: 'Smart home utility & service platform',
    description:
      'A service booking and management web app with role-based access, profile management, and real-time status updates throughout the booking lifecycle.',
    tech: ['Vue.js', 'Tailwind CSS', 'Flask', 'PostgreSQL', 'Celery + Redis', 'Flask-Mail'],
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
]
