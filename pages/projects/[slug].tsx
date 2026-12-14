import type { GetStaticProps, GetStaticPaths } from 'next'
import Link from 'next/link'
import { Meta } from '@/components/Notebook'
import { Icon, Art } from '@/components/Ink'
import { projects, type Project } from '@/lib/portfolio'
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
})
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const p = projects.find((p) => p.slug === params?.slug)
  return p ? { props: { p } } : { notFound: true }
}
export default function Detail({ p }: { p: Project }) {
  return (
    <>
      <Meta title={p.short} description={p.overview} />
      <div className="detail-head">
        <Link href="/projects" className="backlink">
          <Icon name="back" size={16} /> Project notebook
        </Link>
        <div className="category">
          {[...p.categories, p.year].filter(Boolean).join(' / ')}
        </div>
        <h1>{p.title}</h1>
        <p>{p.overview}</p>
        <div className="tags">
          {p.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
      <div className="detail-grid">
        <article className="note prose">
          <h2>Business problem</h2>
          <p>{p.problem}</p>
          <h2>Project implementation</h2>
          <p>{p.approach}</p>
          <h2>Key features</h2>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </article>
        <aside className="note architecture">
          <Art kind={p.art} project={p.slug} />
          <h2>Implementation approach</h2>
          <p className="detail-note">Conceptual architecture</p>
          {p.flow.map((x, i) => (
            <div key={x}>
              {i > 0 && <span className="flow-line" />}
              <div className="flow-node">{x}</div>
            </div>
          ))}
        </aside>
      </div>
    </>
  )
}
