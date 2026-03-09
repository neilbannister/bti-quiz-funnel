export interface QuizAnswers {
  [key: number]: number
}

export interface Scores {
  belief: number
  desire: number
  readiness: number
  fear_profile: 'money' | 'skill' | 'time' | 'permission' | 'none'
  coaching_style: {
    visionary: number
    healer: number
    freedom: number
    wisdom: number
    spark: number
  }
  pronoun: 'she' | 'he' | 'they'
}

export interface QuizResult {
  archetype: 'visionary' | 'healer' | 'freedom' | 'wisdom' | 'spark'
  scores: Scores
  readinessLevel: 'very_high' | 'high' | 'moderate' | 'low'
}

const questionScores = [
  {
    id: 1,
    options: [
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 1, freedom: 0, wisdom: 0, spark: 0 }, pronoun: 'she' as const },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 1, healer: 0, freedom: 0, wisdom: 0, spark: 0 }, pronoun: 'he' as const },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 1 }, pronoun: 'they' as const },
    ],
  },
  {
    id: 2,
    options: [
      { belief: 0, desire: 3, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 2, wisdom: 0, spark: 0 } },
      { belief: 2, desire: 3, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 3, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 2, wisdom: 0, spark: 0 } },
      { belief: 3, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 3,
    options: [
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 2, spark: 0 } },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 2 } },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 4,
    options: [
      { belief: 2, desire: 3, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 3, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 2, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 2, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 2, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 3, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 5,
    options: [
      { belief: 0, desire: 3, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 2 } },
      { belief: 2, desire: 3, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 2, spark: 0 } },
      { belief: 0, desire: 2, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 6,
    options: [
      { belief: 3, desire: 3, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 2, readiness: 0, fear_profile: 'skill' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 1, fear_profile: 'money' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 1, fear_profile: 'time' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 7,
    options: [
      { belief: 0, desire: 0, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 2, spark: 0 } },
      { belief: 0, desire: 0, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 2 } },
      { belief: 1, desire: 0, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 8,
    options: [
      { belief: 0, desire: 3, readiness: 1, fear_profile: 'money' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 3, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 2, wisdom: 0, spark: 0 } },
      { belief: 2, desire: 2, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 2, desire: 0, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 9,
    options: [
      { belief: 3, desire: 0, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 2, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 2, readiness: 0, fear_profile: 'skill' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 2, readiness: 0, fear_profile: 'permission' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 10,
    options: [
      { belief: 2, desire: 0, readiness: 3, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 2, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 1, fear_profile: 'time' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 11,
    options: [
      { belief: 0, desire: 0, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 2, spark: 0 } },
      { belief: 1, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 1, fear_profile: 'skill' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 12,
    options: [
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 2 } },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 2, spark: 0 } },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 0, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
  {
    id: 13,
    options: [
      { belief: 0, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 2, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 3, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 2, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 2, wisdom: 0, spark: 0 } },
      { belief: 0, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 2 } },
    ],
  },
  {
    id: 14,
    options: [
      { belief: 1, desire: 3, readiness: 1, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 2, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 2, desire: 3, readiness: 2, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
      { belief: 1, desire: 1, readiness: 0, fear_profile: 'none' as const, coaching_style: { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 } },
    ],
  },
]

export function calculateScores(answers: QuizAnswers): Scores {
  let belief = 0
  let desire = 0
  let readiness = 0
  let fear_profile: 'money' | 'skill' | 'time' | 'permission' | 'none' = 'none'
  const coaching_style = { visionary: 0, healer: 0, freedom: 0, wisdom: 0, spark: 0 }
  let pronoun: 'she' | 'he' | 'they' = 'she'

  for (const question of questionScores) {
    const answerIndex = answers[question.id]
    if (answerIndex !== undefined && question.options[answerIndex]) {
      const score = question.options[answerIndex]
      belief += score.belief
      desire += score.desire
      readiness += score.readiness
      if (score.fear_profile !== 'none') {
        fear_profile = score.fear_profile
      }
      coaching_style.visionary += score.coaching_style.visionary
      coaching_style.healer += score.coaching_style.healer
      coaching_style.freedom += score.coaching_style.freedom
      coaching_style.wisdom += score.coaching_style.wisdom
      coaching_style.spark += score.coaching_style.spark

      if (question.id === 1 && 'pronoun' in score) {
        pronoun = (score as any).pronoun
      }
    }
  }

  return {
    belief,
    desire,
    readiness,
    fear_profile,
    coaching_style,
    pronoun,
  }
}

export function determineArchetype(
  scores: Scores
): 'visionary' | 'healer' | 'freedom' | 'wisdom' | 'spark' {
  const { coaching_style, belief, desire } = scores

  // Find the archetype with the highest coaching_style score
  const archetypeScores = Object.entries(coaching_style)
  const maxScore = Math.max(...archetypeScores.map(([, v]) => v))

  // Get all archetypes tied for the highest score
  const topArchetypes = archetypeScores
    .filter(([, v]) => v === maxScore)
    .map(([k]) => k)

  if (topArchetypes.length === 1) {
    return topArchetypes[0] as
      | 'visionary'
      | 'healer'
      | 'freedom'
      | 'wisdom'
      | 'spark'
  }

  // Use belief and desire as tiebreakers
  if (topArchetypes.includes('healer') && desire >= belief) {
    return 'healer'
  }
  if (topArchetypes.includes('visionary') && belief >= desire) {
    return 'visionary'
  }
  if (topArchetypes.includes('freedom') && desire >= belief) {
    return 'freedom'
  }
  if (topArchetypes.includes('spark') && desire >= belief) {
    return 'spark'
  }
  if (topArchetypes.includes('wisdom')) {
    return 'wisdom'
  }

  // Final fallback to first top archetype
  return topArchetypes[0] as
    | 'visionary'
    | 'healer'
    | 'freedom'
    | 'wisdom'
    | 'spark'
}

export function calculateReadinessLevel(
  readiness: number
): 'very_high' | 'high' | 'moderate' | 'low' {
  if (readiness >= 10) return 'very_high'
  if (readiness >= 6) return 'high'
  if (readiness >= 3) return 'moderate'
  return 'low'
}

export function calculateQuizResult(answers: QuizAnswers): QuizResult {
  const scores = calculateScores(answers)
  const archetype = determineArchetype(scores)
  const readinessLevel = calculateReadinessLevel(scores.readiness)

  return {
    archetype,
    scores,
    readinessLevel,
  }
}
