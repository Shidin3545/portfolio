import { Meta, PageTitle } from '@/components/Notebook'
import { Icon } from '@/components/Ink'
import Link from 'next/link'
import { profile } from '@/lib/portfolio'
const aiUses = [
  {
    icon: 'gear',
    title: 'Workflow automation',
    text: 'Server actions and scheduled jobs that replace repetitive updates, such as bulk product changes that keep pricelists and linked records in step.',
  },
  {
    icon: 'scan',
    title: 'Problem-solving',
    text: 'Tracing an issue across models, data and logs, then confirming the root cause before any code changes.',
  },
  {
    icon: 'code',
    title: 'Software development',
    text: 'Drafting modules, wizards, reports and test scripts with an AI pair programmer, then reviewing and refining the code myself.',
  },
  {
    icon: 'chart',
    title: 'Process optimization',
    text: 'Mapping the manual steps in a client workflow and identifying the ones worth automating.',
  },
]
export default function About() {
  return (
    <>
      <Meta title="About Me" />
      <PageTitle
        title="About me"
        desc="An engineer’s notebook, from the workshop floor to the data behind it."
      />
      <div className="about-grid">
        <article className="note prose">
          <h2>From data to everyday tools</h2>
          <p>
            I’m Shidin, an Odoo developer and Python backend engineer based in
            Kerala, India. I work with UAE and Indian clients to turn business
            requirements into ERP modules, reports and integrations.
          </p>
          <p>
            My manufacturing work connects bills of materials and work orders
            with inventory, purchasing and accounting. I also build APIs, adapt
            invoicing workflows and support clients through testing, deployment
            and maintenance.
          </p>
          <h2>Where analytics fits in</h2>
          <p>
            As a Data Analyst in Kochi, I prepared data, studied business trends
            and built dashboards for executive reporting. My training in machine
            learning and computer vision led to a parking system that links a
            recognized plate to an Odoo record.
          </p>
          <h2>Working with clients</h2>
          <p>
            I gather requirements, demonstrate features and train users across
            time zones. During upgrades I work with client teams to test the
            daily tasks they depend on before go-live.
          </p>
          <div className="tags">
            {profile.professionalSkills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <h3>Spoken languages</h3>
          <p>{profile.languages.join(' · ')}</p>
          <Link className="ink-link" href="/experience">
            Read my experience <Icon name="arrow" size={18} />
          </Link>
        </article>
        <aside className="note architecture ai-agents">
          <h2>Working with AI agents</h2>
          <p className="ai-lead">
            I use agentic AI tools in my daily Odoo and Python work. The agent
            reads code, runs checks and drafts changes, and I review every step
            before anything ships.
          </p>
          <div className="flow-node">
            <Icon name="bot" /> Business request
          </div>
          <span className="flow-line" />
          <div className="flow-node main-node">
            <Icon name="gear" className="turn" />
            Agent plans and drafts
          </div>
          <span className="flow-line" />
          <div className="flow-node">
            <Icon name="tools" />
            Tested on a safe copy
          </div>
          <span className="flow-line" />
          <div className="flow-node">
            <Icon name="star" />
            Reviewed and delivered
          </div>
          <ul className="ai-uses">
            {aiUses.map((u) => (
              <li key={u.title}>
                <Icon name={u.icon} size={20} />
                <span>
                  <strong>{u.title}</strong>
                  {u.text}
                </span>
              </li>
            ))}
          </ul>
          <p className="ai-value">
            <strong>What clients get:</strong> faster turnaround on routine
            changes, fewer manual steps for their teams and changes tested
            before they reach live data. AI speeds up the work; responsibility
            for the result stays with me.
          </p>
        </aside>
      </div>
    </>
  )
}
