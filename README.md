# PyDebugger AI (MVP)

This is a simple, deployable MVP that uses a backend proxy to call Mistral so users do not need their own API keys.

## Local Run

1. Add your key to `.env`
2. Install dependencies
3. Start the server
4. Open the app

```powershell
npm i
node .\pydebugger-ai.server.mjs
```

Open:

```
http://localhost:3000/pydebugger-ai.html
```

## Deploy (Suggested: Vercel + Supabase)

High level:

1. Create a Supabase project and enable Email/Password auth
2. Create a `debug_sessions` table
3. Replace placeholders in `pydebugger-ai.html`:
   - `YOUR_SUPABASE_URL`
   - `YOUR_SUPABASE_ANON_KEY`
4. Deploy this folder to Vercel (it will serve `pydebugger-ai.html` and `/api/analyze`)
5. Add env vars in Vercel:
   - `MISTRAL_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Supabase Table (SQL)

Run in Supabase SQL editor:

```sql
create table if not exists public.debug_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  code text not null,
  error text not null,
  analysis_json jsonb not null,
  created_at timestamptz not null default now()
);
```

## RLS Policies (Required)

```sql
alter table public.debug_sessions enable row level security;

create policy "read own sessions"
on public.debug_sessions for select
to authenticated
using (auth.uid() = user_id);

create policy "insert own sessions"
on public.debug_sessions for insert
to authenticated
with check (auth.uid() = user_id);
```

## Demo Mode

The login screen has a "Try Demo Instantly" button that logs in with the demo credentials.
In production, you can wire this to a real demo user in Supabase.
