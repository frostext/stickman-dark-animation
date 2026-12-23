---
name: create-glow-reels
description: "Write, animate, score and verify original motivational ensemble stick-figure stories in the dark, luminous style of Room for One More, The First Slice and Test Flight 04. Use for finished vertical 60 fps Reels, Shorts, story variations, or edits to these scenes. Includes a local procedural renderer and a stereo music and effects engine."
---

# Create Glow Reels

Make the viewer follow an object, care about a person and see a consequence. Default to a finished 9:16 MP4 when asked for a video. Preserve the requested length, language, cast, sound and number of deliverables. A typical new episode here runs 30–40 seconds with 3–5 active characters, continuous animation and sparse text. The examples have music and effects without dialogue. If given creative freedom, choose the story and complete it.

## Start

1. Treat this directory as the skill root. Read [Running and handoff](references/running.md) for setup, commands and output paths. Run `python3 scripts/reel.py doctor`. Use a separate writable working directory for projects and exports. Only run trusted projects, since a scene and its score are executable.
2. Read [Story and directing](references/directing.md). Pick the closest example in [Episode index](references/episodes.md). Look at its board and relevant moments in the master with sound when available. For the first use, compare 00 for emotional pacing and 05 for a job story. The small edition can regenerate those materials from the same sources.
3. Define the visible problem, who wants what, the changing object, what each person contributes, and the final image. Plan the cause, reaction and change at each beat. If the user asked for storyboard approval, present it before rendering. Otherwise use it internally. For a batch, vary the physical mechanism, camera route, sound palette and ending across episodes.
4. Copy `starter` for a clean four-person example or copy a numbered project for its mechanics. The starter is a nine-second handoff exercise. Write a new story, choreography, props and score for a new request. Reuse the visual language. Renaming a sample or changing only the text will not produce a new episode.
5. Use [Animation and art](references/animation.md) while editing `scene.js`, [Scoring](references/audio.md) for `score.py` and [Frame records](references/frames.md) for exact timing. Keep the project duration and actual animation length aligned. Set `beats` at decisive moments and `cues` at readable text windows in `project.json`. Text is drawn by scene code.
6. Inspect a board, render a motion draft, then make the final. Apply [Review and fixes](references/review.md) to the encoded picture and sound. Recheck the changed beats after fixes. Report real limitations if a dependency, render or review could not be completed.

## House style

- Use a near-black stage, crisp thin silver figures, distinct small accessories and a warm gold accent. Give gold a story reason. Keep faces readable, glow soft and objects simple enough to read at phone size.
- Start with a visible action. Give the viewer the geography before a close-up. Keep props attached through contact and reactions offset in time. Use clear silhouettes over particle density.
- Stage a reversal that reuses something already on screen. Let the result play before the short payoff line. Avoid explanatory title cards, long empty holds and a constant pan across stills.
- Deliver native 1080 × 1920, 60 fps H.264, BT.709, stereo 48 kHz AAC by default. Use a clean final filename. For requested collections verify every file in the ZIP. Keep drafts, stems and diagnostics in the work area unless requested.

## Resource map

- `assets/scenes/00` through `assets/scenes/10` contain individual numbered project directories. 00 has its own staging and baked walk cycle. Prefer 01–10 or starter for new work.
- `scripts/engine` holds the shared drawing, pose, motion, lighting, camera and audio functions. `scripts/stage.cjs` and `scripts/compose.py` run them. `scripts/reel.py` connects them to FFmpeg.
- `assets/fonts` carries the fallback typefaces and their licenses. The full collection also has `assets/masters` and `assets/maps`. [Running and handoff](references/running.md) explains how to rebuild these if space is limited.

