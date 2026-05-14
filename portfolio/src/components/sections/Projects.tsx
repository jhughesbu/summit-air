'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { staggerContainer } from '@/lib/animations'
import { FALLBACK_REPOS, type GitHubRepo } from '@/lib/github'

function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3 animate-pulse">
      <div className="h-4 w-2/3 rounded bg-white/5" />
      <div className="h-3 w-full rounded bg-white/5" />
      <div className="h-3 w-4/5 rounded bg-white/5" />
      <div className="flex gap-2 pt-1">
        <div className="h-5 w-16 rounded-full bg-white/5" />
        <div className="h-5 w-12 rounded-full bg-white/5" />
      </div>
    </div>
  )
}

export function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/github')
      .then(res => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: GitHubRepo[]) => {
        setRepos(data.length > 0 ? data : FALLBACK_REPOS)
      })
      .catch(() => {
        setRepos(FALLBACK_REPOS)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-28">
      <SectionWrapper>
        <p className="font-mono text-green text-xs tracking-widest uppercase mb-3">
          // projects
        </p>
        <h2 className="text-3xl font-bold text-white mb-2">
          Things I&apos;ve Built
        </h2>
        <p className="text-muted font-mono text-sm mb-12">
          pulled live from{' '}
          <a
            href="https://github.com/jhughesbu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green hover:text-green/80 transition-colors"
          >
            github.com/jhughesbu
          </a>
        </p>
      </SectionWrapper>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {repos.map(repo => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </motion.div>
      )}
    </section>
  )
}
