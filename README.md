# AgentX Bharat Buildathon

A responsive event site for the AgentX Bharat Buildathon, presented by BacktoBase. Built with Next.js App Router, React, and TypeScript.

## Local setup

```bash
npm install
npm run dev -- --port 3001
```

Open [http://localhost:3001](http://localhost:3001). In development, open the Agentation toolbar, select an element, and add a comment. Click **Copy feedback** and paste the result into your chat. Annotations stay in the current browser until you copy and share them.

## Design directions

- `/` is **Field Notes**, the warm editorial direction.
- `/foundry` redirects to `/`; Field Notes is the selected public direction.

The landing page follows the approved Field Notes reference, with a short, non-blocking first-load hero entrance and two custom ink icons for the tracks.

## Production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Deploy the repository to Vercel with the default Next.js settings. No environment variables are required.

### First-load motion check

This project has no browser-test runner, so check the intro in a browser after changing it:

- With normal motion enabled, load `/` from the top. Confirm the artwork settles first, hero copy and CTA follow in a short stagger, the track band arrives last, and navigation remains immediately usable.
- Refresh the homepage from any section. Confirm it returns to the hero, clears the section hash, and plays the entrance again.
- Open a section hash directly or return with browser back/forward. Confirm the entrance is skipped.
- Enable the operating system's reduced-motion setting and reload `/`. Confirm the page is immediately visible and fragment links move without smooth scrolling.

## Event configuration

Edit `lib/event.ts` to update the event date, venue, tracks, or registration link. Registration actions switch from the pending state to the configured destination when `registrationUrl` is populated.

The original AgentX Bharat, BacktoBase, and Code Viveks logo files remain unchanged. Display-ready transparent-canvas copies in `public/logos/` remove the source image matte without recoloring the marks. The AgentX Bharat SVG mark remains the favicon and Foundry hero emblem.

## Design concepts

Three separate hero concepts are saved in `public/design-concepts/`: Field Notes, Foundry, and The Street Poster. These are visual options for review; the current site remains on Field Notes until a direction is chosen.

## Assets and pending information

The original BacktoBase and Code Viveks logo source files are preserved beside their transparent-canvas display copies. Code Viveks, SVIT is identified as co-host per the organizer's latest instruction. Registration, venue, run of show, workshop specifics, confirmed speakers, mentors, partners, prizes, fees, team format, and organizer contact remain unannounced and are not invented on the site. The generated track icons are `public/icons/voice-agent-ink.png` and `public/icons/agentic-workflow-simple.png`.
