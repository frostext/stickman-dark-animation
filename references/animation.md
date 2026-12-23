# Animation and art

Contents • coordinates • color • rig • camera • contacts • props • type • effects • scene construction

## Coordinates and time

The drawing surface is 1080 by 1920 RGBA. Origin is upper left. Angles are radians. Positive Y goes down. The global `c` is the canvas context. Use `t=tm` as the first statement in your scene callback before any time helper. The callback must be a pure function of that time plus fixed data. Derive the same pose when jumping directly to frame 121 as when playing 0 through 121. Avoid unseeded random, wall clocks and incremental position updates. All layers of a standard scene run in the same JS scope. Use unique names for new top-level helpers. In particular A, B, C, D, R, G, s, u, b, w, c and t are already in use.

| Function | Meaning |
| --- | --- |
| `s(a,b)` | Smooth progress, clamped cubic from 0 to 1 in absolute seconds |
| `u(a,b)` | Clamped linear progress. Use it for an actual ballistic path. |
| `w(in0,in1,out0,out1)` | Smooth entrance, hold, exit. Keep each end ramp nonzero. |
| `b(start,duration)` | Half sine pulse for brief accents |
| `up(start,duration)` | Unit parabolic bounce, zero at both ends |
| `arc(q)` | 4q(1−q) for q in [0,1] |
| `L(a,b,q)` and `lerp(P,Q,q)` | Scalar and point interpolation |
| `add(P,[dx,dy])` and `vec(angle,length)` | Translation and polar offset |
| `k(keys)` and `cr(keys)` | Eased stop at each key or continuous time-aware cubic motion |
| `S(time,a,b)` and `curve(time,keys)` | Explicit time variants for tracing previous positions |

For paths, the first column is seconds, followed by a consistent number of numeric channels. Sort times strictly. Include a value at zero and a final key at duration. Cubics can overshoot, especially across an abrupt stop. Split at contacts or use an eased segment ending exactly at the target. Do not smooth an already physical arc twice. If the vertical drop differs between endpoints, interpolate baseline first, then subtract height times arc for an upward throw.

## Palette and shape

| Element | Value | Use |
| --- | --- | --- |
| World and ink | #010204, #0c1422 | Dark stage and facial details |
| Silver B | #f4f8ff | Ensemble, type and highlights |
| Gold A | #ffce45 | A choice, earned light, active object |
| Cyan C | #6eeeff | Glass, water, sparks and cool highlights |
| Red R | #ff5446 | Broken mechanism or rejection |
| Mint, rose, violet | #78efbf, #f8a8d4, #bda8ff | Secondary costume identifiers |
| Metal and warmth | #8da5bf, #ff922d | Neutral supports and warm material |

Use a narrow outline brighter than the fill, one highlight edge and one shadow plane. Build a silhouette before adding detail. Check a thumbnail at 180 px wide. Give a hero prop one distinctive feature that survives scale changes, such as a crack, printed number, torn edge or colored hinge. Reserve the brightest point for the current action. The built-in stroke stack uses a wide faint halo, narrower halo, colored line and bright thin core. The head has a dark rim and an offset radial highlight. Do not apply a heavy full-frame blur.

## Rig and performance

`man(id,x,y,options)` is the high-level actor. The anchor is near floor level, before the small bob. Nominal body height is about 214 world units times scale. Default scale is .81. At scale 1, hip height is around 100, torso 58, neck 32, head radius 24, two arm segments 37 each and two leg segments 51 each. Front leg width is 5.3, arm 5.1 and spine 6. The rear limbs are darker. Choose a wide shot size that leaves hands distinct. As a guide, 170–270 projected pixels per person works for most actions, 310–530 for close acting. Inspect the actual framing.

| ID | Signature |
| --- | --- |
| 0 | Mint cap |
| 1 | Bun and rose bow |
| 2 | Round glasses and violet tie |
| 3 | Cyan headphones and short moving scarf |
| 4 | Long gold scarf |

Reuse one ID consistently per important person. Additional roles can reuse a base style with a distinct hat, size or `mark`. Use `id` in options to override the recorded identifier when two people share a costume. To extend the cast, add a case to `style` and an accent to `accents`. Use `g:true` for a golden body. A scarf alone does not make the whole figure gold.

- `face` is 1 or −1. Inside the pose the positive X side is always forward. `angle` rotates the whole pose about the hip. `body` leans the torso. `look` changes the neck angle relative to it. Positive look pitches forward. `m` explicitly chooses smile, laugh, shock, sad, hurt, sleep, mad or neutral via an empty string. Do not retain a hardcoded smile through a fall.
- `walk, run, jump, duck, cheer, sad, shock, point, lift, wave, pull, clap` are pose weights, typically 0 to 1. `jump` tucks feet and changes arms. Supply vertical displacement to the anchor yourself. Use `step` for traveled distance when X is unsuitable. A 90-degree turn in place should not advance the step clock.
- `arms:(q,head,hip)=>[frontHand,backHand]` operates in local facing space. Return points relative to the actor, often `add(q,[58,-8])`. Move gradually through the reach. A hand far beyond 74 units from the shoulder straightens and stretches its arm. Move the shoulder, bend the knees or move closer. Check paired legs for the analogous 102-unit reach.
- `prop:(hands,q)=>{...}` draws after the back arm and torso but before the front arm. `mark:(q,head,hands,hip)=>{...}` draws details after the face. Providing mark replaces the costume callback. Retain it by first calling `style(id,t,speed)(q,head,hands,hip)`.
- `man` returns head, q (shoulder), hip and both hands in the current parent coordinate space. A carried tool drawn immediately beside the actor can use `pick(...p.hands[0],angle)`. Nested under a tilted basket, those anchors are basket coordinates. Keep the tool inside that transform or convert it through the same matrix. A lower-level `actor` takes a complete pose. Read `actors.js` when a climbing, cycling or seated pose needs explicit feet or elbows.

### Contact pass

Start with the fixed object. Pick a grip in its coordinates. Offset the character so the shoulder is within reach of that grip. For a swing, give the tool an explicit pivot, rotate both the shaft and hand around that pivot, then compute the tip. Hit the rock when the tip reaches its edge. One to three frames of recoil, a few fragments at the tip and a small body compression sell the impulse. The spark, dust and sound share the same time. Shift a body during a pull before the heavy object gains speed. Read 04 for a worked strike.

For an airborne pass, let the giver load for 8–18 frames. Use a fixed release point and a planned catch point for long throws. The starter interpolates between live hands over a short arc. At the boundary the object is drawn exactly once. Show weight arriving in the catching shoulder and wrist. Keep the new grip during the next move. A dropped object can spin in flight, rebound with a much smaller height and settle with friction. A bounce that gains energy needs a visible cause.

For a walk close-up, tag heel contacts. Keep the stance foot planted while the hip passes over it. Swing the free foot with toe clearance before it settles. For strict contact replace the built-in stride with `feet` or a custom `pose`. Film the ground reference and verify drift on a small strip. Normal sway is unsuitable for someone standing rigidly on a narrow beam. The queue in 00 uses a baked foot track before the fall. Do not drive a jump by changing only the leg shape.

## Camera and layering

`film(t,shots,draw,{back,shake,roll,tint})` clears the stage, sets eyeX, eyeY and zoom, draws back in screen space, adds atmosphere, then calls draw inside a world transform. shots is either [cameraX,cameraY,zoom] or keys [seconds,cameraX,cameraY,zoom]. Camera center lands at (540,960). Without shake or roll, screenX = 540 + zoom × (worldX − cameraX) and screenY = 960 + zoom × (worldY − cameraY). Increase zoom to move closer. Keep zoom positive. Roll in radians. Shake is a short world-unit displacement. Prefer a pulse of 3–9 units over .12–.30 seconds for an impact. Test a locked hold when the frame contains small text.

A useful draw order is sky, distant silhouettes, floor and fixed structures, rear characters, moving mechanism, contact character, foreground occluders and evidence of the action. Draw screen-space captions and confetti after film. Use `at(x,y,rotation,scale,callback)` and `fade(alpha,callback)` to isolate transforms. Always pair manual save/restore. Cover the camera footprint plus overshoot and shake, including under the surface of water. At zoom z the unrotated visible half-extents are 540/z and 960/z.

`vista(f,level,offset,city)` draws dawn and parallax hills or a skyline. Use eyeX for offset and 1 for city. `base(left,right,y,color,depth)` uses absolute endpoints. `box(x,y,width,height,fill,radius,edge,strokeWidth)` uses width and height. `circle`, `oval`, `poly`, `line`, `quad`, `ring`, `grad`, `rim` and `glow` are shared primitives. Use six-digit hex for colors when a helper appends alpha. A local seed before a particle loop keeps the same particles alive as time advances. Make motion deterministic by indexing their launch times and ages. `star` flashes once, `blast` adds fragments, `pop` emphasizes a head, `trace` samples a historical path. The four-point spark has a white core. Change the hue of the halo, arrival flash and final burst together for a coherent color change. Avoid covering eyes, impacts or final lettering.

## Type

Use physical signs for a world rule or decision. `label(x,y,msg,col,size,width,angle)` lives inside the camera. `letters` draws centered sign text. `sub(t,start,end,msg,col,y,size)` lives outside the camera. It centers at x 513, limits width to 882, rises by 14 px, settles from a small scale accent and fades over about .25 s at each end. Most final phrases are 2–5 words at 63–82 px around y 300–430. Start there, then check contrast over the actual picture. For new designs allow room for controls at right and bottom. Try keeping critical type in x 85–935 and y 250–1500, then preview the actual destination overlay. This is a design margin, not a platform guarantee.

Do not rely on text compression to rescue a long line. Shorten it, adjust size or make two deliberately spaced lines. Inspect at the largest zoom and smallest phone view. Signs may intentionally leave frame after the viewer has read them. Important phrases should have an uninterrupted readable window. If the ending works silently without a slogan, a final glance may be enough.

