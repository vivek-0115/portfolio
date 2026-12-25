import { ArrowDown, ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { heroReveal, fadeUp, scaleReveal } from '../shared/animations/variants.js'
import { PreviewNav } from '../shared/components/PreviewNav.jsx'
import { ContactPanel } from '../shared/components/ContactPanel.jsx'
import { ProjectCardBase } from '../shared/components/ProjectCardBase.jsx'
import { profile, aboutSections } from '../shared/data/profile.js'
import { skillCategories } from '../shared/data/skills.js'
import { experiences } from '../shared/data/experience.js'
import { projects } from '../shared/data/projects.js'
import { tools } from '../shared/data/tools.js'
import { NeuralHeroNetwork } from './components/NeuralHeroNetwork.jsx'
import './theme.css'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function NeuralCosmosPage() {
  return (
    <div id="top" className="nc-root relative min-h-screen overflow-x-clip">
      <PreviewNav
        brand={profile.brand}
        links={navLinks}
        className="sticky top-11 z-[30] border-b border-blue-400/15 bg-[#050812]/80 backdrop-blur-md"
        linkClassName="text-slate-300 transition-colors hover:text-cyan-300"
        actions={
          <a
            href="#contact"
            className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 no-underline transition-colors hover:bg-cyan-400/20"
          >
            {profile.status}
          </a>
        }
      />

      <main id="main-content">
        {/* HERO WITH LIVING NEURAL NETWORK */}
        <section className="relative overflow-hidden border-b border-blue-400/10">
          <div className="pointer-events-none absolute inset-0 opacity-75">
            <NeuralHeroNetwork />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050812]/40 via-[#050812]/55 to-[#050812]"
          />

          <div className="dp-container relative z-[2] py-20 md:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <motion.p
                  {...heroReveal(0)}
                  className="dp-font-mono inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#070d1f]/80 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-cyan-300"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Neural Cosmos · {profile.roleLabel}
                </motion.p>

                <motion.h1
                  {...heroReveal(0.06)}
                  className="dp-font-display mt-6 dp-text-hero font-bold leading-[0.92] tracking-tight text-white"
                >
                  {profile.firstName}{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                    {profile.lastName}
                  </span>
                </motion.h1>

                <motion.p
                  {...heroReveal(0.12)}
                  className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 md:text-lg"
                >
                  {profile.bio}
                </motion.p>

                <motion.div {...heroReveal(0.18)} className="mt-6 flex flex-wrap gap-2">
                  {profile.heroChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-blue-400/25 bg-[#09122b]/85 px-3 py-1 dp-font-mono text-xs text-cyan-200"
                    >
                      {chip}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  {...heroReveal(0.24)}
                  className="mt-8 flex flex-wrap items-center gap-3"
                >
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 no-underline transition-transform hover:-translate-y-0.5"
                  >
                    View Projects
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#080f24]/70 px-6 py-3 text-sm font-medium text-white no-underline transition-colors hover:border-cyan-300"
                  >
                    Contact
                  </a>
                </motion.div>
              </div>

              <motion.div
                {...heroReveal(0.14)}
                className="nc-card mx-auto w-full max-w-sm rounded-3xl p-6 text-center"
              >
                <div className="mx-auto aspect-square w-52 overflow-hidden rounded-full border border-cyan-300/40 bg-[#0b1228] p-2 sm:w-60">
                  <img
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    width="240"
                    height="240"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
                <p className="dp-font-display mt-5 text-lg font-semibold text-white">
                  {profile.name}
                </p>
                <p className="dp-font-mono mt-1 text-[11px] uppercase tracking-widest text-cyan-300">
                  {profile.locationShort} · {profile.workMode}
                </p>
                <p className="mt-2 text-xs text-slate-400">{profile.educationShort}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="dp-container py-16 md:py-20">
          <p className="dp-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            01 · About
          </p>
          <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
            Backend discipline inside intelligent systems
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {aboutSections.map((s, idx) => (
              <motion.article
                key={s.id}
                {...fadeUp(idx * 0.05)}
                className="nc-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="nc-node-dot h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
                  <p className="dp-font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                    {s.badge}
                  </p>
                </div>
                <h3 className="dp-font-display mt-3 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.desc}</p>
                <ul className="mt-4 grid gap-1.5 text-xs text-slate-400 sm:grid-cols-2">
                  {s.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="dp-container py-14">
          <p className="dp-font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
            02 · Education
          </p>
          <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
            Academic foundation &amp; growth track
          </h2>

          <motion.article {...scaleReveal(0)} className="nc-card mt-8 rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-200">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="dp-font-display text-xl font-semibold text-white">
                    {profile.educationRecord.degree}
                  </h3>
                  <p className="text-sm text-slate-300">{profile.educationRecord.institution}</p>
                </div>
              </div>
              <span className="rounded-full border border-violet-400/35 bg-violet-500/10 px-3 py-1 dp-font-mono text-xs text-violet-200">
                {profile.educationRecord.period}
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              {profile.educationRecord.highlights.map((pt) => (
                <li key={pt}>• {pt}</li>
              ))}
            </ul>
          </motion.article>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {experiences.slice(1).map((exp, idx) => (
              <motion.article
                key={exp.id}
                {...fadeUp(idx * 0.06)}
                className="nc-card rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="dp-font-display text-lg font-semibold text-white">{exp.role}</h3>
                  <span className="dp-font-mono text-xs text-cyan-300">{exp.duration}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{exp.place}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {exp.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="dp-container py-16">
          <p className="dp-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            03 · Skills
          </p>
          <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
            Connected capability graph
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Self-assessed focus areas across backend engineering, machine learning, and generative AI.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, idx) => (
              <motion.article
                key={cat.id}
                {...fadeUp(idx * 0.04)}
                className="nc-card rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="dp-font-display text-lg font-semibold text-white">{cat.name}</h3>
                  <span className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 dp-font-mono text-[10px] uppercase text-cyan-200">
                    {cat.level}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{cat.desc}</p>
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300"
                    style={{ width: `${cat.width}%` }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 dp-font-mono text-[11px] text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="dp-container py-16">
          <p className="dp-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            04 · Featured Projects
          </p>
          <h2 className="dp-font-display mt-2 dp-text-2xl font-semibold text-white">
            Built end to end
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project, idx) => (
              <motion.div key={project.id} {...scaleReveal(idx * 0.06)}>
                <ProjectCardBase
                  project={project}
                  className="nc-card h-full rounded-2xl p-6 text-slate-100 md:p-8"
                >
                  <p className="dp-font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                    {project.index} · {project.tagline}
                  </p>
                  <h3 className="dp-font-display mt-2 text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </ProjectCardBase>
              </motion.div>
            ))}
          </div>

          <div className="nc-card mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div>
              <p className="dp-font-mono text-[11px] uppercase tracking-widest text-violet-300">
                Utility Module
              </p>
              <p className="mt-1 font-semibold text-white">{tools[0].title}</p>
              <p className="text-xs text-slate-400">{tools[0].desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 dp-font-mono text-xs text-cyan-200">
              {tools[0].tech} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="dp-container py-16">
          <p className="dp-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            05 · Contact
          </p>
          <h2 className="dp-font-display mt-2 mb-8 dp-text-2xl font-semibold text-white">
            Open a channel
          </h2>
          <ContactPanel variant="dark" />
        </section>
      </main>

      <footer className="border-t border-blue-400/15 py-10 text-center text-xs text-slate-400">
        <p className="dp-font-mono">
          © {new Date().getFullYear()} {profile.name} · {profile.brandCompact} — Design 01: Neural Cosmos
        </p>
      </footer>
    </div>
  )
}
