'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { questions } from '@/lib/questions'
import { saveScore } from '@/lib/storage'

const slideVariants = {
  enter: { x: 80, opacity: 0 },
  center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { x: -80, opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } },
}

const answerVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: 0.1 + i * 0.07, ease: 'easeOut' },
  }),
}

export default function QuizPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const question = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100

  const handleAnswer = (score: number, answerIndex: number) => {
    if (isTransitioning) return
    setSelected(answerIndex)
    setIsTransitioning(true)

    setTimeout(() => {
      const newScore = totalScore + score

      if (currentIndex === questions.length - 1) {
        saveScore(newScore)
        fetch('/api/stats', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'complete', score: newScore }) })
        router.push('/results')
      } else {
        setTotalScore(newScore)
        setCurrentIndex((prev) => prev + 1)
        setSelected(null)
        setIsTransitioning(false)
      }
    }, 320)
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/5">
        <motion.div
          className="h-full"
          style={{ backgroundImage: 'linear-gradient(90deg, #ff4444, #ff8800)' }}
          initial={{ width: `${((currentIndex) / questions.length) * 100}%` }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8 pb-4 max-w-2xl mx-auto w-full">
        <span className="text-base sm:text-lg font-bold bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, #ff4444, #ff8800)' }}>Burn-out Score</span>
        <span className="text-sm font-medium">
          <span
            className="bg-clip-text text-transparent font-bold"
            style={{ backgroundImage: 'linear-gradient(90deg, #ff4444, #ff8800)' }}
          >
            {currentIndex + 1}
          </span>
          <span className="text-gray-600"> / {questions.length}</span>
        </span>
      </div>

      {/* Question area */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-12">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* Question text */}
              <div className="mb-8 text-center">
                <p className="text-sm sm:text-base font-semibold tracking-widest text-gray-400 uppercase mb-4">
                  Question {currentIndex + 1}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {question.text}
                </h2>
              </div>

              {/* Answer grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {question.answers.map((answer, i) => (
                  <motion.button
                    key={i}
                    custom={i}
                    variants={answerVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={() => handleAnswer(answer.score, i)}
                    disabled={isTransitioning}
                    className={[
                      'relative group text-left px-5 py-4 rounded-2xl border transition-all duration-200',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400',
                      selected === i
                        ? 'border-orange-500/60 bg-orange-500/10 scale-[0.98]'
                        : 'border-white/8 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06] hover:scale-[1.01]',
                      isTransitioning && selected !== i ? 'opacity-40' : '',
                    ].join(' ')}
                  >
                    {/* Score indicator dot */}
                    <span
                      className={[
                        'absolute top-3 right-3 w-2 h-2 rounded-full transition-all duration-200',
                        answer.score === 0
                          ? 'bg-green-500'
                          : answer.score === 1
                          ? 'bg-yellow-500'
                          : answer.score === 2
                          ? 'bg-orange-500'
                          : 'bg-red-500',
                        selected === i ? 'scale-125' : 'opacity-40 group-hover:opacity-80',
                      ].join(' ')}
                    />
                    <span className="text-sm sm:text-base text-gray-200 leading-snug pr-4">
                      {answer.text}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
