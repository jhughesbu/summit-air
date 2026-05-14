import { SectionWrapper } from '@/components/ui/SectionWrapper'

function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

const CONTACT_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/jhughesbu',
    display: 'github.com/jhughesbu',
    icon: GitHubIcon,
    hoverClass: 'hover:border-white/20 hover:text-white',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/jhughesbu',
    display: 'linkedin.com/in/jhughesbu',
    icon: LinkedInIcon,
    hoverClass: 'hover:border-[#0077b5]/40 hover:text-[#0077b5]',
  },
  {
    label: 'Email',
    href: 'mailto:jack@example.com',
    display: 'say hello',
    icon: MailIcon,
    hoverClass: 'hover:border-green/30 hover:text-green',
  },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-28 pb-36">
      <SectionWrapper>
        <p className="font-mono text-green text-xs tracking-widest uppercase mb-3">
          // contact
        </p>
        <h2 className="text-3xl font-bold text-white mb-3">
          Let&apos;s Build Something
        </h2>
        <p className="text-gray-400 max-w-md mb-14 leading-relaxed">
          Whether you have a problem worth solving, a project to ship, or just want to
          talk tech — I&apos;m always up for a good conversation.
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {CONTACT_LINKS.map(({ label, href, display, icon: Icon, hoverClass }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className={`glass-card p-5 flex flex-col gap-3 text-muted transition-all duration-200 group ${hoverClass}`}
            >
              <div className="transition-colors duration-200">
                <Icon />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-0.5">{label}</p>
                <p className="text-xs font-mono text-muted group-hover:text-current transition-colors truncate">
                  {display}
                </p>
              </div>
            </a>
          ))}
        </div>
      </SectionWrapper>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="font-mono text-xs text-muted/60">
          © {new Date().getFullYear()} Jack Hughes
        </p>
        <p className="font-mono text-xs text-muted/40">
          built with Next.js + Tailwind + Framer Motion
        </p>
      </div>
    </section>
  )
}
