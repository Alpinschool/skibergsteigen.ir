#!/usr/bin/env bash
set -euo pipefail
npm run build
cp -a dist/. ./
echo "Synced dist/ to repository root for legacy GitHub Pages (.nojekyll + CNAME)."
