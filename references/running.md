# Running and handoff

## Install or use directly

Clone the repository or unzip the archive once. Locate the folder containing `SKILL.md`, `scripts`, `assets` and `package.json`. Keep that tree intact. A Codex user can put the folder named `create-glow-reels` under their skills directory, usually `~/.codex/skills/`, and start a new session. Any coding agent with a shell can instead read `SKILL.md` directly. No second skill, cloud account, voice service or remote model is needed to render. A chat-only agent can plan the shots but needs an execution environment to return video.

The following is a sample request for the receiving agent.

> Use $create-glow-reels to make a new 34-second Reel about four coworkers. A small mistake in the first second should become useful at the end. Tell it through action, make the second attempt funny, and give each person a different job. Create original music and timed effects. Return the verified 1080 × 1920 60 fps MP4.

Run the following from the skill root. Use an existing prepared environment if available. On a fresh system install Python 3.12, Node with npm and FFmpeg with ffprobe, libx264, AAC, ebur128 and alimiter. The reference machine used Python 3.12.16, NumPy 2.3.5, Node 26.8.2, @napi-rs/canvas 0.1.100 and FFmpeg 9.1. Installer access or cached packages are needed once. System runtimes and platform-specific binaries are separate from this bundle.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
npm install --include=optional --no-audit --no-fund
python3 scripts/reel.py doctor
```

On Windows use the virtual environment's Python executable and ensure node, ffmpeg and ffprobe are on PATH. If the skill is read-only, use a writable copy or a separate npm prefix and expose its node_modules via NODE_PATH. Use the correct native canvas binary for the host architecture. Do not move a node_modules tree between architectures. Missing shared libraries in FFmpeg must be fixed in the host installation. Run `doctor` before rendering.

Fonts resolve locally. Avenir Next for payoff lines and Helvetica Neue for signs match the source computer. Poppins Bold and Liberation Sans Bold are bundled under their respective licenses. `GLOW_FONTS=bundled` before a command forces those two. Check long signs again after a font change. For other scripts register a licensed font with the required glyphs in stage.cjs, and inspect shaping. Original MP4s preserve original typography exactly.

## First run

Use a fresh sibling directory in these commands. Paths resolve relative to the current working directory. The skill itself can live elsewhere when you invoke the script by its absolute path.

```sh
python3 scripts/reel.py new starter ../relay
python3 scripts/reel.py board ../relay ../relay-first.jpg
python3 scripts/reel.py frame ../relay ../catch.png 93
python3 scripts/reel.py draft ../relay ../rough-01
python3 scripts/reel.py render ../relay ../finish-01
```

The study runs nine seconds. Catch one is frame 93. Edit the working copy, never the packaged masters. Use new output paths for each iteration. The draft is 540 × 960 at 15 fps with sound, sampling one frame in four. Judge timing and blocking there. Review edge detail, lip of a platform and single-frame contact in a full render. Full resolution streams to the encoder instead of accumulating uncompressed images on disk.

## New episode

```sh
python3 scripts/reel.py new 05 ../episode
python3 scripts/reel.py board ../episode ../staging.jpg 0 1.22 9.93 12.14 22.65 28.72 31.79 35.85
python3 scripts/reel.py audio ../episode ../mix-01
python3 scripts/reel.py map ../episode ../episode/frames.jsonl.gz
python3 scripts/reel.py inspect ../episode 1907
python3 scripts/reel.py render ../episode ../release-01
```

The supplied example times apply to the unedited 05. Replace them with the new times. With no times, board uses `beats`. Pass a project path or one of `00` through `10`. Only local directories or those known IDs are accepted. Use a unique path name for a new project. Render outputs include a fresh map. If the scene changes, regenerate a working map before consulting it again.

`project.json` fields are title (MP4 metadata), seconds (integer seconds easiest), seed (integer for score effects), classic (false for the standard engine), beats (ascending list of unique sample seconds inside the film), cues (array of start, end, text objects in seconds). Use a duration divisible by 1/60 second. For a fractional draft align to 1/15 as well. The last line of scene.js calls `animate(callback,seconds)`. The number must match the JSON. The score has access to `duration` automatically. The renderer reads cues as review points, not as a subtitle track. Change the actual graphics in the JS too.

## Collect

`final.mp4` is the delivery file. Reverify a separately named copy using the project it came from. Supply meaningful unique filenames to pack. The archive command does a byte check and keeps each MP4 unchanged.

```sh
cp ../release-01/final.mp4 ../First-Slice.mp4
python3 scripts/reel.py verify ../episode ../check-01 ../First-Slice.mp4
python3 scripts/reel.py pack ../Collection.zip ../First-Slice.mp4
```

Add additional verified MP4 paths after the first. The archive keeps basenames only. Use one output directory per episode and limit simultaneous encoders to what the machine can sustain. If a process stops, keep only validated outputs. Re-run incomplete work in a fresh directory.

## Editions

The complete ZIP has everything in the compact skill plus original reference MP4s, lossless pre-master FLACs, reference boards, frame maps and timed sound logs. Both have all eleven editable project sources, the exercise, engine, fonts and guides. From the compact skill run `render 05 ../rebuilt-05` through the same CLI, for instance, to regenerate video, board, maps, stems and logs. The technical report reflects the new machine. Fonts, codec builds and raster versions can change pixel values or file size. Use the complete edition to compare against the exact originals.

