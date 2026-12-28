# Contributing

## How
1. Open an issue before large changes.
2. Fork, create a branch, make one focused change.
3. Test locally (see README) and describe in the pull request what you tested and in which browser.

## Rules
- Never commit API keys, personal recordings or the `asr/` folder.
- The API key may only go to the API base URL the user chose. No analytics, tracking or third-party scripts.
- Escape all model output and user text before adding it to the page.
- Keep it simple: plain HTML, CSS and JavaScript, no build step.
- Changing the tinyasr version: update the commit in `get-asr.sh`, `get-asr.ps1` and `THIRD_PARTY_NOTICES.md`.
- New dependencies must be GPL-3.0 compatible and listed in `THIRD_PARTY_NOTICES.md`.

## Bug reports
Include OS, browser, provider, model, steps and the console error (F12). **Remove your API key first.**

By contributing you agree that your work is licensed under GPL-3.0-or-later.
