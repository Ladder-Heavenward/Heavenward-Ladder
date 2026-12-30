/* 33·bio4 How Far Does Wandering Carry Things? (biology, rung 33). Techniques: run-and-turn, catch-count, sheet-wander, stream-sizing,
   tether, passed-light, gel-skin, front, chasing-middle, age-path.
   Numbers from the page: runs of 20 μm/s for 1 s give D = v²τ/3 ≈ 133 μm²/s; runs of 1.2 s up and 0.8 s down drift at
   v(τ₊ − τ₋)/(τ₊ + τ₋) = 4 μm/s; the scatter of a catch of N is a share 1/√N; spread s = 18 μm after t = 2 s gives D = s²/(2t) = 81;
   a tether of pieces b = 100 nm wanders over ⟨ρ²⟩ = (2/3)Lb seen from above, so L = 3⟨ρ²⟩/(2b); a gel skin 0.5 mm at 1 min goes as
   √t (1 mm at 4 min, 4 mm at 64 min); a front runs at 2√(rD), 2 km a year for D = 2 km² a year and r = 0.5. Other speeds, times,
   growth rates and spreading rates are cases.
   No link: sheet-wander and age-path need logs and e that do not come out exact (ln 200, s eˢ = 1); the bleach rule's 0.22 gives
   fiftieths; passed-light needs sixth powers that only come out exact at r = R₀; chasing-middle reads e^(−2). */
//@nl
const G_r33bio4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const W_r33bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!G_r33bio4(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r33bio4=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* run-and-turn: D = v²τ/3 from runs of speed v and forgetful length τ in three directions */
nl('33·bio4.run',{cite:'the run-and-turn technique',mk:()=>({t:pick([Q(1),Q(1),Q(3,2),Q(1,2),Q(3)])}),
  say:(p,x,nm)=>'a small swimmer runs straight at '+nm+' μm/s for forgetful times averaging '+qs(p.t)+' s, then turns at random in three directions; give its spreading rate D = v²τ/3, in μm²/s',
  f:(x,p)=>x.p>0?G_r33bio4(qd(qm(qm(x,x),p.t),Q(3))):null,
  w:(x,p)=>W_r33bio4(qd(qm(qm(x,x),p.t),Q(3)),[['the speed is not squared',qd(qm(x,p.t),Q(3))],['a run’s mean square is taken as (vτ)², not 2(vτ)², for a forgetful wait',qd(qm(qm(x,x),p.t),Q(6))],['the 3 for three directions is left off',qm(qm(x,x),p.t)],['the spread is taken along one line, with 2 in place of 3',qd(qm(qm(x,x),p.t),Q(2))]]),
  ln:(x,p,r)=>'D = v²τ/3 = '+qs(x)+'² × '+qs(p.t)+' ÷ 3 = '+r});
/* run-and-turn: drift up a slope, v(τ₊ − τ₋)/(τ₊ + τ₋) */
nl('33·bio4.drift',{cite:'the run-and-turn technique',mk:()=>pick([{u:Q(6,5),d:Q(4,5)},{u:Q(3,2),d:Q(1,2)},{u:Q(5,4),d:Q(3,4)},{u:Q(2),d:Q(1)},{u:Q(3,2),d:Q(1)}]),
  say:(p,x,nm)=>'a swimmer runs at '+nm+' μm/s, its runs up a slope of food lasting '+qs(p.u)+' s and its runs down it '+qs(p.d)+' s; give its drift up the slope along a line, in μm/s',
  f:(x,p)=>x.p>0?G_r33bio4(qd(qm(x,qsub(p.u,p.d)),qa(p.u,p.d))):null,
  w:(x,p)=>W_r33bio4(qd(qm(x,qsub(p.u,p.d)),qa(p.u,p.d)),[['the difference of the run times is not shared over their sum',qm(x,qsub(p.u,p.d))],['the share of time up alone is used, not up less down',qd(qm(x,p.u),qa(p.u,p.d))],['the difference is shared over the longer run only',qd(qm(x,qsub(p.u,p.d)),p.u)],['the full speed is taken as the drift',x]]),
  ln:(x,p,r)=>'u = v(τ₊ − τ₋)/(τ₊ + τ₋) = '+qs(x)+' × '+qs(qsub(p.u,p.d))+' ÷ '+qs(qa(p.u,p.d))+' = '+r});
/* catch-count: the finest share a cell can tell apart from a catch of N is 1/√N */
nl('33·bio4.catch',{cite:'the catch-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell catches '+nm+' molecules on average while it counts, a rare count whose scatter is the root of its average; give the finest change in concentration it can tell apart, the scatter over the count, in percent',
  f:x=>{ const n=wh(x); if(!(n>=4)||n>999) return null; const r=RT_r33bio4(Q(n)); return r?G_r33bio4(qd(Q(100),r)):null; },
  w:x=>{ const r=RT_r33bio4(x); return r?W_r33bio4(qd(Q(100),r),[['the scatter is taken as the count, not its root',qd(Q(100),x)],['the root of the count is given, not the share',r],['the scatter is taken as half the root',qd(Q(50),r)],['the share is left as a fraction of 1',qd(Q(1),r)]]):[]; },
  ln:(x,p,r)=>'100 × √N ÷ N = 100 ÷ √'+qs(x)+' = '+r});
/* stream-sizing: D = s²/(2t) from a sideways spread s after a time t down the channel */
nl('33·bio4.stream',{cite:'the stream-sizing technique',mk:()=>({t:pick([Q(1),Q(2),Q(2),Q(4),Q(1,2)])}),
  say:(p,x,nm)=>'two streams run side by side in smooth layers, and after '+qs(p.t)+' s down the channel a protein has spread '+nm+' μm sideways into the plain one; give its spreading rate D = s²/(2t), in μm²/s',
  f:(x,p)=>x.p>0?G_r33bio4(qd(qm(x,x),qm(p.t,Q(2)))):null,
  w:(x,p)=>{ const t=p.t; return W_r33bio4(qd(qm(x,x),qm(t,Q(2))),[['the spread is not squared',qd(x,qm(t,Q(2)))],['the 2 is left off',qd(qm(x,x),t)],['the time is multiplied in, not divided',qd(qm(qm(x,x),t),Q(2))],['the 2 is put on top',qd(qm(qm(x,x),Q(2)),t)]]); },
  ln:(x,p,r)=>'D = s²/(2t) = '+qs(x)+'² ÷ (2 × '+qs(p.t)+') = '+r});
/* stream-sizing: four times as far down the channel, twice the spread; the spread goes as the root of the distance */
nl('33·bio4.farther',{cite:'the stream-sizing technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'in two smooth streams a protein has spread '+nm+' μm sideways at one place down the channel; give its spread '+(p.k*p.k)+' times as far down, in μm',
  f:(x,p)=>x.p>0?G_r33bio4(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r33bio4(qm(x,Q(p.k)),[['the spread is taken to grow in step with the distance',qm(x,Q(p.k*p.k))],['the spread is taken to shrink as the streams run on',qd(x,Q(p.k))],['the distance factor is added on',qa(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>'spread goes as √distance: '+qs(x)+' × √'+(p.k*p.k)+' = '+r});
/* tether: the tether's length from the bead's wander seen from above, L = 3⟨ρ²⟩/(2b), with b = 1/10 μm */
nl('33·bio4.tether',{cite:'the tether technique',mk:()=>({}),
  say:(p,x,nm)=>'a bead on a flexible thread of stiff pieces 1/10 μm long wanders, seen from above, over a mean square distance of '+nm+' μm²; give the thread’s length L = 3⟨ρ²⟩/(2b), in μm',
  f:x=>x.p>0?G_r33bio4(qm(x,Q(15))):null,
  w:x=>W_r33bio4(qm(x,Q(15)),[['all three directions are taken as seen, so L = ⟨ρ²⟩/b',qm(x,Q(10))],['the two thirds is turned upside down',qm(x,Q(20,3))],['the piece length is left out',qm(x,Q(3,2))]]),
  ln:(x,p,r)=>'L = 3⟨ρ²⟩/(2b) = 3 × '+qs(x)+' ÷ (2 × 1/10) = '+r});
sd('33·bio4.sizes','33·bio4','run speeds, spreads, wanders and catches',()=>pick([pick([Q(3),Q(6),Q(9),Q(12),Q(18),Q(20)]),pick([Q(1,5),Q(2,5),Q(1,3),Q(1,2),Q(2)]),pick([Q(4),Q(16),Q(25),Q(100),Q(400),Q(625),Q(64),Q(144)])]));
//@st
const SI_r33bio4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r33bio4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r33bio4(v);
const V_r33bio4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33bio4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RS_r33bio4=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* gel-skin: a skin d mm thick, d = 0.5√t, takes t = (d/0.5)² = 4d² minutes */
const GW_r33bio4=x=>V_r33bio4(qm(Q(4),qm(x,x)),[[qm(x,Q(2)),'the skin is taken to thicken in step with time, not as its root'],[qm(qm(x,x),Q(2)),'the half is not squared'],[qm(x,x),'the 0.5 mm at one minute is left out'],[qd(qm(x,x),Q(4)),'the half is squared the wrong way']]);
T('33·bio4.gel','33·bio4','millimetres','minutes','the gel-skin technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10||qf(q.v)<1/4) return null; const t=qm(Q(4),qm(q.v,q.v)); return OK_r33bio4(t)&&GW_r33bio4(q.v).length===3?{}:null; },
  ()=>'that is the thickness a gel skin must reach as calcium soaks into a drop of juice and thickener; the soak goes as the square root of time, 0.5 mm at 1 minute: find the minutes of soaking it takes',
  (p,x)=>qm(Q(4),qm(x,x)),
  (p,x)=>GW_r33bio4(x));
/* gel-skin: t minutes of soaking to a skin of 0.5√t mm */
const KW_r33bio4=(x,r)=>V_r33bio4(qm(r,Q(1,2)),[[qm(x,Q(1,2)),'the skin is taken to thicken in step with time'],[r,'the 0.5 mm at one minute is left out'],[qm(r,Q(2)),'the half is used upside down'],[qm(r,Q(1,4)),'the half is squared']]);
T('33·bio4.soak','33·bio4','minutes','millimetres','the gel-skin technique',
  (q,c)=>{ const r=RS_r33bio4(q.v); if(!r||qf(q.v)>400||qf(q.v)<1) return null; return OK_r33bio4(qm(r,Q(1,2)))&&KW_r33bio4(q.v,r).length===3?{}:null; },
  ()=>'that is how long drops of juice and thickener sit in a calcium bath, the skin growing as the square root of time from 0.5 mm at 1 minute: find the skin’s thickness in millimetres',
  (p,x)=>qm(RS_r33bio4(x),Q(1,2)),
  (p,x)=>KW_r33bio4(x,RS_r33bio4(x)));
/* front: a growing, spreading population advances at 2√(rD), the same every year */
const FC_r33bio4=[[Q(1,2),Q(2),2],[Q(2),Q(2),4],[Q(1,2),Q(8),4],[Q(1,8),Q(2),1],[Q(1,4),Q(1),1],[Q(1),Q(4),4]];
const FW_r33bio4=(x,r,D,c)=>V_r33bio4(qm(x,Q(c)),[[qm(x,Q(c,2)),'the 2 is left off the speed'],[qm(x,qm(Q(2),qm(r,D))),'the root of rD is not taken'],[qm(x,qa(r,D)),'the growth and spreading rates are added']]);
T('33·bio4.front','33·bio4','years','kilometres','the front technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const c=pk(FC_r33bio4.filter(([r,D,c])=>OK_r33bio4(qm(q.v,Q(c)))&&FW_r33bio4(q.v,r,D,c).length===3)); return c?{r:c[0],D:c[1],c:c[2]}:null; },
  p=>'that is how long a new plant has spread along a valley, growing by '+qs(p.r)+' a year where it is rare and spreading its seeds with D = '+qs(p.D)+' km² a year, so its front runs at the steady speed 2√(rD): find how far the front has gone in kilometres',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>FW_r33bio4(x,p.r,p.D,p.c));
//@src
S('33·bio4.s_soak','33·bio4','minutes','a soak in a calcium bath',()=>{ const n=pk([1,4,9,16,25,36,64]), w=pk(WHO); return {v:Q(n),story:w+' drops spoonfuls of juice and thickener into a calcium bath at '+AT()+' and lifts them out after '+n+' minute'+(n===1?'':'s')+'.'}; });
S('33·bio4.s_years','33·bio4','years','a plant spreading along a valley',()=>{ const n=pk([5,10,12,20,25,50]), w=pk(WHO); return {v:Q(n),story:w+' finds a new plant in a long valley at '+AT()+': it came in at one end '+n+' years ago.'}; });
