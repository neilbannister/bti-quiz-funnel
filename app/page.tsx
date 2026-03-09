'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center min-h-screen gap-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center mb-8"
      >
        <div className="inline-block px-6 py-2 bg-bti-gold text-bti-dark rounded-full font-semibold text-sm mb-6">
          Brave Thinking Institute
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-bti-dark mb-6 leading-tight">
          What Type of Transformation Leader Are You?
        </h1>

        <p className="text-2xl md:text-3xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
          People already look to you for guidance — this quiz reveals your unique leadership style
          and how to build a career around it.
        </p>
      </motion.div>

      {/* Key Benefits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-6 w-full mb-8"
      >
        {[
          'Discover Your Unique Leadership Archetype',
          'Understand Your Biggest Strengths',
          'Learn Your Ideal Client Profile',
        ].map((benefit, index) => (
          <div
            key={index}
            className="p-6 bg-white border-2 border-bti-gold rounded-lg text-center hover:shadow-lg transition-shadow"
          >
            <p className="text-lg font-semibold text-bti-dark">{benefit}</p>
          </div>
        ))}
      </motion.div>

      {/* Quiz Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mb-8"
      >
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-bold text-bti-dark">14 quick questions</span> • Takes about 5 minutes
        </p>
        <p className="text-lg text-gray-700">100% free • No email required</p>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Link href="/quiz">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-6 bg-gradient-to-r from-bti-dark to-blue-900 text-white font-bold text-xl rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            Start the Quiz
          </motion.button>
        </Link>
      </motion.div>

      {/* Trust Element */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-center text-gray-600 mt-8 text-sm"
      >
        Created by Lauren Brollier Newton, Founder of Brave Thinking Institute
      </motion.p>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-bti-gold opacity-5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-bti-dark opacity-5 rounded-full blur-3xl -z-10" />
    </motion.div>
  )
}
