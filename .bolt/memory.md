# Project memory

## Product intent & audience

- Vite + React starter (Node.js toolchain); actual product is a personal **portfolio website** (links to GitHub profile "shilpashams").

## Brand personality & voice

- Personal developer/creator portfolio; no distinct brand voice beyond `.bolt/prompt` requirements.

## Visual design & UX direction

- Tailwind CSS, React hooks, lucide-react icons only (no extra UI/theme/icon packages per `.bolt/prompt`).
- Outbound GitHub profile links exist; link targets should account for repo visibility (private repos won't render for visitors).

## Decisions, constraints & rationale

- Project is **not connected to GitHub**; the expected repo was never created (Bolt-side, not a code issue). Troubleshooting given: create repo via GitHub icon, reconnect via GitHub App; new repos are private by default; only the owner can connect.
- **Contact form email sending is not functional** — the project uses Resend for the contact form, but no Resend API key is currently stored in Bolt Secrets.
- Key management guidance given: revoke API keys on the issuing service's dashboard (e.g., Resend API Keys page), then remove from Bolt via database icon → Secrets. `SUPABASE_`-prefixed keys are built-in and cannot be deleted. Deleting from Bolt does not revoke the key with the service.

## Open questions & assumptions

- Confirm portfolio content is the codebase's actual scope.
- Unknown: whether user will reconnect GitHub / make the repo public; whether GitHub links should be updated once repos exist.
- No confirmed design system (colors, typography) beyond Tailwind defaults.
- Whether the user wants to re-establish Resend email sending with a new key is unresolved.