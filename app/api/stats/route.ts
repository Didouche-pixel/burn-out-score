import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const STATS_FILE = path.join(process.cwd(), 'stats.json')

interface Stats {
  visites: number
  testsCompletes: number
  scores: number[]
}

function read(): Stats {
  if (!fs.existsSync(STATS_FILE)) return { visites: 0, testsCompletes: 0, scores: [] }
  return JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'))
}

export async function POST(req: NextRequest) {
  const { type, score } = await req.json()
  const stats = read()

  if (type === 'visite') {
    stats.visites++
  } else if (type === 'complete') {
    stats.testsCompletes++
    if (typeof score === 'number') stats.scores.push(score)
  } else {
    return NextResponse.json({ error: 'type invalide' }, { status: 400 })
  }

  fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2), 'utf-8')
  return NextResponse.json({ ok: true })
}
