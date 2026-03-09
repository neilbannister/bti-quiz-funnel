'use client'

import { motion } from 'framer-motion'

interface WebinarCTAProps {
  webinarRoute:
    | 'passion-to-profit'
    | 'client-magnet'
    | 'high-impact-income'
    | 'transformational-content'
  showClarityCall?: boolean
}

const webinarInfo: Record<string, { title: string; description: string }> = {
  'passion-to-profit': {
    title: 'Passion to Profit',
    description:
      'Turn what you love into a thriving, sustainable business that makes real income.',
  },
  'client-magnet': {
    title: 'Client Magnet',
    description: 'Attract high-quality clients who are excited to work with you.',
  },
  'high-impact-income': {
    title: 'The High Impact, High-Income Coach',
    description: 'Build a coaching business that creates impact AND generates the income you deserve.',
  },
  'transformational-content': {
    title: 'Transformational Content for Coaches',
    description:
      'Create content that attracts, engages, and converts your ideal clients.',
  },
}

export default function WebinarCTA({
  webinarRoute,
  showClarityCall = false,
}: WebinarCTAProps) {
  const webinar = webinarInfo[webinarRoute]

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="w-full mb-12 p-8 rounded-lg bg-gradient-to-r from-bti-dark to-blue-900 text-white"
    >
      <h2 className="text-3xl font-bold mb-4">Next Step: The Right Webinar for You</h2>

      <div className="mb-8">
        <h3 className="text-2xl font-semibold mb-3">{webinar.title}</h3>
        <p className="text-lg leading-relaxed">{webinar.description}</p>
      </div>

      <div className={`flex flex-col ${showClarityCall ? 'md:flex-row' : ''} gap-4`}>
        <motion.a
          href={`https://brave-thinking-institute.com/webinar/${webinarRoute}`}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 px-8 py-4 bg-bti-gold text-bti-dark font-bold text-lg rounded-lg hover:bg-yellow-400 transition-colors text-center"
        >
          Register for the Webinar
        </motion.a>

        {showClarityCall && (
          <motion.a
            href="https://brave-thinking-institute.com/clarity-call"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 px-8 py-4 bg-white text-bti-dark font-bold text-lg rounded-lg hover:bg-gray-100 transition-colors text-center"
          >
            Book Your Free Clarity Call
          </motion.a>
        )}
      </div>

      {showClarityCall && (
        <p className="text-sm mt-4 text-gray-200">
          Ready to dive deep? Schedule a free clarity call with our team to explore your path to
          becoming a transformation leader.
        </p>
      )}
    </motion.section>
  )
}
