# Copilot Instructions for AI Coding Agents

## Project Overview

- This is a Progressive Web App (PWA) built with React, TypeScript, Vite, and Capacitor for cross-platform (web + Android) deployment.
- The main app logic is in `src/`, with UI in `components/`, hooks in `hooks/`, and platform logic in `lib/`.
- Android native code and build scripts are under `android/`.

## Architecture & Data Flow

- App entry: `src/main.tsx` bootstraps the React app, loading `App.tsx`.
- UI is composed of modular components in `src/components/` (e.g., `Gallery.tsx`, `PhotoCard.tsx`).
- State and side effects are managed via custom hooks in `src/hooks/` (e.g., `usePhotos.ts`, `useToast.ts`).
- Device features (camera, filesystem) are abstracted in `src/lib/` (see `camera.ts`, `filesystem.ts`).
- Types are centralized in `src/types/`.

## Developer Workflows

- **Install dependencies:** `pnpm install`
- **Start dev server:** `pnpm dev`
- **Build for production:** `pnpm build`
- **Preview production build:** `pnpm preview`
- **Android build:** Use Android Studio or run Gradle scripts in `android/` (see `android/build.gradle`).
- **Capacitor sync:** `pnpm cap sync android` (syncs web assets to native project)

## Project-Specific Patterns

- Use TypeScript for all source files; type definitions go in `src/types/`.
- UI logic is separated into presentational components and hooks for state/effects.
- Device APIs are accessed only via `src/lib/` wrappers, not directly in components.
- Toasts and dialogs are managed via hooks (`useToast.ts`, `ConfirmDialog.tsx`).
- Tailwind CSS is used for styling (see `tailwind.config.js`).

## Integration Points

- Capacitor bridges web and native code; configuration in `capacitor.config.ts`.
- Android-specific code and resources are in `android/app/`.
- Vite is used for bundling; config in `vite.config.ts`.

## Conventions

- Prefer functional React components and hooks.
- Keep business logic out of UI components; use hooks and `lib/` for logic.
- Use `pnpm` for all Node.js package management.
- Keep all platform-specific logic isolated in `lib/` or `android/`.

## Key Files & Directories

- `src/App.tsx`, `src/main.tsx`: App entry and root component
- `src/components/`: UI building blocks
- `src/hooks/`: State and effect management
- `src/lib/`: Device/native API wrappers
- `android/`: Native Android project
- `capacitor.config.ts`: Capacitor project config
- `vite.config.ts`: Vite build config

---

For any unclear or incomplete sections, please provide feedback to improve these instructions.
