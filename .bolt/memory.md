# Project memory

## Product intent & audience

- Vite + React starter (Node.js toolchain); actual product appears to be a personal **portfolio website** (contains links to GitHub profile "shilpashams" on the site).

## Brand personality & voice

- Personal developer/creator portfolio; no distinct brand voice inferred yet beyond what `.bolt/prompt` mandates.

## Visual design & UX direction

- Built with Tailwind CSS classes, React hooks, and lucide-react icons (per `.bolt/prompt`; no separate UI/theme/icon packages).
- Site includes outbound GitHub profile links; link targets should account for repo visibility (private repos won't render for visitors).

## Decisions, constraints & rationale

- Project is **not connected to GitHub**; the repo the user expected was never created (Bolt-side, not a code issue).
- Troubleshooting guidance given (2025-05 era Bolt flows): create repo via GitHub icon in project; reconnect via GitHub App configure/authorize; new repos are private by default; only the project owner can connect GitHub.
- Do not treat GitHub-connection issues as app bugs; they live outside the codebase.

## Open questions & assumptions

- Assumed: portfolio content is the current codebase's purpose — confirm actual scope.
- Unknown: whether user will reconnect GitHub and make the repo public; whether portfolio GitHub links should be updated once repos exist.
- No confirmed design system (colors, typography) beyond Tailwind defaults — not yet established.