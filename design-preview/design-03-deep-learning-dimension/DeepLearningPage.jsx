import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, GraduationCap } from 'lucide-react'
import { heroReveal, fadeUp, scaleReveal } from '../shared/animations/variants.js'
import { PreviewNav } from '../shared/components/PreviewNav.jsx'
import { ContactPanel } from '../shared/components/ContactPanel.jsx'
import { ProjectCardBase } from '../shared/components/ProjectCardBase.jsx'
import { PrototypeErrorBoundary } from '../shared/components/PrototypeErrorBoundary.jsx'
import { profile, aboutSections } from '../shared/data/profile.js'
import { skillCategories } from '../shared/data/skills.js'
import { experiences } from '../shared/data/experience.js'
import { projects } from '../shared/data/projects.js'
import './theme.css'

const DeepNetwork3D = lazy(() => import('./components/DeepNetwork3D.jsx'))

const navLinks = [
  { href: '#input', label: 'Input' },
  { href: '#education', label: 'Education' },
  { href: '#hidden', label: 'Hidden Layers' },
  { href: '#output', label: 'Output' },
  { href: '#contact', label: 'Contact' },
]

export function DeepLearningPage() {
  return (
    <div id="top" className="dl-root min-h-screen overflow-x-clip">
      <PreviewNav
        brand={profile.brand}
        links={navLinks}
        className="sticky top-11 z-[30] border-b border-violet-400/15 bg-[#06070d]/85 backdrop-blur-md"
        linkClassName="text-slate-300 transition-colors hover:text-cyan-300"
        actions={
          <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 dp-font-mono text-[10px] uppercase tracking-wider text-amber-200">
            3D Layer Engine
          </span>
        }
      />

      <main id="main-content">
        {/* HERO */}
        <section className="relative border-b border-violet-400/10">
          <div className="dp-container py-16 md:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <motion.p
                  {...heroReveal(0)}
                  className="dp-font-mono text-xs uppercase tracking-[0.22em] text-cyan-300"
                >
                  03 · Deep Learning Dimension
                </motion.p>
                <motion.h1
                  {...heroReveal(0.06)}
                  className="dp-font-display mt-4 dp-text-hero font-bold leading-[0.93] tracking-tight text-white"
                >
                  {profile.firstName}{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                    {profile.lastName}
                  </span>
                </motion.h1>
                <motion.p
                  {...heroReveal(0.12)}
                  className="mt-3 text-lg font-medium text-violet-200"
                >
                  {profile.roleLabel}
                </motion.p>
                <motion.p
                  {...heroReveal(0.16)}
                  className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base"
                >
                  {profile.bio}
                </motion.p>

                <motion.div {...heroReveal(0.2)} className="mt-6 flex items-center gap-3.5">
                  <img
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    width="52"
                    height="52"
                    className="h-13 w-13 rounded-full border border-violet-400/50 object-cover object-top"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {profile.heroChips.map((c) => (
                      <span
                        key={c}
                        className="rounded-md border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 dp-font-mono text-[11px] text-indigo-100"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div {...heroReveal(0.24)} className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#output"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950 no-underline transition-transform hover:-translate-y-0.5"
                  >
                    Explore Output Layer
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white no-underline hover:border-amber-300"
                  >
                    Contact
                  </a>
                </motion.div>
              </div>

              <motion.div {...heroReveal(0.1)} className="dl-card rounded-3xl p-4">
                <PrototypeErrorBoundary>
                  <Suspense
                    fallback={
                      <div className="flex h-[320px] items-center justify-center dp-font-mono text-xs text-slate-400 sm:h-[380px]">
                        Initializing neural network…
                      </div>
                    }
                  >
                    <DeepNetwork3D />
                  </Suspense>
                </PrototypeErrorBoundary>
                <p className="pb-2 text-center dp-font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  3D-projected network · zero WebGL overhead · reduced-motion safe
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INPUT LAYER: ABOUT */}
        <section id="input" className="dp-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-cyan-300">
              Input Layer · About
            </p>
            <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
              Foundations &amp; engineering direction
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {aboutSections.map((s, idx) => (
              <motion.article key={s.id} {...fadeUp(idx * 0.05)} className="dl-card rounded-2xl p-5">
                <p className="dp-font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                  I-0{s.id} · {s.badge}
                </p>
                <h3 className="dp-font-display mt-2 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{s.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="dp-container py-14">
          <div className="dl-layer-rail pl-5">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-400">
              Embedding · Education &amp; Experience
            </p>
            <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
              Training sequence
            </h2>
          </div>
          <motion.article {...scaleReveal(0)} className="dl-card mt-8 rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-blue-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="dp-font-display text-xl font-semibold text-white">
                    {profile.educationRecord.degree}
                  </h3>
                  <p className="text-xs text-slate-300">{profile.educationRecord.institution}</p>
                </div>
              </div>
              <span className="dp-font-mono text-xs text-amber-300">
                {profile.educationRecord.period}
              </span>
            </div>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
              {profile.educationRecord.highlights.map((pt) => (
                <li key={pt}>• {pt}</li>
              ))}
            </ul>
          </motion.article>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {experiences.slice(1).map((e, idx) => (
              <motion.article key={e.id} {...fadeUp(idx * 0.06)} className="dl-card rounded-2xl p-6">
                <p className="dp-font-mono text-xs text-violet-300">{e.duration}</p>
                <h3 className="dp-font-display mt-1 text-lg font-semibold text-white">{e.role}</h3>
                <p className="mt-1 text-xs text-slate-400">{e.place}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {e.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* HIDDEN LAYERS: SKILLS */}
        <section id="hidden" className="dp-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-violet-300">
              Hidden Layers · Skills
            </p>
            <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
              Neural capability stack
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {skillCategories.map((cat, idx) => (
              <motion.article
                key={cat.id}
                {...fadeUp(idx * 0.04)}
                className="dl-card rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.65)]"
                      aria-hidden="true"
                    />
                    <h3 className="dp-font-display text-lg font-semibold text-white">{cat.name}</h3>
                  </div>
                  <span className="dp-font-mono text-[11px] tabular-nums text-amber-300">
                    {cat.level} · {cat.width}%
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{cat.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-violet-400/20 bg-white/[0.03] px-2.5 py-1 dp-font-mono text-[11px] text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* OUTPUT LAYER: PROJECTS */}
        <section id="output" className="dp-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-amber-300">
              Output Layer · Featured Projects
            </p>
            <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
              Shipped architectures
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((p, idx) => (
              <motion.div key={p.id} {...scaleReveal(idx * 0.06)}>
                <ProjectCardBase
                  project={p}
                  className="dl-card h-full rounded-2xl p-6 text-slate-100 md:p-8"
                >
                  <span className="inline-block rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 dp-font-mono text-[10px] uppercase tracking-wider text-amber-200">
                    OUT-{p.index} · {p.tagline}
                  </span>
                  <h3 className="dp-font-display mt-3 text-2xl font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.description}</p>
                </ProjectCardBase>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="dp-container py-16">
          <div className="dl-layer-rail pl-5">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-cyan-300">
              Interface · Contact
            </p>
            <h2 className="dp-font-display mt-2 mb-8 dp-text-2xl font-semibold text-white">
              Connect
            </h2>
          </div>
          <ContactPanel variant="dark" />
        </section>
      </main>

      <footer className="border-t border-violet-400/15 py-10 text-center text-xs text-slate-400">
        <p className="dp-font-mono">
          © {new Date().getFullYear()} {profile.name} · {profile.brandCompact} — Design 03: Deep Learning Dimension
        </p>
      </footer>
    </div>
  )
}
