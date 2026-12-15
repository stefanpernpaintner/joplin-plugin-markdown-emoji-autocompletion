# Agent setup and onboarding

How this repository is laid out for AI coding agents and how to wire each agent to it.

## Layout

- `AGENTS.md` — canonical, agent-neutral index at the repo root (commands, constraints, docs index).
- `.agents/docs/` — governing docs linked from `AGENTS.md`, each with a "read when…" hook.
- `.agents/plans/` — gitignored directory for plans. Save plans here so every teammate's agent uses the same place.
- `.agents/skills/<name>/` — canonical project skills (when any exist), with a relative symlink `.claude/skills/<name>` for Claude Code.

## Claude Code

Claude Code v2.1.277+ reads `AGENTS.md` directly (root and nested), so no `CLAUDE.md` is kept here. `CLAUDE.local.md` is gitignored but still shadows `AGENTS.md` (as does any `CLAUDE.md` in the working directory or above). Keep yours from hiding the agent instructions:

- open `CLAUDE.local.md` with `@AGENTS.md` on its own line, or
- set **Project instructions** to `claude-md-and-agents-md`.

Skills links under `.claude/skills/` are relative symlinks to `.agents/skills/<name>`. On Windows, enable git `core.symlinks` and Developer Mode so the links resolve.

## Other agents

No other agent is wired yet (no repo traces). To connect one, point its entry-file mechanism (e.g. `GEMINI.md`, `.github/copilot-instructions.md`, `.cursorrules`) at `AGENTS.md` using that agent's include syntax, or duplicate its content where includes are unsupported. Alternatively re-run `/agentify-project` to research and wire it.

## Hook test

After extracting content out of `AGENTS.md` into a linked doc, verify progressive disclosure still works: give a fresh session a task that needs one extracted doc and check that it opens the doc. A miss means the "read when…" hook is weak — fix it via `/self-improve`.
