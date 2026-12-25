import { useEffect } from 'react'
import { ExternalLink, Github, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { projects } from '../../data'
import { useMode } from '../../context/ModeContext'
import { MODE_MAP } from '../../modes/mode-registry'
import { EASINGS } from '../../animations/shared/easings'

export function ProjectDetails() {
  const { selectedProjectId, openProject, activeMode } = useMode()
  const project = projects.find((p) => p.id === selectedProjectId) ?? null
  const isLight = activeMode ? !MODE_MAP[activeMode].isDarkDefault : false

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openProject(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [project, openProject])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASINGS.out }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => openProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(14px) scale(0.96)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: 'translateY(10px) scale(0.97)' }}
            transition={{ duration: 0.26, ease: EASINGS.out }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl rounded-2xl border p-6 shadow-2xl md:p-8 ${
              isLight
                ? 'border-black/15 bg-[#f9f8f4] text-slate-900'
                : 'border-white/15 bg-[#0c1020] text-slate-100'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="p-font-mono text-[11px] uppercase tracking-widest text-blue-500">
                  Project {project.index} · {project.tagline}
                </p>
                <h2
                  id="project-detail-title"
                  className="p-font-display mt-1 text-2xl font-bold md:text-3xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-current/20 hover:border-blue-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed opacity-85 md:text-base">
              {project.description}
            </p>

            <div className="mt-6">
              <p className="p-font-mono mb-2 text-[10px] uppercase tracking-widest opacity-60">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-current/15 px-2.5 py-1 p-font-mono text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-current/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-current/20 px-4 py-2 text-xs font-medium no-underline hover:border-blue-500"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white no-underline hover:bg-blue-700"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {!project.repoUrl && !project.liveUrl ? (
                  <span className="p-font-mono text-[11px] opacity-60">
                    Repository &amp; demo links pending verification
                  </span>
                ) : null}
              </div>

              <span className="p-font-mono text-[10px] uppercase tracking-wider opacity-55">
                Persists when switching modes
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
