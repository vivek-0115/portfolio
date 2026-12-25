import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { profile, socialLinks } from '../../data'

interface ContactSectionProps {
  variant?: 'dark' | 'light'
}

export function ContactSection({ variant = 'dark' }: ContactSectionProps) {
  const [copied, setCopied] = useState<string | null>(null)
  const verifiedSocials = socialLinks.filter((s) => Boolean(s.href))

  const surface =
    variant === 'light'
      ? 'border-black/10 bg-white/85 text-slate-900 hover:border-blue-600/50'
      : 'border-white/12 bg-white/[0.04] text-slate-100 hover:border-cyan-400/50'

  const muted = variant === 'light' ? 'text-slate-600' : 'text-slate-400'

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(email)
      window.setTimeout(() => setCopied(null), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        {profile.contacts.map((c) => {
          const Icon =
            c.kind === 'email'
              ? Mail
              : c.kind === 'whatsapp'
                ? MessageCircle
                : c.kind === 'phone'
                  ? Phone
                  : MapPin

          if (c.kind === 'email') {
            return (
              <div
                key={c.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors ${surface}`}
              >
                <a
                  href={c.href!}
                  className="flex min-w-0 flex-1 items-center gap-3 no-underline"
                >
                  <Icon className="h-5 w-5 shrink-0 text-blue-500" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{c.label}</p>
                    <p className={`truncate text-xs ${muted}`}>{c.value}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyEmail(c.value)}
                  aria-label={`Copy ${c.value}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1.5 text-xs font-medium hover:opacity-80"
                >
                  {copied === c.value ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            )
          }

          if (!c.href) {
            return (
              <div
                key={c.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${surface}`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-sky-500" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-medium">{c.label}</span>
                    <span className={`block text-xs ${muted}`}>{c.value}</span>
                  </span>
                </span>
                <span className={`p-font-mono text-[11px] uppercase ${muted}`}>{c.note}</span>
              </div>
            )
          }

          const isExternal = c.href.startsWith('http')
          return (
            <a
              key={c.id}
              href={c.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className={`flex items-center justify-between gap-3 rounded-xl border p-4 no-underline transition-colors ${surface}`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`h-5 w-5 ${c.kind === 'whatsapp' ? 'text-emerald-500' : 'text-blue-500'}`}
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-sm font-medium">{c.label}</span>
                  <span className={`block text-xs ${muted}`}>{c.value}</span>
                </span>
              </span>
              <span className={`p-font-mono text-[11px] uppercase ${muted}`}>{c.note}</span>
            </a>
          )
        })}
      </div>

      <div className={`flex flex-col justify-between gap-6 rounded-xl border p-6 ${surface}`}>
        <div className="space-y-3">
          <p className="p-font-mono text-xs uppercase tracking-widest text-blue-500">
            Direct Contact
          </p>
          <h3 className="p-font-display text-2xl font-semibold leading-tight">
            Let&apos;s build something worth shipping.
          </h3>
          <p className={`text-sm leading-relaxed ${muted}`}>
            Backend, ML, or GenAI — open your mail client directly or copy either address. No fake
            form submissions.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href={`mailto:${profile.primaryEmail}?subject=${encodeURIComponent(
              `Portfolio Inquiry — ${profile.name}`,
            )}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Compose Email
          </a>

          {profile.cvUrl ? (
            <a
              href={profile.cvUrl}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-current/25 px-5 py-2.5 text-sm font-medium no-underline hover:border-blue-500"
            >
              Download Resume (PDF)
            </a>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {verifiedSocials.map((s) => (
              <a
                key={s.id}
                href={s.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-current/15 px-3 py-1.5 text-xs font-medium no-underline transition-colors hover:border-blue-500 hover:text-blue-500"
              >
                {s.label}
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
