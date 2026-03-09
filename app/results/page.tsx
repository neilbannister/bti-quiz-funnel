'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import ArchetypeReveal from '@/components/ArchetypeReveal'
import ResultSection from '@/components/ResultSection'
import WebinarCTA from '@/components/WebinarCTA'
import { calculateQuizResult, type QuizAnswers } from '@/lib/scoring'
import { getArchetypeById, type Archetype } from '@/lib/archetypes'
import { getPersonalizedContent } from '@/lib/content'

export default function ResultsPage() {
  const router = useRouter()
  const [result, setResult] = useState<{
    archetype: Archetype
    pronoun: 'she' | 'he' | 'they'
    personalizedContent: any
    showClarityCall: boolean
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const answersJson = sessionStorage.getItem('quizAnswers')

    if (!answersJson) {
      router.push('/quiz')
      return
    }

    try {
      const answers: QuizAnswers = JSON.parse(answersJson)
      const quizResult = calculateQuizResult(answers)
      const archetype = getArchetypeById(quizResult.archetype)

      if (!archetype) {
        router.push('/quiz')
        return
      }

      const personalizedContent = getPersonalizedContent(
        quizResult.archetype,
        quizResult.readinessLevel,
        quizResult.scores.pronoun
      )

      const showClarityCall = quizResult.readinessLevel === 'very_high'

      setResult({
        archetype,
        pronoun: quizResult.scores.pronoun,
        personalizedContent,
        showClarityCall,
      })
    } catch (error) {
      router.push('/quiz')
    } finally {
      setLoading(false)
    }
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 border-4 border-bti-gold border-t-bti-dark rounded-full"
        />
      </div>
    )
  }

  if (!result) {
    return null
  }

  const { archetype, pronoun, personalizedContent, showClarityCall } = result
  const pronounText = pronoun === 'she' ? 'her' : pronoun === 'he' ? 'his' : 'their'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="pb-12"
    >
      {/* Back to Home Link */}
      <motion.a
        href="/"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="inline-flex items-center gap-2 text-bti-dark hover:text-bti-gold mb-8 font-semibold"
      >
        ← Back to Home
      </motion.a>

      {/* Archetype Reveal */}
      <ArchetypeReveal archetype={archetype} pronoun={pronoun} />

      {/* Your Strengths */}
      <ResultSection
        title="Your Strengths"
        content={archetype.strengths}
        delay={0.4}
        color={archetype.color}
      />

      {/* Your Coaching Path */}
      <ResultSection
        title="Your Coaching Path"
        content={archetype.coachingPath}
        delay={0.5}
        color={archetype.color}
      />

      {/* Ideal Client Type */}
      <ResultSection
        title="Who You'll Attract"
        content={archetype.clientType}
        delay={0.6}
        color={archetype.color}
      />

      {/* Niche Suggestion */}
      <ResultSection
        title="Your Coaching Niche"
        content={archetype.nicheSuggestion}
        delay={0.7}
        color={archetype.color}
      />

      {/* Personal Message from Lauren */}
      <ResultSection
        title="A Personal Message from Lauren"
        content={personalizedContent.laurenMessage}
        delay={0.8}
        color="bti-dark"
      />

      {/* Affirmations */}
      <ResultSection
        title="Affirmations for You"
        content={archetype.affirmations}
        delay={0.9}
        color={archetype.color}
      />

      {/* Journal Prompts */}
      <ResultSection
        title="Reflective Prompts"
        content={archetype.journalPrompts}
        delay={1}
        color={archetype.color}
      />

      {/* Why This Is For You - Certification Pitch */}
      <ResultSection
        title="Why the BTI Life Coach Certification is For You"
        content={personalizedContent.certificationPitch}
        delay={1.1}
        color="bti-dark"
      />

      {/* Webinar CTA */}
      <div className="mt-12">
        <WebinarCTA
          webinarRoute={archetype.webinarRoute}
          showClarityCall={showClarityCall}
        />
      </div>

      {/* Share Results */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        viewport={{ once: true, margin: '-100px' }}
        className="w-full mt-12 p-8 rounded-lg bg-white border-2 border-bti-gold text-center"
      >
        <h2 className="text-3xl font-bold text-bti-dark mb-6">Share Your Results</h2>

        <p className="text-lg text-gray-700 mb-6">
          Know someone else who might be a transformation leader? Share this quiz with them.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          {[
            {
              name: 'Facebook',
              url: `https://www.facebook.com/sharer/sharer.php?u=${
                typeof window !== 'undefined' ? window.location.origin : ''
              }&quote=I just discovered my transformation leader archetype! What type are you?`,
              color: 'bg-blue-600',
            },
            {
              name: 'Twitter',
              url: `https://twitter.com/intent/tweet?url=${
                typeof window !== 'undefined' ? window.location.origin : ''
              }&text=I just discovered I'm a ${archetype.name}! What type of transformation leader are you?`,
              color: 'bg-blue-400',
            },
            {
              name: 'LinkedIn',
              url: `https://www.linkedin.com/sharing/share-offsite/?url=${
                typeof window !== 'undefined' ? window.location.origin : ''
              }`,
              color: 'bg-blue-700',
            },
          ].map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 ${social.color} text-white font-semibold rounded-lg hover:opacity-90 transition-opacity`}
            >
              Share on {social.name}
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="text-center mt-12 pt-8 border-t border-gray-300"
      >
        <p className="text-gray-600">
          © 2024 Brave Thinking Institute. Created by Lauren Brollier Newton.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Ready to transform your passion into a thriving coaching business?
        </p>
      </motion.footer>
    </motion.div>
  )
}
