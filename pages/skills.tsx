import { Meta, PageTitle } from '@/components/Notebook'
import { Icon } from '@/components/Ink'
import { skills } from '@/lib/portfolio'
export default function Skills() {
  return (
    <>
      <Meta title="Technical Skills" />
      <PageTitle
        title="Technical skills"
        desc="Tools I use in ERP delivery, backend engineering, analytics and applied AI."
      />
      <section className="skills-grid">
        {skills.map((s) => (
          <details className="note skill" key={s.name} open>
            <summary>
              <Icon name={s.icon} size={31} />
              <span>
                <small>{s.context}</small>
                <strong>{s.name}</strong>
              </span>
              <i aria-hidden="true">⌄</i>
            </summary>
            <p>{s.detail}</p>
            <div className="tags">
              {s.items.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </details>
        ))}
      </section>
    </>
  )
}
