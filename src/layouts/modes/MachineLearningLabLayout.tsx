import { useState } from 'react'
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
import { fadeUp, heroReveal } from '../../animations/shared/variants'
import { LossCurveChart } from '../../animations/ml-lab/LossCurveChart'
import { PipelineSvg } from '../../animations/ml-lab/PipelineSvg'
import { PortfolioNavigation } from '../../components/shared/PortfolioNavigation'
import { PortfolioFooter } from '../../components/shared/PortfolioFooter'
import { ContactSection } from '../../components/shared/ContactSection'
import '../../styles/modes/ml-lab.css'

export default function MachineLearningLabLayout() {
  const { openProject, navigateTo } = useMode()
  const [skillFilter, setSkillFilter] = useState<'All' | 'Advanced' | 'Proficient'>('All')

  const filteredSkills =
    skillFilter === 'All' ? skillCategories : skillCategories.filter((c) => c.level === skillFilter)

  return (
    <div id="top" className="ml-root min-h-screen">
      <PortfolioNavigation
        brand={`${profile.brandCompact} / ML Lab`}
        tone="light"
        className="sticky top-0 z-40 border-b border-black/10 bg-[#f6f6f2]/92 backdrop-blur-md"
        linkClassName="p-font-mono text-xs text-slate-700 transition-colors hover:text-blue-700"
        extraActions={
          <span className="hidden rounded border border-blue-700/30 bg-blue-700/5 px-2.5 py-1 p-font-mono text-[10px] uppercase tracking-wider text-blue-800 lg:inline-flex">
            {profile.status}
          </span>
        }
      />

      <main id="main-content" className="p-container py-10 md:py-16">
        <section className="ml-panel p-6 md:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4 p-font-mono text-[11px] uppercase tracking-widest text-slate-500">
            <span>Machine Learning Lab · Research Portfolio</span>
            <span>{profile.location} · {profile.workMode}</span>
          </div>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <motion.p {...heroReveal(0)} className="p-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
                {profile.roleLabel}
              </motion.p>
              <motion.h1 {...heroReveal(0.05)} className="p-font-serif mt-2 text-[clamp(2.35rem,1.6rem+4.2vw,5.4rem)] leading-[0.96] text-slate-950">
                {profile.name}
              </motion.h1>
              <motion.p {...heroReveal(0.1)} className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
                {profile.shortBio}
              </motion.p>
              <motion.div {...heroReveal(0.15)} className="mt-5 flex items-center gap-3.5">
                <img src={profile.portrait} alt={profile.portraitAlt} width="56" height="56" className="h-14 w-14 border border-slate-900/20 object-cover object-top" />
                <div className="text-xs">
                  <p className="font-semibold text-slate-900">{education[0].shortLabel}</p>
                  <p className="p-font-mono text-[11px] text-slate-600">{profile.heroChips.join(' · ')}</p>
                </div>
              </motion.div>
              <motion.div {...heroReveal(0.2)} className="mt-7 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 bg-slate-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white no-underline hover:bg-blue-700">
                  Inspect Projects <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 border border-slate-900/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 no-underline hover:border-blue-700 hover:text-blue-700">
                  Correspondence
                </a>
              </motion.div>
            </div>
            <motion.div {...heroReveal(0.12)} className="border border-slate-900/12 bg-slate-50/80 p-5">
              <LossCurveChart />
            </motion.div>
          </div>

          <div className="mt-10 border-t border-black/10 pt-6">
            <p className="mb-3 p-font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Fig. 03 — Interactive System Pipeline (click any stage)
            </p>
            <PipelineSvg />
          </div>
        </section>

        <section id="about" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="p-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">Section 01</p>
            <h2 className="p-font-serif mt-1 text-3xl text-slate-950">Abstract</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {profile.aboutCards.map((s, idx) => (
              <motion.article key={s.id} {...fadeUp(idx * 0.05)} className="ml-panel ml-panel-interactive p-6">
                <p className="p-font-mono text-[10px] uppercase tracking-widest text-slate-500">0{s.id} · {s.badge}</p>
                <h3 className="p-font-display mt-1 text-lg font-semibold text-slate-950">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-700">{s.desc}</p>
                <ul className="mt-3 space-y-1 text-xs text-slate-600">
                  {s.points.map((pt) => <li key={pt}>— {pt}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="p-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">Section 02</p>
            <h2 className="p-font-serif mt-1 text-3xl text-slate-950">Education</h2>
          </div>
          <div className="space-y-4">
            {education.map((edu) => (
              <motion.article key={edu.id} {...fadeUp(0)} className="ml-panel p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border border-blue-700/25 bg-blue-700/5 text-blue-700">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="p-font-display text-lg font-semibold text-slate-950">{edu.degree}</h3>
                      <p className="text-xs text-slate-600">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="p-font-mono text-xs font-medium text-blue-700">{edu.period}</span>
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                  {edu.highlights.map((pt) => <li key={pt}>— {pt}</li>)}
                </ul>
              </motion.article>
            ))}
            <div className="grid gap-4 md:grid-cols-2">
              {experience.map((exp, idx) => (
                <motion.article key={exp.id} {...fadeUp(idx * 0.05)} className="ml-panel p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="p-font-display text-base font-semibold text-slate-950">{exp.role}</h3>
                    <span className="p-font-mono text-[11px] text-blue-700">{exp.duration}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{exp.place}</p>
                  <ul className="mt-3 space-y-1 text-xs text-slate-700">
                    {exp.points.map((pt) => <li key={pt}>— {pt}</li>)}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="p-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">Section 03</p>
            <h2 className="p-font-serif mt-1 text-3xl text-slate-950">Skills Index</h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {(['All', 'Advanced', 'Proficient'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSkillFilter(lvl)}
                  aria-pressed={skillFilter === lvl}
                  className={`border px-2.5 py-1 p-font-mono text-[10px] uppercase transition-colors ${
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
          <div className="space-y-3 sm:hidden">
            {filteredSkills.map((cat) => (
              <article key={cat.id} className="ml-panel p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="p-font-display text-base font-semibold text-slate-950">{cat.name}</h3>
                  <span className="p-font-mono text-[10px] uppercase text-blue-700">{cat.level}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700">{cat.skills.join(', ')}</p>
                <span className="mt-3 block h-1.5 w-full overflow-hidden bg-slate-200">
                  <span className="block h-full bg-blue-700" style={{ width: `${cat.focusIndex}%` }} />
                </span>
              </article>
            ))}
          </div>
          <div className="ml-panel hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="border-b border-black/10 bg-slate-100/80 p-font-mono text-[11px] uppercase tracking-wider text-slate-600">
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
                    <td className="px-4 py-3 p-font-mono text-xs text-blue-700">{cat.level}</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{cat.skills.join(', ')}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-block h-1.5 w-16 overflow-hidden bg-slate-200 align-middle">
                        <span className="block h-full bg-blue-700" style={{ width: `${cat.focusIndex}%` }} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="projects" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="p-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">Section 04</p>
            <h2 className="p-font-serif mt-1 text-3xl text-slate-950">Projects</h2>
          </div>
          <div className="space-y-4">
            {projects.map((p) => (
              <article key={p.id} className="ml-panel ml-panel-interactive p-6 text-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="p-font-mono text-[10px] uppercase tracking-widest text-blue-700">
                      Study {p.index} · {p.tagline}
                    </p>
                    <h3 className="p-font-serif mt-1 text-3xl text-slate-950">{p.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(p.id)}
                    className="inline-flex items-center gap-1 border border-slate-900/20 px-3 py-1.5 p-font-mono text-[10px] uppercase text-slate-800 hover:border-blue-700 hover:text-blue-700"
                  >
                    Open study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="border border-slate-900/12 bg-slate-50 px-2 py-0.5 p-font-mono text-[11px] text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <button
              type="button"
              onClick={() => navigateTo(tools[0].route)}
              className="ml-panel ml-panel-interactive flex w-full flex-wrap items-center justify-between gap-4 p-5 text-left"
            >
              <div>
                <p className="p-font-mono text-[10px] uppercase tracking-widest text-blue-700">Applied Utility</p>
                <p className="mt-1 font-semibold text-slate-950">{tools[0].title}</p>
                <p className="text-xs text-slate-600">{tools[0].desc}</p>
              </div>
              <span className="inline-flex items-center gap-1 p-font-mono text-xs text-blue-700">
                Launch tool <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {achievements.length > 0 ? (
          <section id="achievements" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
            <div>
              <h2 className="p-font-serif text-3xl text-slate-950">Achievements</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {achievements.map((a) => (
                <article key={a.id} className="ml-panel p-5">
                  <p className="p-font-mono text-xs text-blue-700">{a.year} · {a.issuer}</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-950">{a.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{a.detail}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <section id="contact" className="mt-14 grid gap-6 lg:grid-cols-[200px_1fr]">
          <div>
            <p className="p-font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">Section 05</p>
            <h2 className="p-font-serif mt-1 text-3xl text-slate-950">Correspondence</h2>
          </div>
          <ContactSection variant="light" />
        </section>
      </main>

      <PortfolioFooter tone="light" className="bg-[#efeee8]" />
    </div>
  )
}
