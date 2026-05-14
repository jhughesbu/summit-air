import { AnimatedGridBg } from '@/components/ui/AnimatedGridBg'
import { TypewriterText } from '@/components/ui/TypewriterText'

const TYPEWRITER_WORDS = ['Builder.', 'Maker.', 'Tinkerer.', 'Shipper.']

function ArrowDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  )
}

function GitHubArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <AnimatedGridBg />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Eyebrow */}
        <p
          className="mb-4 font-mono text-sm text-muted animate-fade-in"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="text-green">{'>'}</span> hey, I&apos;m Jack —
        </p>

        {/* Headline */}
        <h1
          className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl animate-fade-in"
          style={{ animationDelay: '0.25s' }}
        >
          I&apos;m a{' '}
          <TypewriterText words={TYPEWRITER_WORDS} />
        </h1>

        {/* Subtext */}
        <p
          className="mx-auto mb-10 max-w-xl text-base text-gray-400 leading-relaxed animate-fade-in"
          style={{ animationDelay: '0.45s' }}
        >
          I build things that actually ship — from AI voice agents to web products.
          Less meetings, more momentum.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: '0.6s' }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-green px-6 py-3 text-sm font-semibold text-bg transition-all duration-200 hover:bg-green/90 hover:shadow-glow-green"
          >
            See My Work
            <ArrowDownIcon />
          </a>
          <a
            href="https://github.com/jhughesbu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-white/20"
          >
            <GitHubArrowIcon />
            GitHub
          </a>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted/40 animate-fade-in"
          style={{ animationDelay: '1.2s' }}
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
