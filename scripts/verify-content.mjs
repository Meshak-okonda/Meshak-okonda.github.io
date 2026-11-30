import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../src/data/projects.ts', import.meta.url), 'utf8')
const match = source.match(/export const projects = ([\s\S]*) as const/)
if (!match) throw new Error('projects.ts is malformed')

const projects = JSON.parse(match[1])
const names = new Set(projects.map((project) => project.name))
const required = ['Nexora_Eblood', 'fleet_management_backend', 'serverless-udacity-project']

if (projects.length < 40) throw new Error(`Expected at least 40 public projects, got ${projects.length}`)
for (const name of required) {
  if (!names.has(name)) throw new Error(`Missing required project: ${name}`)
}
if (projects.some((project) => !project.url.startsWith('https://github.com/Meshak-okonda/'))) {
  throw new Error('A project points to an unexpected repository URL')
}

console.log(`Content check passed: ${projects.length} projects`)
