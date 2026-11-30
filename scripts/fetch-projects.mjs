import { writeFile } from 'node:fs/promises'

const user = 'Meshak-okonda'
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'meshak-portfolio-build',
}

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
}

async function fetchRepos() {
  const repos = []

  for (let page = 1; page <= 10; page += 1) {
    const url = new URL(`https://api.github.com/users/${user}/repos`)
    url.searchParams.set('per_page', '100')
    url.searchParams.set('page', String(page))
    url.searchParams.set('sort', 'pushed')
    url.searchParams.set('direction', 'desc')

    const response = await fetch(url, { headers })
    if (!response.ok) {
      throw new Error(`GitHub API ${response.status}: ${await response.text()}`)
    }

    const chunk = await response.json()
    repos.push(...chunk)
    if (chunk.length < 100) break
  }

  return repos.map((repo) => ({
    name: repo.name,
    description: repo.description ?? '',
    url: repo.html_url,
    homepage: repo.homepage ?? '',
    language: repo.language ?? 'Divers',
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    isFork: repo.fork,
    archived: repo.archived,
    topics: repo.topics ?? [],
    updatedAt: repo.pushed_at,
  }))
}

const repos = await fetchRepos()
const body = `export const projects = ${JSON.stringify(repos, null, 2)} as const\n\nexport type Project = (typeof projects)[number]\n`

await writeFile(new URL('../src/data/projects.ts', import.meta.url), body)
console.log(`Wrote ${repos.length} public repositories`)
