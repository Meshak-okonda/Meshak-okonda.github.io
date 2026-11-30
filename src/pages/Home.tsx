import { useMemo, useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Search } from 'lucide-react'
import { profile } from '../data/profile'
import { projects, type Project } from '../data/projects'

const projectNotes: Record<string, string> = {
  Nexora_Eblood: 'Projet applicatif récent, structuré pour évoluer vers une plateforme métier complète.',
  fleet_management: 'Application de gestion de flotte : écrans, logique métier et parcours opérationnels.',
  fleet_management_backend: 'API TypeScript dédiée à la gestion de flotte et aux traitements côté serveur.',
  'serverless-udacity-project': 'Projet cloud serverless réalisé dans le cadre du Nanodegree Cloud Development.',
  'cd0354-monolith-to-microservices-project': 'Travail pratique de découpe d’un monolithe vers une architecture microservices.',
  aws_bucket_getSignedUrl: 'Génération d’URL signées pour sécuriser l’accès à des objets AWS S3.',
  'nestjs-advance-course': 'Approfondissement NestJS : architecture, modules, injection et bonnes pratiques API.',
  nodejs_multi_threading: 'Expérimentation Node.js autour du traitement concurrent et des workers.',
  react_nginx: 'Application React packagée et servie derrière Nginx, proche d’une mise en production.',
  'getapi-graph-ql': 'Intégration GraphQL en TypeScript pour consommer des données typées.',
}

const navItems = [
  ['Profil', '#profil'],
  ['Projets', '#projets'],
  ['Compétences', '#competences'],
  ['Expérience', '#experience'],
  ['Contact', '#contact'],
] as const

function isProject(project: Project | undefined): project is Project {
  return Boolean(project)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }).format(new Date(value))
}

function projectDescription(project: Project) {
  return project.description || projectNotes[project.name] || 'Code source, essais et structure technique disponibles sur GitHub.'
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="border-b border-[#222] px-5 py-8 md:px-8 md:py-10">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#5ce1e6]">{eyebrow}</p>
      <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.06em] text-[#f5f4eb] md:text-5xl">{title}</h2>
      {text ? <p className="mt-4 max-w-2xl text-sm leading-7 text-[#999] md:text-base">{text}</p> : null}
    </div>
  )
}

function ExternalTextLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 font-mono text-sm text-[#f5f4eb] underline decoration-[#333] underline-offset-4 transition hover:text-[#5ce1e6] hover:decoration-[#5ce1e6] focus:outline-none focus:ring-2 focus:ring-[#5ce1e6]/70"
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  )
}

export default function Home() {
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('Tous')
  const [scope, setScope] = useState<'all' | 'original' | 'forks'>('all')

  const featuredProjects = useMemo(
    () => profile.featuredProjects.map((name) => projects.find((project) => project.name === name)).filter(isProject),
    [],
  )

  const languages = useMemo(() => ['Tous', ...Array.from(new Set(projects.map((project) => project.language))).sort()], [])
  const originalCount = projects.filter((project) => !project.isFork).length

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesScope = scope === 'all' || (scope === 'original' ? !project.isFork : project.isFork)
      const matchesLanguage = language === 'Tous' || project.language === language
      const haystack = `${project.name} ${project.description} ${project.topics.join(' ')}`.toLowerCase()
      return matchesScope && matchesLanguage && (!normalizedQuery || haystack.includes(normalizedQuery))
    })
  }, [language, query, scope])

  return (
    <div className="min-h-screen bg-[#111111] font-mono text-[#cccccc] antialiased selection:bg-[#5ce1e6] selection:text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-[#222] bg-[#111111]/95 backdrop-blur">
        <div className="flex min-h-16 items-center justify-between gap-4 px-4 md:px-8">
          <a href="#top" className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f5f4eb]">
            MA · Kinshasa
          </a>
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="px-3 py-2 text-xs uppercase tracking-[0.18em] text-[#999] transition hover:text-[#5ce1e6] focus:outline-none focus:ring-2 focus:ring-[#5ce1e6]/70"
              >
                {label}
              </a>
            ))}
          </nav>
          <a href={`mailto:${profile.email}`} className="border border-[#333] px-3 py-2 text-xs uppercase tracking-[0.18em] text-[#f5f4eb] transition hover:border-[#5ce1e6] hover:text-[#5ce1e6]">
            Discuter
          </a>
        </div>
      </header>

      <main id="top">
        <section className="grid border-b border-[#222] lg:grid-cols-[1.25fr_0.75fr]" aria-labelledby="hero-title">
          <div className="border-[#222] px-5 py-12 md:px-8 md:py-20 lg:border-r lg:py-28">
            <p className="text-xs uppercase tracking-[0.32em] text-[#5ce1e6]">Portfolio technique · Cloud · Web · Infrastructure</p>
            <h1 id="hero-title" className="mt-8 max-w-5xl text-[clamp(3.2rem,10vw,8.8rem)] font-semibold leading-[0.86] tracking-[-0.09em] text-[#f5f4eb]">
              Méshak
              <br />
              Ahoka
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-8 text-[#d7d7d7] md:text-2xl md:leading-10">{profile.role}</p>
            <p className="mt-6 max-w-3xl text-sm leading-8 text-[#999] md:text-base">{profile.positioning}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ExternalTextLink href={profile.github}>GitHub</ExternalTextLink>
              <ExternalTextLink href={profile.linkedin}>LinkedIn</ExternalTextLink>
              <ExternalTextLink href={`mailto:${profile.email}`}>Email</ExternalTextLink>
            </div>
          </div>

          <aside className="grid content-between gap-0 border-t border-[#222] lg:border-t-0" aria-label="Informations rapides">
            <div className="border-b border-[#222] p-5 md:p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[#666]">Statut</p>
              <p className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[#f5f4eb]">Disponible pour missions cloud, web et administration système.</p>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-[#222] border-b border-[#222]">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="p-4 md:p-6">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#666]">{stat.label}</dt>
                  <dd className="mt-3 text-3xl font-semibold text-[#f5f4eb]">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <div className="p-5 md:p-8">
              <p className="flex items-center gap-2 text-sm text-[#999]"><MapPin className="h-4 w-4 text-[#5ce1e6]" aria-hidden="true" />{profile.location}</p>
              <p className="mt-4 text-sm leading-7 text-[#999]">Développement full-stack, déploiement Docker/CI-CD, ERP Odoo, réseaux et environnements Windows/Linux.</p>
            </div>
          </aside>
        </section>

        <div className="grid lg:grid-cols-[360px_1fr]">
          <aside className="border-b border-[#222] lg:border-b-0 lg:border-r" id="profil">
            <div className="sticky top-16">
              <SectionHeading eyebrow="01 · Profil" title="Code, cloud et système dans une même chaîne." />
              <div className="space-y-8 px-5 py-8 md:px-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#666]">Atouts</p>
                  <ol className="mt-5 space-y-5">
                    {profile.strengths.map((strength, index) => (
                      <li key={strength} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-[#222] pt-4 text-sm leading-7">
                        <span className="text-[#5ce1e6]">{String(index + 1).padStart(2, '0')}</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#666]">Formation</p>
                  <ul className="mt-5 space-y-4 text-sm leading-7 text-[#aaa]">
                    {profile.education.map((item) => (
                      <li key={item} className="border-t border-[#222] pt-4">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <section id="projets" aria-labelledby="projects-title">
              <SectionHeading
                eyebrow="02 · Projets"
                title="Travail mis en avant, archive publique complète."
                text="La sélection met en avant les projets les plus parlants pour un poste ou une mission cloud/full-stack. L’archive conserve tous les dépôts publics, y compris les forks et projets d’apprentissage, avec leur statut réel."
              />

              <div className="border-b border-[#222]">
                {featuredProjects.map((project, index) => (
                  <a
                    key={project.name}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid gap-4 border-t border-[#222] px-5 py-6 transition hover:bg-[#161616] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#5ce1e6] md:grid-cols-[4rem_1fr_9rem_8rem] md:items-center md:px-8"
                  >
                    <span className="text-sm text-[#666]">{String(index + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="flex flex-wrap items-center gap-3 text-xl font-semibold tracking-[-0.04em] text-[#f5f4eb] group-hover:text-[#5ce1e6] md:text-2xl">
                        {project.name}
                        <ArrowUpRight className="h-5 w-5 opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                      </span>
                      <span className="mt-2 block max-w-3xl text-sm leading-7 text-[#999]">{projectDescription(project)}</span>
                    </span>
                    <span className="text-xs uppercase tracking-[0.18em] text-[#777]">{project.language}</span>
                    <span className="text-xs text-[#666]">{formatDate(project.updatedAt)}</span>
                  </a>
                ))}
              </div>

              <div className="border-b border-[#222] px-5 py-6 md:px-8">
                <div className="grid gap-4 xl:grid-cols-[1fr_auto] xl:items-center">
                  <label className="flex min-h-12 items-center gap-3 border border-[#333] px-4 focus-within:border-[#5ce1e6]">
                    <Search className="h-4 w-4 text-[#666]" aria-hidden="true" />
                    <span className="sr-only">Rechercher un projet</span>
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Rechercher un projet, une techno, un mot-clé…"
                      className="w-full bg-transparent text-sm text-[#f5f4eb] outline-none placeholder:text-[#666]"
                      type="search"
                    />
                  </label>
                  <div className="flex flex-wrap gap-2" aria-label="Filtres de projets">
                    {[
                      ['all', `Tous · ${projects.length}`],
                      ['original', `Originaux · ${originalCount}`],
                      ['forks', `Forks · ${projects.length - originalCount}`],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setScope(value as 'all' | 'original' | 'forks')}
                        className={`border px-3 py-2 text-xs uppercase tracking-[0.16em] transition ${scope === value ? 'border-[#5ce1e6] text-[#5ce1e6]' : 'border-[#333] text-[#999] hover:border-[#666] hover:text-[#f5f4eb]'}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2" aria-label="Filtrer par langage">
                  {languages.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLanguage(item)}
                      className={`px-2 py-1 text-[11px] uppercase tracking-[0.14em] transition ${language === item ? 'bg-[#5ce1e6] text-[#111]' : 'text-[#777] hover:text-[#5ce1e6]'}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div aria-live="polite" className="px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#666] md:px-8">
                {visibleProjects.length} projet{visibleProjects.length > 1 ? 's' : ''} affiché{visibleProjects.length > 1 ? 's' : ''}
              </div>

              <div className="border-t border-[#222]">
                {visibleProjects.map((project) => (
                  <a
                    key={project.name}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid gap-2 border-b border-[#222] px-5 py-4 transition hover:bg-[#151515] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#5ce1e6] md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_8rem_7rem_5rem] md:items-center md:px-8"
                  >
                    <span className="truncate text-sm font-semibold text-[#f5f4eb] group-hover:text-[#5ce1e6]">{project.name}</span>
                    <span className="line-clamp-2 text-xs leading-6 text-[#888]">{projectDescription(project)}</span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#777]">{project.language}</span>
                    <span className="text-[11px] text-[#666]">{formatDate(project.updatedAt)}</span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#666]">{project.isFork ? 'Fork' : 'Source'}</span>
                  </a>
                ))}
                {visibleProjects.length === 0 ? (
                  <div className="px-5 py-10 text-sm text-[#888] md:px-8">Aucun projet ne correspond à ce filtre.</div>
                ) : null}
              </div>
            </section>

            <section id="competences" aria-labelledby="skills-title">
              <SectionHeading
                eyebrow="03 · Compétences"
                title="Une stack qui couvre le produit et sa mise en production."
              />
              <div className="grid md:grid-cols-2 xl:grid-cols-4">
                {profile.skillGroups.map((group) => (
                  <article key={group.title} className="border-b border-[#222] p-5 md:border-r md:p-8">
                    <h3 className="text-xl font-semibold tracking-[-0.04em] text-[#f5f4eb]">{group.title}</h3>
                    <ul className="mt-6 space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="border-t border-[#222] pt-3 text-sm text-[#aaa]">{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section id="experience" aria-labelledby="experience-title">
              <SectionHeading
                eyebrow="04 · Expérience"
                title="Des rôles courts, intenses, orientés livraison."
                text="Le fil conducteur : construire ou maintenir des outils utiles, puis les faire vivre dans un environnement réel."
              />
              <div>
                {profile.experience.map((job) => (
                  <article key={`${job.company}-${job.period}`} className="grid gap-3 border-b border-[#222] px-5 py-6 md:grid-cols-[11rem_1fr] md:px-8">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#666]">{job.period}</p>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.04em] text-[#f5f4eb]">{job.role}</h3>
                      <p className="mt-1 text-sm text-[#5ce1e6]">{job.company}</p>
                      <p className="mt-4 max-w-3xl text-sm leading-7 text-[#999]">{job.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="contact" aria-labelledby="contact-title" className="border-b border-[#222]">
              <SectionHeading
                eyebrow="05 · Contact"
                title="Un besoin web, cloud ou infrastructure ? Parlons-en simplement."
              />
              <div className="grid gap-0 border-t border-[#222] md:grid-cols-3">
                <a href={`mailto:${profile.email}`} className="group border-b border-[#222] p-5 transition hover:bg-[#161616] md:border-b-0 md:border-r md:p-8">
                  <Mail className="h-5 w-5 text-[#5ce1e6]" aria-hidden="true" />
                  <span className="mt-6 block text-xs uppercase tracking-[0.22em] text-[#666]">Email</span>
                  <span className="mt-2 block break-all text-lg text-[#f5f4eb] group-hover:text-[#5ce1e6]">{profile.email}</span>
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="group border-b border-[#222] p-5 transition hover:bg-[#161616] md:border-b-0 md:border-r md:p-8">
                  <Github className="h-5 w-5 text-[#5ce1e6]" aria-hidden="true" />
                  <span className="mt-6 block text-xs uppercase tracking-[0.22em] text-[#666]">GitHub</span>
                  <span className="mt-2 block text-lg text-[#f5f4eb] group-hover:text-[#5ce1e6]">Meshak-okonda</span>
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group p-5 transition hover:bg-[#161616] md:p-8">
                  <Linkedin className="h-5 w-5 text-[#5ce1e6]" aria-hidden="true" />
                  <span className="mt-6 block text-xs uppercase tracking-[0.22em] text-[#666]">LinkedIn</span>
                  <span className="mt-2 block text-lg text-[#f5f4eb] group-hover:text-[#5ce1e6]">meshak-ahoka</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="flex flex-col gap-3 px-5 py-8 text-xs uppercase tracking-[0.18em] text-[#666] md:flex-row md:items-center md:justify-between md:px-8">
        <p>© 2026 Méshak Ahoka</p>
        <p>Construit avec React, données GitHub et GitHub Actions</p>
      </footer>
    </div>
  )
}
