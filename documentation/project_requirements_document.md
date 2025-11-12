# Project Requirements Document (PRD)

## 1. Project Overview

This project, **react-supabase-notification-export**, is a modern React + TypeScript starter template that integrates seamlessly with Supabase for a full-stack web application experience. It provides a curated set of UI components, declarative data fetching, form management, and animations out of the box—so developers can focus on building features rather than wiring up basic infrastructure. Its primary goal is to deliver a polished, maintainable foundation that accelerates development of Supabase-backed apps.

On top of the starter kit, we are adding an **Email-Notification Trigger Export** feature. Administrators will be able to click a button in the React dashboard to generate and download an Excel spreadsheet (`.xlsx`) containing all notification trigger configurations stored in the Supabase database. This solves the common problem of manually exporting or inspecting trigger data and ensures your team can quickly audit or share configurations in a familiar format.

**Key Objectives / Success Criteria:**
- Developers can clone the repo and have a working full-stack app with authentication, UI components, and data fetching in minutes.
- Admin users can securely export notification triggers as a multi-sheet Excel file in under 2 seconds for typical data sizes.
- The codebase remains fully type-safe, modular, and easy to extend for future features.

## 2. In-Scope vs. Out-of-Scope

**In-Scope (Version 1.0):**
- React/TypeScript starter with Vite, Shadcn/ui, Tailwind CSS, TanStack Query, React Hook Form + Zod, Framer Motion, and Dark Mode support.
- Supabase integration for Auth, Database (PostgreSQL), and Edge Functions (Deno).
- `exportNotifications` Edge Function:
  - GET endpoint secured to admin users.
  - Queries the `trigger-config` table.
  - Generates a multi-sheet Excel workbook (`Patients`, `PMO`, `Nurse`, etc.) using SheetJS.
  - Returns the file with correct `Content-Disposition` for download.
- UI button (`Export Triggers`) on an admin dashboard page that triggers the direct download.
- Basic error handling and user feedback (e.g., toast on failure).
- Documentation for setup, configuration, and running locally with Supabase CLI.

**Out-of-Scope (Phase 2+):**
- Asynchronous job queue for very large exports (e.g., background processing + polling).
- Dynamic export configuration stored in the database.
- Multiple export formats (CSV, PDF).
- Storybook integration.
- Mobile-specific UI refinements beyond responsive tailwind utilities.

## 3. User Flow

An authenticated admin user opens the application and logs in with their email/password. Upon successful login, they land on the Dashboard screen, which displays key metrics and a navigation sidebar. One of the sidebar items is **Notification Triggers**. Clicking it navigates to a page listing all trigger configurations fetched via TanStack Query.

On the Notification Triggers page, the admin sees a button labeled **"Export Triggers"** at the top. When they click this button, the browser issues a GET request to `/functions/v1/export-notifications`. The Edge Function validates the session, verifies the admin role, queries the `trigger-config` table, builds an Excel file with multiple sheets, and streams it back. The browser then prompts the user to download `notification_triggers.xlsx`. If anything goes wrong (e.g., network error, permission denied), the UI shows a clear error toast.

## 4. Core Features

- **Authentication & Authorization**  
  Secure sign-up/sign-in using Supabase Auth. Role check inside the export function ensures only admins can trigger an export.

- **UI Component Library**  
  Pre-built, accessible components (Button, Input, Card, Modal) from Shadcn/ui with Tailwind styling.

- **Declarative Data Fetching**  
  TanStack Query for fetching, caching, and re-fetching `trigger-config` data on the frontend.

- **Form Management & Validation**  
  React Hook Form + Zod for any forms (e.g., adding/editing triggers) with type-safe schemas.

- **Animations**  
  Framer Motion for smooth transitions in modals, list items, and page changes.

- **Dark Mode**  
  `next-themes` integration for light/dark theme toggling.

- **Supabase Edge Function**  
  `exportNotifications` in `supabase/functions/exportNotifications/index.ts`:
  • Initializes Supabase client.  
  • Authenticates user and checks role.  
  • Queries `trigger-config` table.  
  • Uses SheetJS (`xlsx`) to build a multi-sheet workbook.  
  • Sends back the file with `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` and `Content-Disposition: attachment; filename="notification_triggers.xlsx"`.

- **Error Handling & Feedback**  
  Graceful error messages in the frontend and proper HTTP status codes (401, 403, 500) from the Edge Function.

- **Local Development & Migrations**  
  Supabase CLI setup instructions, `supabase functions serve` for local testing, and SQL migrations for `trigger-config`.

## 5. Tech Stack & Tools

**Frontend:**
- React (v18+) with TypeScript
- Vite (fast build & dev server)
- Shadcn/ui (built on Radix UI) + Tailwind CSS
- TanStack Query (server state)
- React Hook Form + Zod (forms & validation)
- Framer Motion (animations)
- next-themes (dark mode)

**Backend / BaaS:**
- Supabase:
  • Auth (email/password + JWT sessions)
  • Database (PostgreSQL)
  • Edge Functions (Deno runtime)
  • Storage (for potential future enhancements)

**Edge Function Dependencies:**
- SheetJS (`xlsx`) via ESM import in Deno (`import { write } from 'https://esm.sh/xlsx';`)
- Supabase JS Client for Deno

**Developer Tooling:**
- VS Code with TypeScript, ESLint, Prettier
- Supabase CLI for local emulation and migrations
- Git for version control

## 6. Non-Functional Requirements

- **Performance:**  
  • Frontend initial load ≤ 300 ms on 3G simulated network.  
  • Edge Function response time ≤ 2 s for up to 5,000 trigger records.

- **Security:**  
  • All endpoints served over HTTPS.  
  • Export function verifies JWT session and enforces admin role.  
  • Database credentials stored in environment variables.

- **Scalability:**  
  • Code must remain modular to support future async jobs.  
  • Database schema designed to handle thousands of trigger entries.

- **Usability & Accessibility:**  
  • WCAG 2.1 AA compliance for key pages (color contrast, keyboard nav).  
  • Responsive design for desktop and tablet.

- **Maintainability:**  
  • 100% TypeScript coverage.  
  • ESLint + Prettier linting/pre-commit hooks.

## 7. Constraints & Assumptions

- A Supabase project with Auth and Database is already created, and environment variables (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) are available.
- The database contains a `trigger-config` table with columns `id`, `trigger`, `subject`, `timing`, `role` (Patients, PMO, Nurse, etc.).
- Admin role is determined by a column in the `users` table or a custom claim in the JWT.
- Supabase Edge Functions have a 60-second execution time limit and limited memory—exports must stay within these bounds.
- Developers have Node.js, Deno (via Supabase CLI), and VS Code installed.

## 8. Known Issues & Potential Pitfalls

- **Large Dataset Timeouts:** Exports with >20,000 rows may approach the 60 s Deno limit. Mitigation: paginate queries or migrate to an async job queue in Phase 2.
- **SheetJS ESM Compatibility:** Ensure the correct import URL for Deno. Use `import_map.json` to pin versions.
- **CORS & Authentication:** Direct browser GET requests to Edge Functions require proper CORS headers and valid JWT in cookies or `Authorization` header.
- **Edge Function Cold Start:** First invocation may be slower. Mitigation: warmup pings or a small keep-alive ping job.
- **Permission Drift:** Ensure role checks remain in sync with your Auth setup. Add automated tests for export endpoint permission.

---

This PRD fully describes the scope, flows, features, and technical environment for building and extending the **react-supabase-notification-export** project. With these clear guidelines, an AI or engineering team can proceed to generate detailed technical documents (Tech Stack, Frontend Guidelines, Backend Structure, etc.) without ambiguity.