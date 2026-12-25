import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, GraduationCap } from 'lucide-react'
import {
  achievements,
  education,
  experience,
  profile,
  projects,
  skillCategories,
  tools,
} from '../../data'
import { useMode } from '../../context/ModeContext'
import { heroReveal, fadeUp, scaleReveal } from '../../animations/shared/variants'
import { PortfolioNavigation } from '../../components/shared/PortfolioNavigation'
import { PortfolioFooter } from '../../components/shared/PortfolioFooter'
import { ContactSection } from '../../components/shared/ContactSection'
import { ErrorBoundary } from '../../components/shared/ErrorBoundary'
import '../../styles/modes/deep-learning.css'

const DeepNetwork3D = lazy(() => import('../../animations/deep-learning/DeepNetwork3D'))

export default function DeepLearningDimensionLayout() {
  const { openProject, navigateTo } = useMode()

  return (
    <div id="top" className="dl-root min-h-screen overflow-x-clip">
      <PortfolioNavigation
        brand={profile.brand}
        tone="dark"
        className="sticky top-0 z-40 border-b border-violet-400/15 bg-[#06070d]/85 backdrop-blur-md"
        linkClassName="text-slate-300 transition-colors hover:text-cyan-300"
        extraActions={
          <span className="hidden rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 p-font-mono text-[10px] uppercase tracking-wider text-amber-200 lg:inline-flex">
            3D Layer Engine
          </span>
        }
      />

      <main id="main-content">
        <section className="border-b border-violet-400/10">
          <div className="p-container py-16 md:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <motion.p {...heroReveal(0)} className="p-font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
                  Deep Learning Dimension
                </motion.p>
                <motion.h1 {...heroReveal(0.06)} className="p-font-display p-text-hero mt-4 font-bold leading-[0.93] tracking-tight text-white">
                  {profile.firstName}{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                    {profile.lastName}
                  </span>
                </motion.h1>
                <motion.p {...heroReveal(0.12)} className="mt-3 text-lg font-medium text-violet-200">
                  {profile.roleLabel}
                </motion.p>
                <motion.p {...heroReveal(0.16)} className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
                  {profile.shortBio}
                </motion.p>
                <motion.div {...heroReveal(0.2)} className="mt-6 flex items-center gap-3.5">
                  <img src={profile.portrait} alt={profile.portraitAlt} width="52" height="52" className="h-13 w-13 rounded-full border border-violet-400/50 object-cover object-top" />
                  <div className="flex flex-wrap gap-1.5">
                    {profile.heroChips.map((c) => (
                      <span key={c} className="rounded-md border border-violet-400/35 bg-violet-500/15 px-2.5 py-1 p-font-mono text-[11px] text-indigo-100">
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.div>
                <motion.div {...heroReveal(0.24)} className="mt-8 flex flex-wrap gap-3">
                  <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950 no-underline">
                    Explore Output Layer <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white no-underline hover:border-amber-300">
                    Contact
                  </a>
                </motion.div>
              </div>

              <motion.div {...heroReveal(0.1)} className="dl-card rounded-3xl p-4">
                <ErrorBoundary>
                  <Suspense fallback={<div className="flex h-[320px] items-center justify-center p-font-mono text-xs text-slate-400 sm:h-[380px]">Initializing neural network…</div>}>
                    <DeepNetwork3D />
                  </Suspense>
                </ErrorBoundary>
                <p className="pb-2 text-center p-font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  Lazy 3D-projected network · zero WebGL overhead · reduced-motion safe
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="about" className="p-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="p-font-mono text-xs uppercase tracking-widest text-cyan-300">Input Layer · About</p>
            <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">Foundations &amp; engineering direction</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {profile.aboutCards.map((s, idx) => (
              <motion.article key={s.id} {...fadeUp(idx * 0.05)} className="dl-card rounded-2xl p-5">
                <p className="p-font-mono text-[10px] uppercase tracking-widest text-cyan-300">I-0{s.id} · {s.badge}</p>
                <h3 className="p-font-display mt-2 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{s.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="p-container py-14">
          <div className="dl-layer-rail pl-5">
            <p className="p-font-mono text-xs uppercase tracking-widest text-blue-400">Embedding · Education</p>
            <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">Training sequence</h2>
          </div>
          {education.map((edu) => (
            <motion.article key={edu.id} {...scaleReveal(0)} className="dl-card mt-8 rounded-2xl p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-blue-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="p-font-display text-xl font-semibold text-white">{edu.degree}</h3>
                    <p className="text-xs text-slate-300">{edu.institution}</p>
                  </div>
                </div>
                <span className="p-font-mono text-xs text-amber-300">{edu.period}</span>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                {edu.highlights.map((pt) => <li key={pt}>• {pt}</li>)}
              </ul>
            </motion.article>
          ))}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {experience.map((e, idx) => (
              <motion.article key={e.id} {...fadeUp(idx * 0.06)} className="dl-card rounded-2xl p-6">
                <p className="p-font-mono text-xs text-violet-300">{e.duration}</p>
                <h3 className="p-font-display mt-1 text-lg font-semibold text-white">{e.role}</h3>
                <p className="mt-1 text-xs text-slate-400">{e.place}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {e.points.map((pt) => <li key={pt}>• {pt}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="p-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="p-font-mono text-xs uppercase tracking-widest text-violet-300">Hidden Layers · Skills</p>
            <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">Neural capability stack</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {skillCategories.map((cat, idx) => (
              <motion.article key={cat.id} {...fadeUp(idx * 0.04)} className="dl-card rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.65)]" aria-hidden="true" />
                    <h3 className="p-font-display text-lg font-semibold text-white">{cat.name}</h3>
                  </div>
                  <span className="p-font-mono text-[11px] tabular-nums text-amber-300">{cat.level} · {cat.focusIndex}%</span>
                </div>
                <p className="mt-2 text-xs text-slate-300">{cat.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-violet-400/25 bg-white/[0.04] px-2.5 py-1 p-font-mono text-[11px] text-slate-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="p-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="p-font-mono text-xs uppercase tracking-widest text-amber-300">Output Layer · Featured Projects</p>
            <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">Shipped architectures</h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((p, idx) => (
              <motion.article key={p.id} {...scaleReveal(idx * 0.06)} className="dl-card flex flex-col justify-between rounded-2xl p-6 text-slate-100 md:p-8">
                <div>
                  <span className="inline-block rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 p-font-mono text-[10px] uppercase tracking-wider text-amber-200">
                    OUT-{p.index} · {p.tagline}
                  </span>
                  <h3 className="p-font-display mt-3 text-2xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-md border border-white/15 px-2.5 py-0.5 p-font-mono text-[11px] text-slate-200">{t}</span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openProject(p.id)}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/20"
                >
                  Inspect architecture <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigateTo(tools[0].route)}
            className="dl-card mt-6 flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl p-5 text-left"
          >
            <div>
              <p className="p-font-mono text-[10px] uppercase tracking-widest text-amber-300">Live Tool</p>
              <p className="mt-1 font-semibold text-white">{tools[0].title}</p>
              <p className="text-xs text-slate-300">{tools[0].desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 p-font-mono text-xs text-cyan-200">
              Launch <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </section>

        {achievements.length > 0 ? (
          <section id="achievements" className="p-container py-14">
            <h2 className="p-font-display p-text-2xl font-semibold text-white">Achievements</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {achievements.map((a) => (
                <article key={a.id} className="dl-card rounded-2xl p-5">
                  <p className="p-font-mono text-xs text-amber-300">{a.year} · {a.issuer}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{a.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">{a.detail}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <section id="contact" className="p-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="p-font-mono text-xs uppercase tracking-widest text-cyan-300">Interface · Contact</p>
            <h2 className="p-font-display p-text-2xl mt-2 mb-8 font-semibold text-white">Connect</h2>
          </div>
          <ContactSection variant="dark" />
        </section>
      </main>

      <PortfolioFooter tone="dark" className="bg-[#05060b]" />
    </div>
  )
}
