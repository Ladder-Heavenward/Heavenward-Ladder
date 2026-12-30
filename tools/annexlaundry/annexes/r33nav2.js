/* 33·nav2 What Shapes the Tide Beyond the Moon's Pull? (navigation, rung 33). Techniques: basin-pace, coast-wave, ground-tide,
   receding-moon.
   Numbers from the page: a closed basin sloshes at 2L/(n√(gd)); a bay shut at its head rings at 4L/√(gd) and multiplies the tide by
   1/|cos kL|, kL = 90° × T_bay/T_tide; the turning reach c/f with f = 1.2 × 10⁻⁴ a second; the level-surface tide goes as
   (3cos²θ − 1)/2, its range 3/2 of its height under the moon; the rise share h about 0.6 and the added-pull share k about 0.3, so a
   sea gauge sees 1 + k − h, about 0.7; the orbit's spin m√(GMa) grows as the root of its radius. Long-wave speeds are given as cases,
   since √(gd) is not exact; tide periods of 12 and 24 hours are round cases; other lengths and heights are cases.
   No link: the day's lengthening needs powers of ten past what a card shows; the still point's spokes and rings are read off a chart. */
//@nl
const W_r33nav2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33nav2=(x,T)=>{ if(!x||!(x.p>0)) return null; const d=qm(x,Q(90,T)); if(d.q!==1||d.p>360) return null; const g={60:2,120:2,180:1,240:2,300:2,360:1}[d.p]; return g?{a:d.p,g}:null; };
/* basin-pace: the head of a bay swings 1/|cos kL| times the ocean, kL = 90° × T_bay/T_tide, for the angles whose cosine is exact */
nl('33·nav2.ring',{cite:'the basin-pace technique',mk:()=>({T:pick([12,24])}),
  say:(p,x,nm)=>'a bay shut at its head has its own period of '+nm+' hours, and the tide at its mouth has a period of '+p.T+' hours, so kL is 90° times the bay’s period over the tide’s; give how many times the ocean’s swing the head swings, 1/|cos kL|',
  f:(x,p)=>{ const r=G_r33nav2(x,p.T); return r?Q(r.g):null; },
  w:(x,p)=>{ const r=G_r33nav2(x,p.T); return W_r33nav2(Q(r.g),[['the head’s swing is taken as |cos kL| times the ocean’s',Q(1,r.g)],['the period ratio is taken as the gain',qd(x,Q(p.T))],['the bay is taken to pass the tide on unchanged',1],['the cosine is squared',r.g*r.g]]); },
  ln:(x,p,r)=>{ const g=G_r33nav2(x,p.T); return 'kL = 90° × '+qs(x)+'/'+p.T+' = '+g.a+'°; 1/|cos '+g.a+'°| = '+r; }});
/* ground-tide: the level-surface tide at an angle from the point under the moon, (3cos²θ − 1)/2 of its height there */
nl('33·nav2.level',{cite:'the ground-tide technique',mk:()=>pick([{a:30,s:Q(5,8)},{a:45,s:Q(1,4)},{a:0,s:Q(3,2)}]),
  say:(p,x,nm)=>'the level-surface tide stands '+nm+' cm high at the point under the moon and goes as (3cos²θ − 1)/2 of that, with θ the angle from that point; '+(p.a?'give its height, in cm, at '+p.a+'° from it':'give its range, in cm, from θ = 0 to θ = 90°'),
  f:(x,p)=>x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r33nav2(qm(x,p.s),p.a===30?[['the halving is forgotten',qm(x,Q(5,4))],['the − 1 is left out',qm(x,Q(9,8))],['the height under the moon is taken',x]]
    :p.a===45?[['the halving is forgotten',qm(x,Q(1,2))],['the − 1 is left out',qm(x,Q(3,4))],['the height under the moon is taken',x]]
    :[['the low at 90° is taken as deep as the high',qm(x,Q(2))],['the low is left out',x],['only the low is counted',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>p.a===30?qs(x)+' × (3 × 3/4 − 1)/2 = '+qs(x)+' × 5/8 = '+r:p.a===45?qs(x)+' × (3 × 1/2 − 1)/2 = '+qs(x)+' × 1/4 = '+r:qs(x)+' − (−'+qs(x)+'/2) = '+r});
/* receding-moon: the orbit's spin m√(GMa) grows as the root of the radius */
nl('33·nav2.spin',{cite:'the receding-moon technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a moon’s orbit holds spin '+nm+', in any one unit, and the orbit’s spin is m√(GMa); the tide pushes it out until the orbit’s radius is '+(p.k*p.k)+' times as large: give the orbit’s spin then',
  f:(x,p)=>x.p>0?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r33nav2(qm(x,Q(p.k)),[['the spin is taken to grow as the radius itself',qm(x,Q(p.k*p.k))],['the moon is taken to lose spin as it moves out',qd(x,Q(p.k))],['the spin is taken to stay the same',x]]),
  ln:(x,p,r)=>'spin ∝ √a: '+qs(x)+' × √'+(p.k*p.k)+' = '+r});
sd('33·nav2.counts','33·nav2','bay periods in hours, tide heights and spins',()=>pick([pick([8,16,24,32,40,48]),pick([8,16,24,32,40,48]),pick([1,2,3,5,10])]));
//@st
const D_r33nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1e-9) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r33nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!nice(v)||!D_r33nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r33nav2=(r,c)=>!!r&&nice(r)&&D_r33nav2(r)&&V_r33nav2(r,c).length===3;
/* basin-pace: kilometres of closed lake to minutes of its n-th slosh, 2L/(nc) */
const F_r33nav2_slosh=(p,x)=>qm(x,Q(100,3*p.n*p.c)), W_r33nav2_slosh=(p,x)=>[[qm(x,Q(50,3*p.n*p.c)),'the wave is taken one way only, not there and back'],[qm(x,Q(200,3*p.n*p.c)),'the bay’s quarter-wave rule 4L/c is used for a closed lake'],[qm(x,Q(2000,p.n*p.c)),'the seconds are not turned into minutes'],[qm(x,Q(100,3*p.c)),'the n is left out']];
T('33·nav2.slosh','33·nav2','kilometres','minutes','the basin-pace technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>400) return null; const c=pk([10,15,20,25,30].flatMap(c=>[1,2].map(n=>({c,n}))).filter(p=>OK_r33nav2(F_r33nav2_slosh(p,q.v),W_r33nav2_slosh(p,q.v)))); return c||null; },
  p=>'that is the length of a closed lake whose long waves run at '+p.c+' metres a second; it sloshes at the periods 2L/(n·c), there and back, and this is its '+(p.n===1?'slowest slosh, n = 1':'second slosh, n = 2')+': find that period in minutes',
  F_r33nav2_slosh, (p,x)=>V_r33nav2(F_r33nav2_slosh(p,x),W_r33nav2_slosh(p,x)));
/* basin-pace: kilometres of bay to hours of its own period, 4L/c */
const F_r33nav2_bay=(p,x)=>qm(x,Q(10,9*p.c)), W_r33nav2_bay=(p,x)=>[[qm(x,Q(5,9*p.c)),'the closed-basin rule 2L/c is used for a bay open at its mouth'],[qm(x,Q(5,18*p.c)),'the wave is taken one way only, L/c'],[qm(x,Q(200,3*p.c)),'the period is worked out in minutes and read as hours']];
T('33·nav2.bay','33·nav2','kilometres','hours','the basin-pace technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>600) return null; const c=pk([20,24,25,30].filter(c=>OK_r33nav2(F_r33nav2_bay({c},q.v),W_r33nav2_bay({c},q.v)))); return c?{c}:null; },
  p=>'that is the length of a bay shut at its head and open to the ocean at its mouth, whose long waves run at '+p.c+' metres a second; it rings as a stopped tube, a quarter wave long, at its own period 4L/c: find that period in hours',
  F_r33nav2_bay, (p,x)=>V_r33nav2(F_r33nav2_bay(p,x),W_r33nav2_bay(p,x)));
/* coast-wave: metres a second of long wave to kilometres of turning reach, c/f */
const F_r33nav2_reach=(p,x)=>qd(x,qm(p.f,Q(1000))), W_r33nav2_reach=(p,x)=>{ const r=F_r33nav2_reach(p,x); return [[qm(r,Q(2)),'Ω, half of f, is used for f'],[qd(r,Q(1000)),'the metres are divided by 1,000 twice'],[qd(r,Q(2)),'the reach is shared between the two coasts']]; };
T('33·nav2.reach','33·nav2','metres a second','kilometres','the coast-wave technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>250) return null; const c=pk([[Q(1,10000),'10⁻⁴'],[Q(3,25000),'1.2 × 10⁻⁴'],[Q(1,20000),'5 × 10⁻⁵']].filter(([f])=>OK_r33nav2(F_r33nav2_reach({f},q.v),W_r33nav2_reach({f},q.v)))); return c?{f:c[0],t:c[1]}:null; },
  p=>'that is the speed of a long wave running along a coast that lies on its right, north of the equator, where the earth’s turning gives f = '+p.t+' a second; its height falls off away from the coast as e^(−fy/c), and its turning reach is c/f: find the reach in kilometres',
  F_r33nav2_reach, (p,x)=>V_r33nav2(F_r33nav2_reach(p,x),W_r33nav2_reach(p,x)));
/* ground-tide: centimetres of level-surface tide range to what the ground or a sea gauge records, h about 0.6 and k about 0.3 */
const F_r33nav2_ground=(p,x)=>qm(x,p.g?Q(3,5):Q(7,10)), W_r33nav2_ground=(p,x)=>p.g?[[qm(x,Q(13,10)),'the added pull, 1 + k, is taken for the ground'],[x,'the earth is taken as rigid, rising with the whole tide'],[qm(x,Q(3,10)),'the added-pull share k is taken for the rise share h']]
  :[[qm(x,Q(13,10)),'the ground’s rise under the gauge is forgotten'],[x,'the gauge is taken to record the whole level-surface tide'],[qm(x,Q(2,5)),'the added pull is forgotten, so 1 − h']];
T('33·nav2.ground','33·nav2','centimetres','centimetres','the ground-tide technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>300) return null; const c=pk([{g:1},{g:0}].filter(p=>OK_r33nav2(F_r33nav2_ground(p,q.v),W_r33nav2_ground(p,q.v)))); return c||null; },
  p=>'that is the range of the level-surface tide at a place; the ground rises by the share h, about 0.6, of it, and its moved mass adds the share k, about 0.3, to the pull, so the water rises by 1 + k times it: '+(p.g?'find how far a station on bedrock there rises and falls, in centimetres':'find the range a sea gauge standing on that ground records, in centimetres'),
  F_r33nav2_ground, (p,x)=>V_r33nav2(F_r33nav2_ground(p,x),W_r33nav2_ground(p,x)));
//@src
S('33·nav2.s_lake','33·nav2','kilometres','a long lake',()=>{ const n=pk([20,24,30,36,40,45,48,60]), w=pk(WHO); return {v:Q(n),story:w+' measures a long lake on a chart at '+AT()+': it is '+n+' km from end to end.'}; });
S('33·nav2.s_bay','33·nav2','kilometres','a long bay',()=>{ const n=pk([108,135,180,216,240,270]), w=pk(WHO); return {v:Q(n),story:w+' measures a long bay on a chart at '+AT()+': it runs '+n+' km from its mouth to its head.'}; });
S('33·nav2.s_tide','33·nav2','centimetres','the level-surface tide',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the range of the level-surface tide for a port at '+AT()+': '+n+' cm.'}; });
