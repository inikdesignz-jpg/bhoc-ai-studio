# BHOC AI Studio: product requirements (condensed from the master spec)

**Tagline:** Create. Edit. Share. Inspire.
**Mission:** Making professional video production accessible to every ministry and content creator.
Founded by Bethesda Haitian Outreach Church (BHOC), with its own public identity that welcomes all churches and creators.

## Principles
- Free worldwide. No subscription, required payment or locked features. Optional one-time donations ($5, $10, $25, $50, custom) through Stripe, with an explanation of what they pay for.
- Website/PWA first (Windows, macOS, iPhone, Android). No native apps yet.
- Premium, modern, minimal: navy, charcoal, white, subtle blue. Responsive and accessible.
- No fake buttons, simulated uploads, fabricated progress or placeholder results.

## Accounts and dashboard
Register, sign in, delete videos, projects and account. Dashboard: new project, import by link, upload, processing queue, completed projects, downloads, account, branding, support.
Statuses: Uploading, Queued, Transcribing, Analyzing, Selecting Highlights, Editing, Rendering, Completed, Failed. Clear errors and retry.

## Import
- Upload MP4, MOV, MKV (where supported), resumable, with real progress, file name, size and status.
- Links: direct MP4/MOV, Google Drive and Dropbox through official APIs.
- YouTube: identification and metadata only. No scraping or unauthorized downloads; explain how to use your own original file.
- Validate permissions, type, size and access. Block SSRF, private networks and malicious redirects.

## AI editing
Extract audio, transcribe, identify speakers, find complete and meaningful segments (strong openings, key messages, testimonies). About 5–10 candidate clips per 90-minute service. Never cut sentences or change meaning. Users review before publishing.

## Output
9:16, 1080×1920, MP4, H.264, AAC, original frame rate where practical, synced audio. Track the speaker’s face, avoid cut-off heads and extra zoom, center-crop fallback, framing preview.

## Captions
English, French, Haitian Creole (natural Kreyòl). Editable, translatable, burned in, SRT download, readable on phones, not covering faces.
From testing:
- Keep each language as spoken. Translate only when the user asks.
- Automatic language switching failed. Transcribe in Kreyòl (`ht`) first; users select French sections to transcribe again in French.
- Require caption review before export.
- Join very short lines into readable captions.

## Branding and thumbnails
Each user sets name, logo, colors, opening title, closing message, optional watermark. BHOC has a default profile; never forced on others. Thumbnails: frame choice, headline, text position, logo, export.

## Admin
Role-protected: users, activity, videos, processing hours, storage, costs, donations, failed jobs, system health, limits, languages, announcements.

## Security and cost control
Private storage, signed URLs, row-level security, rate limits, upload validation, secrets only on the server. Permission to process, never auto-publish. Configurable size, duration and quota limits, temporary retention, cleanup, duplicate-job prevention, usage monitoring. Do not promise unlimited processing.

## Stack
Next.js, TypeScript, Tailwind, Supabase, Cloudflare hosting and R2, FFmpeg in a separate Docker worker, Whisper, replaceable LLM provider (send transcripts, not whole videos). Keep providers swappable.

## Phases (test each before the next)
1. Foundation: repo, structure, interface, sign-in, schema, hosting.
2. Import and job management.
3. Transcription and highlight selection.
4. Vertical video, speaker tracking, captions, rendering.
5. Dashboard, previews, downloads, thumbnails, branding.
6. Donations, security testing, privacy policy and terms, performance, release.

## Final acceptance test
A real service goes from upload to a downloaded 1080×1920 MP4 that plays, with checked framing, caption sync and audio, on desktop and mobile, in English, French and Kreyòl. Include large uploads, failed jobs and dropped connections.
