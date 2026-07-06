# EduLearn Course Platform

An enterprise-grade, high-performance course player built with Next.js 14 App Router, React, and Tailwind CSS.

## Features

- **Server-First Architecture**: Utilizes Next.js Server Components for maximum LCP and SEO performance.
- **True Lazy Loading**: Heavy components (Modals, PDF viewers, Gamification elements) are chunked and loaded strictly on-demand.
- **Design System**: Strictly typed semantic design tokens powered by Tailwind CSS.
- **Feature-Sliced Design (FSD)**: Domain-driven modular architecture (`modules/`) ensuring decoupled business logic.
- **State Management**: Zustand for atomic, performant client-side state.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Architectural Guidelines

- All new pages must default to Server Components.
- Client interactivity must be encapsulated within designated Client Islands (`*Client.tsx`).
- Adhere strictly to the `tailwind.config.ts` semantic tokens. Do not use raw hex codes.
