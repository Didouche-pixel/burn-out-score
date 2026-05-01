export type BurnoutLevel = 'serein' | 'fatigue' | 'risque' | 'burnout'

export interface LevelInfo {
  level: BurnoutLevel
  label: string
  emoji: string
  color: string
  textClass: string
  bgClass: string
  borderClass: string
  gradientClass: string
  description: string
  advice: string[]
}

export const LEVELS: Record<BurnoutLevel, LevelInfo> = {
  serein: {
    level: 'serein',
    label: 'Serein',
    emoji: '🟢',
    color: '#22c55e',
    textClass: 'text-green-400',
    bgClass: 'bg-green-400/10',
    borderClass: 'border-green-400/30',
    gradientClass: 'from-green-400 to-emerald-500',
    description: 'Vous êtes en bonne santé mentale. Continuez comme ça !',
    advice: [
      'Maintenez vos bonnes habitudes de sommeil et de récupération',
      'Préservez précieusement votre équilibre travail / vie personnelle',
      'Continuez à pratiquer des activités qui vous ressourcent',
      'Partagez vos bonnes pratiques avec votre entourage',
    ],
  },
  fatigue: {
    level: 'fatigue',
    label: 'Fatigué',
    emoji: '🟡',
    color: '#f59e0b',
    textClass: 'text-amber-400',
    bgClass: 'bg-amber-400/10',
    borderClass: 'border-amber-400/30',
    gradientClass: 'from-amber-400 to-yellow-500',
    description: 'Des signaux d\'alerte apparaissent. Attention à vous.',
    advice: [
      'Faites des pauses régulières tout au long de votre journée',
      'Pratiquez une activité physique au moins 3 fois par semaine',
      'Apprenez à vraiment déconnecter en dehors des heures de travail',
      'Identifiez et réduisez vos sources de stress inutiles',
    ],
  },
  risque: {
    level: 'risque',
    label: 'À risque',
    emoji: '🟠',
    color: '#f97316',
    textClass: 'text-orange-400',
    bgClass: 'bg-orange-400/10',
    borderClass: 'border-orange-400/30',
    gradientClass: 'from-orange-500 to-red-500',
    description: 'Vous êtes en zone de danger. Agissez maintenant.',
    advice: [
      'Consultez votre médecin traitant pour en parler sans attendre',
      'Réduisez votre charge de travail et apprenez à dire non',
      'Posez des limites claires entre travail et vie personnelle',
      'Envisagez un accompagnement psychologique professionnel',
    ],
  },
  burnout: {
    level: 'burnout',
    label: 'En burn-out',
    emoji: '🔴',
    color: '#ef4444',
    textClass: 'text-red-400',
    bgClass: 'bg-red-400/10',
    borderClass: 'border-red-400/30',
    gradientClass: 'from-red-500 to-rose-600',
    description: 'Vous traversez un burn-out. Vous n\'êtes pas seul.',
    advice: [
      'Consultez un professionnel de santé en urgence',
      'Un arrêt de travail peut être nécessaire pour récupérer',
      'Parlez-en à vos proches — ne restez pas seul avec ça',
      'Numéro national de prévention du suicide : 3114 (24h/24)',
    ],
  },
}

export function getLevel(score: number): LevelInfo {
  if (score <= 9) return LEVELS.serein
  if (score <= 18) return LEVELS.fatigue
  if (score <= 27) return LEVELS.risque
  return LEVELS.burnout
}

export function scoreToPercentage(score: number): number {
  return Math.round((score / 36) * 100)
}
