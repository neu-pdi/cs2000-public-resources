#!/usr/bin/env bash
#
# List the pages that still carry <Unreviewed /> (src/components/Unreviewed.tsx),
# one path per line, sorted -- what is left to review.
#
# scripts/pll-docs is skipped: it holds the sources of the generated pages in pll/,
# which are the ones listed.
#
# Usage:
#   scripts/list-unreviewed.sh

set -euo pipefail

cd "$(dirname "$0")/.."

grep -rl --include='*.md' --include='*.mdx' '<Unreviewed' \
  --exclude-dir=node_modules --exclude-dir=build --exclude-dir=.docusaurus \
  --exclude-dir=.git --exclude-dir=.scratch --exclude-dir=static \
  --exclude-dir=pll-docs \
  . | sed 's|^\./||' | sort
