#!/usr/bin/env node
// =============================================================================
// scripts/fetch-stats.mjs — fetches coding-profile stats and writes public/stats.json
//
// Run locally:   npm run stats
// In CI:         .github/workflows/update-stats.yml runs this once a day.
//
// Each platform is fetched independently. If one fails (site down, layout
// changed, rate limit), its previous values from stats.json are kept, so the
// site never shows blanks.
// =============================================================================
import { readFile, writeFile } from 'node:fs/promises'

// Keep in sync with src/config/socialLinks.ts
const HANDLES = {
  github: 'jainabhideep41',
  leetcode: 'abhideepjain39',
}

const OUT_FILE = new URL('../public/stats.json', import.meta.url)
const UA = { 'User-Agent': 'portfolio-stats-bot' }

async function getJson(url, init = {}) {
  const res = await fetch(url, { ...init, headers: { ...UA, ...init.headers } })
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`)
  return res.json()
}

const round = n => (typeof n === 'number' ? Math.round(n) : null)

// ── GitHub ───────────────────────────────────────────────────────────────────
async function fetchGitHub(user) {
  const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}
  const profile = await getJson(`https://api.github.com/users/${user}`, { headers })
  const repos = await getJson(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`, { headers })

  const own = repos.filter(r => !r.fork)
  const stars = own.reduce((sum, r) => sum + r.stargazers_count, 0)

  // Top languages by number of (non-fork) repos
  const langCount = {}
  for (const r of own) if (r.language) langCount[r.language] = (langCount[r.language] ?? 0) + 1
  const topLanguages = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, repos]) => ({ name, repos }))

  // Contribution calendar (last 12 months) — public, no token needed
  let contributions = null
  let calendar = null
  try {
    const data = await getJson(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
    const days = data.contributions ?? []
    contributions = data.total?.lastYear ?? null
    // Compact form: first date + one digit (activity level 0-4) per day
    if (days.length) calendar = { start: days[0].date, levels: days.map(d => d.level).join('') }
  } catch (e) {
    console.warn('  github contributions:', e.message)
  }

  return {
    username: user,
    publicRepos: profile.public_repos,
    followers: profile.followers,
    stars,
    contributions,
    topLanguages,
    calendar, // { start: 'YYYY-MM-DD', levels: '0120…' } or null
  }
}

// ── LeetCode (public GraphQL endpoint) ───────────────────────────────────────
async function fetchLeetCode(user) {
  const query = `
    query stats($username: String!) {
      matchedUser(username: $username) {
        profile { ranking }
        submitStatsGlobal { acSubmissionNum { difficulty count } }
      }
      allQuestionsCount { difficulty count }
      userContestRanking(username: $username) {
        rating globalRanking topPercentage attendedContestsCount
        badge { name }
      }
      userContestRankingHistory(username: $username) {
        attended rating contest { title startTime }
      }
    }`
  const { data, errors } = await getJson('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
    body: JSON.stringify({ query, variables: { username: user } }),
  })
  if (errors?.length || !data?.matchedUser) throw new Error(errors?.[0]?.message ?? 'user not found')

  const solved = Object.fromEntries(
    data.matchedUser.submitStatsGlobal.acSubmissionNum.map(d => [d.difficulty.toLowerCase(), d.count])
  )
  const totals = Object.fromEntries(data.allQuestionsCount.map(d => [d.difficulty.toLowerCase(), d.count]))
  const contest = data.userContestRanking
  const history = (data.userContestRankingHistory ?? [])
    .filter(h => h.attended)
    .map(h => ({ t: h.contest.startTime, rating: round(h.rating) }))
  const maxRating = history.length ? Math.max(...history.map(h => h.rating)) : round(contest?.rating)

  return {
    username: user,
    solved: { total: solved.all ?? 0, easy: solved.easy ?? 0, medium: solved.medium ?? 0, hard: solved.hard ?? 0 },
    totalQuestions: { easy: totals.easy ?? 0, medium: totals.medium ?? 0, hard: totals.hard ?? 0 },
    ranking: data.matchedUser.profile.ranking,
    rating: round(contest?.rating),
    maxRating,
    globalRanking: contest?.globalRanking ?? null,
    topPercentage: contest?.topPercentage ?? null,
    contests: contest?.attendedContestsCount ?? 0,
    badge: contest?.badge?.name ?? null, // "Knight" / "Guardian" or null
    history,
  }
}

// ── Main ─────────────────────────────────────────────────────────────────────
const FETCHERS = {
  github: fetchGitHub,
  leetcode: fetchLeetCode,
}

async function main() {
  let previous = {}
  try {
    previous = JSON.parse(await readFile(OUT_FILE, 'utf8'))
  } catch { /* first run */ }

  const now = new Date().toISOString()
  const result = { updatedAt: now }
  let failures = 0

  for (const [platform, fetcher] of Object.entries(FETCHERS)) {
    try {
      const data = await fetcher(HANDLES[platform])
      result[platform] = { ...data, fetchedAt: now }
      console.log(`✔ ${platform}`)
    } catch (e) {
      failures++
      console.warn(`✖ ${platform}: ${e.message} — keeping previous data`)
      if (previous[platform]) result[platform] = previous[platform]
    }
  }

  await writeFile(OUT_FILE, JSON.stringify(result, null, 2) + '\n')
  console.log(`Wrote public/stats.json (${failures} failed)`)
  // Only fail the job if nothing at all could be fetched
  if (failures === Object.keys(FETCHERS).length) process.exit(1)
}

main()
