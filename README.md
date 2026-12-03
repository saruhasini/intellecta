# INTELLECTA — *Discover More. Learn Every Day.*

An interactive, privacy-first, age-adaptive React + Vite educational web application designed for learners aged **1 to 20**.

## Key Features

- **Privacy-First Onboarding (COPPA-Aligned)**: Collects only Nickname, Age (1–20), optional Gender, and a Character Avatar—stored exclusively in browser `localStorage` with zero emails, passwords, or ads.
- **Dynamic Age-Adaptive Engine (`data-age-tier`)**:
  - **Ages 1–5 (`early-explorers`)**: Soft Cream/Peach/Pink/Mint theme, extra-large rounded cards, big touch targets, Web Speech API *Read to Me*, gentle Web Audio chimes, and an *Adult-Assisted Tip* callout on every lesson.
  - **Ages 6–10 (`junior-discoverers`)**: Playful Soft Blue/Mint/Lavender theme, companion speech bubbles, bite-sized highlights, and encouraging quizzes.
  - **Ages 11–15 (`knowledge-seekers`)**: Modern pastel Slate/Lavender theme, *How & Why* deeper dives, interactive brain-teaser puzzles, and medium-difficulty quizzes.
  - **Ages 16–20 (`young-scholars`)**: Clean, focused dashboard with analytical deep dives, verified current affairs dates, and challenging multi-concept quizzes.
- **Custom SVG Brand & 10 Animated Character Companions**: `<IntellectaLogo />` plus Nova, Leo, Luna, Milo, Zara, Alex, Coco, Orion, Mia, and Neo with gentle CSS idle animations.
- **All 10 Learning Categories**: World Knowledge, Science & Technology, History & Culture, Sports, English Vocabulary, Current Affairs (with publication/verification dates), Geography, Nature & Animals, Space & Universe, and Amazing Facts—every topic adapts across all 4 age tiers.
- **Gamification & Daily Knowledge Hub**: Topic of the Day, Daily Interesting Fact, Daily GK Challenge, learning streaks, unlockable badges, visual progress dashboard, and optional user-triggered browser reminder permissions.

## Project Structure

```text
src/
├── components/
│   ├── common/       # Logo, Navbar, Footer, AnimatedAvatar, SoundPlayer, ReadAloudButton
│   ├── onboarding/   # WelcomeModal, AvatarSelector
│   ├── learning/     # CategoryCard, TopicReader, WhatDidYouLearn, QuizEngine
│   └── dashboard/    # DailyChallenge, StreakTracker, BadgesModal, AgeThemeWrapper
├── context/          # UserContext.jsx (LocalStorage, streaks, badges, stars, age-tier)
├── data/             # avatars.js, categories.js, lessons.js, quizzes.js, dailyFacts.js
├── pages/            # 9 responsive routes (Home, Explore, Topic, Quiz, Daily, Badges, Progress, Settings, About)
├── styles/           # theme.css (CSS custom properties), animations.css
└── utils/            # audioSynth.js (Web Audio API), speechHelper.js (Web Speech API)
```

## Setup & Run Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Create production build**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```
