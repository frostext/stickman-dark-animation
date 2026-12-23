# Match releases and catches in scene.js. Resolve after the last upward throw.
motif(0, 1.6, 'dcmb', 2, 0, .71)
for release, catch, pitch in [(.77, 1.55, 69), (2.45, 3.22, 73), (4.21, 4.87, 76)]:
    wind(release-.06, catch-release, .071, 2200)
    bell(catch, pitch, .86)
build(5.72, 6.34)
joy(6.34, 69)
motif(6.4, 2.33, 'f', 2, 5, .74)
crowd(6.66, 1.83, .44)
