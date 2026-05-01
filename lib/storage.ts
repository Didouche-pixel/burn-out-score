const STORAGE_KEY = 'burnout_last_score'

export function saveScore(score: number): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, String(score))
}

export function getLastScore(): number | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return null
  const parsed = parseInt(raw, 10)
  return isNaN(parsed) ? null : parsed
}

export function clearScore(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
