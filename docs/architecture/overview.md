# Architecture Overview

Planned architecture direction for SmartDent Pro:

- Next.js App Router frontend hosted on Vercel
- Supabase PostgreSQL, Auth, Storage, Realtime, and Edge Functions
- Multi-tenant schema with practice and location isolation
- Route handlers for protected server-side workflows and webhook processing
- Feature-first frontend organization with shared infrastructure in `src/lib`
