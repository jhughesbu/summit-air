import { SectionWrapper } from '@/components/ui/SectionWrapper'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Text */}
          <div>
            <p className="section-subheading font-mono text-green text-xs tracking-widest uppercase mb-3">
              // about
            </p>
            <h2 className="section-heading text-3xl font-bold text-white mb-6">
              I don&apos;t fit in a box.
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed text-[15px]">
              <p>
                I build. Whether that&apos;s writing code, designing a system, or figuring out
                what the right thing to build even is — I care about the whole picture.
                Engineer, product person, whatever the label — I just want to ship things
                that matter.
              </p>
              <p>
                Most recently I&apos;ve been deep in AI and voice — building systems that handle
                real conversations, triage real problems, and connect to real databases. The
                kind of stuff that would have seemed like science fiction a few years ago is
                now a weekend project. That&apos;s wild, and I&apos;m here for it.
              </p>
              <p>
                Outside of building things, I&apos;m probably reading something interesting,
                getting into a rabbit hole I had no business going down, or finding a way to
                make something unnecessarily efficient. Good taste matters — in code, in
                products, and in life.
              </p>
            </div>
          </div>

          {/* Terminal card */}
          <div className="glass-card overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <span className="h-3 w-3 rounded-full bg-red-500/60" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <span className="h-3 w-3 rounded-full bg-green-500/60" />
              <span className="ml-2 font-mono text-xs text-muted">jack.config.ts</span>
            </div>
            {/* Terminal content */}
            <div className="p-5 font-mono text-sm leading-7">
              <p className="text-muted">{'// who I am'}</p>
              <p>
                <span className="text-cyan">const</span>{' '}
                <span className="text-green">identity</span>{' '}
                <span className="text-white/60">= </span>
                <span className="text-yellow-300/80">&quot;Builder&quot;</span>
                <span className="text-white/60">;</span>
              </p>
              <br />
              <p className="text-muted">{'// current focus'}</p>
              <p>
                <span className="text-cyan">const</span>{' '}
                <span className="text-green">focus</span>{' '}
                <span className="text-white/60">= [</span>
              </p>
              <p className="pl-4">
                <span className="text-yellow-300/80">&quot;voice AI&quot;</span>
                <span className="text-white/60">,</span>
              </p>
              <p className="pl-4">
                <span className="text-yellow-300/80">&quot;web products&quot;</span>
                <span className="text-white/60">,</span>
              </p>
              <p className="pl-4">
                <span className="text-yellow-300/80">&quot;things that ship&quot;</span>
              </p>
              <p><span className="text-white/60">];</span></p>
              <br />
              <p className="text-muted">{'// open to'}</p>
              <p>
                <span className="text-cyan">const</span>{' '}
                <span className="text-green">openTo</span>{' '}
                <span className="text-white/60">= </span>
                <span className="text-yellow-300/80">&quot;interesting problems&quot;</span>
                <span className="text-white/60">;</span>
              </p>
              <br />
              <p>
                <span className="text-muted">{'// '}</span>
                <span className="text-green animate-pulse">█</span>
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  )
}
