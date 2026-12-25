import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { profile } from '../data/profile.js'

export function ContactPanel({ variant = 'dark' }) {
  const [copiedEmail, setCopiedEmail] = useState(null)

  const surface =
    variant === 'light'
      ? 'border-black/10 bg-white/80 text-slate-900 hover:border-blue-600/50'
      : 'border-white/10 bg-white/[0.04] text-slate-100 hover:border-sky-400/50'

  const muted = variant === 'light' ? 'text-slate-600' : 'text-slate-400'

  const handleCopy = async (email) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(email)
      window.setTimeout(() => setCopiedEmail(null), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  const verifiedSocials = profile.socials.filter((s) => Boolean(s.href))

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        {profile.emails.map((item) => (
          <div
            key={item.value}
            className={`flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors ${surface}`}
          >
            <a
              href={item.href}
              className="flex min-w-0 flex-1 items-center gap-3 no-underline"
            >
              <Mail className="h-5 w-5 shrink-0 text-blue-500" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-medium">{item.label}</p>
                <p className={`truncate text-xs ${muted}`}>{item.value}</p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(item.value)}
              aria-label={`Copy ${item.value}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-current/20 px-2.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
            >
              {copiedEmail === item.value ? (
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
        ))}

        <a
          href={profile.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-between gap-3 rounded-xl border p-4 no-underline transition-colors ${surface}`}
        >
          <span className="flex items-center gap-3">
            <MessageCircle className="h-5 w-5 text-emerald-500" aria-hidden="true" />
            <span>
              <span className="block text-sm font-medium">{profile.whatsapp.label}</span>
              <span className={`block text-xs ${muted}`}>{profile.whatsapp.value}</span>
            </span>
          </span>
          <span className={`dp-font-mono text-[11px] uppercase ${muted}`}>
            {profile.whatsapp.note}
          </span>
        </a>

        <a
          href={profile.phone.href}
          className={`flex items-center justify-between gap-3 rounded-xl border p-4 no-underline transition-colors ${surface}`}
        >
          <span className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-blue-500" aria-hidden="true" />
            <span>
              <span className="block text-sm font-medium">{profile.phone.label}</span>
              <span className={`block text-xs ${muted}`}>{profile.phone.value}</span>
            </span>
          </span>
          <span className={`dp-font-mono text-[11px] uppercase ${muted}`}>
            {profile.phone.note}
          </span>
        </a>

        <div className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${surface}`}>
          <span className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-sky-500" aria-hidden="true" />
            <span>
              <span className="block text-sm font-medium">Location</span>
              <span className={`block text-xs ${muted}`}>{profile.location}</span>
            </span>
          </span>
          <span className={`dp-font-mono text-[11px] uppercase ${muted}`}>
            {profile.workMode}
          </span>
        </div>
      </div>

      <div className={`flex flex-col justify-between gap-6 rounded-xl border p-6 ${surface}`}>
        <div className="space-y-3">
          <p className="dp-font-mono text-xs uppercase tracking-widest text-blue-500">
            Direct message
          </p>
          <h3 className="dp-font-display text-2xl font-semibold leading-tight">
            Let&apos;s build something worth shipping.
          </h3>
          <p className={`text-sm leading-relaxed ${muted}`}>
            This preview uses an honest mailto workflow instead of a simulated form submit. Open
            your mail client directly or copy either address on the left.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href={`mailto:${profile.emails[0].value}?subject=${encodeURIComponent(
              'Portfolio Inquiry — Vivek Kumar',
            )}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Compose Email
          </a>

          <div className="flex flex-wrap gap-2">
            {verifiedSocials.map((s) => (
              <a
                key={s.id}
                href={s.href}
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
