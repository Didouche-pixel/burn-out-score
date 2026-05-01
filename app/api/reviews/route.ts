import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const REVIEWS_FILE = path.join(process.cwd(), 'avis.json')

interface Review {
  id: number
  avis: string
  score: number
  niveau: string
  date: string
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { avis, score, niveau } = body as { avis: string; score: number; niveau: string }

    if (!avis || typeof avis !== 'string' || avis.trim().length === 0) {
      return NextResponse.json({ error: 'Avis vide' }, { status: 400 })
    }

    let reviews: Review[] = []
    if (fs.existsSync(REVIEWS_FILE)) {
      const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8')
      reviews = JSON.parse(raw)
    }

    reviews.push({
      id: Date.now(),
      avis: avis.trim(),
      score: score ?? 0,
      niveau: niveau ?? '',
      date: new Date().toISOString(),
    })

    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf-8')

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
