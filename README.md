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
3. Deploy this folder to Vercel (it will serve `pydebugger-ai.html` and `/api/analyze`)
4. Add env vars in Vercel:
   - `MISTRAL_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Demo Mode

The login screen has a "Try Demo Instantly" button that logs in with the demo credentials.
In production, you can wire this to a real demo user in Supabase.
