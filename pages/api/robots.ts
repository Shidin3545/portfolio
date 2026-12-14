import type { NextApiRequest, NextApiResponse } from 'next'
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  res.setHeader('Content-Type', 'text/plain')
  res.send(
    'User-agent: *\nAllow: /\nDisallow: /api/\n' +
      (base ? 'Sitemap: ' + base + '/sitemap.xml\n' : ''),
  )
}
