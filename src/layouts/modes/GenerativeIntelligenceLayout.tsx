import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, GraduationCap, Moon, Sun } from 'lucide-react'
import {
  achievements,
  education,
  experience,
  profile,
  projects,
  skillCategories,
  skillMarquee,
  tools,
} from '../../data'
import { useMode } from '../../context/ModeContext'
import { heroReveal, fadeUp, scaleReveal } from '../../animations/shared/variants'
import { LatentFieldVisual } from '../../animations/generative-intelligence/LatentFieldVisual'
import { AttentionMatrixSvg } from '../../animations/generative-intelligence/AttentionMatrixSvg'
import { PortfolioNavigation } from '../../components/shared/PortfolioNavigation'
import { PortfolioFooter } from '../../components/shared/PortfolioFooter'
import { ContactSection } from '../../components/shared/ContactSection'
import '../../styles/modes/generative-intelligence.css'

export default function GenerativeIntelligenceLayout() {
  const { openProject, navigateTo } = useMode()
  const [dark, setDark] = useState(false)

  return (
    <div id="top" className={`gi-root min-h-screen overflow-x-clip ${dark ? 'gi-dark' : ''}`}>
      <PortfolioNavigation
        brand={profile.brand}
        tone={dark ? 'dark' : 'light'}
        className={`gi-frame sticky top-0 z-40 border-b backdrop-blur-md ${dark ? 'bg-[#0f1014]/88' : 'bg-[#f7f4ec]/88'}`}
        linkClassName="transition-colors hover:text-blue-500"
        extraActions={
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? 'Switch to light polarity' : 'Switch to dark polarity'}
            className="gi-frame inline-flex h-8 w-8 items-center justify-center rounded-md border hover:border-blue-500"
          >
            {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        }
      />

      <main id="main-content">
        <section className="gi-frame relative border-b">
          <div className="p-container gi-frame relative border-x py-14 md:py-20">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <motion.p {...heroReveal(0)} className="p-font-mono text-xs uppercase tracking-[0.22em] text-blue-600">
                  Generative Intelligence · Latent Space
                </motion.p>
                <motion.h1 {...heroReveal(0.06)} className="p-font-serif mt-4 text-[clamp(2.45rem,1.6rem+5vw,6rem)] leading-[0.92] tracking-tight">
                  {profile.firstName} <span className="italic text-blue-600">{profile.lastName}</span>
                </motion.h1>
                <motion.p {...heroReveal(0.12)} className="gi-muted mt-4 max-w-xl text-base leading-relaxed md:text-lg">
                  {profile.shortBio}
                </motion.p>
                <motion.div {...heroReveal(0.16)} className="mt-5 flex items-center gap-3.5">
                  <img src={profile.portrait} alt={profile.portraitAlt} width="52" height="52" className="h-13 w-13 rounded-full border border-blue-500/40 object-cover object-top" />
                  <p className="gi-muted p-font-mono text-xs">{education[0].shortLabel} · {profile.locationShort}</p>
                </motion.div>
                <motion.div {...heroReveal(0.2)} className="mt-6 flex flex-wrap gap-2">
                  {profile.arsenal.slice(0, 6).map((tok) => (
                    <span key={tok} className="gi-frame border px-2.5 py-1 p-font-mono text-[11px]">{tok}</span>
                  ))}
                </motion.div>
                <motion.div {...heroReveal(0.24)} className="mt-8 flex flex-wrap gap-3">
                  <a href="#projects" className="inline-flex items-center gap-2 bg-blue-600 px-6 py-3 text-sm font-semibold text-white no-underline hover:bg-blue-700">
                    View Projects <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#contact" className="gi-frame inline-flex items-center gap-2 border px-6 py-3 text-sm font-medium no-underline hover:border-blue-500">
                    Contact
                  </a>
                </motion.div>
              </div>
              <motion.div {...heroReveal(0.14)} className="gi-surface border p-5">
                <LatentFieldVisual dark={dark} />
              </motion.div>
            </div>
          </div>
        </section>

        <div className="gi-frame overflow-x-auto border-b py-3">
          <div className="p-container gi-muted flex items-center gap-5 whitespace-nowrap p-font-mono text-[11px] uppercase tracking-widest">
            {skillMarquee.slice(0, 7).map((item) => <span key={item}>✦ {item}</span>)}
          </div>
        </div>

        <section id="about" className="gi-frame border-b">
          <div className="p-container gi-frame border-x py-16">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="p-font-mono text-xs uppercase tracking-widest text-blue-600">01 · About</p>
                <h2 className="p-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
                  Where structured backends meet creative AI
                </h2>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {profile.aboutCards.map((s, idx) => (
                    <motion.article key={s.id} {...fadeUp(idx * 0.05)} className="gi-surface border p-5">
                      <p className="p-font-mono text-[10px] uppercase tracking-widest text-blue-600">0{s.id} · {s.badge}</p>
                      <h3 className="p-font-display mt-1 text-lg font-semibold">{s.title}</h3>
                      <p className="gi-muted mt-2 text-xs leading-relaxed">{s.desc}</p>
                    </motion.article>
                  ))}
                </div>
              </div>
              <div className="gi-surface self-start border p-6">
                <p className="p-font-mono text-[10px] uppercase tracking-widest text-blue-600">Interactive Concept</p>
                <h3 className="p-font-display mt-1 mb-4 text-lg font-semibold">Self-Attention Focus Grid</h3>
                <AttentionMatrixSvg dark={dark} />
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="gi-frame border-b">
          <div className="p-container gi-frame border-x py-16">
            <p className="p-font-mono text-xs uppercase tracking-widest text-blue-600">02 · Education</p>
            <h2 className="p-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">Foundations &amp; progression</h2>
            {education.map((edu) => (
              <motion.article key={edu.id} {...scaleReveal(0)} className="gi-surface mt-8 border p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="gi-frame flex h-10 w-10 items-center justify-center border text-blue-600">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="p-font-display text-xl font-semibold">{edu.degree}</h3>
                      <p className="gi-muted text-xs">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="p-font-mono text-xs text-blue-600">{edu.period}</span>
                </div>
                <ul className="gi-muted mt-4 space-y-1.5 text-sm">
                  {edu.highlights.map((pt) => <li key={pt}>→ {pt}</li>)}
                </ul>
              </motion.article>
            ))}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {experience.map((e, idx) => (
                <motion.article key={e.id} {...fadeUp(idx * 0.05)} className="gi-surface border p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="p-font-display text-lg font-semibold">{e.role}</h3>
                    <span className="p-font-mono text-xs text-blue-600">{e.duration}</span>
                  </div>
                  <p className="gi-muted mt-1 text-xs">{e.place}</p>
                  <ul className="gi-muted mt-3 space-y-1 text-xs">
                    {e.points.map((pt) => <li key={pt}>→ {pt}</li>)}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="gi-frame border-b">
          <div className="p-container gi-frame border-x py-16">
            <p className="p-font-mono text-xs uppercase tracking-widest text-blue-600">03 · Skills</p>
            <h2 className="p-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">Latent capability clusters</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((cat, idx) => (
                <motion.article key={cat.id} {...fadeUp(idx * 0.04)} className="gi-surface border p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="p-font-display text-lg font-semibold">{cat.name}</h3>
                    <span className="p-font-mono text-[10px] uppercase text-blue-600">{cat.level}</span>
                  </div>
                  <p className="gi-muted mt-2 text-xs">{cat.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="gi-frame border px-2 py-0.5 p-font-mono text-[11px]">{skill}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="gi-frame border-b">
          <div className="p-container gi-frame border-x py-16">
            <p className="p-font-mono text-xs uppercase tracking-widest text-blue-600">04 · Selected Projects</p>
            <h2 className="p-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">Applied engineering</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {projects.map((p, idx) => (
                <motion.article key={p.id} {...scaleReveal(idx * 0.06)} className="gi-surface flex flex-col justify-between border p-6 md:p-8">
                  <div>
                    <p className="p-font-mono text-[10px] uppercase tracking-widest text-blue-600">{p.index} · {p.tagline}</p>
                    <h3 className="p-font-serif mt-2 text-3xl">{p.title}</h3>
                    <p className="gi-muted mt-3 text-sm leading-relaxed">{p.description}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="gi-frame border px-2 py-0.5 p-font-mono text-[11px]">{t}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(p.id)}
                    className="gi-frame mt-6 inline-flex w-fit items-center gap-1.5 border px-4 py-2 text-xs font-semibold hover:border-blue-600 hover:text-blue-600"
                  >
                    Open project details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </motion.article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateTo(tools[0].route)}
              className="gi-surface mt-6 flex w-full flex-wrap items-center justify-between gap-4 border p-5 text-left"
            >
              <div>
                <p className="p-font-mono text-[10px] uppercase tracking-widest text-blue-600">Applied Utility</p>
                <p className="mt-1 font-semibold">{tools[0].title}</p>
                <p className="gi-muted text-xs">{tools[0].desc}</p>
              </div>
              <span className="inline-flex items-center gap-1 p-font-mono text-xs text-blue-600">
                Launch <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {achievements.length > 0 ? (
          <section id="achievements" className="gi-frame border-b">
            <div className="p-container gi-frame border-x py-14">
              <h2 className="p-font-serif text-3xl">Achievements</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {achievements.map((a) => (
                  <article key={a.id} className="gi-surface border p-5">
                    <p className="p-font-mono text-xs text-blue-600">{a.year} · {a.issuer}</p>
                    <h3 className="mt-1 text-lg font-semibold">{a.title}</h3>
                    <p className="gi-muted mt-1 text-xs">{a.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section id="contact" className="gi-frame border-b">
          <div className="p-container gi-frame border-x py-16">
            <p className="p-font-mono text-xs uppercase tracking-widest text-blue-600">05 · Contact</p>
            <h2 className="p-font-serif mt-1 mb-8 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">Start a conversation</h2>
            <ContactSection variant={dark ? 'dark' : 'light'} />
          </div>
        </section>
      </main>

      <PortfolioFooter tone={dark ? 'dark' : 'light'} />
    </div>
  )
}
