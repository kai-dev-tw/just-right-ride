# AGENTS.md: just-right-ride

Project rules for every agent, on top of the global team rules.

## What this is

A static one-page site (Traditional Chinese, `zh-Hant-TW`) for a private car
service with a driver, published with GitHub Pages. It is not self-drive
rental.

## Branches

- `main`: the final site only. Changes arrive by pull request; Kai merges.
- `proposal`: three design proposals. Never merged into `main`. Each agent
  works on `agent/style-<a|b|c>` in its own worktree; the lead integrates.

## Rules

- This repo is public. Mock data only: never commit a real name, phone
  number, LINE ID, QR code or email address.
- Plain HTML, CSS and a little vanilla JS. No framework and no build step.
- Relative paths only: the site is served from `/just-right-ride/`.
- Agents commit on their own branch and do not push; the lead pushes.

## Run and check

- `python3 -m http.server 8080` in the repo root.
- Done means: no horizontal scroll at 375px and 1280px, no console errors,
  keyboard focus visible, text contrast WCAG AA.
- Another vendor's agent reviews each change. Reviewers do not edit code.
