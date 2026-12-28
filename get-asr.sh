#!/bin/sh
# Downloads only the four tinyasr files this app needs (pinned commit) into ./asr
set -e
BASE=https://raw.githubusercontent.com/dkaraush/tinyasr/39021c5372df3d311c9968583c60331e03ab097b
mkdir -p asr
for f in web/tinyasr.wasm models/en-ru-uk.tzf.gz models/silero_vad.onnx.gz models/tinypar.tpar.gz; do
  name=${f##*/}
  [ -f "asr/$name" ] && { echo "ok: $name"; continue; }
  echo "downloading: $name"
  curl -fL --retry 5 --retry-all-errors -o "asr/$name.part" "$BASE/$f"
  mv "asr/$name.part" "asr/$name"
done
