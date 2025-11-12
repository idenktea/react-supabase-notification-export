# Tech Stack Document

This document explains, in everyday language, the technology choices made for the *react-supabase-notification-export* project. It will help non-technical readers understand why each tool was chosen and how it contributes to a fast, reliable, and easy-to-use web application.

## 1. Frontend Technologies

We built the user interface with modern, popular tools that make pages interactive, maintainable, and pleasant to look at:

- **React with TypeScript**
  - React is a library for building web pages by composing small, reusable pieces called "components."  
  - TypeScript adds checks to your code to catch errors early and provides helpful hints while coding.

- **Vite**
  - A development server and build tool that starts instantly and rebuilds your code very quickly.

- **Shadcn/ui (based on Radix UI)**
  - A collection of ready-made, accessible UI components (buttons, cards, inputs) that you can customize.

- **Tailwind CSS**
  - A utility-first styling approach where you apply small, single-purpose classes (like `p-4`, `text-center`) directly in your HTML or JSX.
  - Keeps styles consistent and easy to change across the entire app.

- **TanStack Query**
  - Manages data fetching and caching for you.  
  - Automatically handles loading states, errors, retries, and keeps your interface up to date.

- **React Hook Form + Zod**
  - React Hook Form is a lightweight library for building forms.  
  - Zod lets you define data rules (for example, "this field must be an email address") in a clear, reusable way.
  - Together, they provide fast form interactions and real-time validation messages.

- **Framer Motion**
  - Makes it easy to add smooth, physics-based animations (like fading, sliding, and pop-ups) without writing a lot of code.

- **next-themes**
  - Adds out-of-the-box support for light and dark modes.  
  - Lets users switch themes seamlessly, and remembers their preference.

- **Aliased Imports (`@/`)**
  - Shortens long file paths to simple references like `@/components/Button` instead of `../../components/Button`.
  - Improves readability and refactoring.

Together, these tools allow us to create a fast, polished, and maintainable frontend experience.

## 2. Backend Technologies

All backend features are provided by **Supabase**, a "Backend-as-a-Service" platform with built-in support for database, authentication, real-time updates, and serverless logic:

- **PostgreSQL Database**
  - Stores all data, including the `trigger-config` table used for notification exports.

- **Supabase Authentication**  
  - Manages user accounts, email/password sign-in, and access controls (e.g., checking if a user is an admin).

- **Supabase Edge Functions (Deno runtime)**
  - Serverless functions that run on Supabase’s infrastructure.  
  - We use a function named `exportNotifications` to:
    1. Read notification settings from the database.  
    2. Build an Excel file (using the open-source SheetJS `xlsx` library).  
    3. Return it to the browser with the right download headers.

- **TypeScript (in Edge Functions)**
  - Ensures the same type safety and clarity on the backend as on the frontend.

- **SheetJS (`xlsx` library)**
  - Generates multi-sheet `.xlsx` files on the fly inside the Edge Function.

These components work together so that the heavy lifting—querying data and creating files—happens on the server, while keeping the React app simple and fast.

## 3. Infrastructure and Deployment

To keep the project reliable, version-controlled, and easy to update, we use:

- **Git + GitHub**  
  - All code is stored in a Git repository.  
  - GitHub provides collaboration, issue tracking, and code reviews.

- **GitHub Actions (CI/CD)**
  - Automatically runs checks (like code formatting and tests) on every pull request.  
  - Builds and deploys the frontend and backend changes when code is merged to the main branch.

- **Frontend Hosting (Vercel or Netlify)**
  - Both services work seamlessly with Vite apps.  
  - Provide automatic HTTPS, global CDN, and instant rollbacks.

- **Supabase Platform**
  - Hosts your database, auth, storage, and Edge Functions without managing servers.

- **Supabase CLI & Migrations**
  - Lets developers run the database locally, test Edge Functions, and apply version-controlled schema changes.

- **Environment Variables**
  - Securely store secrets (like database URLs and API keys) so they never appear in the code.

This setup ensures your code flows smoothly from a developer’s laptop to a live, secure, and scalable web application.

## 4. Third-Party Integrations

- **Supabase**  
  - Our main backend service, offering multiple features in one package.

- **SheetJS (`xlsx`)**  
  - Creates Excel files server-side without installing a full Office suite.

- **Shadcn/ui & Radix UI**  
  - Pre-built component libraries that ensure accessibility and a consistent look.

- **Deno Third-Party Modules (via `import_map.json`)**  
  - Imports like `https://deno.land/x/sheetjs/xlsx.mjs` are managed centrally for clear versioning.

These integrations save development time and bring powerful capabilities to the application without reinventing the wheel.

## 5. Security and Performance Considerations

Security Measures:
- **Authentication & Authorization**  
  - Protect the `exportNotifications` function by checking user sessions and roles before running exports.

- **HTTPS Everywhere**  
  - Both the frontend and Supabase endpoints use secure, encrypted connections by default.

- **Environment Variables**  
  - Keys and secrets never live in source code.

- **Input Validation**  
  - All data read from or written to the database goes through Zod schemas to prevent unexpected values.

Performance Optimizations:
- **Vite Build Optimizations**  
  - Tree-shaking and code splitting produce small bundles.

- **Caching with TanStack Query**  
  - Reduces network requests by reusing previously fetched data whenever possible.

- **Serverless Processing**  
  - Heavy file generation and database queries run on the server, keeping the browser responsive.

- **Lazy Imports**  
  - Large libraries (like `xlsx`) load only when needed by the Edge Function.

These practices ensure data stays safe and the app remains snappy.

## 6. Conclusion and Overall Tech Stack Summary

By combining a **React + TypeScript** frontend with **Supabase** for backend services and **Edge Functions** for custom logic, this project achieves:

- Rapid development of a polished, component-driven UI.
- End-to-end type safety and consistency.
- Serverless, scalable data processing (Excel export) without extra servers.
- Easy collaboration, testing, and deployment via GitHub and modern CI/CD tools.

Unique Strengths:
- **Component-Driven UI**: Pre-built, accessible components speed up design and maintenance.
- **Serverless BFF Pattern**: The `exportNotifications` Edge Function cleanly separates export logic from the UI.
- **Unified TypeScript Ecosystem**: Reduces runtime errors and improves developer productivity.
- **Modern Toolchain**: Vite, TanStack Query, React Hook Form, and Framer Motion make both coding and the user experience delightful.

This tech stack aligns perfectly with the goal of providing a developer-friendly starter template for building full-stack web apps powered by Supabase, including the custom email-notification export feature.