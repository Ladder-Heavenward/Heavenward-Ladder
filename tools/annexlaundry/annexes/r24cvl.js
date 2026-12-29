/* 24·cvl How Can Buckets Model a River? (civil engineering, rung 24). Techniques: soil-store, leaking-tank, flow-splitting, fall-time,
   beat-the-mean, three-part. Numbers only from the page: soil ceiling 200 mm, share passed on (fullness)², β = 2 (100 of 200: 0.25);
   fast tank leaks 0.2 of itself a day, slow tank 0.05; a depth over 100 km² (1 mm over 1 km² is a thousand cubic metres); storm flow
   q = αq₋₁ + (1 + α)/2 · ΔQ, kept between zero and the whole; a fall by a fixed share each day; E = 1 − misses²/spread²; E = 2ar − a²
   when the means agree. The α values, daily shares and spreads other than the page's are made-up cases.
   No link: the fall time K = −1/ln(share) and the forecast e^(−t/K) are not exact; the distance score G = 1 − √(…) and the timing r are
   roots that are not exact; the soil's drying share uses 0.7 of the ceiling and is the soil-store technique's second half, left to the
   one soil link. */
//@nl
const W_r24cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* flow-splitting: today's storm flow from yesterday's and today's change in the whole flow */
nl('24·cvl.storm',{cite:'the flow-splitting technique',mk:()=>{ const a=pick([[Q(1,2),'1/2'],[Q(1,3),'1/3'],[Q(3,5),'3/5']]); return {a:a[0],at:a[1],d:pick([-6,-4,-3,-2,2,3,4,6,8,12])}; },
  say:(p,x,nm)=>'a filter run along a river’s gauge record splits off its storm flow with α = '+p.at+'; yesterday’s storm flow was '+nm+' cubic metres a second and today the whole flow '+(p.d>0?'rose':'fell')+' by '+Math.abs(p.d)+'; give today’s storm flow, a share α of yesterday’s plus (1 + α)/2 times the change, in cubic metres a second',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(200))) return null; const r=qa(qm(p.a,x),qm(qm(qa(Q(1),p.a),Q(1,2)),Q(p.d))); return qpos(r)?r:null; },
  w:(x,p)=>{ const h=qm(qa(Q(1),p.a),Q(1,2)), r=qa(qm(p.a,x),qm(h,Q(p.d))); return W_r24cvl(r,[['the change is added whole, not times (1 + α)/2',qa(qm(p.a,x),Q(p.d))],['yesterday’s storm flow is carried whole, not its share α',qa(x,qm(h,Q(p.d)))],['the change is taken the wrong way',qa(qm(p.a,x),qm(h,Q(-p.d)))],['the change is left out',qm(p.a,x)]]); },
  ln:(x,p,r)=>qs(p.a)+' × '+qs(x)+' + '+qs(qm(qa(Q(1),p.a),Q(1,2)))+' × ('+(p.d<0?'−':'')+Math.abs(p.d)+') = '+r});
/* beat-the-mean: E = 1 − squared misses over the gauge's squared spread */
nl('24·cvl.score',{cite:'the beat-the-mean technique',mk:()=>({s:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a river model’s squared misses against the gauge add to '+nm+', and the gauge’s squared spread about its own mean adds to '+p.s+'; give its beat-the-mean score',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.s))?qsub(Q(1),qd(x,Q(p.s))):null,
  w:(x,p)=>{ const r=qsub(Q(1),qd(x,Q(p.s))); return W_r24cvl(r,[['the misses over the spread are given, not one less it',qd(x,Q(p.s))],['the spread is set over the misses',qsub(qd(Q(p.s),x),Q(1))],['the squared misses are taken over the count of days, 5',qsub(Q(1),qd(x,Q(5)))]]); },
  ln:(x,p,r)=>'E = 1 − '+qs(x)+'/'+p.s+' = '+r});
/* three-part: with the means agreeing, E = 2ar − a² */
nl('24·cvl.parts',{cite:'the three-part technique',mk:()=>({r:pick([Q(1),Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a river model’s mean matches the gauge’s, its timing r is '+qs(p.r)+' and its swing a, its spread over the gauge’s, is '+nm+'; give its beat-the-mean score, 2ar − a²',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(2))) return null; const r=qsub(qm(Q(2),qm(x,p.r)),qm(x,x)); return qpos(r)?r:null; },
  w:(x,p)=>W_r24cvl(qsub(qm(Q(2),qm(x,p.r)),qm(x,x)),[['the a² is left out',qm(Q(2),qm(x,p.r))],['the 2 is left out',qsub(qm(x,p.r),qm(x,x))],['the score is taken as the timing alone',p.r],['the a² is added',qa(qm(Q(2),qm(x,p.r)),qm(x,x))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × '+qs(p.r)+' − '+qs(x)+'² = '+r});
sd('24·cvl.counts','24·cvl','storm flows, squared misses and swings',()=>pick([pick([2,4,6,10,12,19]),pick([1,2,3,4,6]),pick([Q(1,2),Q(3,4),Q(2,3),Q(1,3),1])]));
//@st
const SI_r24cvl=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24cvl=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24cvl(v);
const V_r24cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24cvl(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r24cvl=(a,b)=>qa(a,qn(b));
/* soil-store: a day's rain to the depth passed on, the soil's fullness squared */
T('24·cvl.soil','24·cvl','millimetres','millimetres','the soil-store technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>200) return null; const s=pk([100,50,150,40,160,120,80].filter(s=>OK_r24cvl(qm(q.v,Q(s*s,40000))))); return s?{s}:null; },
  p=>'that is a day’s rain on a catchment whose soil store holds '+p.s+' mm under a ceiling of 200 mm; the share passed on to the river’s buckets is the soil’s fullness to the power 2, and the rest soaks in: find the rain passed on, in millimetres',
  (p,x)=>qm(x,Q(p.s*p.s,40000)),
  (p,x)=>V_r24cvl(qm(x,Q(p.s*p.s,40000)),[[qm(x,Q(p.s,200)),'the fullness is not squared'],[qm(x,SB_r24cvl(Q(1),Q(p.s*p.s,40000))),'the rain kept in the soil is given'],[qm(x,Q(p.s*p.s*p.s,8000000)),'the fullness is cubed'],[x,'all the rain is taken to run on']]));
/* leaking-tank: a tank's content to the day's leak, a fixed share of it */
T('24·cvl.leak','24·cvl','millimetres','millimetres','the leaking-tank technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>400) return null; const c=pk([['fast',Q(1,5),'0.2'],['slow',Q(1,20),'0.05']].filter(([n,k])=>OK_r24cvl(qm(q.v,k)))); return c?{n:c[0],k:c[1],t:c[2]}:null; },
  p=>'that is the water held in the '+p.n+' tank of a bucket model of a river, as a depth over the catchment, and the tank leaks the share '+p.t+' of what it holds to the river each day: find the day’s leak in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r24cvl(qm(x,p.k),[[qm(x,SB_r24cvl(Q(1),p.k)),'what stays in the tank is given'],[qd(x,p.k),'the content is divided by the share'],[qm(x,p.k.q===5?Q(1,20):Q(1,5)),'the other tank’s share is used']]));
/* leaking-tank: a depth over the catchment to a volume, 1 mm over 1 km² is a thousand cubic metres */
T('24·cvl.depth','24·cvl','millimetres','thousand cubic metres','the leaking-tank technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<0.1) return null; const a=pk([100,50,20,250,10].filter(a=>OK_r24cvl(qm(q.v,Q(a)))&&qf(qm(q.v,Q(a)))<=9000)); return a?{a}:null; },
  p=>'that is a depth of water spread over a catchment of '+p.a+' square kilometres, and a millimetre over a square kilometre is a thousand cubic metres: find the volume, in thousands of cubic metres',
  (p,x)=>qm(x,Q(p.a)),
  (p,x)=>V_r24cvl(qm(x,Q(p.a)),[[qm(x,Q(p.a*1000)),'the volume is given in cubic metres, the thousands counted twice'],[qm(x,Q(p.a,1000)),'a millimetre over a square kilometre is taken as one cubic metre'],[qd(x,Q(p.a)),'the depth is divided by the area']]));
/* fall-time: a dry-weather flow to the flow n days on, a fixed share each day */
T('24·cvl.fall','24·cvl','cubic metres a second','cubic metres a second','the fall-time technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>2000) return null; const o=pk([[Q(9,10),'0.9',1],[Q(9,10),'0.9',2],[Q(4,5),'0.8',2],[Q(4,5),'0.8',3],[Q(1,2),'0.5',3],[Q(1,2),'0.5',2]].filter(([r,t,n])=>{ let v=q.v; for(let i=0;i<n;i++) v=qm(v,r); return OK_r24cvl(v); })); return o?{r:o[0],t:o[1],n:o[2]}:null; },
  p=>'that is a river’s flow in a dry spell, falling by a fixed share each day, each day’s flow '+p.t+' of the day before: find the flow '+p.n+' day'+(p.n===1?'':'s')+' later, in cubic metres a second',
  (p,x)=>{ let v=x; for(let i=0;i<p.n;i++) v=qm(v,p.r); return v; },
  (p,x)=>{ let v=x; for(let i=0;i<p.n;i++) v=qm(v,p.r); return V_r24cvl(v,[[qm(x,SB_r24cvl(Q(1),qm(Q(p.n),SB_r24cvl(Q(1),p.r)))),'the flow is taken to fall by the same amount each day'],[qm(x,p.r),'the share is taken once, not once a day'],[qd(qm(x,x),v),'the share is divided, not multiplied'],[qm(x,qm(Q(p.n),p.r)),'the share is multiplied by the days']]); });
/* leaking-tank: a river's flow in cubic metres a second held for some hours to thousands of cubic metres, 3600 seconds an hour */
T('24·cvl.hourly','24·cvl','cubic metres a second','thousand cubic metres','the leaking-tank technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1) return null; const h=pk([1,2,5,10].filter(h=>OK_r24cvl(qm(q.v,Q(18*h,5)))&&qf(qm(q.v,Q(18*h,5)))<=9000)); return h?{h}:null; },
  p=>'that is a river’s flow at its gauge, the leaks of a bucket model added, held for '+p.h+' hour'+(p.h===1?'':'s')+', and an hour is 3,600 seconds: find the water that passes, in thousands of cubic metres',
  (p,x)=>qm(x,Q(18*p.h,5)),
  (p,x)=>V_r24cvl(qm(x,Q(18*p.h,5)),[[qm(x,Q(3600*p.h)),'the volume is given in cubic metres, the thousands left out'],[qm(x,Q(3*p.h,50)),'a minute’s 60 seconds is used for the hour'],[qm(x,Q(18,5)),'the hours are left out'],[qd(x,Q(18*p.h,5)),'the seconds are divided, not multiplied']]));
//@src
S('24·cvl.s_rain','24·cvl','millimetres','a day’s rain',()=>{ const n=pk([10,16,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the rain gauge over a catchment at '+AT()+': '+n+' millimetres fell in the day.'}; });
S('24·cvl.s_gauge','24·cvl','cubic metres a second','a river gauge in dry weather',()=>{ const n=pk([10,20,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' reads a river gauge at '+AT()+' after a week without rain: '+n+' cubic metres a second.'}; });
