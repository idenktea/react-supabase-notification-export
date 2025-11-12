# Backend Structure Document

## 1. Backend Architecture

Overview:
- We follow a classic client-server model: a React frontend communicates with a Supabase backend.
- Supabase acts as a Backend-as-a-Service (BaaS), handling database, authentication, real-time subscriptions, storage, and serverless functions.
- We use Supabase Edge Functions (running on Deno) to host custom server-side logic, such as the `exportNotifications` endpoint.

Key design patterns & frameworks:
- **Serverless Backend-for-Frontend (BFF)**: A dedicated Edge Function (`exportNotifications`) processes notification triggers, generates an Excel file, and returns it directly to the client.
- **Component-driven UI** on the frontend, keeping server and client responsibilities clearly separated.
- **Type-Safe Full-Stack**: TypeScript is used both in React and in Deno, ensuring consistent data contracts.

Scalability, maintainability & performance:
- Supabase auto-scales the PostgreSQL database and Edge Functions.
- Stateless, serverless functions mean no dedicated servers to manage or autoscale manually.
- Separation of concerns (database, auth, business logic, UI) makes it easy to maintain and extend.

## 2. Database Management

Database technology:
- **Type**: Relational (SQL).
- **System**: PostgreSQL, managed by Supabase.

Data structure & access:
- Data is organized into tables (e.g., `trigger_config`) with rows and columns.
- Supabase client libraries or RESTful endpoints (PostgREST) allow secure CRUD operations.
- We leverage Row-Level Security (RLS) policies in PostgreSQL to ensure that only authorized users can read or modify data.

Data management practices:
- **Migrations**: Database schema changes are versioned and applied via Supabase migrations.
- **Backups**: Supabase provides automated daily backups and point-in-time recovery.
- **Role-Based Access**: Users authenticate via Supabase Auth; roles (e.g., `admin`) determine database privileges.

## 3. Database Schema

Human-readable overview:
- **Table: trigger_config**
  - Stores definitions of notification triggers.
  - Columns:
    - `id`: Unique identifier (UUID).
    - `trigger_name`: Text label for the trigger.
    - `subject`: Email subject line.
    - `timing`: When to send (e.g., `on_create`, `daily`).
    - `created_at`: Timestamp of record creation.
    - `updated_at`: Timestamp of last update.

If using SQL (PostgreSQL) you can define it like this:
```sql
CREATE TABLE public.trigger_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trigger_name TEXT NOT NULL,
  subject TEXT NOT NULL,
  timing TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

(Optional) For asynchronous export jobs, you might have:
- **Table: export_jobs**
  - `job_id` (UUID)
  - `user_id` (UUID)
  - `status` (e.g., `pending`, `completed`, `failed`)
  - `file_path` (Text URL to Supabase Storage)
  - `created_at`, `updated_at` timestamps.

## 4. API Design and Endpoints

Approach:
- We use RESTful endpoints provided by Supabase (PostgREST) for standard CRUD operations.
- Custom business logic is exposed via a dedicated Edge Function endpoint.

Key endpoint:
- **GET /functions/v1/export-notifications**
  - Purpose: Generate an Excel file containing all notification triggers.
  - Request: No body needed; user credentials must be sent (via cookie or Authorization header) to verify identity.
  - Response: Binary stream of an `.xlsx` file, with headers:
    - `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`
    - `Content-Disposition: attachment; filename="notification_triggers.xlsx"`

Internal flow:
1. Verify user session and `admin` role.
2. Query `trigger_config` table.
3. Build a workbook with multiple sheets (e.g., grouped by `timing` or category) using SheetJS.
4. Return the file stream to the client.

Supabase auto-generates other RESTful endpoints for tables (e.g., `GET /rest/v1/trigger_config`) if you need them.

## 5. Hosting Solutions

Primary hosting platform:
- **Supabase**
  - Managed PostgreSQL clusters.
  - Global edge network for Edge Functions (Deno runtime).
  - Built-in storage for file uploads and exports.

Benefits:
- **Reliability**: Supabase offers SLAs, automatic failover, and backups.
- **Scalability**: Database scales vertically; Edge Functions scale horizontally on demand.
- **Cost-effectiveness**: Pay-as-you-go pricing for database storage and function invocation.

## 6. Infrastructure Components

Key components:
- **Edge Functions**: Lightweight, serverless compute at the edge.
- **Load Balancer & API Gateway**: Managed by Supabase; routes requests to the correct PostgREST endpoints or Edge Functions.
- **Caching**: Supabase automatically caches frequently accessed metadata; client-side caching uses TanStack Query.
- **Content Delivery Network (CDN)**: Static assets (if hosted via Supabase Storage) can be served through a global CDN.
- **Storage**: Supabase Storage for saving large exports or media assets.

How they work together:
- Clients request data or trigger actions.
- The API Gateway authenticates and routes the request.
- Edge Functions perform heavy tasks (Excel generation).
- Database and storage respond with data or files.
- CDN accelerates delivery of static files to end users.

## 7. Security Measures

Authentication & authorization:
- **Supabase Auth**: Handles sign-up, login, password reset, and OAuth flows.
- **JWT Tokens**: Secured, signed tokens used in API calls.
- **Row-Level Security (RLS)**: Enforced in PostgreSQL to limit data access per user role.
- **Role Checks in Edge Functions**: Verify the user has an `admin` role before exporting.

Data encryption:
- **In transit**: TLS/HTTPS on all endpoints.
- **At rest**: Database and storage are encrypted by the cloud provider.

Additional practices:
- **CORS policy**: Restricts which domains can call the APIs.
- **Dependency auditing**: Regularly check Deno and NPM dependencies for vulnerabilities.
- **Error handling**: Preferrable JSON error responses with sanitized messages.

## 8. Monitoring and Maintenance

Monitoring:
- **Supabase Dashboard**: Real-time metrics for database performance, function invocations, and errors.
- **Logs**: Edge Function logs are viewable in the Supabase UI or via the CLI.
- **Alerts**: Configure email or Slack alerts for error rates or high latency.

Maintenance strategies:
- **Automated Migrations**: Use Supabase CLI to apply database schema updates across environments.
- **CI/CD Pipelines**: Integrate GitHub Actions or GitLab CI to lint, test, and deploy Edge Functions.
- **Scheduled Backups & Restores**: Rely on Supabase’s built-in backup schedules.
- **Dependency Updates**: Periodically update TypeScript, Deno, and SheetJS libraries.

## 9. Conclusion and Overall Backend Summary

In this setup, Supabase serves as a unified backend platform, providing database, authentication, storage, and serverless compute in a single package. Our architecture:
- Leverages a serverless BFF pattern for specialized data export functionality.
- Uses a managed PostgreSQL database with row-level security and migrations for reliable data management.
- Hosts custom logic on Deno-based Edge Functions, ensuring global performance and minimal latency.

This design aligns with the project’s goal of delivering a simple yet powerful export feature while maintaining scalability, security, and ease of maintenance. The clear separation of concerns and end-to-end type safety guarantee that the backend remains robust and extensible as the application grows.