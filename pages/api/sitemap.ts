import type { NextApiRequest, NextApiResponse } from 'next'
import { paths } from '@/lib/portfolio'
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    'http://localhost:' + (req.socket.localPort || 3000)
  res.setHeader('Content-Type', 'application/xml')
  res.send(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => '<url><loc>' + base + p + '</loc></url>').join('') +
      '</urlset>',
  )
}
