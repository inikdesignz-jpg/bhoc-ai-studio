# BHOC AI Studio: architecture and roadmap

## Architecture
| Part | Choice |
|---|---|
| Web app / PWA | Next.js, TypeScript, Tailwind, on Cloudflare Workers (OpenNext adapter) |
| Auth and database | Supabase (Postgres with row-level security) |
| Files | Cloudflare R2, multipart uploads with short-lived signed URLs |
| Worker | Docker container on a separate server: FFmpeg, faster-whisper, face detection |
| Queue | Postgres `jobs` table (no extra queue service) |
| Highlights | Transcript text only, sent to an LLM behind a provider interface |
| Donations | Stripe Checkout, one-time payments only |

Flow: browser uploads to R2, server records the video and queues a job, worker transcribes, selects clips and renders, user reviews and downloads.

## Repository layout
    apps/web/          Next.js app
    apps/worker/       processing worker (Python)
    supabase/          migrations
    docs/

## Roadmap, with the test that closes each phase
1. **Foundation:** auth, schema, deploy. Test: two accounts cannot see each other’s data.
2. **Import:** multipart upload, safe URL import, Drive and Dropbox. Test: a 4 GB upload resumes after a dropped connection; private-network URLs are refused.
3. **AI processing:** transcription and highlights. Test: a real service in English, French and Creole, reviewed by native speakers.
4. **Production:** 9:16 crop, speaker tracking, captions, render. Test: 1080×1920 H.264/AAC plays on iPhone and Android, captions in sync.
5. **User experience:** review, caption editing, thumbnails, branding.
6. **Release:** donations, admin costs, privacy policy, terms, security and load tests.

## Risks to settle early
- **Haitian Creole:** Whisper accepts it (`ht`) but is much weaker than in English or French, and may mistake it for French. Test on your own recordings before promising it, let users pick the language, and keep captions editable.
- **Compute cost:** this, not hosting, is the main expense. Measure minutes of processing per hour of video, then set quotas. Start with an invited beta.
- **Worker:** FFmpeg and Whisper cannot run on Cloudflare Workers.
- **Google Drive:** use the Picker with the `drive.file` scope to avoid restricted-scope review.

## Accounts and keys needed for Phase 1
Supabase (URL, anon key, service role key, the last one server-side only), Cloudflare (account and R2 keys), a GitHub repository, and a domain.
