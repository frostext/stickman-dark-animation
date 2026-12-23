// A nine-second lab. Replace this story before pitching a new Reel.
// Every position can be recomputed directly at any time. No previous frame needed.
const relay = [160, 415, 665, 920]
const releases = [0.77, 2.45, 4.21]
const catches = [1.55, 3.22, 4.87]
const floorY = 1190

function study(tm) {
  t = tm
  const shots = [
    [0, 212, 1048, 2.0], [.84, 255, 1034, 2.35],
    [1.6, 410, 1022, 1.87], [2.64, 492, 1003, 1.76],
    [3.36, 668, 1020, 2.21], [4.41, 733, 1002, 1.93],
    [4.94, 882, 1030, 2.4], [5.67, 868, 1018, 2.21],
    [6.34, 568, 915, 1.11], [7.4, 540, 899, .99], [9, 540, 917, 1.04]
  ]
  const sunrise = s(5.75, 6.9)
  film(t, shots, () => {
    base(-900, 2200, floorY)
    const crew = relay.map((x, i) => {
      const receive = i ? catches[i-1] : -1
      const give = i === 3 ? 5.72 : releases[i]
      const reach = w(receive-.4, receive-.08, receive+.09, receive+.44)
      const send = w(give-.32, give-.05, give+.06, give+.51)
      const hop = up(6.44+i*.1, .62)
      const pose = man([4, 0, 1, 3][i], x, floorY-86*hop, {
        scale: .86, face:1, g:t>=receive, body:.17*send-.13*reach,
        look: -.21*reach-.35*send-.43*sunrise, jump:hop,
        m:t>=receive?'smile':'', shock: b(receive,.24),
        // Local coordinates about the shoulder. Hold near the chest between passes.
        arms(q) {
          let front = lerp([28,29], [-56,-10], reach)
          front = lerp(front, i===3?[25,-60]:[61,-14], send)
          return [add(q,lerp(front,[47,-44],sunrise)),add(q,[-33,56-97*sunrise])]
        }
      })
      if (i) star(receive,...pose.hands[0],A,65)
      return pose.hands[0]
    })
    // Use the actual moving hands as endpoints so the star cannot pop on a catch.
    let p = crew[0]
    for (let i=0;i<3;i++) {
      if (t < releases[i]) break
      let f=u(releases[i],catches[i])
      p=add(lerp(crew[i],crew[i+1],f),[0,-116*arc(f)])
    }
    let rise=u(5.72,6.34)
    p=lerp(p,[541,758],rise)
    fade(1-s(6.33,6.83),()=>spark(...p,22+7*sin(t*7)+64*rise,A))
    blast(6.34,541,758,A,1.23)
  }, {back:()=>vista(.06+.94*sunrise,945,eyeX,1)})
  sub(t,6.84,9,'Pass it on.',A,395,74)
}
animate(study,9)
