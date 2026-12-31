#!/bin/bash
# run once in a fresh workspace (about 2-4 minutes)
set -e
cd "$(dirname "$0")"
which ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
pip install -q --break-system-packages numpy scipy soundfile librosa pyworld praat-parselmouth sherpa_onnx
npm install --silent --no-audit --no-fund
mkdir -p models out cache; cd models
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
get(){ ls -d $2* >/dev/null 2>&1 && return; curl -fsSL -o m.tar.bz2 "$1"; tar xjf m.tar.bz2; rm m.tar.bz2; }
get $B/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 sherpa-onnx-supertonic-3-tts-int8-2026-05-11
get $B/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 sherpa-onnx-whisper-base.en
echo "studio ready"
