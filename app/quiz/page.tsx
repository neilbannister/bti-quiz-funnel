'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import QuizQuestion from '@/components/QuizQuestion'
import ProgressBar from '@/components/ProgressBar'
import { questions } from '@/lib/questions'

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: number }>({})

  const currentQuestion = questions[currentQuestionIndex]
  const isAnswered = answers[currentQuestion.id] !== undefined
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: optionIndex,
    }
    setAnswers(newAnswers)

    // Auto-advance to next question after a short delay
    setTimeout(() => {
      if (isLastQuestion) {
        // Store answers in sessionStorage for results page
        sessionStorage.setItem('quizAnswers', JSON.stringify(newAnswers))
        router.push('/results')
      } else {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      }
    }, 500)
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleNext = () => {
    if (isAnswered && !isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-bti-dark text-center mb-6">
          What Type of Transformation Leader Are You?
        </h1>
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
        <p className="text-center text-gray-600 mt-3 text-sm">
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>
      </div>

      {/* Question Content */}
      <div className="flex-1 flex items-center justify-center mb-12">
        <QuizQuestion
          questionText={currentQuestion.question}
          options={currentQuestion.options}
          selectedIndex={answers[currentQuestion.id] ?? null}
          onSelect={handleSelectAnswer}
        />
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 justify-between items-center mt-auto pt-8">
        <motion.button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          whileHover={{ scale: currentQuestionIndex > 0 ? 1.05 : 1 }}
          whileTap={{ scale: currentQuestionIndex > 0 ? 0.95 : 1 }}
          className={`px-6 py-3 font-semibold rounded-lg transition-all ${
            currentQuestionIndex === 0
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-white bg-bti-dark hover:bg-blue-900'
          }`}
        >
          Previous
        </motion.button>

        {!isLastQuestion && (
          <motion.button
            onClick={handleNext}
            disabled={!isAnswered}
            whileHover={{ scale: isAnswered ? 1.05 : 1 }}
            whileTap={{ scale: isAnswered ? 0.95 : 1 }}
            className={`px-6 py-3 font-semibold rounded-lg transition-all ${
              isAnswered
                ? 'text-bti-dark bg-bti-gold hover:bg-yellow-400'
                : 'text-gray-400 bg-gray-200 cursor-not-allowed'
            }`}
          >
            Next
          </motion.button>
        )}

        {isLastQuestion && isAnswered && (
          <motion.button
            onClick={() => {
              sessionStorage.setItem('quizAnswers', JSON.stringify(answers))
              router.push('/results')
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 font-semibold rounded-lg text-white bg-gradient-to-r from-bti-dark to-blue-900 hover:shadow-lg transition-all"
          >
            See Your Results
          </motion.button>
        )}
      </div>
    </div>
  )
}
