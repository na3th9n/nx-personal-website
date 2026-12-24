# Process

Set up once per copy: `git config core.hooksPath .githooks` and `brew install gitleaks`.
The review also needs Claude Code, signed in.

| When | What | If it fails |
|---|---|---|
| Every commit | Secrets, private files, personal emails other than the site's contact email | Commit refused |
| Every push | Quick review by Sonnet of what is being pushed (`scripts/review.sh`) | Push refused |

Before committing, run `npm run lint` and `npm run build`. Vercel builds every push; if it
fails, the live site stays on the last working version.

Skip the review once with `SKIP_REVIEW=1 git push`. `bash scripts/test-hooks.sh` checks that
the commit hooks still work.
