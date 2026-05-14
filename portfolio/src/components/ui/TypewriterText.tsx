'use client'

import { clsx } from 'clsx'
import { useTypewriter } from '@/hooks/useTypewriter'

interface TypewriterTextProps {
  words: string[]
  className?: string
}

export function TypewriterText({ words, className }: TypewriterTextProps) {
  const { displayText, cursorVisible } = useTypewriter({ words })

  return (
    <span className={className}>
      <span className="text-green">{displayText}</span>
      <span
        className={clsx(
          'ml-[2px] inline-block h-[0.9em] w-[3px] translate-y-[0.05em] rounded-sm bg-green align-middle transition-opacity duration-100',
          cursorVisible ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden="true"
      />
    </span>
  )
}
