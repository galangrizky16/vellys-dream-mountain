# CLAUDE.md

## Project Identity

Project name: **Velly's Dream Mountain**

This is a personal, sweet, cute, and meaningful website inspired by someone with the nickname **Velly**.

The website should feel like a soft journey up a mountain, where every section represents her personality, small happiness, dreams, and motivation.

The website language should be **Indonesian**.

## Main Goal

Build a single-page personal website that feels:
- Soft
- Warm
- Cute
- Pink pastel
- Cheerful
- Respectful
- Motivational
- Not too cringe
- Mobile-friendly

The emotional direction is not overly romantic. It should feel thoughtful, gentle, and supportive.

## Important Privacy Rules

This project is inspired by real personal information.

Do not display sensitive personal data by default.

Avoid showing:
- Full real name
- Complete birth date
- Private photos
- Overly personal details
- Anything that feels invasive

Use these safer public-facing references:
- "Velly"
- "seseorang yang ceria"
- "mimpi besarnya"
- "perjalanan menuju puncak"
- "selalu jadi orang baik"

If real photos are used later, ask first and treat them as private assets.

## Tech Stack

Use:
- Next.js App Router
- TypeScript
- Tailwind CSS v4
- React components
- Motion for animations
- Lucide React for icons
- npm as package manager

Important:
- This project uses the root `app/` directory, not `src/app/`.
- Tailwind CSS v4 is installed manually.
- Use `@import "tailwindcss";` in `app/globals.css`.
- PostCSS is configured with `@tailwindcss/postcss`.

## Current Project Structure

Use this structure:

```txt
app/
  page.tsx
  layout.tsx
  globals.css
  page.module.css

components/
  HeroSection.tsx
  ProfileCards.tsx
  SmileButton.tsx
  DreamMountain.tsx
  MessageForVelly.tsx
  MemeGallery.tsx
  FinalQuote.tsx

data/
  velly.ts