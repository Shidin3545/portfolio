import CoffeeMotion from '@/components/CoffeeMotion'
import Link from 'next/link'
import { Meta, CVButton, Social, ProjectCard } from '@/components/Notebook'
import { Icon, Underline } from '@/components/Ink'
import { profile, projects } from '@/lib/portfolio'

export default function Home() {
  return (
    <>
      <Meta title="Engineering Notebook" />
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="mini-rule" /> Developer portfolio
          </div>
          <div className="greeting">Hello, I’m</div>
          <h1 className="hero-name">
            Shidin Shyju<span className="name-dot">.</span>
            <Underline />
          </h1>
          <p className="roles">
            {profile.roles.map((r, i) => (
              <span key={r}>
                {i > 0 && <i> / </i>}
                {r}
              </span>
            ))}
          </p>
          <p className="intro">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="button solid" href="/projects">
              View Projects <Icon name="arrow" size={19} />
            </Link>
            <CVButton />
          </div>
          <div className="hero-meta">
            <span className="location">
              <Icon name="pin" size={17} />
              {profile.location}
            </span>
            <span className="meta-divider" />
            <Social />
          </div>
        </div>
        <figure className="hero-figure">
          <div className="portrait">
            <img
              src="/art/shidin-workspace-640.webp"
              srcSet="/art/shidin-workspace-400.webp 400w, /art/shidin-workspace-640.webp 640w, /art/shidin-workspace-960.webp 960w, /art/shidin-workspace-1200.webp 1200w"
              sizes="(max-width: 680px) 85vw, (max-width: 1250px) 44vw, 560px"
              alt="Blue ballpoint portrait of Shidin at a laptop beside a plant and coffee mug"
              width="1200"
              height="800"
              fetchPriority="high"
            />
            <CoffeeMotion />
            <span className="annotation data-label">Database</span>
            <span className="annotation erp-label">ERP logic</span>
            <svg
              className="coffee-steam"
              viewBox="0 0 28 30"
              aria-hidden="true"
            >
              <path
                d="M9 27Q2 21 9 15t0-12m9 24q-6-6 0-13"
                fill="none"
                stroke="currentColor"
              />
            </svg>
          </div>
          <figcaption>
            <span /> Workspace sketch <span />
          </figcaption>
        </figure>
      </section>
      <section className="featured">
        <div className="section-header">
          <div>
            <div className="eyebrow">
              <span className="mini-rule" /> Project notebook
            </div>
            <h2>
              Selected projects
              <Underline />
            </h2>
          </div>
          <Link className="ink-link all-link" href="/projects">
            All projects <Icon name="arrow" size={18} />
          </Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
      <section className="workflow">
        <h2>Odoo ERP architecture</h2>
        <div className="workflow-nodes">
          {[
            ['code', 'API input'],
            ['gear', 'Odoo ORM'],
            ['database', 'PostgreSQL'],
            ['chart', 'QWeb reports'],
          ].map(([icon, label], i) => (
            <div key={icon}>
              {i > 0 && (
                <span className="dashed-arrow" aria-hidden="true">
                  →
                </span>
              )}
              <span className="flow-node">
                <Icon name={icon} className={icon === 'gear' ? 'turn' : ''} />
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="home-index">
        <h2>Inside the notebook</h2>
        <div className="index-links">
          {[
            ['About me', 'about', 'book'],
            ['Technical skills', 'skills', 'code'],
            ['Professional experience', 'experience', 'briefcase'],
            ['Education & certifications', 'education', 'book'],
          ].map(([text, path, icon]) => (
            <Link key={path} href={'/' + path}>
              <Icon name={icon} />
              {text}
              <Icon name="arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
