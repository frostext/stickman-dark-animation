# Solo auditions, 125 bpm
rhythm(.03,.48,1.28);thunk(.21,.32,0);beat(1.89,.61)
strum(2.72,D,1.14);strum(3.41,Bb,1.16);strum(3.89,C,1.17);strum(4.37,F,1.15)
for j,n in enumerate([65,69,72,74,77,76,72,69]):piano(5.44+j*.24,n,1.01,.17,.65)
for s in [2.17,4.89,7.61]:
 music[:,round(sr*s):round(sr*(s+.51))]*=np.clip(1-42*T(.51),0,1)
 thunk(s,.51,.11)
 q=T(.51);mix(fx,s,(osc(147,q)+.63*osc(153,q)+.23*osc(3*147,q))*np.minimum(1,240*q)*np.minimum(1,(.51-q)*27),.108)
 boom(s,36,.26)
pad(8.21,3.2,D,.72);steps(9.04,11.36,.274,.64);piano(9.3,57,.7);piano(10.48,62,.7);bell(11.78,81,.74)
for j in range(4):clang(12.60+.48*j,729 if j else 947,.097,.03,.14);thunk(12.6+j*.48,.21,.21)
for i,ch in enumerate([F,F,F,C,D,Bb,C,F,F]):
 a=14.52+i*1.92
 rhythm(a,.48,1 if i<5 else 1.18)
 if i>0:
  for beat0 in [0,.72,.96,1.44]:strum(a+beat0,ch,.74 if i<2 else .52)
  bass(a,ch[0],1.82,.68)
 if i>=2:
  ns=[[65,69,72,77,76,72],[67,72,76,79,76,72],[69,74,77,81,79,77],[70,74,77,82,81,77],[67,72,76,79,77,76],[65,69,72,77,81,84],[77,72,69,65,60,53]][i-2]
  for j,p in enumerate([0,.24,.48,.96,1.44,1.68]):piano(a+p,ns[j],.71,.11,.88)
 if i>=4:silk(a,ch[-1]+12,1.6,.86);pad(a,1.87,ch,.66)
for i,z in enumerate([22.64,23.12,23.6]):bell(z,[77,81,84][i],.84)
sweep(23.23,.81,.77);crowd(24,4.6,1.22);crowd(26.93,3.68,.77)
