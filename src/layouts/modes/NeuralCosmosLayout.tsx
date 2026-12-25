import { ArrowDown, ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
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
import { NeuralHeroNetwork } from '../../animations/neural-cosmos/NeuralHeroNetwork'
import { PortfolioNavigation } from '../../components/shared/PortfolioNavigation'
import { PortfolioFooter } from '../../components/shared/PortfolioFooter'
import { ContactSection } from '../../components/shared/ContactSection'
import '../../styles/modes/neural-cosmos.css'

export default function NeuralCosmosLayout() {
  const { openProject, navigateTo } = useMode()

  return (
    <div id="top" className="nc-root relative min-h-screen overflow-x-clip">
      <PortfolioNavigation
        brand={profile.brand}
        tone="dark"
        className="sticky top-0 z-40 border-b border-blue-400/15 bg-[#050812]/85 backdrop-blur-md"
        linkClassName="text-slate-300 transition-colors hover:text-cyan-300"
        extraActions={
          <a
            href="#contact"
            className="hidden rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200 no-underline hover:bg-cyan-400/20 lg:inline-flex"
          >
            {profile.status}
          </a>
        }
      />

      <main id="main-content">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-blue-400/10">
          <div className="pointer-events-none absolute inset-0 opacity-75">
            <NeuralHeroNetwork />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050812]/40 via-[#050812]/55 to-[#050812]"
          />

          <div className="p-container relative z-[2] py-20 md:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <motion.p
                  {...heroReveal(0)}
                  className="p-font-mono inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-[#070d1f]/90 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-cyan-200"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Neural Cosmos · {profile.roleLabel}
                </motion.p>

                <motion.h1
                  {...heroReveal(0.06)}
                  className="p-font-display p-text-hero mt-6 font-bold leading-[0.92] tracking-tight text-white"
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
                  {profile.shortBio}
                </motion.p>

                <motion.div {...heroReveal(0.18)} className="mt-6 flex flex-wrap gap-2">
                  {profile.heroChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-cyan-300/45 bg-[#0c1a3a]/90 px-3 py-1 p-font-mono text-xs font-medium text-cyan-100"
                    >
                      {chip}
                    </span>
                  ))}
                </motion.div>

                <motion.div {...heroReveal(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 no-underline transition-transform hover:-translate-y-0.5"
                  >
                    View Projects
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#080f24]/80 px-6 py-3 text-sm font-medium text-white no-underline hover:border-cyan-300"
                  >
                    Contact
                  </a>
                </motion.div>
              </div>

              <motion.div {...heroReveal(0.14)} className="nc-card mx-auto w-full max-w-sm rounded-3xl p-6 text-center">
                <div className="mx-auto aspect-square w-52 overflow-hidden rounded-full border border-cyan-300/45 bg-[#0b1228] p-2 sm:w-60">
                  <img
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    width="240"
                    height="240"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
                <p className="p-font-display mt-5 text-lg font-semibold text-white">{profile.name}</p>
                <p className="p-font-mono mt-1 text-[11px] uppercase tracking-widest text-cyan-300">
                  {profile.locationShort} · {profile.workMode}
                </p>
                <p className="mt-2 text-xs text-slate-300">{education[0].shortLabel}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="p-container py-16 md:py-20">
          <p className="p-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">01 · About</p>
          <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">
            Backend discipline inside intelligent systems
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {profile.aboutCards.map((card, idx) => (
              <motion.article key={card.id} {...fadeUp(idx * 0.05)} className="nc-card rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="nc-node-dot h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
                  <p className="p-font-mono text-[11px] uppercase tracking-widest text-cyan-300">{card.badge}</p>
                </div>
                <h3 className="p-font-display mt-3 text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{card.desc}</p>
                <ul className="mt-4 grid gap-1.5 text-xs text-slate-300 sm:grid-cols-2">
                  {card.points.map((pt) => <li key={pt}>• {pt}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="p-container py-14">
          <p className="p-font-mono text-xs uppercase tracking-[0.2em] text-violet-300">02 · Education</p>
          <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">
            Academic foundation &amp; growth track
          </h2>
          {education.map((edu) => (
            <motion.article key={edu.id} {...scaleReveal(0)} className="nc-card mt-8 rounded-2xl p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-200">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="p-font-display text-xl font-semibold text-white">{edu.degree}</h3>
                    <p className="text-sm text-slate-300">{edu.institution}</p>
                  </div>
                </div>
                <span className="rounded-full border border-violet-400/35 bg-violet-500/10 px-3 py-1 p-font-mono text-xs text-violet-200">
                  {edu.period}
                </span>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {edu.highlights.map((pt) => <li key={pt}>• {pt}</li>)}
              </ul>
            </motion.article>
          ))}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {experience.map((exp, idx) => (
              <motion.article key={exp.id} {...fadeUp(idx * 0.06)} className="nc-card rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="p-font-display text-lg font-semibold text-white">{exp.role}</h3>
                  <span className="p-font-mono text-xs text-cyan-300">{exp.duration}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{exp.place}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {exp.points.map((pt) => <li key={pt}>• {pt}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="p-container py-16">
          <p className="p-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">03 · Skills</p>
          <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">Connected capability graph</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, idx) => (
              <motion.article key={cat.id} {...fadeUp(idx * 0.04)} className="nc-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="p-font-display text-lg font-semibold text-white">{cat.name}</h3>
                  <span className="rounded border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 p-font-mono text-[10px] uppercase text-cyan-200">
                    {cat.level}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{cat.desc}</p>
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300"
                    style={{ width: `${cat.focusIndex}%` }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-0.5 p-font-mono text-[11px] text-slate-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="p-container py-16">
          <p className="p-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">04 · Featured Projects</p>
          <h2 className="p-font-display p-text-2xl mt-2 font-semibold text-white">Built end to end</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((p, idx) => (
              <motion.article key={p.id} {...scaleReveal(idx * 0.06)} className="nc-card flex flex-col justify-between rounded-2xl p-6 md:p-8">
                <div>
                  <p className="p-font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                    {p.index} · {p.tagline}
                  </p>
                  <h3 className="p-font-display mt-2 text-2xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-md border border-white/15 px-2.5 py-0.5 p-font-mono text-[11px] text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openProject(p.id)}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20"
                >
                  Open project details
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigateTo(tools[0].route)}
            className="nc-card mt-6 flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl p-5 text-left"
          >
            <div>
              <p className="p-font-mono text-[11px] uppercase tracking-widest text-violet-300">Live Tool</p>
              <p className="mt-1 font-semibold text-white">{tools[0].title}</p>
              <p className="text-xs text-slate-300">{tools[0].desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 p-font-mono text-xs text-cyan-200">
              Open calculator <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </section>

        {achievements.length > 0 ? (
          <section id="achievements" className="p-container py-14">
            <h2 className="p-font-display p-text-2xl font-semibold text-white">Achievements</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {achievements.map((a) => (
                <article key={a.id} className="nc-card rounded-2xl p-5">
                  <p className="p-font-mono text-xs text-cyan-300">{a.year} · {a.issuer}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{a.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">{a.detail}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* CONTACT */}
        <section id="contact" className="p-container py-16">
          <p className="p-font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">05 · Contact</p>
          <h2 className="p-font-display p-text-2xl mt-2 mb-8 font-semibold text-white">Open a channel</h2>
          <ContactSection variant="dark" />
        </section>
      </main>

      <PortfolioFooter tone="dark" className="bg-[#04070f]" />
    </div>
  )
}
