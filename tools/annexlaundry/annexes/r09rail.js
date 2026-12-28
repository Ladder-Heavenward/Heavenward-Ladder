/* 9·rail How Does a Railway Climb and Cross Roads? (trains, rung 9). Techniques: grade, fold, zig-zag, grip, curve, fixed-place,
   time-keeper, bridge-kink.
   Numbers only from the page: 300 m at 1 in 50 needs 15,000 m; a horseshoe adds twice a side valley's depth (2 km gives 4 km); legs of
   1,500 m at 1 in 40 climb 37.5 m, 120 m needs 4 legs; grip a fifth of the weight, an 80 t engine pulls 16 t's weight, 800 t at 1 in 50,
   128 t at 1 in 8; a curve's climb worth 700 over the radius per thousand, steepest 20 per thousand; 25 s of warning, 40 m/s, 1,000 m,
   a 10 m/s train warned 100 s; a 40 m bridge, 1 m each way, 1 in 40. Other heights, grades, legs, weights, radii, speeds, warning
   times and bridges are made-up cases. No new units.
   No link: the loop's two π R needs π, which the engine cannot keep exact; the time-keeper starts the bells when distance over speed
   falls to the warning time, the same sum as the fixed-place link's, so it is carried there. */
//@nl
const W_r09rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* zig-zag: a height of x m climbed by legs that each rise c m: legs = x ÷ c rounded up */
nl('9·rail.legs',{cite:'the zig-zag technique',mk:()=>pick([{L:1500,n:40,c:Q(75,2),t:'37.5'},{L:1200,n:40,c:Q(30),t:'30'},{L:1000,n:50,c:Q(20),t:'20'},{L:1200,n:30,c:Q(40),t:'40'}]),
  say:(p,x,nm)=>'a zig zag climbs a face '+nm+' m high by straight legs '+p.L.toLocaleString('en-US')+' m long at 1 in '+p.n+', each rising '+p.t+' m; give how many legs it needs',
  f:(x,p)=>{ const h=wh(x); if(!(h>0)) return null; const k=Math.ceil(h*p.c.q/p.c.p); return k>=2&&k<=60?Q(k):null; },
  w:(x,p)=>{ const h=wh(x), k=Math.ceil(h*p.c.q/p.c.p); return W_r09rail(Q(k),[['the share is rounded down, leaving the top unclimbed',Math.floor(h*p.c.q/p.c.p)],['the reversals are counted, one fewer than the legs',k-1],['a leg is added for the dead end at the top',k+1],['the leg’s length is used for its climb',Math.ceil(h/p.L)]]); },
  ln:(x,p,r)=>'legs = '+qs(x)+' ÷ '+p.t+', rounded up = '+r});
/* curve: the grade allowed on a curve of radius x m, the steepest 20 per thousand less the climb worth 700 ÷ x */
nl('9·rail.ease',{cite:'the curve technique',mk:()=>({}),
  say:(p,x,nm)=>'a curve of radius '+nm+' m drags like a grade of 700 over its radius, in parts per thousand, on a line whose steepest grade is 20 per thousand; give the grade allowed on the curve, per thousand',
  f:x=>{ if(!qpos(x)) return null; const w=qd(Q(700),x); if(w.q>12||!qlt(w,Q(20))) return null; return qsub(Q(20),w); },
  w:x=>{ const w=qd(Q(700),x); return W_r09rail(qsub(Q(20),w),[['the climb worth is given, not the grade left',w],['the climb worth is added to the grade',qa(Q(20),w)],['the radius is put over 700',qsub(Q(20),qd(x,Q(700)))],['the full grade is kept on the curve',Q(20)]]); },
  ln:(x,p,r)=>'grade = 20 − 700 ÷ '+qs(x)+' = '+r});
/* bridge-kink: a hinged bridge x m long, its end moved h m each way from level: kink 1 in x ÷ h */
nl('9·rail.kink',{cite:'the bridge-kink technique',mk:()=>({h:pick([1,2,3])}),
  say:(p,x,nm)=>'a hinged bridge with rails '+nm+' m long rests on a ferry that the tide moves '+p.h+' m up and '+p.h+' m down from where the bridge lies level; give the kink at each end as 1 in what',
  f:(x,p)=>{ const n=wh(x); return n>0&&n%p.h===0&&n/p.h>=4?Q(n/p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09rail(Q(n/p.h),[['the whole rise and fall of the tide is used',n/(2*p.h)],['the length is multiplied by the rise',n*p.h],['the kink is counted twice, once for each end',n/p.h/2],['the rise is put over a metre of bridge',p.h]]); },
  ln:(x,p,r)=>'kink = rise ÷ length = '+p.h+' ÷ '+qs(x)+', 1 in '+r});
sd('9·rail.counts','9·rail','heights, radii and bridge lengths',()=>pick([pick([120,150,90,200]),pick([350,280,700,140,175,100]),pick([40,60,30,24])]));
//@st
const F_r09rail=a=>a.p/a.q;
const V_r09rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||F_r09rail(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* grade: a height to climb to the track it needs, height ÷ grade, at 1 in n */
T('9·rail.track','9·rail','metres','metres','the grade technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09rail(q.v)>1500) return null; const n=pk([40,50,60,80,100].filter(n=>nice(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the height a line must climb with its steepest grade 1 in '+p.n+'; the track it needs is the height over the grade: find that track in metres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r09rail(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the height is multiplied by the grade, 1 over '+p.n],[qm(x,Q(p.n,2)),'the grade is taken as twice as steep'],[qa(x,Q(p.n)),p.n+' is added, not multiplied'],[qm(x,Q(2*p.n)),'the grade is taken as half as steep']]));
/* grade: track at 1 in n to the height it climbs (the climb of a loop or a leg), track × grade; carried as kilometres */
T('9·rail.climb','9·rail','kilometres','metres','the grade technique',
  q=>{ if(!(q.v.p>0)||F_r09rail(q.v)>40) return null; const n=pk([20,25,40,50,80,100].filter(n=>nice(qm(q.v,Q(1000,n))))); return n?{n}:null; },
  p=>'that is a length of track laid at 1 in '+p.n+', a kilometre being 1,000 metres; it climbs its length times the grade: find the height it climbs in metres',
  (p,x)=>qm(x,Q(1000,p.n)),
  (p,x)=>V_r09rail(qm(x,Q(1000,p.n)),[[qm(x,Q(p.n*1000)),'the length is multiplied by '+p.n+' instead of divided'],[qd(x,Q(p.n)),'the kilometres are not turned into metres'],[qm(x,Q(1000)),'the grade is left out'],[qm(x,Q(100,p.n)),'a kilometre is taken as 100 metres']]));
/* fold: a side valley's depth to the track a horseshoe round it adds, about twice the depth */
T('9·rail.shoe','9·rail','kilometres','kilometres','the fold technique',
  (q,c)=>q.v.p>0&&F_r09rail(q.v)<=20&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is how far a side valley runs into the hills, and a line turned up one side of it, round its head and back down the other adds about twice that: find the track the horseshoe adds in kilometres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r09rail(qm(x,Q(2)),[[x,'only one side of the valley is counted'],[qm(x,Q(4)),'both sides are counted twice'],[qa(x,Q(2)),'2 is added, not doubled'],[qd(x,Q(2)),'the depth is halved']]));
/* grip: weight on the driving wheels in tonnes to the heaviest train (engine included) at 1 in n, weight × 1/5 × n */
T('9·rail.grip','9·rail','tonnes','tonnes','the grip technique',
  q=>{ if(!(q.v.p>0)||F_r09rail(q.v)>500) return null; const n=pk([8,10,20,25,40,50].filter(n=>{ const v=qm(q.v,Q(n,5)); return nice(v)&&F_r09rail(v)<=20000; })); return n?{n}:null; },
  p=>'that is the weight on an engine’s driving wheels, and steel grips steel with about a fifth of the weight pressing down; a train climbs by grip alone while its whole weight times the grade, 1 in '+p.n+', is no more than that pull: find the heaviest train, engine included, in tonnes',
  (p,x)=>qm(x,Q(p.n,5)),
  (p,x)=>V_r09rail(qm(x,Q(p.n,5)),[[qm(x,Q(p.n)),'the grip share is left out, as if steel gripped with the whole weight'],[qd(x,Q(5)),'the grade is left out'],[qm(x,Q(5,p.n)),'the grip share and the grade are turned upside down'],[qd(x,Q(5*p.n)),'the pull is multiplied by the grade, not divided']]));
/* fixed-place: the fastest train's speed to the detector's distance, speed × least warning */
T('9·rail.detect','9·rail','metres a second','metres','the fixed-place technique',
  q=>{ if(!(q.v.p>0)||F_r09rail(q.v)>100) return null; const t=pk([20,25,30].filter(t=>nice(qm(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the speed of the fastest train over a level crossing whose road needs at least '+p.t+' seconds of warning; the detector sits at the fastest speed times the least warning: find how far out it sits, in metres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r09rail(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the speed is divided by the warning time'],[qa(x,Q(p.t)),'the warning time is added to the speed'],[qd(Q(p.t),x),'the warning time is divided by the speed'],[qm(x,Q(p.t*2)),'the warning is doubled to cover the barriers']]));
/* fixed-place: the detector's distance to the warning a slower train gets, distance ÷ its speed */
T('9·rail.warn','9·rail','metres','seconds','the fixed-place technique',
  q=>{ if(!(q.v.p>0)||F_r09rail(q.v)>5000) return null; const v=pk([5,8,10,15,20].filter(v=>nice(qd(q.v,Q(v)))&&F_r09rail(q.v)/v>=5)); return v?{v}:null; },
  p=>'that is how far out a fixed detector sits before a level crossing; a train at '+p.v+' metres a second passing it warns the road for the distance over its speed: find that warning in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r09rail(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the distance is multiplied by the speed'],[qd(Q(p.v),x),'the speed is divided by the distance'],[qsub_r09rail(x,Q(p.v)),'the speed is taken off the distance'],[qd(x,Q(2*p.v)),'the train is taken to be twice as fast']]));
const qsub_r09rail=(a,b)=>qa(a,qn(b));
//@src
S('9·rail.s_pass','9·rail','metres','a pass to climb',()=>{ const n=pk([100,150,200,240,300,400]), w=pk(WHO); return {v:Q(n),story:w+' plans a line from a valley town near '+AT()+' up to a pass '+n+' m higher.'}; });
S('9·rail.s_engine','9·rail','tonnes','an engine on the driving wheels',()=>{ const n=pk([40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' weighs a mountain engine at '+AT()+': '+n+' tonnes, all of it on its driving wheels.'}; });
