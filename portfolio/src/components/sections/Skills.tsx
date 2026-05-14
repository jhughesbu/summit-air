'use client'

import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SkillBadge } from '@/components/ui/SkillBadge'
import { staggerContainer } from '@/lib/animations'
import { SKILLS, SKILL_CATEGORIES } from '@/lib/skills-data'

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-28">
      <SectionWrapper>
        <p className="font-mono text-green text-xs tracking-widest uppercase mb-3">
          // skills
        </p>
        <h2 className="text-3xl font-bold text-white mb-2">
          Tools of the Trade
        </h2>
        <p className="text-muted font-mono text-sm mb-12">
          the stack I reach for when I need to get something done
        </p>
      </SectionWrapper>

      <div className="space-y-10">
        {SKILL_CATEGORIES.map((category, i) => {
          const categorySkills = SKILLS.filter(s => s.category === category)
          return (
            <div key={category}>
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-4">
                {category}
              </p>
              <motion.div
                className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                custom={i}
              >
                {categorySkills.map(skill => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
