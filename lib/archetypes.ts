export interface Archetype {
  id: 'visionary' | 'healer' | 'freedom' | 'wisdom' | 'spark'
  name: string
  shortName: string
  tagline: string
  color: string
  description: string
  strengths: string[]
  coachingPath: string
  clientType: string
  nicheSuggestion: string
  affirmations: string[]
  journalPrompts: string[]
  webinarRoute: 'passion-to-profit' | 'client-magnet' | 'high-impact-income' | 'transformational-content'
}

export const archetypes: Record<string, Archetype> = {
  visionary: {
    id: 'visionary',
    name: 'The Visionary Coach',
    shortName: 'Visionary',
    tagline: `You see what others can't — and you're meant to show them.`,
    color: '#C5A55A',
    description: `You have a gift for seeing the big picture and imagining transformations that others can't yet perceive. People are naturally drawn to your clarity and vision for what's possible. Your superpower lies in helping people expand their perspective and step into the bigger version of themselves. This isn't just a career shift for you—it's your natural next step.`,
    strengths: [
      'You naturally see potential in people others might overlook',
      'You inspire big thinking and possibilities in those around you',
      'You communicate the "why" with such clarity that people feel immediately motivated',
    ],
    coachingPath: 'You attract high-achieving clients who are ready to scale their impact and vision. Your niche is helping people move from success to significance—from achieving goals to creating meaningful change.',
    clientType: 'Ambitious professionals, entrepreneurs, and changemakers who know what they want but need help seeing the full picture',
    nicheSuggestion: 'Executive coaching, transformation coaching, or purpose-driven business coaching',
    affirmations: [
      'My ability to see what\'s possible is exactly what the world needs right now.',
      'I trust my vision and I give others permission to trust it too.',
      'My clarity creates clarity in others.',
    ],
    journalPrompts: [
      'What big vision have I been holding back from fully stepping into?',
      'If I truly believed in my ability to transform people\'s lives, what would I do differently?',
    ],
    webinarRoute: 'passion-to-profit',
  },
  healer: {
    id: 'healer',
    name: 'The Heart-Led Healer',
    shortName: 'Heart-Led Healer',
    tagline: 'Your empathy is your superpower — and it\'s ready to become your business.',
    color: '#D4A0A0',
    description: 'You feel deeply, listen profoundly, and have a natural gift for helping people feel safe enough to heal. Your friends confide in you, people feel held by your presence, and you have an intuitive understanding of what people really need. Your empathy isn\'t just a trait—it\'s your coaching currency. It\'s time to build a business around what you\'ve been giving away freely.',
    strengths: [
      'You create a safe space where people feel truly seen and understood',
      'Your genuine care makes people want to do the deep work with you',
      'You help people heal not just their outer circumstances, but their inner beliefs about themselves',
    ],
    coachingPath: 'You attract people who have been hurt, hidden, or held back. Your niche is helping people move from shame to self-love, from broken to whole, from hiding to authenticity.',
    clientType: 'People in transition, those healing from past experiences, and sensitive souls ready to reclaim their power',
    nicheSuggestion: 'Grief coaching, healing and transformation coaching, women\'s empowerment coaching, or authenticity coaching',
    affirmations: [
      'My empathy is not a limitation—it\'s my greatest professional asset.',
      'People heal faster when they\'re with someone who truly understands them. That\'s me.',
      'I am worthy of being paid for the profound gift I give.',
    ],
    journalPrompts: [
      'What stories or wounds have I been afraid to use as my teaching platform?',
      'How would my life shift if I fully claimed my role as a healer and guide?',
    ],
    webinarRoute: 'transformational-content',
  },
  freedom: {
    id: 'freedom',
    name: 'The Freedom Seeker',
    shortName: 'Freedom Seeker',
    tagline: 'You weren\'t built for someone else\'s schedule — you were built to lead.',
    color: '#2A7B88',
    description: 'You crave autonomy. You want to design your own life, make your own rules, and build something that\'s truly yours. The idea of creating financial abundance on your own terms energizes you. You\'re driven by both freedom and impact—and you\'re absolutely ready to build a business that delivers both. Your coaching niche is waiting for people just like you.',
    strengths: [
      'You have a clear vision of what you want and the drive to make it happen',
      'You attract other independent, ambitious people who value freedom as much as you do',
      'Your authenticity about wanting both impact and income makes you relatable and magnetic',
    ],
    coachingPath: 'You attract entrepreneurs and professionals who want to escape the 9-to-5 grind. Your niche is helping people create impact-driven income on their own terms.',
    clientType: 'Ambitious professionals ready to leave their jobs, entrepreneurs wanting to scale, and people tired of trading time for money',
    nicheSuggestion: 'Entrepreneur coaching, financial freedom coaching, or impact-driven business coaching',
    affirmations: [
      'I deserve both financial abundance and complete freedom to live on my terms.',
      'My desire for independence is not selfish—it\'s my driving force for impact.',
      'I\'m building a business that makes me money, gives me time, and lets me help others.',
    ],
    journalPrompts: [
      'What would I do if I knew I couldn\'t fail and had complete financial freedom?',
      'How would helping people transform create the exact freedom and income I desire?',
    ],
    webinarRoute: 'high-impact-income',
  },
  wisdom: {
    id: 'wisdom',
    name: 'The Wisdom Keeper',
    shortName: 'Wisdom Keeper',
    tagline: 'Your life experience IS the curriculum — and people need what you know.',
    color: '#1B365D',
    description: 'You\'ve lived. You\'ve learned. You\'ve earned hard-won wisdom through decades of experience, relationships, and growth. The most powerful thing you have to offer isn\'t theoretical—it\'s lived truth. Your perspective, gained through real life, is exactly what people in transition are searching for. It\'s time to monetize your mastery.',
    strengths: [
      'Your life experience gives you credibility that can\'t be bought—it\'s earned',
      'You understand the human journey in ways younger coaches simply can\'t yet',
      'People trust you because you\'ve been through it and you came out the other side',
    ],
    coachingPath: 'You attract people in major life transitions who need guidance from someone who\'s been there. Your niche is helping people navigate change with grace and wisdom.',
    clientType: 'People in midlife transitions, those reinventing themselves, and mature professionals seeking purpose',
    nicheSuggestion: 'Midlife transition coaching, retirement coaching, reinvention coaching, or legacy coaching',
    affirmations: [
      'My years of living and learning are my greatest professional asset.',
      'I have earned the right to be a guide and mentor to others.',
      'My wisdom is valuable and people are ready to invest to receive it.',
    ],
    journalPrompts: [
      'What hardest-won lessons would I love to help others learn without the struggle?',
      'How can I position my life story as the foundation of my coaching expertise?',
    ],
    webinarRoute: 'passion-to-profit',
  },
  spark: {
    id: 'spark',
    name: 'The Spark Igniter',
    shortName: 'Spark Igniter',
    tagline: 'You light up every room — imagine what happens when you do it on purpose.',
    color: '#E8A838',
    description: 'You\'re a natural motivator. Your energy is contagious. People around you feel more alive, more capable, more ready to go for it. You don\'t just inspire people—you activate them into action. Your superpower is igniting possibility and momentum in others. Now it\'s time to do that at scale and get paid for the transformation you create.',
    strengths: [
      'Your energy and enthusiasm create immediate buy-in and possibility',
      'You move people from "I don\'t know if I can" to "Let\'s go" faster than almost anyone',
      'People leave every interaction with you feeling more energized and capable',
    ],
    coachingPath: 'You attract people who are stuck, stuck, or just need a spark. Your niche is activating action, building confidence, and creating momentum in people who feel stalled.',
    clientType: 'Stuck professionals, people with big dreams but low momentum, and action-oriented folks ready to move',
    nicheSuggestion: 'Confidence coaching, action coaching, momentum coaching, or breakthrough coaching',
    affirmations: [
      'My energy and enthusiasm activate others into their power.',
      'I am a catalyst for change and people are ready to invest in that.',
      'My passion to help is matched by my skill in creating real results.',
    ],
    journalPrompts: [
      'How would I package my natural gift for activation into a coaching business?',
      'What transformation am I most excited to create with others?',
    ],
    webinarRoute: 'client-magnet',
  },
}

export function getArchetypeById(id: string): Archetype | null {
  return archetypes[id] || null
}
