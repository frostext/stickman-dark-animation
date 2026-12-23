# Music, sound design and sync

## Architecture

The audio is synthesized locally at 48,000 Hz in stereo. No recordings, external samples or streaming music are required. Listen to an existing master first. The lossless FLAC file in the GitHub edition is the stereo mix immediately before final loudness gain, limiting and AAC encoding. One visual frame covers exactly 800 audio sample positions per channel.

The runner executes engine/sound.py, engine/instruments.py, each project's score.py and engine/mix.py. The base synth owns the oscillator, filter, piano, pad, transient and room functions. The instrument layer adds patterns and story cues. score.py is a list of timed Python calls in a prepared namespace. Use the CLI to run it. Its inputs include `duration`, `plan`, `sr`, `r`, `np`, `music`, `fx` and the helpers. music and fx each have shape (2, round(duration × 48000)). Left is row zero. The base noise source uses seed 487. The standard instrument stream uses 591 plus the project seed. Classic mode shares the original base stream. Change the project seed to vary texture reproducibly.

## Compose in passes

1. Mark actual contacts before writing music. For a thrown object mark wrist release, wind peak, catch and reaction. For a hard cut mark the frame the material separates. Give the crucial collision a high transient and a lower body. A tiny echo or rattle can follow.
2. Pick a time signature and phrase length. Use `bar=240/BPM` for four beats. At 125 BPM beats are .48 seconds or 28.8 frames. Calculate each event from the original downbeat, then round it for a visual key. Repeatedly adding 29 frames will drift. Musical accents can land between frames. The score supports sample-accurate onsets.
3. Write a recognizable 3–5 note figure. Let its contour change with the protagonist. Give a hesitant attempt a gap, then let other roles add countermelody or bass on the next pass. Move the harmonic resolution onto the result. Make the proof audible even with the screen turned away.
4. Keep a bed of room or weather only where useful. Pull it down when it masks a critical cue. Follow screen position lightly with stereo placement. A centered lead and paired accents around ±.2 are easy to follow on a phone. Avoid excessively wide opposing sounds. Check a mono fold-down.
5. Leave time for decay. The mix already fades the last .94 seconds (1.04 in 00). Finish important notes earlier. Inspect the encoded AAC as well as the WAV. If a scene is silent by request, remove the audio after the standard render and verify that alternate deliverable separately.

## Score vocabulary

Most times and lengths are seconds. Musical notes use MIDI numbers with 69 at 440 Hz. Functions with frequency arguments expect Hz. Pan lies between −1 and 1. Example values below are usable starting points. For exact envelopes and argument order open the implementation.

| Call | What it does |
| --- | --- |
| `motif(0,2.0,'dmbf',2,0,.78)` | Four 2-second bars, transposed two semitones, piano style, level .78 |
| `piano(1.25,64,.65,-.1,1.1)` | Felt attack, imperfect partials, detuning, controllable decay |
| `pad(2,2.5,D,.72)` and `silk(2,64,1.9,.63)` | Sustained harmony or one bowed tone |
| `note(1,76,.55)`, `string(1,64,.6)`, `strum(1,F,.7)` | A plink, plucked string, chord staggered by .009 seconds |
| `rhythm(0,.48,1)` | Eight half-beat steps. Its second parameter is seconds per beat despite the local name bpm. |
| `steps(1,3,.24,.45)` and `step(3,.5,-.1)` | Footfalls or a single landing. Match the actual stride. |
| `wind(2,.62,.067,1900,.18)` | Filtered air with a shaped envelope. Start before impact. |
| `paper(1,.8,.1,.18)`, `thunk(1.22,.68,.2)` | Flutter and a blunt wood-like contact |
| `clang(2,780,.055,.1,.54)` | Metallic partials, frequency in Hz, amplitude, pan, ringing length |
| `stone(2,.9,-.2,480)` | Short attack, metal ring, low hit and debris. Fourth argument sets resonant frequency. |
| `scoop(2,570,135,.72,.045)` | Pitch slide in Hz. Reverse endpoints for ascent. |
| `boom(3,34,.27,1.1)` | Short low accent with MIDI pitch. Use sparingly. |
| `bell(4,78,.7)`, `harp(4,[62,66,69,74],.18,.42)` | Discovery or staggered activation |
| `build(5,6.25)` then `joy(6.25,65)` | Swell to an absolute endpoint, followed by a pitched resolution |
| `rain(0,8,.62)` and `crowd(7,1.5,.7)` | Layered filtered hiss or scattered applause |

The motif alphabet maps d, f, b, c, g, m, a to D minor, F, B flat, C, G minor, A minor and A major voicings. A dash skips a bar. Styles 0–5 are piano with pad, pulsing high notes and sustained strings, playful strums and drums, quick plucked motion, low tension pulse, and melodic lift. Reorchestrate the climax. Reusing a full cue sequence for another story makes different episodes feel interchangeable.

## Worked sync

In 04 the delicate clang starts at 22.42 s, or sample 1,076,160. The nearest frame is 1345. The boulder breaks at 22.8 s, frame 1368. A 0.38-second pause makes the smallest tap feel consequential. In 06 the stops at 2.17, 4.89 and 7.61 rapidly duck the music and let a rejection buzz take over. The same instruments then enter in two-second phrases. Read both scene.js and score.py before changing a tempo.

## Deliver and diagnose

`audio` produces mix.wav, music.wav, fx.wav and events.csv. Music and FX listening stems are dry, individually attenuated if necessary to fit PCM16. They do not sum to the final mix at unity. Several helpers intentionally layer across both buses. Edit the score to remix. The standard master uses short cross-channel reflections, a smooth tanh transfer and fades. FFmpeg measures integrated loudness, applies up to +5.5 dB gain toward −15.18 LUFS, then limits at .81 with 5 ms attack and 94 ms release. Classic 00 keeps its original .52 dB adjustment and .8 limiter. The final file is stereo AAC at a target 256 kb/s.

If the mix sounds brittle, lower the loudest clang, shorten its tail and stagger neighboring triggers. If an impact sounds late, compare the highest transient with the actual contact frame. If there is no body on a phone, add a midrange strike rather than boosting sub-bass. If the limiter is pumping, reduce competing layers in the score. Check quiet transitions, the loudest reversal and the final second on the rendered track.

