import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, GraduationCap, Moon, Sun } from 'lucide-react'
import { heroReveal, fadeUp, scaleReveal } from '../shared/animations/variants.js'
import { PreviewNav } from '../shared/components/PreviewNav.jsx'
import { ContactPanel } from '../shared/components/ContactPanel.jsx'
import { ProjectCardBase } from '../shared/components/ProjectCardBase.jsx'
import { profile, aboutSections, arsenal } from '../shared/data/profile.js'
import { skillCategories, marqueeItems } from '../shared/data/skills.js'
import { experiences } from '../shared/data/experience.js'
import { projects } from '../shared/data/projects.js'
import { AttentionMatrixSvg } from './components/AttentionMatrixSvg.jsx'
import { LatentFieldVisual } from './components/LatentFieldVisual.jsx'
import './theme.css'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function GenerativePage() {
  const [dark, setDark] = useState(false)

  return (
    <div id="top" className={`gi-root min-h-screen overflow-x-clip ${dark ? 'gi-dark' : ''}`}>
      <PreviewNav
        brand={profile.brand}
        links={navLinks}
        className={`gi-frame sticky top-11 z-[30] border-b backdrop-blur-md ${
          dark ? 'bg-[#0f1014]/85' : 'bg-[#f7f4ec]/85'
        }`}
        linkClassName="transition-colors hover:text-blue-500"
        actions={
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? 'Switch preview to light mode' : 'Switch preview to dark mode'}
            className="gi-frame inline-flex h-9 w-9 items-center justify-center rounded-md border hover:border-blue-500"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        }
      />

      <main id="main-content">
        {/* HERO */}
        <section className="gi-frame relative border-b">
          <div className="dp-container gi-frame relative border-x py-14 md:py-20">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <motion.p
                  {...heroReveal(0)}
                  className="dp-font-mono text-xs uppercase tracking-[0.22em] text-blue-600"
                >
                  04 · Generative Intelligence · Latent Space
                </motion.p>
                <motion.h1
                  {...heroReveal(0.06)}
                  className="dp-font-serif mt-4 text-[clamp(3.2rem,7vw,6rem)] leading-[0.92] tracking-tight"
                >
                  {profile.firstName}{' '}
                  <span className="italic text-blue-600">{profile.lastName}</span>
                </motion.h1>
                <motion.p
                  {...heroReveal(0.12)}
                  className="mt-4 max-w-xl text-base leading-relaxed gi-muted md:text-lg"
                >
                  {profile.bio}
                </motion.p>

                <motion.div {...heroReveal(0.16)} className="mt-5 flex items-center gap-3.5">
                  <img
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    width="52"
                    height="52"
                    className="h-13 w-13 rounded-full border border-blue-500/40 object-cover object-top"
                  />
                  <p className="dp-font-mono text-xs gi-muted">
                    {profile.educationShort} · {profile.locationShort}
                  </p>
                </motion.div>

                <motion.div {...heroReveal(0.2)} className="mt-6 flex flex-wrap gap-2">
                  {arsenal.slice(0, 6).map((tok) => (
                    <span
                      key={tok}
                      className="gi-frame border px-2.5 py-1 dp-font-mono text-[11px]"
                    >
                      {tok}
                    </span>
                  ))}
                </motion.div>

                <motion.div {...heroReveal(0.24)} className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 bg-blue-600 px-6 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-700"
                  >
                    View Projects
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="gi-frame inline-flex items-center gap-2 border px-6 py-3 text-sm font-medium no-underline transition-colors hover:border-blue-500"
                  >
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

        {/* TOKEN STRIP */}
        <div className="gi-frame overflow-x-auto border-b py-3">
          <div className="dp-container flex items-center gap-5 whitespace-nowrap dp-font-mono text-[11px] uppercase tracking-widest gi-muted">
            {marqueeItems.slice(0, 7).map((item) => (
              <span key={item}>✦ {item}</span>
            ))}
          </div>
        </div>

        {/* ABOUT + ATTENTION MATRIX */}
        <section id="about" className="gi-frame border-b">
          <div className="dp-container gi-frame border-x py-16">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-600">
                  01 · About
                </p>
                <h2 className="dp-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
                  Where structured backends meet creative AI
                </h2>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {aboutSections.map((s, idx) => (
                    <motion.article
                      key={s.id}
                      {...fadeUp(idx * 0.05)}
                      className="gi-surface border p-5"
                    >
                      <p className="dp-font-mono text-[10px] uppercase tracking-widest text-blue-600">
                        0{s.id} · {s.badge}
                      </p>
                      <h3 className="dp-font-display mt-1 text-lg font-semibold">{s.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed gi-muted">{s.desc}</p>
                    </motion.article>
                  ))}
                </div>
              </div>

              <div className="gi-surface self-start border p-6">
                <p className="dp-font-mono text-[10px] uppercase tracking-widest text-blue-600">
                  Interactive Concept
                </p>
                <h3 className="dp-font-display mt-1 mb-4 text-lg font-semibold">
                  Self-Attention Focus Grid
                </h3>
                <AttentionMatrixSvg dark={dark} />
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="gi-frame border-b">
          <div className="dp-container gi-frame border-x py-16">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-600">
              02 · Education
            </p>
            <h2 className="dp-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
              Foundations &amp; progression
            </h2>

            <motion.article {...scaleReveal(0)} className="gi-surface mt-8 border p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="gi-frame flex h-10 w-10 items-center justify-center border text-blue-600">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="dp-font-display text-xl font-semibold">
                      {profile.educationRecord.degree}
                    </h3>
                    <p className="text-xs gi-muted">{profile.educationRecord.institution}</p>
                  </div>
                </div>
                <span className="dp-font-mono text-xs text-blue-600">
                  {profile.educationRecord.period}
                </span>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm gi-muted">
                {profile.educationRecord.highlights.map((pt) => (
                  <li key={pt}>→ {pt}</li>
                ))}
              </ul>
            </motion.article>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {experiences.slice(1).map((e, idx) => (
                <motion.article key={e.id} {...fadeUp(idx * 0.05)} className="gi-surface border p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="dp-font-display text-lg font-semibold">{e.role}</h3>
                    <span className="dp-font-mono text-xs text-blue-600">{e.duration}</span>
                  </div>
                  <p className="mt-1 text-xs gi-muted">{e.place}</p>
                  <ul className="mt-3 space-y-1 text-xs gi-muted">
                    {e.points.map((pt) => (
                      <li key={pt}>→ {pt}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="gi-frame border-b">
          <div className="dp-container gi-frame border-x py-16">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-600">
              03 · Skills
            </p>
            <h2 className="dp-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
              Latent capability clusters
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((cat, idx) => (
                <motion.article
                  key={cat.id}
                  {...fadeUp(idx * 0.04)}
                  className="gi-surface border p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="dp-font-display text-lg font-semibold">{cat.name}</h3>
                    <span className="dp-font-mono text-[10px] uppercase text-blue-600">
                      {cat.level}
                    </span>
                  </div>
                  <p className="mt-2 text-xs gi-muted">{cat.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="gi-frame border px-2 py-0.5 dp-font-mono text-[11px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="gi-frame border-b">
          <div className="dp-container gi-frame border-x py-16">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-600">
              04 · Selected Projects
            </p>
            <h2 className="dp-font-serif mt-1 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
              Applied engineering
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {projects.map((p, idx) => (
                <motion.div key={p.id} {...scaleReveal(idx * 0.06)}>
                  <ProjectCardBase project={p} className="gi-surface h-full border p-6 md:p-8">
                    <p className="dp-font-mono text-[10px] uppercase tracking-widest text-blue-600">
                      {p.index} · {p.tagline}
                    </p>
                    <h3 className="dp-font-serif mt-2 text-3xl">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed gi-muted">{p.description}</p>
                  </ProjectCardBase>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="gi-frame border-b">
          <div className="dp-container gi-frame border-x py-16">
            <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-600">
              05 · Contact
            </p>
            <h2 className="dp-font-serif mt-1 mb-8 text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">
              Start a conversation
            </h2>
            <ContactPanel variant={dark ? 'dark' : 'light'} />
          </div>
        </section>
      </main>

      <footer className="py-10 text-center dp-font-mono text-[11px] gi-muted">
        © {new Date().getFullYear()} {profile.name} · {profile.brandCompact} — Design 04: Generative Intelligence
      </footer>
    </div>
  )
}
