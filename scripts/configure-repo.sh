#!/usr/bin/env bash
# Apply the repository's GitHub settings: features in use, pull-request-only changes to main, squash merges,
# head branches deleted after merge, and the security features GitHub offers for free.
#
# Run it yourself with the GitHub CLI, logged in as a repository admin:
#   gh auth login
#   ./scripts/configure-repo.sh            # or: REPO=owner/name ./scripts/configure-repo.sh
#
# Run it after the "build" workflow (.github/workflows/build.yml) is on main: the ruleset
# requires that check, so open pull requests need an update from main before they can merge.
# Safe to run again: every step sets a value, and the ruleset is updated in place.
set -euo pipefail

REPO="${REPO:-elft3r/blog.new-bridge.dev}"
RULESET_FILE="$(dirname "$0")/../.github/rulesets/main.json"

step() { printf '\n==> %s\n' "$*"; }

step "Merge settings: squash only, PR title as commit title, delete head branches after merge"
gh api -X PATCH "repos/${REPO}" --silent \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false \
  -f squash_merge_commit_title=PR_TITLE \
  -f squash_merge_commit_message=PR_BODY \
  -F delete_branch_on_merge=true \
  -F allow_auto_merge=true \
  -F allow_update_branch=true

step "Repository features: issues on; wiki, projects and discussions off"
gh api -X PATCH "repos/${REPO}" --silent \
  -F has_issues=true \
  -F has_wiki=false \
  -F has_projects=false \
  -F has_discussions=false

step "Secret scanning and push protection"
gh api -X PATCH "repos/${REPO}" --silent --input - <<'JSON'
{
  "security_and_analysis": {
    "secret_scanning": { "status": "enabled" },
    "secret_scanning_push_protection": { "status": "enabled" }
  }
}
JSON

step "Dependabot alerts and security updates"
gh api -X PUT "repos/${REPO}/vulnerability-alerts" --silent
gh api -X PUT "repos/${REPO}/automated-security-fixes" --silent

step "Private vulnerability reporting (used by SECURITY.md)"
gh api -X PUT "repos/${REPO}/private-vulnerability-reporting" --silent

step "Actions: read-only GITHUB_TOKEN by default, workflows may not approve pull requests"
gh api -X PUT "repos/${REPO}/actions/permissions/workflow" --silent \
  -f default_workflow_permissions=read \
  -F can_approve_pull_request_reviews=false

step "Code scanning (CodeQL default setup, checks the workflows)"
if ! gh api -X PATCH "repos/${REPO}/code-scanning/default-setup" --silent -f state=configured; then
  echo "    Could not enable code scanning; turn it on under Settings > Code security instead."
fi

step "Branch ruleset for main (from .github/rulesets/main.json)"
name="$(jq -r .name "${RULESET_FILE}")"
id="$(gh api "repos/${REPO}/rulesets" --jq ".[] | select(.name == \"${name}\") | .id")"
if [[ -n "${id}" ]]; then
  gh api -X PUT "repos/${REPO}/rulesets/${id}" --silent --input "${RULESET_FILE}"
  echo "    Updated ruleset ${id}."
else
  gh api -X POST "repos/${REPO}/rulesets" --silent --input "${RULESET_FILE}"
  echo "    Created ruleset \"${name}\"."
fi

step "Done. Check under Settings > Rules > Rulesets and Settings > Code security."
