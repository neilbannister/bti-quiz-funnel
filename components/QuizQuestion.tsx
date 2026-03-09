'use client'

import { motion } from 'framer-motion'
import { QuestionOption } from '@/lib/questions'

interface QuizQuestionProps {
  questionText: string
  options: QuestionOption[]
  selectedIndex: number | null
  onSelect: (index: number) => void
}

export default function QuizQuestion({
  questionText,
  options,
  selectedIndex,
  onSelect,
}: QuizQuestionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-bti-dark mb-12 text-center">
        {questionText}
      </h2>

      <div className="space-y-4">
        {options.map((option, index) => (
          <motion.button
            key={index}
            onClick={() => onSelect(index)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full p-6 text-left text-lg font-medium rounded-lg border-2 transition-all ${
              selectedIndex === index
                ? 'border-bti-gold bg-bti-gold-light text-bti-dark shadow-lg'
                : 'border-gray-300 bg-white text-bti-dark hover:border-bti-gold hover:bg-gray-50'
            }`}
          >
            {option.text}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
