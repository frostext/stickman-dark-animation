# Review and fixes

## Before spending the full render

1. Read the premise off the first frame at phone size. If nothing is at stake, move the opening later. Watch a silent draft. Identify the protagonist, rule, decision and outcome without relying on a last line.
2. Sample every contact and change of possession. Confirm reach, bent joints, clear silhouettes, ground support, constant prop identity and continuous motion under camera movement. Check the midpoint of the fastest pan. Check the boundary of the widest and lowest view. Verify the farthest actor is still readable.
3. Play with audio. Check first attack, repeated rhythm, quiet pause, reveal, recoil and tail. Listen for harsh strikes and abrupt cutoffs. Check a mono phone-sized playback. The score should change when the behavior changes.
4. Review captions at onset, full opacity and exit. In-world labels may continue offscreen, but the audience needs a clear reading window first. Watch a normal-speed draft at small size. The last line should not obscure the action or leave the frame during its intended reading window.

## Inspect the actual export

Rendering creates `board.jpg` from source poses, `frames.jsonl.gz` for geometry, `music.wav`, `fx.wav`, `mix.wav`, `events.csv`, `final.mp4`, `technical.json`, `review-frames.csv`, `review-01.jpg` and any later review pages, and `listen.wav` decoded from the AAC. Inspect the review images against the CSV. They are row-major contact sheets taken from the encoded video. The final partial page may have empty cells. The render board has small frame labels for production use only. None are burned into the final movie.

The technical check reads stream metadata, tests the timestamps of all video packets after sorting by presentation time, decodes the full picture and sound, looks for consecutive matches at 202 × 360, measures integrated loudness and true peak and records a SHA-256 digest. It also captures the first and last frames, the midpoint of each cue, and samples four frames before, at, and six frames after each beat. Add beats when a scene is too complex for that sampling. Review images and automatic checks cannot establish whether a visual joke works. Play back the actual file if possible. Report only the checks actually performed.

| Check | House target |
| --- | --- |
| Raster and timing | 1080 × 1920, exact 60/1, length × 60 frames, consecutive PTS increments of 1/60, starting at zero |
| Encode | H.264, yuv420p, limited range, BT.709, GOP ceiling 120, CRF 15 for 01–10 and 14 for 00, fast start |
| Audio | AAC stereo, 48 kHz, target 256 kb/s, duration within .03 s, small start offset |
| Sound | Around −15.2 integrated LUFS and peak below −1 dBTP. Measured examples 01–10 ranged from −15.3 to −15.2 LUFS. |
| Motion | Investigate all duplicate candidates. Rerender a genuinely stalled sequence. Check for arbitrary motion or floor sliding even with zero matches. |
| Story | Each attempt leaves evidence. The event causing the change is legible. Show the effect on the group before fading. |

The originals have a BT.709 color matrix. Some original exports report unspecified primaries and transfer. Their pixels are preserved in the bundle. New exports explicitly write matrix, primaries and transfer. External verification flags missing metadata for review. A technical failure during render can leave unverified.mp4 in the output directory. Diagnose it and render to a new directory. Do not deliver an unverified work file. Warnings in technical.json are prompts for a human or agent review. Record the actual finding and retest if a change is made.

## Known failure modes

| Symptom | Correction |
| --- | --- |
| Hero hidden by a cart | Separate work surface and foreground apron. Keep head, wrist and the lifted object above the counter. Recheck the transition into the shop in 05. |
| Miners float above a slab | Draw platform before character. Place the top at the foot plane. Inspect the heel against the brightest edge. |
| Gap below moving waves | Extend the fill under the farthest corner of the widest shot, including roll and shake. Test 08 at the boat turn. |
| Prop vanishes on the catch | Use continuous endpoint interpolation. Stop the free prop on the same frame the attached copy takes over. |
| Halo washes out the face | Reduce radius or opacity of the local glow. Preserve the dark mouth and eye shapes on a bright head. |
| Actors change badges or direction | Check costume mapping and signs of local X after a parent transform. Reestablish geography before a change of axis. |
| Caption flicks or appears too narrow | Inspect the actual selected font. Shorten the phrase or move the sign to a flatter view. Check start and end in the map. |
| Numbers align but audio feels late | Compare the attack peak with the event. Pre-roll the whoosh. Anchor the short transient to impact. |
| Audio is aggressive | Lower the offending event before the limiter. Thin the layer behind it. Re-measure the encoded file. |
| Stage reader reports bad duration or unknown helper | Match project seconds to animate. Check classic versus standard. Keep local variable names clear of global helpers. |
| Individual frames differ from animation | Reset seeds before loops. Calculate from absolute time. Remove state carried across frames. |
| Frame generation stops early | Read the first Node error before FFmpeg's broken pipe. Check for negative radii, undefined colors, invalid key intervals and insufficient disk. |

## Handoff

For an MP4 request, deliver just the final film and a short identifying line. For a ZIP of films, rerun the verification on renamed copies and pack only those copies. For a request for a reusable project, include its scene, score, project manifest, any extra project assets, the shared engine, dependency specifications and font notices. Keep private paths, caches, API keys, unrelated footage and unsent work out of any handoff.

## Package self-test

From an unmodified extracted skill directory run `python3 scripts/check_bundle.py`. It checks every entry in the included integrity manifest, all project durations, footage and FLAC specifications when the full edition is available, and the continuity of every recorded frame number and sample index. It also renders a starter contact frame and a board in an isolated temporary directory. For creative testing, use `new` and edit the copy, then run a full render. The manifest describes the packaged files, so reusing it after deliberate edits will correctly show differences.

