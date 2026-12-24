#!/usr/bin/env bash
# Finds private files and personal email addresses.
#   --staged    the commit being made (pre-commit hook)
#   --message F the commit message in file F (commit-msg hook)
# The one address allowed is the contact email the site already shows (`email:` in content.yaml).
set -euo pipefail
mode=${1:?use --staged or --message}
private='(^|/)\.env($|\.)|^docs/private/|^\.claude/(launch|settings\.local)\.json$|(^|/)CLAUDE\.local\.md$'
example='(^|/)\.env\.(example|sample|template)$'
mail='[A-Za-z0-9._%+-]+@(gmail|googlemail|outlook|hotmail|live|yahoo|icloud|me|proton|protonmail)\.[A-Za-z.]{2,}'
noreply='(@users\.noreply\.github\.com|^noreply@(github|anthropic)\.com)$'
contact=$(sed -n 's/^email:[[:space:]]*\([^[:space:]#]*\).*/\1/p' "$(git rev-parse --show-toplevel)/content.yaml" 2>/dev/null || true)
fail=0
bad() { echo "privacy check: $1" >&2; fail=1; }
# Reads text, succeeds if it holds a personal address other than the site's contact email.
has_email() { grep -oiE "$mail" | grep -viFx -- "$contact" | grep -q . ; }

case "$mode" in
--staged)
  files=$(git diff --cached --name-only --diff-filter=ACMR | grep -E "$private" | grep -vE "$example" || true)
  [ -z "$files" ] || bad "private files must not be committed: $files"
  # package-lock.json is left out: it lists package authors' addresses.
  if git diff --cached -U0 --no-color -- . ':!package-lock.json' | grep -E '^\+' | has_email; then
    bad "a personal email address is in the staged changes. Remove it."
  fi
  for who in GIT_AUTHOR_IDENT GIT_COMMITTER_IDENT; do
    addr=$(git var "$who" | sed -E 's/.*<(.*)>.*/\1/')
    [ "$addr" = "$contact" ] || echo "$addr" | grep -qE "$noreply" ||
      { bad "this commit would publish an email the site doesn't show. Use your GitHub noreply address: git config user.email <that address>"; break; }
  done ;;
--message)
  if grep -v '^#' "$2" | has_email; then bad "a personal email address is in the commit message. Remove it."; fi ;;
*) bad "unknown option $mode" ;;
esac
exit $fail
