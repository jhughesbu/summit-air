import { NextResponse } from 'next/server'
import type { GitHubRepo } from '@/types/github'

const GITHUB_API_URL =
  'https://api.github.com/users/jhughesbu/repos?sort=updated&direction=desc&per_page=30&type=public'

export const revalidate = 3600

export async function GET() {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'jack-hughes-portfolio',
  }

  if (process.env.GITHUB_TOKEN) {
    ;(headers as Record<string, string>)['Authorization'] =
      `Bearer ${process.env.GITHUB_TOKEN}`
  }

  let res: Response
  try {
    res = await fetch(GITHUB_API_URL, {
      headers,
      next: { revalidate: 3600 },
    })
  } catch {
    return NextResponse.json({ error: 'fetch_failed' }, { status: 502 })
  }

  if (res.status === 403) {
    const resetTime = res.headers.get('X-RateLimit-Reset')
    return NextResponse.json(
      { error: 'rate_limited', resetAt: resetTime },
      { status: 429 }
    )
  }

  if (!res.ok) {
    return NextResponse.json(
      { error: 'github_api_error', status: res.status },
      { status: 502 }
    )
  }

  const repos: GitHubRepo[] = await res.json()

  const filtered = repos
    .filter(r => !r.fork && r.description)
    .slice(0, 6)

  const safe = filtered.map(r => ({
    id: r.id,
    name: r.name,
    description: r.description,
    html_url: r.html_url,
    homepage: r.homepage || null,
    language: r.language,
    stargazers_count: r.stargazers_count,
    topics: r.topics || [],
  }))

  return NextResponse.json(safe, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
