# Pool Project Portal – Plan Summary

## Product Scope
- **Goals:** Centralize homeowner project updates, provide multi-channel notifications, enforce standardized workflows, enable tenant-specific branding, and ship as responsive web + PWA + native shells.
- **Non-Goals (MVP):** Full ERP, extensive offline capture, and complex scheduling beyond milestone calendars.

## User Journeys
- **Homeowners:** Join via magic link, monitor stage timelines and media, approve deliverables, sign docs, pay invoices, and chat with the team.
- **Internal Teams:** Configure projects, stages, tasks, and templates; share updates and media; trigger notifications; manage appointments; and track performance dashboards.
- **Door-to-Door Reps (Optional):** Capture leads that spawn pre-design portals and schedule measurements.

## Architecture Stack
- **Frontend:** Next.js + Tailwind responsive app with deep links; distributed as PWA and wrapped with Capacitor for iOS/Android.
- **Backend & Infra:** Firebase Auth, Firestore, Storage, and Cloud Functions with Twilio, SendGrid, FCM/OneSignal, Stripe, Dropbox Sign/DocuSign, analytics (Firebase + PostHog/Amplitude), and observability via Sentry + Google Cloud Logging.
- **Why:** Fast delivery, scalable, low ops, and simplifies white-labeling.

## Multi-Tenant Strategy
- Tenant metadata controls branding, subdomains, theming, and communication sender profiles.
- RBAC enforced per tenant; client and server guard data access by `tenant_id`.

## Core Data Model
Tenants, Users, Customers, Projects, Stages, Tasks, Updates, Messages, Files, Appointments, Approvals, Invoices, MetricsDaily collections capture entities, relationships, and operational metrics.

## Operational Workflows
- **Stage Templates:** Sales → Design → Permit → Build → Startup checklists outline SLA-driven milestones.
- **Auth & Magic Links:** Firebase magic links via email/SMS that deep-link into specific project stages.
- **Communications:** Twilio SMS, SendGrid email, and push notifications routed to deep links.
- **Automations:** Firestore-triggered event bus powers notifications, SLA timers, and stage progression rollups.

## Application Experiences
- **Web Screens:** Login/Invite, Project List & Overview, Stage Details, Messaging, Files, Appointments, Invoices, Admin, and Reports.
- **Native Packaging:** Capacitor plugins for push, deep links, browser/filesystem access, and per-tenant build scripts.

## Integrations & Compliance
- External systems: PremierBuild/ProEdge sync, Google Calendar, Dropbox Sign/DocuSign, Stripe invoices.
- Security: Least privilege, encrypted storage, audit trails, SMS opt-in/out, data export tooling.
- Performance: Static marketing pages, lazy media loading, idempotent background jobs, comprehensive monitoring.

## Analytics & Delivery
- **KPIs:** Engagement (MAU, CTR), operational SLAs, growth metrics (referrals, installs).
- **CI/CD:** Monorepo with dev/staging/prod, Vercel for web, Firebase for functions, Fastlane for app stores.
- **Testing:** Unit, integration, E2E, load, and accessibility coverage.

## Rollout & Commercials
- **Milestones:** A) MVP invite→notify loop, B) Automations & payments, C) Native packaging, D) Integrations.
- **Pricing:** $99 per project, $39 per seat monthly, $499 white-label setup.
- **Post-MVP Ideas:** Customer uploads, AI summaries, city SLA insights, referrals, crew app.

## Team RACI
Zach (Product Owner), Contractor (Tech Lead), dedicated React FE, Functions BE, Ops Admin for templates, and PM for timeline.

## Implementation Guidance
Keep SMS concise, leverage idempotency, respect quiet hours, include resend tools, and enable data export.
