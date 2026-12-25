import { ExternalLink, Github } from 'lucide-react'

export function ProjectCardBase({ project, className = '', children }) {
  return (
    <article className={className}>
      {children}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-current/15 px-2.5 py-1 dp-font-mono text-[11px]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-current/20 px-3.5 py-2 text-xs font-medium no-underline transition-colors hover:border-blue-500"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Source
          </a>
        ) : null}
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-blue-700"
          >
            Live Demo
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
        {!project.repoUrl && !project.liveUrl ? (
          <span className="dp-font-mono text-[11px] opacity-60">
            Repository &amp; demo links pending verification
          </span>
        ) : null}
      </div>
    </article>
  )
}
