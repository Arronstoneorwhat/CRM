# Loan Aggregator CRM

A premium internal CRM for a loan aggregator company built with Next.js, Supabase, Tailwind CSS, ShadCN UI, Framer Motion, Recharts, React Hook Form, and Zod.

## Features

- Role-based employee authentication via Supabase
- Dashboard with performance analytics and lead metrics
- Lead management, timeline, and status workflows
- Secure document uploads with Supabase Storage
- Realtime notifications and chat
- Admin panel with employee management and reporting
- Supabase database schema with RLS policies

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Supabase project.
3. Add environment variables in `.env.local`.
4. Run locally:
   ```bash
   npm run dev
   ```

## Required environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SUPABASE_CHAT_URL`
- `NEXT_PUBLIC_SUPABASE_CHAT_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_DOCS_URL`
- `NEXT_PUBLIC_SUPABASE_DOCS_ANON_KEY`

## Separate Supabase accounts

This CRM supports dedicated Supabase instances for chat and document uploads.
Use the dedicated chat account for realtime message persistence and the separate docs account for secure file storage.
Metadata is still saved in the main CRM database so uploads remain auditable by employee UID and name.

## Deployment

Deploy to Vercel and connect the same environment variables.
