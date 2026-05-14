export interface Skill {
  name: string
  icon: string
  category: 'Languages' | 'Frameworks' | 'Tools' | 'Cloud & Infra'
}

export const SKILLS: Skill[] = [
  // Languages
  { name: 'TypeScript', icon: 'typescript',  category: 'Languages' },
  { name: 'JavaScript', icon: 'javascript',  category: 'Languages' },
  { name: 'Python',     icon: 'python',      category: 'Languages' },
  { name: 'SQL',        icon: 'sql',         category: 'Languages' },
  // Frameworks & Libraries
  { name: 'Next.js',    icon: 'nextjs',      category: 'Frameworks' },
  { name: 'React',      icon: 'react',       category: 'Frameworks' },
  { name: 'Node.js',    icon: 'nodejs',      category: 'Frameworks' },
  { name: 'Express',    icon: 'express',     category: 'Frameworks' },
  { name: 'Tailwind',   icon: 'tailwind',    category: 'Frameworks' },
  // Tools
  { name: 'Git',        icon: 'git',         category: 'Tools' },
  { name: 'Vapi.ai',    icon: 'vapi',        category: 'Tools' },
  { name: 'Airtable',   icon: 'airtable',    category: 'Tools' },
  { name: 'OpenAI',     icon: 'openai',      category: 'Tools' },
  // Cloud & Infra
  { name: 'Vercel',     icon: 'vercel',      category: 'Cloud & Infra' },
  { name: 'Railway',    icon: 'railway',     category: 'Cloud & Infra' },
  { name: 'GitHub',     icon: 'github',      category: 'Cloud & Infra' },
]

export const SKILL_CATEGORIES = ['Languages', 'Frameworks', 'Tools', 'Cloud & Infra'] as const
