#!/usr/bin/env bash
# Publish the current website files to the PUBLIC repo anhducnguyen17/anhducnguyen17.github.io.
#
# The local repo's own history (remote `origin`, private) contains the owner's CV files,
# so the public repo gets its own history: each run makes one new commit from the
# current working tree, minus the private/local files below, on top of the public main.
# The working tree, index and current branch are not touched.
#
# Usage: bash scripts/publish-site.sh "Commit message"
set -euo pipefail

REMOTE_URL="https://github.com/anhducnguyen17/anhducnguyen17.github.io.git"
MESSAGE="${1:-Update site}"
# Never publish these (private CV data, unpublished paper, local planning notes).
EXCLUDE_REGEX='^(test\.tex|cv_text\.txt|Manuscript\.pdf|TODO\.md|STORIES\.md|.*\.pdf)$'

cd "$(git rev-parse --show-toplevel)"

TMP_INDEX="$(mktemp)"
rm -f "$TMP_INDEX"
trap 'rm -f "$TMP_INDEX"' EXIT

# Tracked + untracked-but-not-ignored files that still exist, minus the exclusions.
mapfile -t FILES < <(git ls-files -co --exclude-standard | grep -Ev "$EXCLUDE_REGEX" | while IFS= read -r f; do [ -f "$f" ] && printf '%s\n' "$f"; done)
GIT_INDEX_FILE="$TMP_INDEX" git add -- "${FILES[@]}"
TREE="$(GIT_INDEX_FILE="$TMP_INDEX" git write-tree)"

# Build on top of the public main if it exists (first publish starts a new history).
PARENT_ARGS=()
if git fetch --quiet "$REMOTE_URL" main 2>/dev/null; then
  PARENT="$(git rev-parse FETCH_HEAD)"
  if [ "$(git rev-parse "$PARENT^{tree}")" = "$TREE" ]; then
    echo "Nothing changed since the last publish."; exit 0
  fi
  PARENT_ARGS=(-p "$PARENT")
fi

COMMIT="$(printf '%s\n' "$MESSAGE" | git commit-tree "$TREE" "${PARENT_ARGS[@]}")"
echo "Publishing ${#FILES[@]} files as commit $COMMIT"
git push "$REMOTE_URL" "$COMMIT:refs/heads/main"
echo "Done. GitHub Actions will deploy https://anhducnguyen17.github.io/ in a minute or two."
