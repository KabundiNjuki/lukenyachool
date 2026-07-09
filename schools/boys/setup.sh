#!/usr/bin/env bash
# Copies the supplied Lukenya Schools logo into the site's assets folder.
# Run once before serving the site if you have the PNG logo available.
set -e
SRC="../../public/lukenya-schools-logo.png"
DEST="assets/images/logo.png"
if [ -f "$SRC" ]; then
  cp "$SRC" "$DEST"
  echo "Logo copied to $DEST"
else
  echo "Note: $SRC not found. The site will use the SVG fallback logo (assets/images/logo.svg)."
fi
