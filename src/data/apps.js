import appImg1 from '../assets/demo-app (1).webp'
import appImg2 from '../assets/demo-app (2).webp'
import appImg3 from '../assets/demo-app (3).webp'
import appImg4 from '../assets/demo-app (4).webp'
import appImg5 from '../assets/demo-app (5).webp'
import appImg6 from '../assets/demo-app (6).webp'

const images = [appImg1, appImg2, appImg3, appImg4, appImg5, appImg6]

function makeRatings([c1, c2, c3, c4, c5]) {
  return [
    { name: '1 star', count: c1 },
    { name: '2 star', count: c2 },
    { name: '3 star', count: c3 },
    { name: '4 star', count: c4 },
    { name: '5 star', count: c5 },
  ]
}

function pick(arr, i) {
  return arr[i % arr.length]
}

function sumRatings(ratings) {
  return ratings.reduce((acc, r) => acc + r.count, 0)
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

function makeApp(i, seedTitle, seedCompany, seedDesc) {
  const id = i + 1
  const img = pick(images, i)

  // Deterministic (no Math.random) so builds are stable.
  const size = 18 + ((i * 7) % 92) // 18..109
  const downloads = 60_000 + ((i * 97_531) % 29_500_000) // up to ~29.5M

  // Rating buckets: keep 4-5 stars heavier.
  const base = 80 + ((i * 13) % 260)
  const c1 = clamp(Math.floor(base * 0.05), 2, 500)
  const c2 = clamp(Math.floor(base * 0.07), 3, 700)
  const c3 = clamp(Math.floor(base * 0.16), 10, 1600)
  const c4 = clamp(Math.floor(base * 0.28) + (i % 40), 20, 2800)
  const c5 = clamp(Math.floor(base * 0.44) + ((i * 3) % 80), 30, 5200)

  const ratings = makeRatings([c1, c2, c3, c4, c5])
  const reviews = sumRatings(ratings)

  // Weighted average rating (1..5), then clamp into 3.5..4.9 for nicer UI.
  const weighted =
    (1 * c1 + 2 * c2 + 3 * c3 + 4 * c4 + 5 * c5) / Math.max(1, reviews)
  const ratingAvg = Number(clamp(weighted, 3.5, 4.9).toFixed(1))

  const suffix = id < 10 ? `0${id}` : `${id}`
  return {
    id,
    image: img,
    title: `${seedTitle} ${suffix}`,
    companyName: seedCompany,
    description: seedDesc,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  }
}

const seeds = [
  [
    'SwiftTasks',
    'Milestone Labs',
    'A lightweight productivity app to plan your day, track tasks, and stay focused with smart reminders and quick lists.',
  ],
  [
    'FocusFlow',
    'Northstar Studio',
    'Pomodoro timers, focus sessions, and habit streaks in one place. Built for deep work with clean analytics.',
  ],
  [
    'PixelTune',
    'Aurora Apps',
    'Edit photos fast with curated filters, AI enhancements, and export presets for social platforms.',
  ],
  [
    'StudySprint',
    'CampusWare',
    'Flashcards, quizzes, and spaced repetition to help you learn faster. Includes study plans and progress stats.',
  ],
  [
    'FitPulse',
    'Kinetic Co.',
    'Track workouts, calories, and steps with simple goals. Syncs with wearable devices and supports custom routines.',
  ],
  [
    'NoteNest',
    'Featherlight',
    'A minimal note-taking app with folders, tags, and fast search. Keep notes offline and sync when online.',
  ],
  [
    'WeatherWise',
    'SkyPoint',
    'Accurate forecasts with hourly breakdowns, radar, and severe weather alerts tailored to your locations.',
  ],
  [
    'RecipeRover',
    'PantryWorks',
    'Discover recipes based on what you have at home. Create shopping lists and save favorites with one tap.',
  ],
  [
    'LinguaLift',
    'Polyglot Inc.',
    'Daily language practice with short lessons, pronunciation feedback, and offline downloads for commuting.',
  ],
  [
    'BudgetBuddy',
    'Ledgerly',
    'Track expenses, set budgets, and visualize spending trends. Export reports and keep your money goals on track.',
  ],
  [
    'SleepSonic',
    'Calm Night',
    'White noise, bedtime stories, and sleep timers to help you fall asleep faster and build healthier sleep habits.',
  ],
  [
    'TrailMapper',
    'Outdoor Atlas',
    'Find hiking trails near you with offline maps, elevation profiles, and downloadable route guides.',
  ],
]

// 120 apps (100+), each matching the required structure.
export const appsData = Array.from({ length: 120 }, (_, i) => {
  const [t, c, d] = pick(seeds, i)
  return makeApp(i, t, c, d)
})

