import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, GraduationCap } from 'lucide-react'
import { fadeUp, heroReveal } from '../shared/animations/variants.js'
import { PreviewNav } from '../shared/components/PreviewNav.jsx'
import { ContactPanel } from '../shared/components/ContactPanel.jsx'
import { ProjectCardBase } from '../shared/components/ProjectCardBase.jsx'
import { profile, aboutSections } from '../shared/data/profile.js'
import { skillCategories } from '../shared/data/skills.js'
import { experiences } from '../shared/data/experience.js'
import { projects } from '../shared/data/projects.js'
import { LossCurveChart } from './components/LossCurveChart.jsx'
import { PipelineSvg } from './components/PipelineSvg.jsx'
import './theme.css'

const navLinks = [
  { href: '#about', label: '01 Abstract' },
  { href: '#education', label: '02 Education' },
  { href: '#skills', label: '03 Stack' },
  { href: '#projects', label: '04 Projects' },
  { href: '#contact', label: '05 Contact' },
]

export function MlLabPage() {
  const [skillFilter, setSkillFilter] = useState('All')
  const [expandedProject, setExpandedProject] = useState(null)

  const filteredSkills =
    skillFilter === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.level === skillFilter)

  return (
    <div id="top" className="ml-root min-h-screen">
      <PreviewNav
        brand={`${profile.brandCompact} / ML Lab`}
        links={navLinks}
        className="sticky top-11 z-[30] border-b border-black/10 bg-[#f6f6f2]/92 backdrop-blur-md"
        linkClassName="dp-font-mono text-xs text-slate-700 transition-colors hover:text-blue-700"
        actions={
          <span className="rounded border border-blue-700/30 bg-blue-700/5 px-2.5 py-1 dp-font-mono text-[10px] uppercase tracking-wider text-blue-800">
            {profile.status}
          </span>
        }
      />

      <main id="main-content" className="dp-container py-10 md:py-16">
        {/* RESEARCH HERO */}
        <section className="ml-panel p-6 md:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4 dp-font-mono text-[11px] uppercase tracking-widest text-slate-500">
            <span>Design 02 · Machine Learning Lab</span>
            <span>{profile.location} · {profile.workMode}</span>
          </div>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <motion.p
                {...heroReveal(0)}
                className="dp-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700"
              >
                {profile.roleLabel}
              </motion.p>
              <motion.h1
                {...heroReveal(0.05)}
                className="dp-font-serif mt-2 text-[clamp(3rem,6vw,5.4rem)] leading-[0.96] text-slate-950"
              >
                {profile.name}
              </motion.h1>
              <motion.p
                {...heroReveal(0.1)}
                className="mt-4 max-w-xl text-base leading-relaxed text-slate-700"
              >
                {profile.bio}
              </motion.p>

              <motion.div {...heroReveal(0.15)} className="mt-5 flex items-center gap-3.5">
                <img
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  width="56"
                  height="56"
                  className="h-14 w-14 border border-slate-900/20 object-cover object-top"
                />
                <div className="text-xs">
                  <p className="font-semibold text-slate-900">{profile.educationShort}</p>
                  <p className="dp-font-mono text-[11px] text-slate-600">
                    {profile.heroChips.join(' · ')}
                  </p>
                </div>
              </motion.div>

              <motion.div {...heroReveal(0.2)} className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-slate-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white no-underline transition-colors hover:bg-blue-700"
                >
                  Inspect Projects
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-slate-900/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 no-underline transition-colors hover:border-blue-700 hover:text-blue-700"
                >
                  Correspondence
                </a>
              </motion.div>
            </div>

            <motion.div {...heroReveal(0.12)} className="border border-slate-900/12 bg-slate-50/70 p-5">
              <LossCurveChart />
            </motion.div>
          </div>

          <div className="mt-10 border-t border-black/10 pt-6">
            <p className="mb-3 dp-font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Fig. 03 — Interactive System Pipeline (click any stage)
            </p>
            <PipelineSvg />
          </div>
        </section>

        {/* 01 ABOUT */}
        <section id="about" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="dp-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
              Section 01
            </p>
            <h2 className="dp-font-serif mt-1 text-3xl text-slate-950">Abstract</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {aboutSections.map((s, idx) => (
              <motion.article
                key={s.id}
                {...fadeUp(idx * 0.05)}
                className="ml-panel ml-panel-interactive p-6"
              >
                <p className="dp-font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  0{s.id} · {s.badge}
                </p>
                <h3 className="mt-1 dp-font-display text-lg font-semibold text-slate-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-700">{s.desc}</p>
                <ul className="mt-3 space-y-1 text-xs text-slate-600">
                  {s.points.map((pt) => (
                    <li key={pt}>— {pt}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 02 EDUCATION & CHRONOLOGY */}
        <section id="education" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="dp-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
              Section 02
            </p>
            <h2 className="dp-font-serif mt-1 text-3xl text-slate-950">Education</h2>
          </div>
          <div className="space-y-4">
            <motion.article {...fadeUp(0)} className="ml-panel p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-blue-700/25 bg-blue-700/5 text-blue-700">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="dp-font-display text-lg font-semibold text-slate-950">
                      {profile.educationRecord.degree}
                    </h3>
                    <p className="text-xs text-slate-600">{profile.educationRecord.institution}</p>
                  </div>
                </div>
                <span className="dp-font-mono text-xs font-medium text-blue-700">
                  {profile.educationRecord.period}
                </span>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                {profile.educationRecord.highlights.map((pt) => (
                  <li key={pt}>— {pt}</li>
                ))}
              </ul>
            </motion.article>

            <div className="grid gap-4 md:grid-cols-2">
              {experiences.slice(1).map((exp, idx) => (
                <motion.article key={exp.id} {...fadeUp(idx * 0.05)} className="ml-panel p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="dp-font-display text-base font-semibold text-slate-950">
                      {exp.role}
                    </h3>
                    <span className="dp-font-mono text-[11px] text-blue-700">{exp.duration}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{exp.place}</p>
                  <ul className="mt-3 space-y-1 text-xs text-slate-700">
                    {exp.points.map((pt) => (
                      <li key={pt}>— {pt}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 SKILLS WITH INTERACTIVE FILTER */}
        <section id="skills" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="dp-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
              Section 03
            </p>
            <h2 className="dp-font-serif mt-1 text-3xl text-slate-950">Skills Index</h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['All', 'Advanced', 'Proficient'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSkillFilter(lvl)}
                  aria-pressed={skillFilter === lvl}
                  className={`border px-2.5 py-1 dp-font-mono text-[10px] uppercase transition-colors ${
                    skillFilter === lvl
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-900/15 bg-white text-slate-700 hover:border-blue-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
          <div className="ml-panel overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="border-b border-black/10 bg-slate-100/80 dp-font-mono text-[11px] uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Domain</th>
                  <th className="px-4 py-3">Tier</th>
                  <th className="px-4 py-3">Toolkit</th>
                  <th className="px-4 py-3 text-right">Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {filteredSkills.map((cat) => (
                  <tr key={cat.id} className="hover:bg-blue-50/40">
                    <td className="px-4 py-3 font-medium text-slate-950">{cat.name}</td>
                    <td className="px-4 py-3 dp-font-mono text-xs text-blue-700">{cat.level}</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{cat.skills.join(', ')}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-block h-1.5 w-16 overflow-hidden bg-slate-200 align-middle">
                        <span
                          className="block h-full bg-blue-700"
                          style={{ width: `${cat.width}%` }}
                        />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 04 PROJECTS */}
        <section id="projects" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="dp-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
              Section 04
            </p>
            <h2 className="dp-font-serif mt-1 text-3xl text-slate-950">Projects</h2>
          </div>
          <div className="space-y-4">
            {projects.map((p) => {
              const isOpen = expandedProject === p.id
              return (
                <ProjectCardBase
                  key={p.id}
                  project={p}
                  className="ml-panel ml-panel-interactive p-6 text-slate-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="dp-font-mono text-[10px] uppercase tracking-widest text-blue-700">
                        Study {p.index} · {p.tagline}
                      </p>
                      <h3 className="dp-font-serif mt-1 text-3xl text-slate-950">{p.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedProject(isOpen ? null : p.id)}
                      aria-expanded={isOpen}
                      className="border border-slate-900/20 px-3 py-1 dp-font-mono text-[10px] uppercase text-slate-700 hover:border-blue-700 hover:text-blue-700"
                    >
                      {isOpen ? 'Collapse notes' : 'Expand notes'}
                    </button>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{p.description}</p>
                  {isOpen ? (
                    <p className="mt-3 border-t border-black/10 pt-3 dp-font-mono text-[11px] text-slate-600">
                      Architecture components: {p.tech.join(' → ')}
                    </p>
                  ) : null}
                </ProjectCardBase>
              )
            })}
          </div>
        </section>

        {/* 05 CONTACT */}
        <section id="contact" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="dp-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
              Section 05
            </p>
            <h2 className="dp-font-serif mt-1 text-3xl text-slate-950">Correspondence</h2>
          </div>
          <ContactPanel variant="light" />
        </section>
      </main>

      <footer className="border-t border-black/10 py-8 text-center dp-font-mono text-[11px] text-slate-600">
        © {new Date().getFullYear()} {profile.name} · {profile.brandCompact} — Design 02: Machine Learning Lab
      </footer>
    </div>
  )
}
