# Security Guidelines for `react-supabase-notification-export`

This document provides security best practices and recommendations tailored to the `react-supabase-notification-export` codebase, ensuring robust protection across frontend, backend (Supabase Edge Functions), and infrastructure layers.

---

## 1. Authentication & Access Control

• Enforce user authentication on all UI routes and API endpoints. Use Supabase Auth to require valid sessions before showing the Export button or processing requests.

• Implement Role-Based Access Control (RBAC):
  - Define an **`admin`** role (or equivalent) in Supabase. Store user roles in a custom claim or separate table.
  - In the `exportNotifications` Edge Function, verify the user’s JWT and check for the `admin` role before querying or exporting data.

• Secure Session Management:
  - Ensure Supabase JWT tokens have appropriate expiration (`exp`) and leverage refresh tokens securely.
  - On the frontend, store tokens only in secure, HttpOnly cookies (avoid localStorage/sessionStorage for auth tokens).
  - Enable Supabase session timeouts and provide a logout mechanism that revokes tokens.

• Protect Against Brute-Force and Credential Stuffing:
  - Rate-limit login and token-issuance endpoints.
  - Use Supabase’s built-in mechanisms or a reverse-proxy WAF to throttle repeated failed authentications.

---

## 2. Input Handling & Processing

• Validate All External Inputs:
  - Even though the export function uses a simple `GET` with no query parameters, future extensions (e.g., filtering by date or type) must validate and sanitize incoming parameters.
  - Use Zod (already part of the stack) or native checks in the Edge Function to enforce type and format constraints.

• Prevent Injection Attacks:
  - Use parameterized queries via the Supabase client to query the `trigger-config` table. Never interpolate user input into raw SQL strings.

• Secure File Paths and Names:
  - For dynamic filenames, remove or encode control characters to prevent header injection or path traversal. E.g., sanitize sheet names.

---

## 3. Data Protection & Privacy

• Encrypt Data In Transit and At Rest:
  - Ensure Supabase database connections use TLS 1.2+ (Supabase enforces this by default).
  - Frontend and API traffic must be served over HTTPS only (enforce HSTS in your hosting configuration).

• Protect PII:
  - If the exported sheets contain personal data (e.g., `Patient` names or PII), consider masking or redacting sensitive fields by default, or require explicit consent.
  - Document data retention and deletion policies for exported files.

• Secrets Management:
  - Do **not** hardcode Supabase `SERVICE_ROLE` keys or JWT secrets in source code. Use environment variables managed by Supabase CLI or your deployment platform’s secrets store.
  - In Deno, consume secrets via `Deno.env.get()` and configure `import_map.json` securely.

---

## 4. API & Service Security

• Enforce HTTPS:
  - All frontend requests and Edge Function calls must use `https://`. Redirect or block HTTP.

• Rate Limiting:
  - Protect the `exportNotifications` endpoint from abuse by implementing rate limiting at the Edge Function layer or via a proxy. Excessive exports could degrade service or leak data.

• CORS Configuration:
  - If you call the function via XHR/fetch, configure Supabase’s CORS to allow only your application’s origin(s). Avoid wildcard (`*`).

• API Versioning:
  - Namespace the export function under a versioned path (e.g., `/functions/v1/export-notifications`) to manage breaking changes securely.

---

## 5. Web Application Security Hygiene

• Content Security Policy (CSP):
  - Define a strict CSP header. Disallow inline scripts/styles and limit script sources to your domain and trusted CDNs.

• Secure Cookies:
  - Set authentication cookies with `Secure; HttpOnly; SameSite=Strict` attributes.

• Anti-CSRF:
  - For any state-changing operations (e.g., user settings), use CSRF tokens. The export `GET` is idempotent but avoid making it side-effectful.

• Security Headers:
  - `Strict-Transport-Security`: Enforce HTTPS for one year or more.
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: same-origin`

---

## 6. Infrastructure & Configuration Management

• Secure Defaults:
  - Disable Supabase Edge Function debug/verbose logging in production.
  - Lock database users to the least privileges required for export (e.g., only `SELECT` on `trigger-config`).

• Firewall and Network:
  - Restrict outgoing and incoming network traffic to required ports and endpoints.

• TLS Configuration:
  - Use modern cipher suites only. Disable TLS 1.0/1.1 on any custom reverse proxy.

• Automated Patching:
  - Keep Supabase CLI, Deno runtime, and self-managed services (if any) up to date.

---

## 7. Dependency Management

• Vet Third-Party Libraries:
  - The Edge Function relies on SheetJS (`xlsx`). Ensure you are using an actively maintained version.

• Lock Dependency Versions:
  - In `import_map.json`, pin to specific, audited versions of Deno modules.
  - On the frontend, use `package-lock.json` or `yarn.lock` to enforce exact versions.

• Vulnerability Scanning:
  - Integrate SCA tools (e.g., GitHub Dependabot, Snyk) to detect CVEs in both npm and Deno modules.

---

## 8. Logging, Monitoring & Incident Response

• Secure Logging:
  - Log audit events for export requests (user ID, timestamp, result) without logging sensitive data.

• Monitoring:
  - Monitor Edge Function error rates and latency. Alert on anomalies or spikes in failures or export volume.

• Error Handling:
  - In the Edge Function, trap all exceptions. Return a standardized JSON error with HTTP status codes. Avoid exposing stack traces in production.

• Incident Response:
  - Prepare a runbook for data-export incidents (e.g., user reports unauthorized downloads). Include steps for rotating keys, revoking tokens, and investigating logs.

---

## 9. CI/CD & DevOps Security

• Secure Build Pipelines:
  - Store secrets (Supabase service key, JWT secret) in encrypted CI variables, not in code.
  - Run linting, type checks, and security scans as part of your pipeline.

• Deployment:
  - Use Supabase CLI’s `supabase functions deploy` with least-privileged tokens. Ensure the target project is correctly scoped.


---

By following these guidelines, the `react-supabase-notification-export` project will adhere to Security by Design, Defense in Depth, and Least Privilege principles, resulting in a resilient and trustworthy application.