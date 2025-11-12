# Frontend Guideline Document

This document explains how our React-based frontend is built and why we made certain choices. It’s written in everyday language, so anyone—technical or not—can understand how the pieces fit together.

## 1. Frontend Architecture

**What we use:**
- **React (with TypeScript)**: Our UI framework, giving us components and type safety.
- **Vite**: A fast build tool and dev server.
- **Shadcn/ui (Radix UI primitives)**: A set of accessible, pre-built components.
- **Tailwind CSS**: A utility-first styling approach.
- **TanStack Query**: For server state (data fetching, caching).
- **React Hook Form + Zod**: For forms and validation.
- **Framer Motion**: For smooth animations.
- **next-themes**: Simple light/dark theme toggling.

**How it works together:**
- We split the app into small, reusable React components. Vite bundles and optimizes them, trimming out unused code.
- Shadcn/ui gives us a solid starting point for buttons, inputs, cards—everything built with accessibility in mind.
- Tailwind CSS keeps styling consistent and easy to change without writing long CSS files.
- TanStack Query handles talking to Supabase or any API so UI components stay in sync without extra boilerplate.

**Scalability & Maintainability:**
- Component-based structure means new features get their own folder and files, avoiding one giant code file.
- TypeScript everywhere catches mistakes at build time.
- Utility-first Tailwind means style changes rarely require hunting through CSS files.

## 2. Design Principles

1. **Usability**: Controls behave as users expect. Buttons look clickable, forms give instant feedback.
2. **Accessibility (a11y)**: All components follow WAI-ARIA guidelines. Keyboard navigation and screen-reader labels come built-in via Radix.
3. **Responsiveness**: Layouts adapt from mobile to desktop using Tailwind’s responsive utilities (e.g., `sm:`, `md:` breakpoints).
4. **Consistency**: A shared color palette and font keep the app feeling like a single, polished product.
5. **Performance**: We avoid heavy libraries when possible and use lazy loading for components and images.

**Applying these principles:**
- Every button, form, and modal comes from our shared `src/components/ui` folder.
- We test key screens at multiple viewport sizes (mobile, tablet, desktop).
- Color contrast checks and keyboard-only navigation are part of our QA checklist.

## 3. Styling and Theming

### Styling Approach
- **Tailwind CSS**: Utility classes in markup (e.g., `bg-primary text-white p-4 rounded`) instead of separate CSS files.
- No BEM or SMACSS—Tailwind’s naming keeps styles co-located and clear.

### Theming
- **next-themes** toggles light and dark mode by switching a CSS class on the `<html>` element.
- Our Tailwind config defines light and dark variants for colors.

### Visual Style
- **Style**: Modern flat design with clean edges and subtle shadows for depth.

### Color Palette
- Primary: #3B82F6 (blue-500)
- Primary Light: #60A5FA (blue-400)
- Primary Dark: #1E40AF (blue-800)
- Secondary: #10B981 (green-500)
- Accent: #FBBF24 (yellow-400)
- Danger: #EF4444 (red-500)
- Neutrals:
  • White: #F9FAFB
  • Gray-200: #E5E7EB
  • Gray-500: #6B7280
  • Gray-700: #374151
  • Gray-900: #111827

### Fonts
- **Inter** (sans-serif) for headings and body text.
- Fallback: system sans fonts.

## 4. Component Structure

**Folder layout (frontend):**
```
src/
  components/
    ui/        ← shared UI pieces (Button, Input, Card)
    featureX/  ← feature-specific components
  hooks/       ← custom React hooks
  lib/         ← utilities (e.g., classNames helper)
  App.tsx      ← root component
  main.tsx     ← entry point
```

**Why component-based?**
- Reuse: Write a component once, use it everywhere.
- Clarity: Each file has a single purpose.
- Easy updates: Tweak one place, changes ripple through the app.

## 5. State Management

### Server State
- **TanStack Query** for fetching, caching, and syncing data from Supabase or any API.
- Queries and mutations live in `src/hooks` or `src/lib/api` for reuse.

### Form State
- **React Hook Form** handles input state, minimizing re-renders.
- **Zod** schemas ensure data validity at compile time and runtime.

### Local UI State
- Simple UI flags (e.g., `isOpen` for a modal) use React’s `useState` or Context API.
- **Theme State** managed by `next-themes`.

## 6. Routing and Navigation

This starter is routing-agnostic. You can:
- Use plain `<a href="…">` links for serverless functions or static pages.
- **Add React Router v6** for a full client-side routing setup:
  • Define routes in a `Routes` component.
  • Use `<Link>` and `<Outlet>` for nested layouts.

Example (React Router):
```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

<BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</BrowserRouter>
```

## 7. Performance Optimization

- **Lazy Loading**: Split large components with `React.lazy` and `Suspense`.
- **Code Splitting**: Vite auto-splits code by route or dynamic import.
- **Tree Shaking**: Vite + ES modules remove unused code.
- **Asset Optimization**: Images and fonts are compressed or in modern formats (WebP).
- **Tailwind Purge**: Unused CSS classes are stripped in production builds.
- **TanStack Query Caching**: Avoids unnecessary network requests.

## 8. Testing and Quality Assurance

### Unit & Integration Tests
- **Vitest** (built on Vite) for running tests.
- **@testing-library/react** for component testing (focus on user interactions).
- Organize tests alongside components:
  ```
src/components/ui/Button.tsx
src/components/ui/Button.test.tsx
```

### End-to-End (E2E) Tests
- **Cypress** or **Playwright** for full-flow tests (e.g., login, form submission).

### Storybook (Optional)
- Integrate **Storybook** to document and play with UI components in isolation.

### Code Quality Tools
- **ESLint** with TypeScript rules.
- **Prettier** for consistent formatting.
- **Commit Hooks** (Husky) to run lint/tests before commits.

## 9. Conclusion and Overall Frontend Summary

We’ve built a modern, scalable frontend using React and Vite, backed by a powerful component library (Shadcn/ui) and utility styling (Tailwind CSS). Key highlights:
- **Component-Driven**: isolating UI pieces for reuse and clarity.
- **Type Safety**: TypeScript from UI to serverless functions.
- **Performance**: Code splitting, caching, and lean builds.
- **Accessibility & Responsiveness**: baked into every component.
- **Testing**: automated checks at every level.

By following these guidelines, developers can quickly onboard, build new features, and maintain a clean, high-quality codebase. This setup not only accelerates initial development but also ensures long-term maintainability and a delightful user experience.