# Brave Thinking Institute - Transformation Leader Quiz Funnel

A beautiful, fully-functional Next.js 14 quiz funnel app for discovering your transformation leader archetype.

## Features

- **14 Smart Quiz Questions** with intelligent scoring across 5 dimensions (belief, desire, readiness, fear profile, coaching style)
- **5 Unique Archetypes** with personalized content and messaging
- **Beautiful UI** with Framer Motion animations, responsive design optimized for mobile-first
- **Personalized Results** including:
  - Archetype reveal with color badge
  - Unique strengths assessment
  - Ideal client profile
  - Coaching path recommendations
  - Personalized message from Lauren Brollier Newton
  - Affirmations and journal prompts
  - Certification pitch tailored to archetype and readiness level
  - Webinar routing based on archetype
  - Optional clarity call button for high-readiness candidates
- **Social Sharing** with pre-written messages
- **Responsive Design** with large fonts (18px+ body, 24px+ headings) for accessibility
- **Production-Ready** with full TypeScript support and zero placeholders

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **React** for components

## Project Structure

```
bti-quiz-funnel/
├── app/
│   ├── globals.css          # Global styles and custom CSS classes
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── quiz/
│   │   └── page.tsx         # Quiz flow
│   └── results/
│       └── page.tsx         # Results and funnel
├── components/
│   ├── ProgressBar.tsx      # Progress indicator
│   ├── QuizQuestion.tsx     # Question component
│   ├── ArchetypeReveal.tsx  # Animated archetype reveal
│   ├── ResultSection.tsx    # Reusable result section
│   └── WebinarCTA.tsx       # Webinar call-to-action
├── lib/
│   ├── questions.ts         # All 14 questions with options
│   ├── archetypes.ts        # 5 archetype definitions
│   ├── scoring.ts           # Intelligent scoring engine
│   └── content.ts           # Personalized content generator
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── postcss.config.js
├── .replit                  # Replit configuration
└── README.md
```

## Installation

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3000
```

### Replit Deployment

1. Fork/import this repository into Replit
2. Replit will automatically read `.replit` configuration
3. Click "Run" to start the development server
4. The app will be available at the provided Replit URL

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Features in Detail

### Quiz Scoring Engine

The quiz uses a sophisticated multi-dimensional scoring system:

- **Belief (0-18 points)**: Self-belief and confidence in abilities
- **Desire (0-24 points)**: Desire for change and transformation
- **Readiness (0-24 points)**: Readiness to invest time and money
- **Fear Profile**: Identifies primary barrier (money, skill, time, permission)
- **Coaching Style (per archetype 0-14 points)**: Which archetype best fits

The final archetype is determined by highest coaching_style score, with belief and desire as tiebreakers.

### Readiness Levels

Results are categorized by readiness to invest in the certification:

- **Very High (≥10)**: Shows "Book Your Free Clarity Call" button
- **High (6-9)**: Primary CTA to webinar
- **Moderate (3-5)**: Webinar + education-focused messaging
- **Low (0-2)**: Exploratory messaging

### 5 Archetypes

1. **The Visionary Coach** (#C5A55A) - Big-picture thinkers, naturally see potential
2. **The Heart-Led Healer** (#D4A0A0) - Deep empaths, naturally create safe spaces
3. **The Freedom Seeker** (#2A7B88) - Driven by autonomy and financial independence
4. **The Wisdom Keeper** (#1B365D) - Decades of life experience, 45+ demographic
5. **The Spark Igniter** (#E8A838) - Natural motivators, action-oriented

Each archetype has:
- Unique color branding
- Tailored strengths (3-4 items)
- Personalized coaching path
- Client type description
- Niche suggestions
- 3 personalized affirmations
- 2 reflective journal prompts
- Routed to specific webinar

### Personalization

Content is dynamically personalized based on:
- **Quiz Archetype**: Different messaging for each type
- **Readiness Level**: High-readiness gets more aggressive CTAs
- **Pronoun**: Uses correct pronouns throughout messaging

## Brand Details

- **Brand**: Brave Thinking Institute, Life Coach Certification
- **Founder**: Lauren Brollier Newton
- **Product**: Life Coach Certification ($15k, sold via sales call)
- **Primary Colors**: Dark Blue (#1B365D) and Gold (#C5A55A)
- **Font Scale**: 18px+ body, 24px+ headings for 35+ demographic
- **Tone**: Uplifting, positive, possibility-focused
- **Target Audience**: 35+ women interested in transformation coaching

## Webinar Routes

Quiz results route to the most relevant webinar:

- **Visionary Coach** → "Passion to Profit"
- **Heart-Led Healer** → "Transformational Content for Coaches"
- **Freedom Seeker** → "The High Impact, High-Income Coach"
- **Wisdom Keeper** → "Passion to Profit"
- **Spark Igniter** → "Client Magnet"

## Customization Guide

### Modify Archetypes

Edit `/lib/archetypes.ts` to update archetype definitions, colors, messaging, or webinar routes.

### Update Questions

Edit `/lib/questions.ts` to modify questions, options, or scoring weights.

### Personalized Content

Edit `/lib/content.ts` to customize Lauren's message or certification pitch for each archetype/readiness combo.

### Styling

- Tailwind config: `tailwind.config.ts`
- Global styles: `app/globals.css`
- Color values are defined in both Tailwind config and CSS

## Performance

- Fast page loads with Next.js 14 optimizations
- Smooth animations with Framer Motion
- Responsive design works on all devices
- Mobile-first approach
- Progress bar provides visual feedback

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment Options

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### GitHub Pages

Configure `next.config.js` with `output: 'export'` and deploy from `/out` folder.

### Docker

Create a simple Dockerfile:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY .next ./
EXPOSE 3000
CMD ["npm", "start"]
```

## Environment Variables

No environment variables required for basic functionality. To track quiz responses:

```env
# Optional: Add your analytics service
NEXT_PUBLIC_ANALYTICS_ID=your_id_here
```

## SEO

- Meta tags configured in `layout.tsx`
- Open Graph tags ready for social sharing
- Semantic HTML structure
- Mobile-friendly responsive design

## Accessibility

- Large, readable fonts (18px+ body, 24px+ headings)
- High contrast colors meeting WCAG AA standards
- Semantic HTML
- Keyboard navigation support
- Screen reader friendly

## License

Created for Brave Thinking Institute. All rights reserved.

## Support

For issues or questions about the quiz funnel, contact the development team or visit bravethinking institute.com.

---

**Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion**

Ready to discover your transformation leader archetype? Start the quiz!
