/* 21·stat2 What Changes When the Data Are Angles? (statistics, rung 21). Techniques: arrow-mean, nearest-middle, forecast-picture,
   arc-leg. Numbers only from the page: 15° an hour on a 24-hour circle; the agreement R̄ = length of the arrows' sum over the count;
   arc misses between −180° and 180°, misses −30, −15, −7.5, 7.5, 22.5 (average −4.5) and −90, 0, 110 (average 20/3); E′² = σf² + σm²
   − 2σfσm r (3.2 + 8 − 9.6 = 1.6); half the leg along each end's arrow, a slant I giving cos I straight down. Other counts, spreads,
   correlations, misses, legs and slants are made-up cases; slants only at exact cosines (3-4-5 and straight down).
   No link: the arrow mean's angle (arctan of the summed parts) and the arc factor (2/β) tan(β/2) are not exact; the bend's cosine
   from the dot product needs slants and bearings whose cosines are not exact on the page. */
//@nl
const W_r21stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* arrow-mean: n readings at one angle and k at the opposite one: the arrows' sum is n − k long, the agreement (n − k)/(n + k) */
nl('21·stat2.agree',{cite:'the arrow-mean technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'in a list of directions, '+nm+' readings all point the same way and '+p.k+' more '+(p.k===1?'points':'point')+' exactly the opposite way; turn each into an arrow of length 1 and give the agreement, the length of the arrows’ sum over the count',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.k) return null; const r=Q(n-p.k,n+p.k); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r21stat2(Q(n-p.k,n+p.k),[['the arrows’ lengths are added as they stand, as if all pointed one way',Q(1)],['the sum is divided by the larger group only',Q(n-p.k,n)],['the sum’s length is not divided by the count',Q(n-p.k)],['the opposite readings’ share is given',Q(p.k,n+p.k)]]); },
  ln:(x,p,r)=>'R̄ = ('+qs(x)+' − '+p.k+') ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* nearest-middle: the arc miss is the shorter way round, so a reading past 180° one way is 360 less it the other way */
nl('21·stat2.miss',{cite:'the nearest-middle technique',mk:()=>({}),
  say:(p,x,nm)=>'a reading on the circle lies '+nm+' degrees from a guess, measured one way round; give the size of its arc miss, the shorter way round, in degrees',
  f:x=>qpos(x)&&qlt(Q(180),x)&&qlt(x,Q(360))?qsub(Q(360),x):null,
  w:x=>W_r21stat2(qsub(Q(360),x),[['the miss is taken the long way round',x],['half a turn is taken off, not a whole one',qsub(x,Q(180))],['the miss is halved',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'past 180°, so the other way: 360 − '+qs(x)+' = '+r});
/* nearest-middle: one step of repeated averaging, the guess moved by the average of the arc misses */
nl('21·stat2.step',{cite:'the nearest-middle technique',mk:()=>pick([{m:['−30','−15','−7.5','7.5','22.5'],a:Q(-9,2),s:Q(-45,2)},{m:['−90','0','110'],a:Q(20,3),s:Q(20)},{m:['−20','10','40'],a:Q(10),s:Q(30)},{m:['−60','−30','30'],a:Q(-20),s:Q(-60)},{m:['−10','5','20','25'],a:Q(10),s:Q(40)}]),
  say:(p,x,nm)=>'a guess at the middle of some angles stands at '+nm+'°, and the readings’ arc misses from it are '+p.m.slice(0,-1).join(', ')+' and '+p.m[p.m.length-1]+' degrees; give the next guess, in degrees',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(x,p.a); return qpos(r)&&qlt(r,Q(360))?r:null; },
  w:(x,p)=>W_r21stat2(qa(x,p.a),[['the guess is moved by the sum of the misses, not their average',qa(x,p.s)],['the guess is moved the wrong way',qsub(x,p.a)],['the guess is left out and the average miss given',p.a]]),
  ln:(x,p,r)=>'average miss = ('+p.m.join(' + ').replace(/\+ −/g,'− ')+') ÷ '+p.m.length+' = '+qs(p.a)+'; '+qs(x)+' + ('+qs(p.a)+') = '+r});
/* forecast-picture: the centred miss squared by the cosine rule, E′² = σf² + σm² − 2σfσm r */
nl('21·stat2.miss2',{cite:'the forecast-picture technique',mk:()=>pick([{m:2,r:Q(1,2),rs:'1/2'},{m:3,r:Q(1,2),rs:'1/2'},{m:4,r:Q(3,4),rs:'3/4'},{m:5,r:Q(4,5),rs:'4/5'},{m:5,r:Q(3,5),rs:'3/5'},{m:2,r:Q(3,4),rs:'3/4'}]),
  say:(p,x,nm)=>'a forecast’s swings have spread '+nm+' degrees, the measured swings spread '+p.m+' degrees, and their correlation is '+p.rs+'; give the square of the forecast’s centred miss by the cosine rule (21h2)',
  f:(x,p)=>{ const n=wh(x); if(!n||n>30) return null; const r=qsub(qa(Q(n*n),Q(p.m*p.m)),qm(Q(2*n*p.m),p.r)); return qpos(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r21stat2(qsub(qa(Q(n*n),Q(p.m*p.m)),qm(Q(2*n*p.m),p.r)),[['the shared part is added, not taken away',qa(qa(Q(n*n),Q(p.m*p.m)),qm(Q(2*n*p.m),p.r))],['the correlation is left out, as if it were 1',Q((n-p.m)*(n-p.m))],['the shared part is forgotten, as if the swings were unrelated',Q(n*n+p.m*p.m)],['the 2 is left off the shared part',qsub(qa(Q(n*n),Q(p.m*p.m)),qm(Q(n*p.m),p.r))]]); },
  ln:(x,p,r)=>qs(x)+'² + '+p.m+'² − 2 · '+qs(x)+' · '+p.m+' · '+p.rs+' = '+r});
sd('21·stat2.counts','21·stat2','reading counts, spreads and angles',()=>pick([pick([3,4,5,6,7,8,9]),pick([200,210,240,270,300,330]),pick([10,20,30,45,60,90])]));
//@st
const D_r21stat2=v=>{ let m=v.p/v.q; if(!(m>0)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const ok_r21stat2=v=>nice(v)&&D_r21stat2(v)&&v.p/v.q<=99999;
const V_r21stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!ok_r21stat2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* arrow-mean: hours after midnight to degrees round a 24-hour circle, 15° an hour */
T('21·stat2.clock','21·stat2','hours','degrees of angle','the arrow-mean technique',
  q=>qf(q.v)>0&&qf(q.v)<24&&ok_r21stat2(qm(q.v,Q(15)))?{}:null,
  ()=>'a reading is taken that many hours after midnight, and to average times of day as arrows each time is set on a 24-hour circle at 15° an hour: find its angle round the circle in degrees',
  (p,x)=>qm(x,Q(15)),
  (p,x)=>V_r21stat2(qm(x,Q(15)),[[qm(x,Q(30)),'a 12-hour clock face is used, 30° an hour'],[qm(x,Q(60)),'the minutes are counted as degrees'],[qd(x,Q(15)),'the hours are divided by 15, not multiplied']]));
/* arc-leg: metres drilled between two stations to metres gained straight down, half the leg along each end's slant */
T('21·stat2.leg','21·stat2','metres','metres','the arc-leg technique',
  q=>{ const c=pk([[Q(1),Q(4,5),'straight down','4/5'],[Q(1),Q(3,5),'straight down','3/5'],[Q(4,5),Q(3,5),'slanting with cosine 4/5 from straight down','3/5']].filter(c=>qf(q.v)<=2000&&ok_r21stat2(qm(q.v,qm(qa(c[0],c[1]),Q(1,2)))))); return c?{c1:c[0],c2:c[1],u:c[2],l:c[3]}:null; },
  p=>'that is the length drilled between two stations of a well; the hole runs '+p.u+' at the upper station and slants with cosine '+p.l+' from straight down at the lower, and half the leg is taken along each end’s slant: find how far straight down the lower station lies below the upper, in metres',
  (p,x)=>qm(x,qm(qa(p.c1,p.c2),Q(1,2))),
  (p,x)=>V_r21stat2(qm(x,qm(qa(p.c1,p.c2),Q(1,2))),[[qm(x,p.c2),'the whole leg is taken along the lower slant'],[x,'the hole is taken as straight down'],[qm(x,qa(p.c1,p.c2)),'the halves are forgotten, the whole leg taken along each slant'],[qm(x,p.c1),'the whole leg is taken along the upper slant']]));
//@src
S('21·stat2.s_cat','21·stat2','hours','a cat at the flap',()=>{ const n=pk([1,2,3,5,6,7,20,21,22,23]), w=pk(WHO); return {v:Q(n),story:w+' notes the time a cat comes through the flap at '+AT()+': '+n+' hour'+(n===1?'':'s')+' after midnight.'}; });
S('21·stat2.s_well','21·stat2','metres','a leg of a well',()=>{ const n=pk([50,60,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' logs a water well at '+AT()+': '+n+' metres drilled between two survey stations.'}; });
