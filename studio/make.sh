#!/bin/bash
# make.sh NAME voice   - record voices and mix sound, then check the words
# make.sh NAME stills  - draw a sheet of test frames: NAME_sheet.jpg
# make.sh NAME video   - render out/NAME.mp4
set -e
cd "$(dirname "$0")"; mkdir -p out
node -e "require('fs').writeFileSync('lines.json',JSON.stringify(require('./lines.js')))"
case "$2" in
 voice) python3 audio2.py "$1" 2>&1 | grep -E "==|HISS|Error|miss=0\.[1-9]" || true; python3 rate.py "$1"; python3 chkmix.py "$1" 2>/dev/null;;
 stills) node render.js "$1" still "${3:-20}";;
 video) node render.js "$1" r; ffmpeg -y -loglevel error -i "$1.v.mp4" -i "$1.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "out/$1.mp4"; ffprobe -v error -show_entries format=duration,size -of csv=p=0 "out/$1.mp4";;
esac
