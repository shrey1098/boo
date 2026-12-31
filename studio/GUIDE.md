# Boondi Tales: how this project runs

YouTube Shorts for children under 8. Fun, easy stories with one gentle good value each. The owner approves every video.

## Rules that never change
1. Nothing goes in `queue.json` until the owner has approved that exact video. Only the owner, in chat, can approve.
2. Uploads are private and Made for Kids. Making a video public needs the owner's OK.
3. Every description says "Voices are computer-generated." (the voice licence requires it).
4. Original characters, stories and music only. No brands, known characters or songs.
5. Safe stories: no violence, cruelty, scary endings, or stunts a child could copy and get hurt.

## Files (branch `videos`)
- `queue.json`: approved videos in upload order. The daily upload takes the first one whose title has not been uploaded yet.
- `shorts/`: finished approved videos.
- `studio/`: the kit. `lines.js` = words and sounds, `act.py` = how lines are performed, `eps1.js`/`eps2.js` = scenes and camera, `engine.js`/`lib.js` = characters and props, `cast.py` = voices.

## Characters
- **Boondi**: tiny cloud, yellow gumboots, hiccups out silly things when excited or nervous. A girl, kind, curious.
- **Laddoo**: cheeky monkey, loves bananas. **Tuktuk**: big gentle elephant, a bit slow. **Kanku**: centipede, a hundred socks. **Ambi**: baby mango tree, now grown. **Gudgud**: big grey cloud, once grumpy, now a friend.

## What a good Short looks like
- 45 to 70 seconds, vertical, one simple problem, a surprise, a warm end and a last small joke.
- First 2 seconds: a question or something odd, with the hook text.
- Speak slowly: narrator about 120 to 135 words a minute, about 3 syllables a second, half a second or more between lines, 2 to 3 seconds after a question so children can answer.
- Short words. The value is shown by what happens, never lectured.
- Do not repeat a story. Read `lines.js` first.

## Making one
1. `./setup.sh` once, about a minute or more.
2. Add the story to `lines.js`, performance notes to `act.py`, and a scene `EPS.name` to a new `epsN.js` (list it in `render.js`). Copy the pattern of an existing scene.
3. `./make.sh name voice`: read the unclear words. Real misses get rewritten. Echoes, laughs and names are often false alarms.
4. `./make.sh name stills 20`: look at the sheet. Check faces, cut-off heads, captions, things floating.
5. `./make.sh name video`, then look at a few frames of the finished file.
6. Send the videos in chat and wait for the owner's OK. You cannot hear audio, so say so.

## After approval
Copy the approved files to `shorts/`, commit, then add them to the end of `queue.json` with a `video_url` pinned to that commit, and push the kit changes too.
