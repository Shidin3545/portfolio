import type { NextApiRequest, NextApiResponse } from 'next'
import { isIP } from 'node:net'
const windows = new Map<string, { count: number; until: number }>()
export function allow(
  req: NextApiRequest,
  res: NextApiResponse,
  scope: string,
  limit: number,
  interval: number,
) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ message: 'Use POST.' })
    return false
  }
  if (
    !/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')
  ) {
    res.status(415).json({ message: 'JSON is required.' })
    return false
  }
  if (req.headers.origin) {
    try {
      const origin = new URL(req.headers.origin)
      if (
        process.env.NEXT_PUBLIC_SITE_URL
          ? origin.origin !== new URL(process.env.NEXT_PUBLIC_SITE_URL).origin
          : origin.host !== req.headers.host
      )
        throw Error()
    } catch {
      res.status(403).json({ message: 'Request origin is invalid.' })
      return false
    }
  }
  const now = Date.now()
  for (const [key, value] of windows)
    if (value.until <= now) windows.delete(key)
  const proxy = req.headers['x-real-ip']
  const ip =
    process.env.TRUST_PROXY === 'true' &&
    typeof proxy === 'string' &&
    isIP(proxy)
      ? proxy
      : req.socket.remoteAddress || 'local'
  const key = scope + ':' + ip,
    bucket = windows.get(key)
  if ((bucket && bucket.count >= limit) || (!bucket && windows.size >= 10000)) {
    res.setHeader(
      'Retry-After',
      String(
        Math.max(
          1,
          Math.ceil(((bucket?.until || now + interval) - now) / 1000),
        ),
      ),
    )
    res
      .status(429)
      .json({ message: 'Too many requests. Please try again later.' })
    return false
  }
  if (bucket) bucket.count++
  else windows.set(key, { count: 1, until: now + interval })
  return true
}
export function fieldsOnly(
  body: unknown,
  allowed: string[],
): body is Record<string, string> {
  return (
    !!body &&
    typeof body === 'object' &&
    !Array.isArray(body) &&
    Object.entries(body).every(
      ([k, v]) => allowed.includes(k) && typeof v === 'string',
    )
  )
}
