#!/usr/bin/env sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
TARGET="$HOME/.config/opencode"
FORCE=0
if [ "${1:-}" = "--force" ]; then FORCE=1; fi

mkdir -p "$TARGET/agent" "$TARGET/command"

copied=0
skipped=0

for f in "$SCRIPT_DIR"/agents/*.md; do
  name=$(basename "$f")
  dest="$TARGET/agent/$name"
  if [ -e "$dest" ] && [ "$FORCE" -ne 1 ]; then
    echo "skip (exists): agent/$name"
    skipped=$((skipped+1))
    continue
  fi
  cp "$f" "$dest"
  echo "installed: agent/$name"
  copied=$((copied+1))
done

cmd_dest="$TARGET/command/research.md"
if [ -e "$cmd_dest" ] && [ "$FORCE" -ne 1 ]; then
  echo "skip (exists): command/research.md"
  skipped=$((skipped+1))
else
  cp "$SCRIPT_DIR/command/research.md" "$cmd_dest"
  echo "installed: command/research.md"
  copied=$((copied+1))
fi

for cfg_name in opencode.json opencode.jsonc; do
  cfg_path="$TARGET/$cfg_name"
  if [ -f "$cfg_path" ] && grep -q "opencode-research-council" "$cfg_path" 2>/dev/null; then
    echo "WARNING: opencode-research-council is also configured as a plugin in $cfg_name."
    echo "Use EITHER the plugin OR these copied files, not both (duplicate agent definitions)."
  fi
done

echo ""
echo "Done: $copied installed, $skipped skipped (use --force to overwrite)."
echo "Restart opencode, then run: /research <your problem>"
echo "Agent files live in: $TARGET/agent"
