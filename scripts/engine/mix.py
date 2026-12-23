if classic:
    for ch in range(2):fx[ch]+=colored(T(duration),104,1014)*.0018
    v=space(music,.156)+space(fx,.103)
    tt=T(duration)
    v=.872*np.tanh(v*1.53)*np.clip((duration-tt)/1.04,0,1)**1.3*np.minimum(tt*270,1)
else:
    for ch in range(2):fx[ch]+=colored(T(duration),84,1366)*.0019
    v=space(music,.142)+space(fx,.097)
    tt=T(duration)
    v=.873*np.tanh(v*1.64)*np.clip((duration-tt)/.94,0,1)**1.23*np.minimum(tt*280,1)
