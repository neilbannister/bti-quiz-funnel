'use client'

import { motion } from 'framer-motion'
import { Archetype } from '@/lib/archetypes'

interface ArchetypeRevealProps {
  archetype: Archetype
  pronoun: 'she' | 'he' | 'they'
}

export default function ArchetypeReveal({
  archetype,
  pronoun,
}: ArchetypeRevealProps) {
  const pronounText = pronoun === 'she' ? 'you' : pronoun === 'he' ? 'you' : 'you'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full text-center mb-12"
    >
      {/* Archetype Badge */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="inline-block mb-8"
      >
        <div
          className="px-8 py-4 rounded-full text-white text-xl font-bold shadow-lg"
          style={{ backgroundColor: archetype.color }}
        >
          {archetype.shortName}
        </div>
      </motion.div>

      {/* Archetype Name and Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-bti-dark mb-6">
          {archetype.name}
        </h1>
        <p className="text-2xl md:text-3xl text-bti-gold font-semibold mb-8">
          {archetype.tagline}
        </p>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
      >
        {archetype.description}
      </motion.p>
    </motion.div>
  )
}
