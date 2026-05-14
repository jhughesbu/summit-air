'use client'

import { motion } from 'framer-motion'
import { staggerItem, skillHover } from '@/lib/animations'
import { SkillIcon } from './icons/SkillIcons'
import type { Skill } from '@/lib/skills-data'

interface SkillBadgeProps {
  skill: Skill
}

export function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={skillHover}
      className="flex flex-col items-center gap-2 p-3 glass-card hover:border-green/20 hover:shadow-glow-green transition-shadow duration-300 cursor-default"
    >
      <div className="w-7 h-7 flex items-center justify-center">
        <SkillIcon name={skill.icon} />
      </div>
      <span className="text-xs font-mono text-gray-400 text-center leading-tight">
        {skill.name}
      </span>
    </motion.div>
  )
}
