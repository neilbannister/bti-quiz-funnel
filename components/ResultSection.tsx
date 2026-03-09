'use client'

import { motion } from 'framer-motion'

interface ResultSectionProps {
  title: string
  content: string | string[]
  delay?: number
  color?: string
}

export default function ResultSection({
  title,
  content,
  delay = 0,
  color = 'bti-dark',
}: ResultSectionProps) {
  const isArray = Array.isArray(content)

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: '-100px' }}
      className="w-full mb-12 p-8 rounded-lg bg-gradient-to-br from-gray-50 to-white border-l-4"
      style={{ borderLeftColor: `var(--${color})` }}
    >
      <h2 className={`text-3xl font-bold text-${color} mb-6`}>{title}</h2>

      {isArray ? (
        <ul className="space-y-4">
          {content.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: delay + index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start space-x-4"
            >
              <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-${color} mt-1`} />
              <span className="text-lg text-gray-700 leading-relaxed">{item}</span>
            </motion.li>
          ))}
        </ul>
      ) : (
        <p className="text-lg text-gray-700 leading-relaxed">{content}</p>
      )}
    </motion.section>
  )
}
