# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Development**
```bash
npm run dev        # Start Vite dev server
npm run build      # Compile TypeScript and build for production
npm run preview    # Preview production build
```

## Project Overview

Twitch stream overlay application with multiple customizable scenes (coding, gameplay, starting soon, ending, BRB). Built with Vue 3, TypeScript, Vite, and Tailwind CSS v4.

## Architecture

**Routing & Overlays**
- Vue Router v5 with client-side navigation (web history mode)
- All routes defined in `src/router/index.ts` with lazy-loaded overlay components
- Each overlay in `src/overlays/` is a separate route that renders via `<RouterView />` in `src/App.vue`
- Overlays fetch Twitch channel data via utilities in `src/libs/twitch.ts` (channel name from query params)

**Stack**
- Vue 3 with `<script setup>` composition API
- TypeScript with strict mode enabled
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- No additional dependencies for state management, HTTP, or testing

**Build**
- Vite configuration in `vite.config.ts` uses Vue and Tailwind plugins only
- TypeScript strictly enforced: `noUnusedLocals`, `noUnusedParameters`, `strict: true`
- Production output to `dist/` directory

## Deployment

`vercel.json` is configured with rewrites so Vue Router handles all client-side navigation. Build runs `npm run build` with `dist/` as output directory.

## Development Notes

- No linting tools (TypeScript compiler only)
- No testing framework
- Overlays are styled with Tailwind utilities; custom animations in scoped `<style>` blocks
- Query parameters (e.g., `?channel=username`) trigger data fetching in overlay components
