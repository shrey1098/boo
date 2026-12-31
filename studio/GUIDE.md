# Boondi Tales: how this project runs

YouTube Shorts for children under 8. Fun, easy stories with one gentle good value each. The owner approves every video.

## Rules that never change
1. Nothing goes in `queue.json` until the owner has approved that exact video. Only the owner, in chat, can approve.
2. Uploads are Made for Kids and start private. The owner agreed (31 Dec 2026) that an approved video goes public by itself 2 hours after upload, unless they stop it.
3. Every description says "Voices are computer-generated." (the voice licence requires it).
4. Original characters, stories and music only. No brands, known characters or songs.
5. Safe stories: no violence, cruelty, scary endings, or stunts a child could copy and get hurt.

## Files (branch `videos`)
- `queue.json`: approved videos in upload order. The daily upload takes the first one whose title has not been uploaded yet.
- `stories.json`: every story made so far, with status `waiting`, `approved` or `rejected`. Read it so ideas never repeat.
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
2. Add the story to `lines.js`, performance notes to `act.py`, and a scene `EPS.name` in its own new file `eps_name.js` (it is picked up by itself). Copy the pattern of an existing scene.
3. `./make.sh name voice`: read the unclear words. Real misses get rewritten. Echoes, laughs and names are often false alarms.
4. `./make.sh name stills 20`: look at the sheet. Check faces, cut-off heads, captions, things floating.
5. `./make.sh name video`, then look at a few frames of the finished file.
6. Send the videos in chat and wait for the owner's OK. You cannot hear audio, so say so.

## Rhythm: one new Short a day
- Each run makes one video in its own chat and adds the story to `stories.json` as `waiting`. Push the story's words, notes and scene the same day, but not the video file.
- If 4 or more stories are `waiting`, make nothing and remind the owner which ones need a look.

## After approval
In the chat where the video was sent: copy the file to `shorts/` and commit, add it to the end of `queue.json` with a `video_url` pinned to that commit, set its status to `approved`, and push. If rejected, set `rejected` with the reason, or fix it and send it again. Other chats may have pushed too, so always `git pull --rebase` first.
