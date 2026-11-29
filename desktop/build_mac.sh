#!/usr/bin/env bash
# Baut „Die Stillen.app“ für macOS (Apple Silicon und Intel) aus web/index.html. Läuft auch unter Linux; die App ist nicht von Apple
# beglaubigt (siehe desktop/LIESMICH_MAC.txt). Aufruf: bash desktop/build_mac.sh   →   dist/mac/Die_Stillen_mac_<arch>.zip
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; WORK="${MALA_MACBUILD:-$ROOT/desktop/.build}"; OUT="$ROOT/dist/mac"; EV="${ELECTRON_VERSION:-33.4.11}"
mkdir -p "$WORK" "$OUT"; rm -rf "$WORK/app" "$WORK/out"; mkdir -p "$WORK/app/game"
cp "$ROOT/desktop/app/main.js" "$ROOT/desktop/app/package.json" "$WORK/app/"
cp "$ROOT/web/index.html" "$WORK/app/game/index.html"
python3 - "$ROOT/web/icon-512.png" "$WORK/icon.icns" <<'PY'
import sys
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGBA').resize((1024,1024),Image.NEAREST)
im.save(sys.argv[2],format='ICNS',sizes=[(16,16),(32,32),(64,64),(128,128),(256,256),(512,512),(1024,1024)])
PY
cd "$WORK"; [ -d node_modules/@electron/packager ] || { npm init -y >/dev/null; npm install --no-audit --no-fund @electron/packager@18 >/dev/null; }
for ARCH in arm64 x64; do
  npx electron-packager "$WORK/app" "Die Stillen" --platform=darwin --arch=$ARCH --electron-version="$EV" --icon="$WORK/icon.icns" --out="$WORK/out" --overwrite \
    --app-bundle-id=at.diestillen.spiel --app-category-type=public.app-category.adventure-games --app-copyright="Die Stillen" --asar
  D="$WORK/out/Die Stillen-darwin-$ARCH"; cp "$ROOT/desktop/LIESMICH_MAC.txt" "$D/LIESMICH.txt"; rm -f "$D/LICENSES.chromium.html" "$D/version"
  (cd "$D" && rm -f "$OUT/Die_Stillen_mac_$ARCH.zip" && zip -qry "$OUT/Die_Stillen_mac_$ARCH.zip" "Die Stillen.app" LIESMICH.txt LICENSE 2>/dev/null || zip -qry "$OUT/Die_Stillen_mac_$ARCH.zip" "Die Stillen.app" LIESMICH.txt)
  ls -la "$OUT/Die_Stillen_mac_$ARCH.zip"
done
