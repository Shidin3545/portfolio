import { useState } from 'react'
import { Meta, PageTitle, ProjectCard } from '@/components/Notebook'
import { categories, projects } from '@/lib/portfolio'
export default function Projects() {
  const [filter, select] = useState<(typeof categories)[number]>('All Projects')
  const list = projects.filter(
    (p) => filter === 'All Projects' || p.categories.includes(filter),
  )
  return (
    <>
      <Meta title="Project Notebook" />
      <PageTitle
        title="Project notebook"
        desc="Case studies in ERP development, backend engineering, data analytics and AI."
      />
      <div className="filters" aria-label="Project categories">
        {categories.map((c) => (
          <button key={c} aria-pressed={c === filter} onClick={() => select(c)}>
            {c}
          </button>
        ))}
      </div>
      <p className="results" aria-live="polite">
        {list.length} projects
      </p>
      <div className="project-grid">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  )
}
