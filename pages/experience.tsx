import { Meta, PageTitle } from '@/components/Notebook'
import { experience } from '@/lib/portfolio'
import { motion, useReducedMotion } from 'motion/react'
export default function Experience() {
  const reduced = useReducedMotion()
  return (
    <>
      <Meta title="Professional Experience" />
      <PageTitle
        title="Professional experience"
        desc="ERP delivery, business analytics and hands-on AI training."
      />
      <div className="timeline">
        {experience.map((e) => (
          <motion.article
            initial={false}
            whileInView={reduced ? {} : { y: [5, 0] }}
            viewport={{ once: true }}
            className="note timeline-entry"
            key={e.title}
          >
            {e.dates && <div className="category">{e.dates}</div>}
            <h2>{e.title}</h2>
            <h3>{e.company}</h3>
            <p>{e.summary}</p>
            <ul>
              {e.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </>
  )
}
