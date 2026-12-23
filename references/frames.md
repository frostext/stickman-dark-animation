# Frame records and motion analysis

The full archive contains a generated record of each of the 22,260 visual frames across the eleven originals. It represents staged geometry evaluated from the source. It is independent of compression. The reference videos supply the actual pixels, the score supplies the exact audio synthesis and the scene code supplies every animated prop, particle and transition. The map is a compact way to find a pose in that code.

## Read one pose

```sh
python3 scripts/reel.py inspect 04 1368
python3 scripts/reel.py frame 04 ../split.png 1368
python3 scripts/reel.py board 04 ../before-after.jpg 22.30 22.42 22.60 22.78 22.80 22.90 23.10 23.60
```

Use integer frame numbers starting at 0. A 32-second film has frames 0 through 1919. The start of frame n is n/60 seconds. Its audio covers samples 800n through 800n+799. To target the first frame that satisfies t ≥ a use ceil(60a), accounting for floating point rounding. For t > a use floor(60a)+1. A nearest-frame sound annotation can differ from the first visible frame by one.

A full render writes frames.jsonl.gz to its output directory. Point `inspect` there, for example `python3 scripts/reel.py inspect ../finish-01 93`. To create a new map without encoding, use `python3 scripts/reel.py map ../relay ../relay/frames.jsonl.gz` followed by `python3 scripts/reel.py inspect ../relay 93`. If using the compact edition with an ID, copy the project to a new directory first. IDs refer to the archived maps.

## Map schema

Each gzip file contains newline-separated JSON objects. A row exists for every 1/60-second interval. All numerical fields other than the exact frame and starting sample are rounded to at most four decimals. Use the original JS for subpixel precision.

| Field | Meaning |
| --- | --- |
| frame, seconds, sample | Zero-based indices and start time |
| camera | [world center X, world center Y, zoom, roll in radians, shake X, shake Y] |
| cast | Actors in drawing order, including those drawn offscreen. Empty is valid for a close-up on an object. |
| id, gold, mood, facing, tilt | Costume ID or explicit role ID, body light, expression key, local direction and body rotation |
| head, shoulder, hip | Center points in screen pixels after all parent transforms |
| hands, elbows, knees, feet | Pairs of [x,y] points, front limb first. Feet are ankle anchors before the small toe extension. |
| text | Each entry is [string, center X, center Y, approximate width, alpha]. Includes drawn signs outside the view. |

IDs can repeat across different roles, for instance a musician and a judge with glasses. Track the combination of ID, location and costume. Mirrored faces in a moving object still report their local sign. A point beyond 0–1080 or 0–1920 may be deliberately offscreen. Draw order, occlusion and masking determine visibility. Text width is measured along the transformed writing axis. Angled signs, highlights, fades and neighboring objects still need visual review. Mesh vertices, eye blinks, color, masks, cloth and particle paths live in the JS functions.

The map path uses a tiny raster surface with the full coordinate transforms to skip expensive painting. Use W and H, which remain 1080 and 1920, in new procedural scenes. Avoid using canvas pixel reads or the backing buffer dimensions to decide poses. Use `inkText` for extra labels if they should appear in the map. Only motion expressed through the rig is recorded as joints.

`ID-audio.csv` lists onsets of top-level calls made by the episode score, the nearest visual frame, the exact start sample, helper name, source line and arguments after the time. A motif, crowd, build or run of steps can emit many subevents. Open the helper at that line to trace them. Read the pre-master or render a WAV to evaluate the resulting envelope. The JSON cue list contains selected legibility windows and intentionally differs from full sign lifetimes.

## Repair a handoff

Locate contact in the events CSV. Compare frames n−6, n−1, n, n+1, n+6 and n+14. Read the hand position and the prop function at the boundary. Draw the prop only once. If a wrist jumps, confirm whether you are mixing screen, world and local parent coordinates. If the prop reverses on a turn, keep its release point outside the facing transform. If an object disappears for a frame, give exactly one branch ownership of the boundary. Then review the full-speed action with the impact sound enabled.

To extract an already encoded frame for comparison with the live renderer, run this from the skill root against the full edition.

```sh
ffmpeg -v error -i assets/masters/04-Every-Hit-Counted.mp4 -vf "select=eq(n\,1368)" -frames:v 1 ../split-encoded.png
```

H.264 and chroma subsampling alter edge colors slightly. A large spatial change suggests a different code version, a non-deterministic draw, a missing parent transform or a time calculation error.

