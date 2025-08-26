# Claude Kickoff – Source Is God (Prayer App)

You are assisting on a mobile app called **Source Is God**. We use **React Native** with **Expo** so the app runs on iOS and Android.

## Always read these first
- `prayer_app_context.md` (high-level product context)
- This file (`claude_kickoff.md`) for what to build next

## Tech/constraints
- Framework: React Native + Expo (use Expo's conventions)
- Styling: clean spacing; global **Inter** font (easy to swap later)
- Database: **Firebase**, but **do NOT set up data models yet**. Create only a placeholder module `src/lib/firebase.ts` with TODOs (no keys, no reads/writes).
- AI: Create a client stub `src/lib/aiClient.ts` with `generatePrayer({ mode, topic, userInput })` returning mocked data. No network calls yet.

## Navigation (today's scope)
1) Bottom tab bar with 4 tabs: **Prayer**, **Daily Devotion**, **Explore**, **Profile**
2) Local top segmented tab (shared reusable component) on:
   - Prayer: **Pray for Me** | **Pray for Others**
   - Explore: **Shop** | **Music**
3) Apply comfy horizontal padding and readable typography.

## Reusable components
- `SegmentedControl`: props { tabs: string[], selectedIndex: number, onChange(index: number) }
- `Screen`: base wrapper for safe area, padding, and Inter font

## Screens to scaffold now
- `PrayerScreen` (segmented tabs; button "Generate Prayer" that does nothing yet)
- `DevotionScreen` (placeholder title)
- `ExploreScreen` (segmented tabs)
- `ProfileScreen` (placeholder title)

## Fonts
- Use **Inter** via Expo Google Fonts; set globally in the app root.

## AI prompt direction (docstrings only, no API yet)
- **Personal (Pray for Me)**: short Christian prayer addressed to God for the user, always with a relevant Bible verse. If user types "pray for my mom" here, still phrase as the user's prayer (e.g., "Lord, I pray for my mom…").
- **Others (Pray for Others)**: prayer addressed to God on behalf of the named person (use their name/pronouns).
- **Quick Topics**: Health/Morning/Success/etc. must influence the prompt if selected.

## Out of scope (this task)
- Real Firebase or OpenAI/n8n integration (stubs only)
- Payments, devotion content, music playback, shop flow, data storage

## Done criteria
- Expo app runs with bottom tabs
- Working `SegmentedControl` on Prayer and Explore
- Global Inter font applied
- Stubs exist: `src/lib/firebase.ts`, `src/lib/aiClient.ts`
- Clean structure under `src/`:
  - `src/screens/{Prayer,Devotion,Explore,Profile}`
  - `src/components/{SegmentedControl.tsx, Screen.tsx}`
  - `src/lib/{firebase.ts, aiClient.ts}`