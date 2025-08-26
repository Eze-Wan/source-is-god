# Source Is God – Prayer App Context

## Overview
Cross-platform (iOS & Android) prayer app built with **React Native + Firebase**, integrating **AI prayer generation (OpenAI GPT via n8n/Cloud Functions)**, **daily devotions**, **music streaming**, and a **merchandise shop**.  

## Main Navigation
- **Prayer**
  - Tabs: *Pray for Me*, *Pray for Others*
  - Quick prayers (Health, Morning, Success, etc.) + Custom text box
  - AI-generated prayer (always includes Bible verse)
  - Free: 1 prayer/day (self only)
  - Premium: 5–10 prayers/day + Pray for Others
  - Fullscreen prayer display (swipe through recent)
- **Daily Devotion**
  - Shows today's devotion (title, author, scripture, reflection)
  - Free: Today + yesterday only
  - Premium: Full archive + audio narration
  - Like button (count shown)
- **Explore**
  - Tabs: *Shop* (merch, 5% Premium discount) & *Music* (streaming for Premium only)
  - Standard e-commerce flow (product → cart → checkout via Stripe)
  - Music list/playlist with play, like, count
- **Profile**
  - Username, subscription tier, logout
  - Order history, settings (notifications, reminders)
  - Daily devotion reminder toggle

## Subscriptions
- Free: limited prayers (self), devotion access limited, no music, no discount
- Premium: pray for others, more prayers/day, full devotion archive + audio, music unlocked, 5% merch discount

## Tech Stack
- **Frontend:** React Native
- **Backend:** Firebase (Auth, Firestore, Storage, Functions, Messaging, Analytics)
- **AI:** OpenAI GPT via n8n workflow or Cloud Function (system message enforces prayer style + verse inclusion)
- **Payments:** Stripe (subscriptions + merch checkout)
- **Notifications:** Firebase Cloud Messaging (daily devotion reminders)

## Database Schema (Firestore)
- `users`: id, name, email, isPremium, subscription info, notification prefs
- `prayers`: by user → { text, forType (self/other), targetName, topic, verse, createdAt }
- `devotions`: { date, title, author, verses, content, audioUrl, likeCount }
- `tracks`: { title, artist, fileUrl, likes, albumArtUrl }
- `products`: { name, desc, price, imageUrl, stock, likes }
- `orders`: { userId, items[], total, discountApplied, status, createdAt }

## Notes
- Keep components reusable (segmented tab control, prayer card, list items).
- Flexible architecture: easily swap AI backend (n8n → Cloud Functions → other).
- Follow platform rules (Apple IAP vs Stripe for subs).