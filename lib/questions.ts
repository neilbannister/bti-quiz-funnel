export interface QuestionOption {
  text: string
  scores: {
    belief?: number
    desire?: number
    readiness?: number
    fear_profile?: 'money' | 'skill' | 'time' | 'permission' | 'none'
    coaching_style?: 'visionary' | 'healer' | 'freedom' | 'wisdom' | 'spark'
  }
}

export interface Question {
  id: number
  question: string
  type: 'gender' | 'standard'
  options: QuestionOption[]
}

export const questions: Question[] = [
  {
    id: 1,
    question: 'Which best describes you?',
    type: 'gender',
    options: [
      {
        text: 'She/Her',
        scores: { coaching_style: 'healer' },
      },
      {
        text: 'He/Him',
        scores: { coaching_style: 'visionary' },
      },
      {
        text: 'They/Them',
        scores: { coaching_style: 'spark' },
      },
    ],
  },
  {
    id: 2,
    question: 'When you imagine your ideal life 5 years from now, what stands out most?',
    type: 'standard',
    options: [
      {
        text: 'Freedom and flexibility to design my life exactly as I want it',
        scores: { desire: 3, readiness: 2, coaching_style: 'freedom' },
      },
      {
        text: 'Knowing I\'m helping others transform and grow',
        scores: { desire: 3, belief: 2, coaching_style: 'healer' },
      },
      {
        text: 'Financial abundance that matches my impact',
        scores: { desire: 3, readiness: 3, coaching_style: 'freedom' },
      },
      {
        text: 'Stepping fully into my potential and purpose',
        scores: { belief: 3, desire: 2, coaching_style: 'visionary' },
      },
    ],
  },
  {
    id: 3,
    question: 'When a friend is going through a tough time, you naturally...',
    type: 'standard',
    options: [
      {
        text: 'Listen deeply and hold space for their feelings',
        scores: { coaching_style: 'healer' },
      },
      {
        text: 'Give them a clear plan and next steps',
        scores: { coaching_style: 'wisdom' },
      },
      {
        text: 'Share an inspiring story that shifts their perspective',
        scores: { coaching_style: 'spark' },
      },
      {
        text: 'Help them see the bigger picture they\'re missing',
        scores: { coaching_style: 'visionary' },
      },
    ],
  },
  {
    id: 4,
    question: 'How do you feel about your current work?',
    type: 'standard',
    options: [
      {
        text: 'I\'m successful but unfulfilled—there\'s something missing',
        scores: { desire: 3, belief: 2, coaching_style: 'visionary' },
      },
      {
        text: 'I\'m ready for a complete change',
        scores: { desire: 3, readiness: 2, coaching_style: 'freedom' },
      },
      {
        text: 'I love it but I want more freedom to be myself',
        scores: { desire: 2, readiness: 2, coaching_style: 'freedom' },
      },
      {
        text: 'I know there\'s something bigger for me',
        scores: { belief: 2, desire: 3, coaching_style: 'healer' },
      },
    ],
  },
  {
    id: 5,
    question: 'When was the last time helping someone gave you a genuine rush?',
    type: 'standard',
    options: [
      {
        text: 'It happens all the time—I light up when I help',
        scores: { desire: 3, readiness: 3, coaching_style: 'spark' },
      },
      {
        text: 'Recently and it made me want more of that feeling',
        scores: { desire: 3, belief: 2, coaching_style: 'healer' },
      },
      {
        text: 'I can\'t remember—I miss that feeling',
        scores: { desire: 2, belief: 1, coaching_style: 'wisdom' },
      },
      {
        text: 'Every day in small ways, and it energizes me',
        scores: { desire: 2, readiness: 2, coaching_style: 'visionary' },
      },
    ],
  },
  {
    id: 6,
    question: 'What\'s the first thought when you imagine starting a purpose-driven business?',
    type: 'standard',
    options: [
      {
        text: 'Excitement—I\'ve been waiting for this',
        scores: { belief: 3, readiness: 3, desire: 3 },
      },
      {
        text: 'I\'d love to but I\'m not sure I\'m qualified',
        scores: { belief: 1, fear_profile: 'skill', desire: 2 },
      },
      {
        text: 'What if I invest and it doesn\'t work out?',
        scores: { readiness: 1, fear_profile: 'money' },
      },
      {
        text: 'I don\'t know where to start',
        scores: { readiness: 1, fear_profile: 'time' },
      },
    ],
  },
  {
    id: 7,
    question: 'When you want to master something new, you prefer to...',
    type: 'standard',
    options: [
      {
        text: 'Follow a proven system step by step',
        scores: { readiness: 2, coaching_style: 'wisdom' },
      },
      {
        text: 'Learn by doing and figure it out as I go',
        scores: { readiness: 3, coaching_style: 'spark' },
      },
      {
        text: 'Get mentored by someone who\'s done it before',
        scores: { belief: 1, readiness: 2, coaching_style: 'healer' },
      },
      {
        text: 'Study everything thoroughly, then take action',
        scores: { readiness: 2, coaching_style: 'visionary' },
      },
    ],
  },
  {
    id: 8,
    question: 'What would an extra £5,000–10,000 per month change in your life?',
    type: 'standard',
    options: [
      {
        text: 'Everything—it would be life-changing',
        scores: { desire: 3, fear_profile: 'money', readiness: 1 },
      },
      {
        text: 'It would give me freedom to leave my job',
        scores: { desire: 3, readiness: 2, coaching_style: 'freedom' },
      },
      {
        text: 'It would let me invest in my growth',
        scores: { desire: 2, readiness: 2, belief: 2 },
      },
      {
        text: 'I already earn well—I want purpose more than money',
        scores: { belief: 2, readiness: 3, coaching_style: 'visionary' },
      },
    ],
  },
  {
    id: 9,
    question: 'When you imagine yourself as a successful, paid transformation leader, how does it feel?',
    type: 'standard',
    options: [
      {
        text: 'Absolutely possible—I can clearly see it',
        scores: { belief: 3, readiness: 3 },
      },
      {
        text: 'Exciting but a little scary',
        scores: { belief: 2, desire: 2 },
      },
      {
        text: 'I want it but I\'m not sure I can do it',
        scores: { belief: 1, desire: 2, fear_profile: 'skill' },
      },
      {
        text: 'Like a dream I haven\'t given myself permission to have',
        scores: { belief: 0, desire: 2, fear_profile: 'permission' },
      },
    ],
  },
  {
    id: 10,
    question: 'If the right opportunity came along, how soon would you be ready to start?',
    type: 'standard',
    options: [
      {
        text: 'I\'m ready now',
        scores: { readiness: 3, belief: 2 },
      },
      {
        text: 'Within the next few months',
        scores: { readiness: 2, desire: 2 },
      },
      {
        text: 'I need to plan first',
        scores: { readiness: 1, fear_profile: 'time' },
      },
      {
        text: 'I\'m not sure yet',
        scores: { readiness: 0, belief: 1 },
      },
    ],
  },
  {
    id: 11,
    question: 'What would help you most right now?',
    type: 'standard',
    options: [
      {
        text: 'A clear roadmap and proven system to follow',
        scores: { readiness: 2, coaching_style: 'wisdom' },
      },
      {
        text: 'Confidence that I actually have what it takes',
        scores: { belief: 1, coaching_style: 'healer' },
      },
      {
        text: 'A community of like-minded people for support',
        scores: { belief: 1, desire: 2, coaching_style: 'healer' },
      },
      {
        text: 'Help with the business side—marketing, sales, pricing',
        scores: { readiness: 1, fear_profile: 'skill' },
      },
    ],
  },
  {
    id: 12,
    question: 'Which type of content do you find yourself creating or sharing most?',
    type: 'standard',
    options: [
      {
        text: 'Motivational quotes and inspiring stories',
        scores: { coaching_style: 'spark' },
      },
      {
        text: 'Practical advice and step-by-step how-tos',
        scores: { coaching_style: 'wisdom' },
      },
      {
        text: 'Deep reflections about personal growth and meaning',
        scores: { coaching_style: 'healer' },
      },
      {
        text: 'Big-picture insights that shift how people think',
        scores: { coaching_style: 'visionary' },
      },
    ],
  },
  {
    id: 13,
    question: 'If you could help people with ONE thing, it would be...',
    type: 'standard',
    options: [
      {
        text: 'Believing in themselves when they\'ve lost hope',
        scores: { desire: 2, coaching_style: 'healer' },
      },
      {
        text: 'Finding their true purpose and passion',
        scores: { desire: 3, coaching_style: 'visionary' },
      },
      {
        text: 'Overcoming their deepest fears and limitations',
        scores: { desire: 2, coaching_style: 'freedom' },
      },
      {
        text: 'Creating the life they truly want',
        scores: { desire: 2, coaching_style: 'spark' },
      },
    ],
  },
  {
    id: 14,
    question: 'What best describes where you are right now?',
    type: 'standard',
    options: [
      {
        text: 'I know I want to help people—I just need the how',
        scores: { desire: 3, belief: 1, readiness: 1 },
      },
      {
        text: 'I\'ve been thinking about coaching or leading for a while',
        scores: { desire: 2, belief: 1 },
      },
      {
        text: 'I\'m already helping people and want to go pro',
        scores: { desire: 3, belief: 2, readiness: 2 },
      },
      {
        text: 'I\'m curious but just exploring at this stage',
        scores: { desire: 1, belief: 1, readiness: 0 },
      },
    ],
  },
]

export function getQuestionById(id: number): Question | undefined {
  return questions.find((q) => q.id === id)
}
