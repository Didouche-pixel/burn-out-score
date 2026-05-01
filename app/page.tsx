'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const stats = [
  { value: '1/3', label: 'des salariés touchés par le burn-out' },
  { value: '47%', label: 'des actifs en détresse psychologique' },
  { value: '3.2Md€', label: 'de coût annuel pour les entreprises' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
}

export default function HomePage() {
  useEffect(() => {
    fetch('/api/stats', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'visite' }) })
  }, [])

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-16">
      {/* Ambient background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(ellipse, #ff4444 0%, transparent 70%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(ellipse, #ff8800 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-400"
        >
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Test de burn-out professionnel
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-7xl font-bold tracking-tight leading-tight mb-4"
        >
          Êtes-vous en{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(90deg, #ff4444, #ff8800)' }}
          >
            burn-out ?
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-lg sm:text-xl text-gray-400 mb-10 max-w-xl"
        >
          Évaluez votre niveau en <strong className="text-white">2 minutes</strong> grâce
          à 12 questions scientifiquement conçues. Résultat immédiat et confidentiel.
        </motion.p>

        {/* CTA */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <Link
            href="/quiz"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-lg font-semibold text-white overflow-hidden transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #ff4444, #ff8800)' }}
          >
            <span className="relative z-10">Commencer le test</span>
            <svg
              className="relative z-10 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
            {/* Shine overlay */}
            <span
              aria-hidden
              className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, white, transparent)' }}
            />
          </Link>
        </motion.div>

        {/* Note */}
        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-4 text-sm text-gray-600"
        >
          100% anonyme · Aucune inscription · Résultat instantané
        </motion.p>

        {/* Stats */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-5 backdrop-blur-sm"
            >
              <div
                className="text-3xl font-bold mb-1 bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg, #ff4444, #ff8800)' }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  )
}
