import type { GitHubRepo } from '@/types/github'

export type { GitHubRepo }

export const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1209843528,
    name: 'summit-air',
    description:
      'AI-powered inbound call handler for an HVAC company. Built on Vapi.ai + GPT-4o — books appointments, triages emergencies, and logs everything to Airtable.',
    html_url: 'https://github.com/jhughesbu/summit-air',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    topics: ['voice-ai', 'vapi', 'gpt-4o', 'express', 'airtable', 'node'],
  },
]

export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python:     '#3572a5',
  Go:         '#00add8',
  Rust:       '#dea584',
  CSS:        '#563d7c',
  HTML:       '#e34c26',
  Shell:      '#89e051',
  Ruby:       '#701516',
  Java:       '#b07219',
  'C++':      '#f34b7d',
  C:          '#555555',
  Swift:      '#ffac45',
  Kotlin:     '#a97bff',
  Dart:       '#00b4ab',
}
