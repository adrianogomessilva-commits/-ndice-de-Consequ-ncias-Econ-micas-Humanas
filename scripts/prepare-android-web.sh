#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

rm -rf www
mkdir -p www

cp index.html app.js calculator-core.js scenario-comparison.js \
  styles.css manifest.webmanifest icon.svg sw.js www/

test -s www/index.html
test -s www/calculator-core.js
printf 'ICEH web bundle prepared in %s/www\n' "$ROOT"
