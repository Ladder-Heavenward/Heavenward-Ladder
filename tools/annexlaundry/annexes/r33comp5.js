/* 33·comp5 How Does Software Smooth and Mend a Photo? (computing, rung 33). Techniques: like-with-like, edge-stopping, slope-paste,
   several-shots, merged-light, field-and-cut, across-frames, picture-score, viewer-score.
   Numbers from the page: the least-spread piece 24, 18, 22 gives its average; conductivity g(δ) = 1/(1 + (δ/10)²); a source 100, 104,
   110, 104, 100 pasted between wall ends 20 and 40 gives a middle of 40; a missing pixel is the average of its four neighbours; sharpness
   |a − 2b + c| (30, 70, 35 gives 75); channel gains 100/120 and 100/80; trust min(z, 255 − z); flicker gain to the neighbours' average;
   grain width 6 over five frames falls as 6/√5; α = (I − B)/(F − B), 80/160; each tenfold drop in the mean squared miss adds ten
   decibels; four times the viewers halves the margin. Readings, angles and counts other than the page's are cases.
   No link: the merged-light curve and the broadcast curve need logs and roots that are not exact on a pixel’s readings; the score that
   compares means, spreads and covariance needs whole windows of pixels. */
//@nl
const W_r33comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33comp5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* like-with-like: the average of the neighbouring piece of least spread */
nl('33·comp5.piece',{cite:'the like-with-like technique',mk:()=>pick([{b:24,c:18},{b:20,c:22},{b:80,c:84},{b:100,c:98},{b:50,c:56}]),
  say:(p,x,nm)=>'the piece of least spread round a pixel holds the brightnesses '+nm+', '+p.b+' and '+p.c+'; give the value the pixel takes',
  f:(x,p)=>qpos(x)&&x.p<=255?G_r33comp5(qd(qa(x,Q(p.b+p.c)),Q(3))):null,
  w:(x,p)=>W_r33comp5(qd(qa(x,Q(p.b+p.c)),Q(3)),[['the middle reading is kept, not averaged',Q(p.b)],['only two of the three are averaged',qd(qa(x,Q(p.b)),Q(2))],['the readings are added and not divided',qa(x,Q(p.b+p.c))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.b+' + '+p.c+') ÷ 3 = '+r});
/* edge-stopping: the conductivity across a steepness δ/10, 1/(1 + (δ/10)²) */
nl('33·comp5.cond',{cite:'the edge-stopping technique',mk:()=>({}),
  say:(p,x,nm)=>'heat that stops at edges is run on a photo with conductivity g(δ) = 1/(1 + (δ/10)²), δ the brightness difference between neighbours; two neighbours have δ/10 = '+nm+': give the conductivity between them',
  f:x=>qpos(x)&&x.p<=30?G_r33comp5(qd(Q(1),qa(Q(1),qm(x,x)))):null,
  w:x=>W_r33comp5(qd(Q(1),qa(Q(1),qm(x,x))),[['δ/10 is not squared',qd(Q(1),qa(Q(1),x))],['the 1 below is left out',qd(Q(1),qm(x,x))],['the share that is stopped is given, not the share that flows',qd(qm(x,x),qa(Q(1),qm(x,x)))],['the conductivity is taken to grow with the steepness',qa(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'1/(1 + '+qs(x)+'²) = '+r});
/* slope-paste: the middle of a pasted row, its source bump kept and the misses at the ends met by a line */
nl('33·comp5.paste',{cite:'the slope-paste technique',mk:()=>({R:pick([20,40,60,80,100])}),
  say:(p,x,nm)=>'a row of source pixels 100, 104, 110, 104, 100 is pasted by its slopes between wall pixels '+nm+' on the left and '+p.R+' on the right; give the pasted middle pixel',
  f:(x,p)=>qpos(x)&&x.p<=400?G_r33comp5(qa(qd(qa(x,Q(p.R)),Q(2)),Q(10))):null,
  w:(x,p)=>W_r33comp5(qa(qd(qa(x,Q(p.R)),Q(2)),Q(10)),[['the source is pasted as it is, seam and all',Q(110)],['the source’s bump is dropped, leaving the line',qd(qa(x,Q(p.R)),Q(2))],['the bump is measured from 104, not from the ends’ 100',qa(qd(qa(x,Q(p.R)),Q(2)),Q(6))]]),
  ln:(x,p,r)=>'110 + (('+qs(x)+' − 100) + ('+p.R+' − 100))/2 = '+r});
/* slope-paste: a hole filled with no source, each missing pixel the average of its four neighbours */
nl('33·comp5.fill',{cite:'the slope-paste technique',mk:()=>pick([{a:60,b:64,c:68},{a:100,b:96,c:104},{a:30,b:40,c:50},{a:120,b:124,c:116}]),
  say:(p,x,nm)=>'a scratch is mended with no source; a missing pixel’s four neighbours read '+nm+', '+p.a+', '+p.b+' and '+p.c+': give the fill',
  f:(x,p)=>qpos(x)&&x.p<=400?G_r33comp5(qd(qa(x,Q(p.a+p.b+p.c)),Q(4))):null,
  w:(x,p)=>W_r33comp5(qd(qa(x,Q(p.a+p.b+p.c)),Q(4)),[['only the row neighbours are averaged',qd(qa(x,Q(p.a)),Q(2))],['one neighbour is left out',qd(qa(x,Q(p.a+p.b)),Q(3))],['the sum is divided by five, as if the pixel counted too',qd(qa(x,Q(p.a+p.b+p.c)),Q(5))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+' + '+p.c+') ÷ 4 = '+r});
/* several-shots: sharpness as the size of the second difference |a − 2b + c| */
nl('33·comp5.sharp',{cite:'the several-shots technique',mk:()=>pick([{a:30,c:35},{a:50,c:51},{a:20,c:24},{a:60,c:70}]),
  say:(p,x,nm)=>'in one shot of a focus stack three pixels in a row read '+p.a+', '+nm+' and '+p.c+'; give the middle pixel’s sharpness',
  f:(x,p)=>{ const n=wh(x); if(!n||n>255) return null; const v=Math.abs(p.a-2*n+p.c); return v>0?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.abs(p.a-2*n+p.c); return W_r33comp5(Q(r),[['the middle is not doubled',Q(Math.abs(p.a-n+p.c))],['the first difference across, |c − a|, is taken',Q(Math.abs(p.c-p.a))],['the three readings are added',Q(p.a+n+p.c)]]); },
  ln:(x,p,r)=>'|'+p.a+' − 2 · '+qs(x)+' + '+p.c+'| = '+r});
/* several-shots: a colour cast removed by scaling a channel so its average matches the target */
nl('33·comp5.cast',{cite:'the several-shots technique',mk:()=>pick([{A:120,G:100},{A:80,G:100},{A:125,G:100},{A:100,G:120},{A:90,G:120}]),
  say:(p,x,nm)=>'a photo’s channel averages '+p.A+' where the scene should average '+p.G+'; a pixel reads '+nm+' in that channel: give its value after the channel is scaled',
  f:(x,p)=>qpos(x)&&x.p<=255?G_r33comp5(qd(qm(x,Q(p.G)),Q(p.A))):null,
  w:(x,p)=>W_r33comp5(qd(qm(x,Q(p.G)),Q(p.A)),[['the gain is turned over',qd(qm(x,Q(p.A)),Q(p.G))],['the difference is added, not a scale',qa(x,Q(p.G-p.A))],['the pixel is set to the target average',Q(p.G)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.G+'/'+p.A+' = '+r});
/* merged-light: how far a reading is trusted, min(z, 255 − z) */
nl('33·comp5.trust',{cite:'the merged-light technique',mk:()=>({}),
  say:(p,x,nm)=>'a shot’s reading at one pixel is '+nm+' on a scale of 0 to 255, and middle readings are trusted most; give its trust',
  f:x=>{ const z=wh(x); return z&&z<255&&z!==128&&z!==127?Q(Math.min(z,255-z)):null; },
  w:x=>{ const z=wh(x), r=Math.min(z,255-z); return W_r33comp5(Q(r),[['the larger of the two is taken',Q(Math.max(z,255-z))],['its distance from the middle is taken',Q(Math.abs(2*z-255)/2|0||1)],['every reading is trusted the same',Q(128)],['the full reading is taken',Q(z)]]); },
  ln:(x,p,r)=>'min('+qs(x)+', 255 − '+qs(x)+') = '+r});
/* field-and-cut: a flickering frame's gain, the neighbours' running average over its own average */
nl('33·comp5.flicker',{cite:'the field-and-cut technique',mk:()=>({m:pick([96,100,102,104,108,120])}),
  say:(p,x,nm)=>'an old film frame averages '+nm+' in brightness, and the running average of its neighbours is '+p.m+'; give the gain the frame is scaled by',
  f:(x,p)=>qpos(x)&&!qe(x,Q(p.m))&&x.p<=400?G_r33comp5(qd(Q(p.m),x)):null,
  w:(x,p)=>W_r33comp5(qd(Q(p.m),x),[['the gain is turned over',qd(x,Q(p.m))],['the frame is shifted, the difference given',qsub(Q(p.m),x).p>0?qsub(Q(p.m),x):qsub(x,Q(p.m))],['the frame is left alone',Q(1)]]),
  ln:(x,p,r)=>p.m+'/'+qs(x)+' = '+r});
/* across-frames: grain width falls as one over the root of the frames averaged */
nl('33·comp5.frames',{cite:'the across-frames technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a video’s grain has width '+nm+'; '+(p.m*p.m)+' frames lined up by their motion are averaged: give the grain’s new width',
  f:(x,p)=>qpos(x)?G_r33comp5(qd(x,Q(p.m))):null,
  w:(x,p)=>W_r33comp5(qd(x,Q(p.m)),[['the width is divided by the frames, not their root',qd(x,Q(p.m*p.m))],['the grain is taken to add up over the frames',qm(x,Q(p.m))],['averaging is taken not to touch the grain',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+(p.m*p.m)+' = '+r});
/* across-frames: the share of actor in a pixel, α = (I − B)/(F − B), from how far the pixel and the hair stand above the screen */
nl('33·comp5.alpha',{cite:'the across-frames technique',mk:()=>({D:pick([6,8,9,10,12])}),
  say:(p,x,nm)=>'in one channel a pixel reads '+nm+' above the plain screen behind it, and the actor’s hair reads '+p.D+' above the screen; give the share α of hair in the pixel, I = αF + (1 − α)B',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.D))?G_r33comp5(qd(x,Q(p.D))):null,
  w:(x,p)=>{ const a=qd(x,Q(p.D)); return W_r33comp5(a,[['the share of screen is given',qsub(Q(1),a)],['the share is doubled, as if the screen counted twice',qm(Q(2),a)],['the pixel is averaged with full hair',qd(qa(a,Q(1)),Q(2))],['the share is halved',qd(a,Q(2))]]); },
  ln:(x,p,r)=>'α = (I − B)/(F − B) = '+qs(x)+'/'+p.D+' = '+r});
/* viewer-score: four times the viewers halves the margin, so the viewers go as the margin's ratio squared */
nl('33·comp5.viewers',{cite:'the viewer-score technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a clip’s viewer score is found from '+nm+' viewers; the margin is to be cut to 1/'+p.k+' of itself: give how many viewers are needed',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k*p.k<=999?Q(n*p.k*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r33comp5(Q(n*p.k*p.k),[['the viewers are taken to go as the margin',Q(n*p.k)],['the viewers are cut instead',qd(x,Q(p.k*p.k))],['the square is cubed',Q(n*p.k*p.k*p.k)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
sd('33·comp5.counts','33·comp5','pixel readings, widths and viewers',()=>pick([pick([20,22,30,40,60,90,100,150]),pick([1,2,3,6,8,9,12]),pick([10,20,24,30,40])]));
//@st
const D_r33comp5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
/* picture-score: each tenfold drop in the mean squared miss adds ten decibels */
T('33·comp5.score','33·comp5','decibels','decibels','the picture-score technique',
  (q,c)=>{ const k=pk([1,2].filter(k=>qf(q.v)>=10&&qf(q.v)<=60&&[10*k,k,20*k].every(d=>D_r33comp5(qa(q.v,Q(d))))&&D_r33comp5(qa(q.v,Q(-10*k))))); return k?{k}:null; },
  p=>'that is a compressed photo’s score, ten times the log of 255² over its mean squared miss; a better coder cuts the mean squared miss to '+(p.k===1?'a tenth':'a hundredth')+': find its score in decibels',
  (p,x)=>qa(x,Q(10*p.k)),
  (p,x)=>[[qa(x,Q(p.k)),'each tenfold is taken to add one decibel'],[qa(x,Q(20*p.k)),'twenty is used, as for a miss in amplitude'],[qa(x,Q(-10*p.k)),'a smaller miss is taken to lower the score']],{par:1});
//@src
S('33·comp5.s_score','33·comp5','decibels','a compressed photo',()=>{ const n=pk([24,26,28,30,32,34]), w=pk(WHO); return {v:Q(n),story:w+' scores a compressed photo against its original at '+AT()+': '+n+' decibels.'}; });
