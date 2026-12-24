// =============================================================================
// data/stats.ts — live coding-profile stats.
//
// public/stats.json is refreshed daily by .github/workflows/update-stats.yml
// (scripts/fetch-stats.mjs). This module loads it once and shares it with the
// Achievements panel, About, Resume, status bar and terminal.
// =============================================================================
import { useEffect, useState } from 'react'
import { SOCIAL_LINKS } from '../config/socialLinks'

export interface RatingPoint { t: number; rating: number }

export interface GitHubStats {
  username: string
  publicRepos: number
  followers: number
  stars: number
  contributions: number | null
  topLanguages: { name: string; repos: number }[]
  calendar: { start: string; levels: string } | null
  fetchedAt: string
}

export interface LeetCodeStats {
  username: string
  solved: { total: number; easy: number; medium: number; hard: number }
  totalQuestions: { easy: number; medium: number; hard: number }
  ranking: number | null
  rating: number | null
  maxRating: number | null
  globalRanking: number | null
  topPercentage: number | null
  contests: number
  badge: string | null
  history: RatingPoint[]
  fetchedAt: string
}

export interface CodingStats {
  updatedAt: string
  github?: GitHubStats
  leetcode?: LeetCodeStats
}

export const PROFILE_URLS = {
  github: SOCIAL_LINKS.GITHUB,
  leetcode: SOCIAL_LINKS.LEETCODE,
} as const

export const LEETCODE_COLOR = '#4fb3e8'

/** LeetCode contest badge (Knight / Guardian), or undefined if none has been earned. */
export function leetcodeBadge(stats: CodingStats | null): { title: string; color: string } | undefined {
  const title = stats?.leetcode?.badge
  if (!title) return undefined
  return { title, color: title === 'Guardian' ? '#f0a020' : LEETCODE_COLOR }
}

/** Problems solved on LeetCode. */
export function totalSolved(stats: CodingStats | null): number {
  return stats?.leetcode?.solved.total ?? 0
}

/** "3 hours ago" style label. */
export function timeAgo(iso: string): string {
  const s = Math.max(0, (Date.now() - Date.parse(iso)) / 1000)
  if (s < 60) return 'just now'
  const units: [number, string][] = [[86400, 'day'], [3600, 'hour'], [60, 'minute']]
  for (const [secs, name] of units) {
    if (s >= secs) {
      const n = Math.floor(s / secs)
      return `${n} ${name}${n === 1 ? '' : 's'} ago`
    }
  }
  return 'just now'
}

// ── Loading ──────────────────────────────────────────────────────────────────

let cache: CodingStats | null = null
let pending: Promise<CodingStats | null> | null = null

/** Fetches /stats.json once; later calls reuse the result. Resolves null on failure. */
export function loadStats(): Promise<CodingStats | null> {
  if (cache) return Promise.resolve(cache)
  pending ??= fetch('/stats.json')
    .then(res => (res.ok ? (res.json() as Promise<CodingStats>) : null))
    .then(data => (cache = data))
    .catch(() => null)
    .finally(() => { pending = null })
  return pending
}

export function useStats(): { stats: CodingStats | null; loading: boolean } {
  const [stats, setStats] = useState<CodingStats | null>(cache)
  const [loading, setLoading] = useState(!cache)

  useEffect(() => {
    if (cache) return
    let alive = true
    loadStats().then(data => {
      if (!alive) return
      setStats(data)
      setLoading(false)
    })
    return () => { alive = false }
  }, [])

  return { stats, loading }
}
