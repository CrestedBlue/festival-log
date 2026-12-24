#!/bin/sh
# Font picker: builds the app beside picker.html and serves both to this computer only.
# Not part of the deployed site (nothing under scripts/ is built). Usage: sh scripts/font-picker/serve.sh [port]
set -e
cd "$(dirname "$0")/../.."
out="${TMPDIR:-/tmp}/festival-log-font-picker"
port="${1:-4320}"
npx vite build --outDir "$out" --emptyOutDir --logLevel error
rm -f "$out"/sw.js "$out"/workbox-*.js
cp scripts/font-picker/picker.html "$out"/
echo "http://localhost:$port/picker.html"
exec python3 -m http.server "$port" --bind 127.0.0.1 -d "$out"
