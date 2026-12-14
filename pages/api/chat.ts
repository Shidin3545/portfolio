import type { NextApiRequest, NextApiResponse } from 'next'
import { allow, fieldsOnly } from '@/lib/request'
import { answerQuestion } from '@/lib/assistant'
export const config = { api: { bodyParser: { sizeLimit: '4kb' } } }
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (!allow(req, res, 'chat', 30, 60_000)) return
  const b = req.body
  if (
    !fieldsOnly(b, ['question']) ||
    !b.question?.trim() ||
    b.question.length > 400
  ) {
    return res
      .status(400)
      .json({ message: 'Enter a question of 1–400 characters.' })
  }
  return res.status(200).json(await answerQuestion(b.question))
}
