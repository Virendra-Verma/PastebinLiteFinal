
import { sql } from '@vercel/postgres'
import { nanoid } from 'nanoid'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { content } = req.body
  const id = nanoid(6)

  await sql`INSERT INTO pastes (id, content, views) VALUES (${id}, ${content}, 0)`
  res.json({ id })
}
