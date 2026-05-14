'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

export interface UseTypewriterOptions {
  words: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pauseAfterType?: number
  pauseAfterDelete?: number
}

export interface UseTypewriterReturn {
  displayText: string
  cursorVisible: boolean
}

type Phase = 'typing' | 'pausing' | 'deleting' | 'switching'

export function useTypewriter({
  words,
  typeSpeed = 80,
  deleteSpeed = 40,
  pauseAfterType = 1800,
  pauseAfterDelete = 400,
}: UseTypewriterOptions): UseTypewriterReturn {
  const prefersReduced = useReducedMotion()
  const [displayText, setDisplayText] = useState(prefersReduced ? words[0] : '')
  const [cursorVisible, setCursorVisible] = useState(true)

  const wordIndexRef = useRef(0)
  const phaseRef = useRef<Phase>('typing')
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cursorRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(words[0])
      return
    }

    const currentWord = () => words[wordIndexRef.current % words.length]

    const tick = () => {
      const word = currentWord()
      const phase = phaseRef.current

      if (phase === 'typing') {
        setDisplayText(prev => {
          const next = word.slice(0, prev.length + 1)
          if (next === word) {
            phaseRef.current = 'pausing'
            timeoutRef.current = setTimeout(tick, pauseAfterType)
          } else {
            timeoutRef.current = setTimeout(tick, typeSpeed)
          }
          return next
        })
      } else if (phase === 'pausing') {
        phaseRef.current = 'deleting'
        timeoutRef.current = setTimeout(tick, deleteSpeed)
      } else if (phase === 'deleting') {
        setDisplayText(prev => {
          const next = prev.slice(0, -1)
          if (next === '') {
            phaseRef.current = 'switching'
            timeoutRef.current = setTimeout(tick, pauseAfterDelete)
          } else {
            timeoutRef.current = setTimeout(tick, deleteSpeed)
          }
          return next
        })
      } else {
        wordIndexRef.current += 1
        phaseRef.current = 'typing'
        timeoutRef.current = setTimeout(tick, typeSpeed)
      }
    }

    timeoutRef.current = setTimeout(tick, 600)

    cursorRef.current = setInterval(() => {
      setCursorVisible(v => !v)
    }, 530)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (cursorRef.current) clearInterval(cursorRef.current)
    }
  }, [prefersReduced, words, typeSpeed, deleteSpeed, pauseAfterType, pauseAfterDelete])

  return { displayText, cursorVisible }
}
