# [@shade.dailyy](https://www.instagram.com/shade.dailyy/)

**Glow Reels** · A filmmaking skill for animated stories told through movement, music and a few words.

[![Four scenes in motion. A miner opens a gemstone, a band takes the stage, a balloon climbs and a rocket launches.](docs/showcase.gif)](#film-library)

**[Watch the films](#film-library)** · **[Make a reel](#quick-start)** · **[Use with an agent](#give-the-skill-to-an-agent)** · **[Study a scene](#inside-one-more-audition)** · **[Production guides](#production-guides)**

A runner falls, so the other competitors carry the finish line back. A job applicant gets turned away, then finds the interviewer at his own door. In these films the object you see at the beginning tells you what changed at the end.

This repository contains **28 videos** spanning 11 minutes and 27 seconds, **11 editable short films**, a **nine-second practice scene**, and **16 earlier reference cuts**. The production engine draws every frame locally and synthesizes the music and effects.

| Start here | What you can do |
| --- | --- |
| [Room for One More](assets/masters/Room-for-One-More.mp4) | Watch five applicants turn rejection letters into paper planes. [Open the original scene](assets/scenes/00/scene.js). |
| [Stepping Stones](assets/archive/Stepping-Stones.mp4) | Study the earlier ensemble story. Each insult lands somewhere the main character can stand. |
| [Pass It On](assets/archive/Pass-It-On.mp4) | Rebuild a four-person handoff, change the color of the star and time the catch. |
| [Local screening room](gallery.html) | After downloading the repository, open `gallery.html` in a browser. Search, filter, play films and open the corresponding source files. |

## Quick start

### Get the original masters

All 28 films play directly from the downloaded gallery. For 14 larger films, the gallery uses smaller viewing copies with the same dimensions, frame count and sound. The [original MP4 data](originals/) is stored in numbered parts.

To edit or publish from the original files, run this once from the repository root with Python 3.12. No additional packages are needed.

```sh
python3 scripts/restore_originals.py
```

The [restore script](scripts/restore_originals.py) creates a separate `glow-reels-originals` folder beside this repository, rebuilds the 14 MP4s and checks every file against the [original checksums](originals/inventory.json). Open that folder’s `gallery.html` to watch the masters. You can pass a different new folder as the last argument.

Use a local copy of this folder. Keep `README.md`, `SKILL.md`, `assets/`, `docs/` and `scripts/` together. The README links to files in the repository. To watch without installing anything, open the downloaded `gallery.html` or an MP4 directly.

For rendering, install **Python 3.12**, **Node.js with npm**, and **FFmpeg with ffprobe, libx264 and AAC**. Run these commands from the folder containing `SKILL.md`. Use trusted scene and score files because the renderer executes them.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
npm install --include=optional --no-audit --no-fund
python3 scripts/reel.py doctor
python3 scripts/check_bundle.py
```

On Windows, activate the environment with `.venv\Scripts\Activate.ps1` in PowerShell and use `python` for the remaining Python commands. See [setup and font options](references/running.md) if a tool is missing.

### Make the nine-second test film

```sh
python3 scripts/reel.py new starter ../relay
python3 scripts/reel.py board ../relay ../relay-board.jpg
python3 scripts/reel.py frame ../relay ../catch.png 93
python3 scripts/reel.py draft ../relay ../relay-draft
python3 scripts/reel.py render ../relay ../relay-final
```

The first catch happens at **frame 93**, or **1.55 seconds**. Compare your still with the [reference MP4](assets/archive/Pass-It-On.mp4). The full render writes `../relay-final/final.mp4`. The draft uses 540 × 960 at 15 fps for quick timing checks. Use fresh output paths on each iteration.

### Start an original story

Copy an existing project when its mechanics suit the idea. For a job story, try `python3 scripts/reel.py new 05 ../new-story`. Edit the three files in the new directory.

| File | What to change |
| --- | --- |
| [project.json](assets/scenes/05/project.json) | Title, duration, random seed, review moments and caption windows. |
| [scene.js](assets/scenes/05/scene.js) | Characters, poses, motion paths, prop ownership, camera, lighting and visible words. End with the same duration as the manifest. |
| [score.py](assets/scenes/05/score.py) | Melody, rhythm, timed effects and the pause before the payoff. |

A cue in the manifest tells the reviewer **when to look**. The drawing code controls **what appears**. Change both when revising text. For a lighter starting point, use the [annotated practice scene](assets/scenes/starter/scene.js).

## Give the skill to an agent

Point a coding agent at [SKILL.md](SKILL.md). For a local Codex installation, place the folder named `create-glow-reels` under `~/.codex/skills/`, open a new session and invoke `$create-glow-reels`. An agent with shell access can also work directly from the extracted folder.

> Use $create-glow-reels to make an original 34-second vertical film. Four coworkers are trapped in a blackout. A mistake in the first second should help someone in the last shot. Give each person a distinct action, make the second attempt funny, and let the audience understand the ending before the final line. Study Light Travels and Night Shift for timing. Create a new scene and score, render at 1080 × 1920 and 60 fps, then inspect the final picture and sound. Return the finished MP4.

## Film library

The stills appear in the same order as the rows below them. **Film titles open MP4s.** Each **frame** link opens a still from that cut. **Source** leads to a rebuildable project. A dash marks a finished reference. Refrains include on-screen lines and short descriptions of recurring visual ideas. Some give away the ending.

[Work](#work-and-creative-freedom) · [Teamwork](#teamwork-and-rescue) · [Failure](#failure-and-second-chances) · [Split screen](#split-screen-choices) · [Comedy](#everyday-comedy-and-small-wins) · [Early shorts](#early-illustrated-shorts) · [Practice](#practice-scene)

### Work and creative freedom

Watch what happens when the person who was judged gets to make the next decision.

![Room for One More, The First Slice, One More Audition, Cut the Strings](docs/collection-1.jpg)

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**Room for One More**](assets/masters/Room-for-One-More.mp4)<br>40 s | Five job seekers fold rejection papers into a way out. | *We’re hiring* | [Frame](docs/frames/00.jpg) · [Source](assets/scenes/00) |
| [**The First Slice**](assets/masters/05-The-First-Slice.mp4)<br>37 s | A novice opens a pizza cart. A familiar face applies for work. | *Start Monday.* | [Frame](docs/frames/05.jpg) · [Source](assets/scenes/05) |
| [**One More Audition**](assets/masters/06-One-More-Audition.mp4)<br>31 s | Three failed solos become a band when a fourth performer counts them in. | *Together.* | [Frame](docs/frames/06.jpg) · [Source](assets/scenes/06) |
| [**Cut the Strings**](assets/masters/03-Cut-the-Strings.mp4)<br>30 s | Four puppets take the strings that controlled them and invent a game. | *Your move.* | [Frame](docs/frames/03.jpg) · [Source](assets/scenes/03) |

### Teamwork and rescue

Follow the handoff. At least one person has to change course for the group to succeed.

![Bring the Finish Line, Light Travels, Night Shift, Let Go](docs/collection-2.jpg)

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**Bring the Finish Line**](assets/masters/01-Bring-the-Finish-Line.mp4)<br>31 s | One runner falls. Three rivals lift something nobody expected to move. | *We finish together.* | [Frame](docs/frames/01.jpg) · [Source](assets/scenes/01) |
| [**Light Travels**](assets/masters/02-Light-Travels.mp4)<br>30 s | A rooftop blackout spreads across the city. So does a single spark. | *Light travels.* | [Frame](docs/frames/02.jpg) · [Source](assets/scenes/02) |
| [**Night Shift**](assets/masters/08-Night-Shift.mp4)<br>34 s | A boat approaches the rocks while three cyclists power a broken lighthouse. | *Someone needs your light.* | [Frame](docs/frames/08.jpg) · [Source](assets/scenes/08) |
| [**Let Go**](assets/masters/07-Let-Go.mp4)<br>33 s | Four balloonists weigh their baggage against a wall of peaks. | *Let go. Rise together.* | [Frame](docs/frames/07.jpg) · [Source](assets/scenes/07) |

### Failure and second chances

Keep an eye on the trace each attempt leaves behind.

![Every Hit Counted, The Cracked Pot, Test Flight 04, Stepping Stones](docs/collection-3.jpg)

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**Every Hit Counted**](assets/masters/04-Every-Hit-Counted.mp4)<br>32 s | The smallest miner steps up to a rock covered in everyone else’s cracks. | *Every hit counted.* | [Frame](docs/frames/04.jpg) · [Source](assets/scenes/04) |
| [**The Cracked Pot**](assets/masters/09-The-Cracked-Pot.mp4)<br>33 s | A carrier finishes empty-handed. The camera goes back to find the missing water. | *Look what you grew.* | [Frame](docs/frames/09.jpg) · [Source](assets/scenes/09) |
| [**Test Flight 04**](assets/masters/10-Test-Flight-04.mp4)<br>40 s | Four engineers find a use for three crashed rockets. | *Built from every failure.* | [Frame](docs/frames/10.jpg) · [Source](assets/scenes/10) |
| [**Stepping Stones**](assets/archive/Stepping-Stones.mp4)<br>19.5 s | A crowd throws insults into a pit. Each one becomes a foothold. | *Another insult, another step* | [Frame](docs/frames/A10.jpg) · — |

### Split-screen choices

Two simultaneous paths let the viewer compare decisions. The two mining cuts change the build-up to the same reveal.

![Motivation and Discipline, Cash Out, The Comeback, One More Swing, One More Swing · Extended](docs/collection-4.jpg)

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**Motivation and Discipline**](assets/archive/01-Motivation-and-Discipline.mp4)<br>18 s | Two climbers take different routes to the same flag. | *Together.* | [Frame](docs/frames/A00.jpg) · — |
| [**Cash Out**](assets/archive/02-Cash-Out.mp4)<br>18 s | One miner keeps betting. The other carries a gem out of the mine. | *Thanks for the tip.* | [Frame](docs/frames/A02.jpg) · — |
| [**The Comeback**](assets/archive/03-The-Comeback.mp4)<br>18 s | One runner clears the fire. The other gets another attempt. | *Try again.* | [Frame](docs/frames/A05.jpg) · — |
| [**One More Swing**](assets/archive/One-More-Swing.mp4)<br>14 s | One miner quits at 99. The second raises the pickaxe once more. | *One more.* | [Frame](docs/frames/A09.jpg) · — |
| [**One More Swing · Extended**](assets/archive/One-More-Swing-Extended.mp4)<br>17 s | The extra three seconds start the count earlier and stretch the suspense. | *100 swings* | [Frame](docs/frames/A08.jpg) · — |

### Everyday comedy and small wins

A familiar object establishes the rule. The punchline arrives when someone tests it.

![Return to Sender, Kindness Grows, Read the Sign, Snooze, Start Small](docs/collection-5.jpg)

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**Return to Sender**](assets/archive/01-Return-to-Sender.mp4)<br>24 s | A cannon fires a little too close to a waiting tennis racket. | *Return to sender.* | [Frame](docs/frames/A01.jpg) · — |
| [**Kindness Grows**](assets/archive/02-Kindness-Grows.mp4)<br>27 s | A passerby shares an umbrella with a seedling and returns to find a canopy. | *Kindness grows.* | [Frame](docs/frames/A03.jpg) · — |
| [**Read the Sign**](assets/archive/03-Read-the-Sign.mp4)<br>26 s | A rocket pack meets a door marked PULL. | *Read the sign.* | [Frame](docs/frames/A04.jpg) · — |
| [**Snooze**](assets/archive/04-Snooze.mp4)<br>26 s | A spring-loaded bed launches a sleeper into a race against the clock. | *Back to bed.* | [Frame](docs/frames/A06.jpg) · — |
| [**Start Small**](assets/archive/05-Start-Small.mp4)<br>31 s | A tiny domino sets a line of increasingly heavy blocks in motion. | *Start small.* | [Frame](docs/frames/A07.jpg) · — |

### Early illustrated shorts

Compare a night scene with its daylight version, or watch how a story reads with the soundtrack removed.

![One More Step, One More Step · Silent, Until It Drops, I’d Rather Be a Toaster, AI Paycheck After Dark](docs/collection-6.jpg)

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**One More Step**](assets/archive/One-More-Step.mp4)<br>14 s | A rooftop runner crosses the line left by yesterday’s effort. | *You just beat yesterday.* | [Frame](docs/frames/A11.jpg) · — |
| [**One More Step · Silent**](assets/archive/One-More-Step-Silent.mp4)<br>14 s · silent | The same race plays through gesture and the moving finish line alone. | *A step past yesterday* | [Frame](docs/frames/A12.jpg) · — |
| [**Until It Drops**](assets/archive/Until-It-Drops.mp4)<br>15.5 s · silent | A basketball player keeps shooting as moonlight gives way to morning. | *One more shot* | [Frame](docs/frames/A13.jpg) · — |
| [**I’d Rather Be a Toaster**](assets/archive/Id-Rather-Be-a-Toaster.mp4)<br>12.33 s | A new robot employee discovers payday in a bright office. | *A change of career* | [Frame](docs/frames/A15.jpg) · — |
| [**AI Paycheck After Dark**](assets/archive/AI-Paycheck-After-Dark.mp4)<br>12.33 s | The office joke returns in a moonlit skyline with a different caption treatment. | *The first paycheck* | [Frame](docs/frames/A14.jpg) · — |

### Practice scene

Use this short exercise to test a new installation before starting a full episode.

| Film and length | Story | Refrain | Study |
| --- | --- | --- | --- |
| [**Pass It On**](assets/archive/Pass-It-On.mp4)<br>9 s | Four people pass a star. Track the wrist, airborne arc and catch. | *Pass it on.* | [Frame](docs/frames/starter.jpg) · [Source](assets/scenes/starter) |

All 28 videos are vertical 1080 × 1920. The 11 principal projects and the practice scene run at 60 fps. The five early illustrated cuts run at 30 fps. [Catalog data](docs/catalog.json) includes frame counts, sound availability, still positions and source paths for each film.

## Inside One More Audition

Three musicians are rejected separately. A small conductor brings them back. The audience hears the solution as the instruments enter one at a time.

![Four moments from the audition. A judge rejects a solo, the conductor gives the count, the band plays, and the verdict changes.](docs/audition.jpg)

| Story beat | Time | What to look and listen for |
| --- | --- | --- |
| Three interruptions | 2.17, 4.89, 7.61 s | The red votes stop the solos. Each abrupt silence makes the next entrance feel riskier. |
| A new plan | 12.60 s | The conductor gives four cues. At 125 BPM each beat takes 0.48 seconds. |
| The band forms | 14.52, 16.44, 18.36 s | Drums, guitar and piano return in the same order as the auditions. Each new player keeps the others audible. |
| The room changes | 22.64, 23.12, 23.60 s | The three judges change their votes one beat apart. Watch the performers keep playing. |

[Play the film](assets/masters/06-One-More-Audition.mp4) · [Read the staging](assets/scenes/06/scene.js) · [Read the score](assets/scenes/06/score.py) · [Listen to the lossless mix](assets/masters/06.flac) · [Check cue times](assets/maps/06-audio.csv) · [See the board](assets/masters/06-board.jpg)

To inspect an exact moment, use `python3 scripts/reel.py inspect 06 871`. The nearest frame to the first downbeat is 871. The music begins at sample 696,960. At 60 fps and 48 kHz, each frame spans 800 samples. Calculating from the original beat time prevents drift over a long phrase.

## How a film is made

1. **Start with the last image.** Write what the audience assumes at the opening and what the same object will mean at the end. Try watching the reversal without the final caption.
2. **Assign each person a decision.** Separate the person who struggles, the one who notices and the one who takes a risk. Keep accessories and screen direction consistent.
3. **Block the action.** Place the floor, obstacles and destination first. Mark each approach, contact, release and reaction. At a handoff, draw the object once and anchor it to the correct wrist.
4. **Move the camera with the action.** Establish the distance, show the detail that changes the plan, then widen to reveal the consequence. Check the middle of every fast move for clipped props.
5. **Light the story.** Use silver for the ensemble, gold for the active choice, red for a setback and cyan for a cool accent. Reserve the brightest point for what matters now.
6. **Build the soundtrack.** Place the impact before arranging the music around it. Leave a small gap for a discovery. Change the instrumentation when a new character takes over.
7. **Render and review.** Check the board, play the draft muted and with sound, then render full quality. Inspect the exported frames around each cue, listen to the encoded audio and read the technical report.
8. **Deliver the reviewed cut.** Keep separate drafts and final exports. Verify any renamed MP4 against its original project, then package only the requested films.

### Output and verification

| Output | Purpose |
| --- | --- |
| `final.mp4` | 1080 × 1920, 60 fps H.264, BT.709, stereo 48 kHz AAC at a target 256 kb/s. |
| `board.jpg` and `review-*.jpg` | Compare source poses with decoded frames before, at and after story beats. |
| `frames.jsonl.gz` | Per-frame camera, pose, joints and drawn text. The eleven archived films have **22,260** records. |
| `events.csv` and `review-frames.csv` | Find the sound call and the frame used for each review sample. |
| `mix.wav`, `music.wav`, `fx.wav` and `listen.wav` | Compare the mix, listening stems and decoded soundtrack. The stored pre-masters use lossless FLAC. |
| `technical.json` | Check duration, frame timing, duplicate candidates, loudness, peak level and file digest. |

```sh
cp ../relay-final/final.mp4 ../Pass-It-On.mp4
python3 scripts/reel.py verify ../relay ../relay-review ../Pass-It-On.mp4
python3 scripts/reel.py pack ../Reviewed-Reels.zip ../Pass-It-On.mp4
```

Use additional uniquely named MP4 paths to make a collection. A passing technical check still needs a visual and listening pass. A stalled character can hide behind moving rain, and a correctly timed impact can still sound too sharp.

## Production guides

| Guide | What it answers |
| --- | --- |
| [Running and handoff](references/running.md) | How do I set up the environment, make a draft and export a collection? |
| [Story and directing](references/directing.md) | Where should a 35-second film turn, and how do I shorten it? |
| [Episode index](references/episodes.md) | Which original project shows the movement or transition I need? |
| [Animation and art](references/animation.md) | How do I pose a character, attach a prop, move the camera and style a caption? |
| [Music and sound](references/audio.md) | How do I compose a motif, synchronize steps and mix a reveal? |
| [Frame records](references/frames.md) | How do I inspect one frame, locate a handoff and fix a jump? |
| [Review and fixes](references/review.md) | How do I catch wrong frame timing, missing ground, clipped type or aggressive audio? |

**Fonts.** The renderer uses Avenir Next and Helvetica Neue when installed. The included fallback fonts are [Poppins Bold](assets/fonts/OFL-Poppins.txt) and [Liberation Sans Bold](assets/fonts/LICENSE_LIBERATION). Set `GLOW_FONTS=bundled` to test the fallback pairing. Recheck line breaks on a new machine.

[Instagram · @shade.dailyy](https://www.instagram.com/shade.dailyy/) · [Back to the film library](#film-library)

