# SmartDent Pro Project Structure

SmartDent Pro uses a feature-driven Next.js App Router structure with Supabase as the backend control plane. The goal of this scaffold is to reserve a production-ready home for every major product domain before schema, UI depth, and service logic are filled in.

## Directory Map

```text
smartdent-management-1/
├── docs/
│   ├── architecture/
│   ├── compliance/
│   ├── deployment/
│   ├── feature-coverage.md
│   └── project-structure.md
├── public/
│   ├── brand/
│   ├── icons/
│   └── illustrations/
├── scripts/
│   ├── db/
│   ├── seed/
│   ├── types/
│   └── README.md
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── (marketing)/
│   │   │   ├── features/
│   │   │   │   ├── [slug]/
│   │   │   │   └── page.tsx
│   │   │   ├── pricing/
│   │   │   └── schedule-demo/
│   │   ├── (platform)/
│   │   │   ├── appointments/
│   │   │   ├── billing/
│   │   │   ├── clinical-notes/
│   │   │   ├── communications/
│   │   │   ├── compliance/
│   │   │   ├── consent-forms/
│   │   │   ├── dashboard/
│   │   │   ├── documents/
│   │   │   ├── insurance/
│   │   │   ├── integrations/
│   │   │   ├── inventory/
│   │   │   ├── lab-orders/
│   │   │   ├── locations/
│   │   │   ├── patients/
│   │   │   ├── prescriptions/
│   │   │   ├── recalls/
│   │   │   ├── referrals/
│   │   │   ├── reports/
│   │   │   ├── settings/
│   │   │   ├── staff/
│   │   │   ├── treatment-plans/
│   │   │   ├── treatments/
│   │   │   └── xrays/
│   │   ├── api/
│   │   │   ├── analytics/
│   │   │   ├── appointments/
│   │   │   ├── auth/
│   │   │   ├── billing/
│   │   │   ├── communications/
│   │   │   ├── compliance/
│   │   │   ├── documents/
│   │   │   ├── insurance/
│   │   │   ├── integrations/
│   │   │   ├── inventory/
│   │   │   ├── patients/
│   │   │   ├── reports/
│   │   │   ├── settings/
│   │   │   ├── staff/
│   │   │   ├── treatments/
│   │   │   └── webhooks/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── charts/
│   │   ├── data-table/
│   │   ├── dental/
│   │   ├── feedback/
│   │   ├── forms/
│   │   ├── layout/
│   │   ├── marketing/
│   │   ├── modals/
│   │   ├── tables/
│   │   └── ui/
│   ├── features/
│   │   ├── ai/
│   │   ├── appointments/
│   │   ├── auth/
│   │   ├── billing/
│   │   ├── clinical-notes/
│   │   ├── communications/
│   │   ├── compliance/
│   │   ├── consent-forms/
│   │   ├── dashboard/
│   │   ├── documents/
│   │   ├── insurance/
│   │   ├── integrations/
│   │   ├── inventory/
│   │   ├── lab-orders/
│   │   ├── locations/
│   │   ├── patients/
│   │   ├── prescriptions/
│   │   ├── productivity/
│   │   ├── recalls/
│   │   ├── referrals/
│   │   ├── reports/
│   │   ├── staff/
│   │   ├── telehealth/
│   │   ├── treatment-plans/
│   │   └── xrays/
│   ├── hooks/
│   ├── lib/
│   │   ├── ai/
│   │   ├── api/
│   │   ├── audit/
│   │   ├── auth/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── notifications/
│   │   ├── permissions/
│   │   ├── query/
│   │   ├── supabase/
│   │   ├── utils/
│   │   └── validators/
│   ├── providers/
│   ├── services/
│   ├── styles/
│   ├── types/
│   │   ├── appointment/
│   │   ├── invoice/
│   │   └── patient/
│   └── utils/
├── supabase/
│   ├── functions/
│   │   ├── ai-clinical-summary/
│   │   ├── ai-risk-prediction/
│   │   ├── ai-scheduling-optimizer/
│   │   ├── appointment-reminders/
│   │   ├── audit-logger/
│   │   └── patient-support-chat/
│   ├── migrations/
│   ├── policies/
│   ├── seed/
│   └── README.md
├── tests/
│   ├── e2e/
│   ├── integration/
│   ├── unit/
│   └── README.md
├── .env.example
├── middleware.ts
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Structure Intent

- `src/app`: HTTP entry points, page routes, and API routes.
- `src/app/(marketing)`: public marketing, pricing, schedule-demo, and feature landing pages.
- `src/app/(platform)`: authenticated SaaS workspace routes for operational modules.
- `src/features`: domain-owned business logic, forms, hooks, services, types, and validators.
- `src/components`: shared UI building blocks reused across features.
- `src/lib`: shared infrastructure such as Supabase clients, RBAC, audit helpers, config, notifications, and AI utilities.
- `src/services`: optional cross-feature service adapters that do not belong to a single module.
- `src/utils`: optional cross-feature utilities outside `src/lib`.
- `supabase`: migrations, RLS policies, seed data, and Edge Functions.

## Module Map

- Authentication: `src/app/(auth)` and `src/features/auth`
- Dashboard: `src/app/(platform)/dashboard` and `src/features/dashboard`
- Patients: `src/app/(platform)/patients` and `src/features/patients`
- Appointments: `src/app/(platform)/appointments` and `src/features/appointments`
- Treatments: `src/app/(platform)/treatments`, `src/app/(platform)/treatment-plans`, and `src/features/treatment-plans`
- Billing and Payments: `src/app/(platform)/billing` and `src/features/billing`
- Insurance: `src/app/(platform)/insurance` and `src/features/insurance`
- Clinical Notes and Charting: `src/app/(platform)/clinical-notes` and `src/features/clinical-notes`
- Communications: `src/app/(platform)/communications`, `src/app/api/communications`, and `src/features/communications`
- Documents: `src/app/(platform)/documents`, `src/app/api/documents`, and `src/features/documents`
- X-Rays: `src/app/(platform)/xrays` and `src/features/xrays`
- Prescriptions: `src/app/(platform)/prescriptions` and `src/features/prescriptions`
- Referrals: `src/app/(platform)/referrals` and `src/features/referrals`
- Recalls: `src/app/(platform)/recalls` and `src/features/recalls`
- Lab Orders: `src/app/(platform)/lab-orders` and `src/features/lab-orders`
- Consent Forms: `src/app/(platform)/consent-forms` and `src/features/consent-forms`
- Inventory: `src/app/(platform)/inventory` and `src/features/inventory`
- Staff: `src/app/(platform)/staff` and `src/features/staff`
- Multi-Location: `src/app/(platform)/locations` and `src/features/locations`
- Reports and Analytics: `src/app/(platform)/reports`, `src/app/api/reports`, `src/app/api/analytics`, and `src/features/reports`
- Integrations: `src/app/(platform)/integrations`, `src/app/api/integrations`, and `src/features/integrations`
- Compliance: `src/app/(platform)/compliance`, `src/app/api/compliance`, `src/features/compliance`, and `src/lib/audit`
- Telehealth: `src/features/telehealth`
- Productivity Tracking: `src/features/productivity`
- AI Services: `src/features/ai`, `src/lib/ai`, and `supabase/functions`

## Coverage Notes

- The repository now has structural coverage for every requested product domain.
- Most business areas are still scaffolded placeholders rather than completed production modules.
- The next recommended implementation steps are: database schema, Supabase RLS policies, service-layer contracts, and real module UIs.

See `docs/feature-coverage.md` for the requirement-by-requirement coverage check.
