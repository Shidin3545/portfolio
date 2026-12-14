import type { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'
import { allow, fieldsOnly } from '@/lib/request'
export const config = { api: { bodyParser: { sizeLimit: '24kb' } } }
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (!allow(req, res, 'contact', 5, 600_000)) return
  const b = req.body
  if (
    !fieldsOnly(b, ['name', 'email', 'subject', 'message', 'website']) ||
    b.website?.trim() ||
    !b.name?.trim() ||
    b.name.length > 100 ||
    !b.email ||
    b.email.length > 254 ||
    !/^([^\s@<>,";]+)@([^\s@<>,";]+)\.([^\s@<>,";]+)$/.test(b.email) ||
    !b.subject?.trim() ||
    b.subject.length > 150 ||
    !b.message?.trim() ||
    b.message.length > 4000 ||
    /[\r\n\u0000]/.test(b.name + b.subject + b.email)
  ) {
    return res
      .status(400)
      .json({
        message: 'Check your name, email, subject and message before sending.',
      })
  }
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
    CONTACT_FROM,
    CONTACT_TO,
  } = process.env
  if (!SMTP_HOST || !CONTACT_TO || !CONTACT_FROM)
    return res
      .status(503)
      .json({
        message: 'Email delivery is unavailable. Please use the email link.',
      })
  const port = Number(SMTP_PORT || 587)
  const local = ['localhost', '127.0.0.1', '::1'].includes(SMTP_HOST)
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: !local && port !== 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
      disableFileAccess: true,
      disableUrlAccess: true,
    })
    const result = await transport.sendMail({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: b.email,
      subject: 'Portfolio enquiry — ' + b.subject.trim(),
      text:
        'From ' + b.name.trim() + ' <' + b.email + '>\n\n' + b.message.trim(),
    })
    if (!result.accepted.length) throw Error()
    return res
      .status(200)
      .json({
        message: 'Your message has been sent. Thank you for getting in touch.',
      })
  } catch {
    return res
      .status(502)
      .json({
        message:
          'Delivery failed. Please use the email link or try again later.',
      })
  }
}
