import Link from 'next/link'
import { Meta, PageTitle } from '@/components/Notebook'
export default function Missing() {
  return (
    <>
      <Meta title="Page not found" />
      <PageTitle
        title="Page not found"
        desc="This page is missing from the notebook."
      />
      <Link className="button" href="/projects">
        Browse projects
      </Link>
    </>
  )
}
