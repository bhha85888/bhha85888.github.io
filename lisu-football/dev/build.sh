#!/bin/sh
# สร้างไฟล์สำหรับขึ้นเว็บลงในโฟลเดอร์ปลายทาง (ค่าเริ่มต้น dist)
set -e
cd "$(dirname "$0")"
OUT="${1:-dist}"
mkdir -p "$OUT"
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --charset=utf8 --outfile="$OUT/game.js" --log-level=warning
V=$(cat "$OUT/game.js" src/style.css | sha1sum | cut -c1-8)
sed "s/__V__/$V/g" src/index.html > "$OUT/index.html"
cp src/style.css src/manifest.json src/icon-192.png src/icon-512.png "$OUT/"
