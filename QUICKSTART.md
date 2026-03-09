# Quick Start Guide - BTI Quiz Funnel

## Get Started in 2 Minutes

### Option 1: Local Development (Fastest)

```bash
# 1. Navigate to project
cd bti-quiz-funnel

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
# Visit http://localhost:3000
```

Done! The quiz is live and ready to test.

### Option 2: Replit Deployment (No Setup Required)

1. Go to [Replit.com](https://replit.com)
2. Click "Import from GitHub"
3. Paste: `https://github.com/yourusername/bti-quiz-funnel`
4. Click "Import"
5. Click the "Run" button
6. Your app is live at the provided Replit URL

## Project Already Includes

✅ All 14 quiz questions with intelligent scoring
✅ 5 complete archetypes with personalization
✅ Animated results page with 9 sections
✅ Webinar routing based on archetype
✅ Social sharing functionality
✅ Mobile-responsive design
✅ TypeScript type safety
✅ Production-ready (zero TODOs)

## File Locations for Customization

| What to Change | File |
|---|---|
| Quiz questions | `lib/questions.ts` |
| Archetype definitions | `lib/archetypes.ts` |
| Scoring logic | `lib/scoring.ts` |
| Personalized messages | `lib/content.ts` |
| Colors/fonts | `tailwind.config.ts` + `app/globals.css` |
| Layout/pages | `app/` folder |
| Components | `components/` folder |

## Key Features

### Quiz Flow
- 14 questions auto-advance after selection
- Progress bar shows quiz completion
- Previous/Next button navigation
- Answers stored in browser sessionStorage

### Results Page
1. Animated archetype reveal with color badge
2. Unique strengths (3-4 bullet points)
3. Coaching path recommendation
4. Client type description
5. Niche suggestions
6. Personalized message from Lauren
7. 3 Affirmations
8. 2 Journal prompts
9. Certification pitch + webinar CTA
10. Social sharing buttons

### Personalization
- **By Archetype**: Different content for each of 5 types
- **By Readiness**: High-readiness shows "Book Clarity Call" button
- **By Pronoun**: Uses correct pronouns throughout (she/he/they)

## Quick Customization

### Change Quiz Title
Edit `app/page.tsx` line 15

### Update Brand Colors
Edit `tailwind.config.ts` lines 9-10:
```ts
'bti-dark': '#YOUR_COLOR',
'bti-gold': '#YOUR_COLOR',
```

### Modify Webinar Links
Edit `components/WebinarCTA.tsx` lines 20-29

### Update Archetype Colors
Edit `lib/archetypes.ts` archetype `color` property

### Change Lauren's Message
Edit `lib/content.ts` function `getPersonalizedContent`

## Testing the Quiz

1. **Landing Page** (`/`) - Click "Start the Quiz"
2. **Quiz Page** (`/quiz`) - Answer all 14 questions
3. **Results Page** (`/results`) - See your archetype

Test each archetype by changing question 1 (gender) and other scoring questions to see different results.

## Deployment Checklist

Before going live:

- [ ] Update webinar URLs in `components/WebinarCTA.tsx`
- [ ] Update clarity call link (if used)
- [ ] Test on mobile (use browser dev tools)
- [ ] Update favicon (replace in `public/`)
- [ ] Update meta description in `app/layout.tsx`
- [ ] Test social sharing links
- [ ] Verify archetype colors match brand
- [ ] Test on different browsers

## Common Issues & Solutions

**Quiz not advancing?**
- Check browser console for errors (F12)
- Ensure you selected an answer

**Results page blank?**
- Clear browser sessionStorage (Dev Tools > Application)
- Go back to quiz and retake

**Styling looks off?**
- Run `npm run dev` again
- Clear browser cache (Ctrl+Shift+Delete)

**Animations not smooth?**
- Update framer-motion: `npm install framer-motion@latest`
- Check browser performance (Dev Tools > Performance)

## Performance Tips

- All animations use GPU-accelerated transitions
- Lazy loading enabled for result sections
- Minimal JavaScript bundle
- Mobile-optimized images
- No external fonts (system fonts)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Next Steps

1. Test the quiz end-to-end
2. Customize colors/text to match your brand
3. Update webinar and clarity call links
4. Deploy to Vercel or your hosting
5. Set up analytics (optional)

## Need Help?

- Check `README.md` for detailed documentation
- Review code comments in components
- Inspect `lib/scoring.ts` for scoring logic

---

**Your quiz funnel is production-ready. Start customizing and launch!**
