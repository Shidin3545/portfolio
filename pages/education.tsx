import { Meta, PageTitle } from '@/components/Notebook'
import { profile } from '@/lib/portfolio'
import Link from 'next/link'
import { Icon, Art } from '@/components/Ink'
export default function Education() {
  return (
    <>
      <Meta title="Education & Certifications" />
      <PageTitle title="Education & certifications" />
      <div className="education-grid">
        <article className="note">
          <Icon name="book" size={38} />
          <div className="category">Degree · {profile.degreeDates}</div>
          <h2>{profile.degree}</h2>
          <h3>{profile.university}</h3>
          <p>
            <strong>Coursework</strong>
            <br />
            {profile.coursework}
          </p>
          <h3>Earlier education</h3>
          <p>{profile.priorEducation}</p>
        </article>
        <article className="note certificate">
          <Art kind="invoice" />
          <div className="category">
            Professional training · {profile.trainingDates}
          </div>
          <h2>{profile.certification}</h2>
          <p>{profile.academy}</p>
          <ul>
            {profile.trainingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p>{profile.additionalTraining}</p>
          <div className="tags">
            {profile.training.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <Link
            href="/projects/automatic-number-plate-recognition"
            className="ink-link"
          >
            Explore the plate recognition project{' '}
            <Icon name="arrow" size={18} />
          </Link>
        </article>
      </div>
    </>
  )
}
