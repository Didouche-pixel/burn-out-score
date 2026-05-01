'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { getLastScore } from '@/lib/storage'
import { getLevel, scoreToPercentage, type LevelInfo } from '@/lib/scoring'

// SVG gauge constants
const RADIUS = 80
const CX = 100
const CY = 100
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const ARC_LENGTH = CIRCUMFERENCE * 0.75
const LARGE_GAP = CIRCUMFERENCE * 10

function ScoreGauge({ percentage }: { percentage: number }) {
  const targetOffset = ARC_LENGTH * (1 - percentage / 100)

  return (
    <div className="relative w-56 h-56 sm:w-64 sm:h-64">
      <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden>
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="38%" stopColor="#eab308" />
            <stop offset="68%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background arc */}
        <circle
          cx={CX}
          cy={CY}
          r={RADIUS}
          fill="none"
          stroke="#2a2a2a"
          strokeWidth={13}
          strokeLinecap="round"
          strokeDasharray={`${ARC_LENGTH} ${CIRCUMFERENCE}`}
          strokeDashoffset={0}
          transform={`rotate(-225, ${CX}, ${CY})`}
        />

        {/* Animated score arc */}
        <motion.circle
          cx={CX}
          cy={CY}
          r={RADIUS}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth={13}
          strokeLinecap="round"
          strokeDasharray={`${ARC_LENGTH} ${LARGE_GAP}`}
          initial={{ strokeDashoffset: ARC_LENGTH }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={{ duration: 1.6, ease: 'easeOut', delay: 0.4 }}
          transform={`rotate(-225, ${CX}, ${CY})`}
          filter="url(#glow)"
        />
      </svg>

      {/* Score in center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-5xl sm:text-6xl font-bold text-white tabular-nums"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'backOut' }}
        >
          {percentage}
        </motion.span>
        <span className="text-sm text-gray-500 -mt-1">/100</span>
      </div>
    </div>
  )
}

function AdviceItem({ text, index }: { text: string; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
      className="flex items-start gap-3 text-sm sm:text-base text-gray-300"
    >
      <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#ff4444] to-[#ff8800]" />
      {text}
    </motion.li>
  )
}

export default function ResultsPage() {
  const router = useRouter()
  const [score, setScore] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null
    return getLastScore()
  })
  const [levelInfo, setLevelInfo] = useState<LevelInfo | null>(() => {
    if (typeof window === 'undefined') return null
    const s = getLastScore()
    return s !== null ? getLevel(s) : null
  })
  const [percentage, setPercentage] = useState<number>(() => {
    if (typeof window === 'undefined') return 0
    const s = getLastScore()
    return s !== null ? scoreToPercentage(s) : 0
  })

  // Avis anonyme
  const [showAvis, setShowAvis] = useState(false)
  const [avisText, setAvisText] = useState('')
  const [avisStatus, setAvisStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    const saved = getLastScore()
    if (saved === null) {
      router.replace('/')
      return
    }
    setScore(saved)
    setLevelInfo(getLevel(saved))
    setPercentage(scoreToPercentage(saved))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmitAvis = async () => {
    if (!avisText.trim() || !levelInfo || score === null) return
    setAvisStatus('sending')
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avis: avisText, score, niveau: levelInfo.label }),
      })
      if (!res.ok) throw new Error()
      setAvisStatus('sent')
      setAvisText('')
    } catch {
      setAvisStatus('error')
    }
  }

  if (score === null || !levelInfo) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0f0f0f] px-4 py-12 flex flex-col items-center">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-15"
        style={{ background: `radial-gradient(ellipse, ${levelInfo.color} 0%, transparent 70%)` }}
      />

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center gap-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-widest text-gray-600 uppercase mb-2">
            Vos résultats
          </p>
          <h1 className="text-2xl font-bold text-white">Burn-out Score</h1>
        </motion.div>

        {/* Gauge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <ScoreGauge percentage={percentage} />
        </motion.div>

        {/* Level badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6, ease: 'backOut' }}
          className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border ${levelInfo.bgClass} ${levelInfo.borderClass}`}
        >
          <span className="text-xl">{levelInfo.emoji}</span>
          <span className={`text-lg font-bold ${levelInfo.textClass}`}>{levelInfo.label}</span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="text-center text-gray-300 text-base sm:text-lg max-w-sm"
        >
          {levelInfo.description}
        </motion.p>

        {/* Advice card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className={`w-full rounded-2xl border ${levelInfo.borderClass} ${levelInfo.bgClass} p-6`}
        >
          <h2 className={`text-sm font-semibold uppercase tracking-widest mb-4 ${levelInfo.textClass}`}>
            Conseils personnalisés
          </h2>
          <ul className="flex flex-col gap-3">
            {levelInfo.advice.map((tip, i) => (
              <AdviceItem key={i} text={tip} index={i} />
            ))}
          </ul>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-3 w-full"
        >
          {/* Restart */}
          <button
            onClick={() => router.push('/quiz')}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white font-semibold transition-all duration-200 hover:bg-white/10 hover:border-white/20 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            Refaire le test
          </button>

          {/* Avis anonyme */}
          <button
            onClick={() => { setShowAvis(true); setAvisStatus('idle') }}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-white font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-95"
            style={{ backgroundImage: 'linear-gradient(135deg, #ff4444, #ff8800)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
            </svg>
            Donner un avis anonyme
          </button>
        </motion.div>
      </div>

      {/* Modal avis anonyme */}
      <AnimatePresence>
        {showAvis && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowAvis(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
            >
              <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 flex flex-col gap-5 shadow-2xl">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white">Donner un avis</h2>
                    <p className="text-sm text-gray-500 mt-0.5">
                      100% anonyme — aucune donnée personnelle collectée
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAvis(false)}
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {avisStatus === 'sent' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-3 py-6 text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <p className="text-white font-semibold">Merci pour votre avis !</p>
                    <p className="text-sm text-gray-500">Votre retour a bien été enregistré.</p>
                    <button
                      onClick={() => setShowAvis(false)}
                      className="mt-2 px-5 py-2 rounded-xl text-sm font-semibold border border-white/10 text-gray-300 hover:bg-white/5 transition-colors"
                    >
                      Fermer
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <textarea
                      value={avisText}
                      onChange={(e) => setAvisText(e.target.value)}
                      placeholder="Qu'avez-vous pensé du test ? Était-il pertinent pour vous ?"
                      rows={5}
                      autoFocus
                      className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 resize-none focus:outline-none focus:border-orange-500/50 transition-colors"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-xs ${avisText.length > 500 ? 'text-red-400' : 'text-gray-600'}`}>
                        {avisText.length} / 500
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowAvis(false)}
                          className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-white/10 text-gray-400 hover:bg-white/5 transition-colors"
                        >
                          Annuler
                        </button>
                        <button
                          onClick={handleSubmitAvis}
                          disabled={!avisText.trim() || avisStatus === 'sending' || avisText.length > 500}
                          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95"
                          style={{ backgroundImage: 'linear-gradient(135deg, #ff4444, #ff8800)' }}
                        >
                          {avisStatus === 'sending' ? 'Envoi...' : 'Envoyer'}
                        </button>
                      </div>
                    </div>
                    {avisStatus === 'error' && (
                      <p className="text-xs text-red-400">Une erreur est survenue. Réessayez.</p>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  )
}
