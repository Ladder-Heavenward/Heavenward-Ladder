/* 30·phys8 How Far Does Smoke Rise and Spread? (earth and weather, rung 30). Techniques: heavy-layer, plume, column, bell-plume,
   stir-class, back-trace. Numbers from the page: g′ = g Δρ/ρ, the share about the difference of warmth over the absolute warmth,
   9.8 × 20/283; the front of a full-height release at about half √(g′H); a plume's radius (6/5)αz with α about 0.1, the air it carries
   growing as z to the five thirds and its speed falling as the cube root of F/z; H ≈ 8.2 Q^(1/4) metres with Q in watts, doubling the height taking sixteen times the heat; Q/u grams
   in each metre of plume; a step of an hour at 10 m/s moving 36 km, the look-ahead step using the average of two winds.
   Heats in tens of kilowatts, absolute warmths 280, 294, 300 and 350 kelvin, swallowing shares 0.05 and 0.125 and the second wind are made-up cases.
   No link: the bell-plume's ground reading carries π and e to a power that is not exact; the stir-class reads a letter off a table;
   the eruption rate divides by 1.1 million joules a kilogram, so its answers are elevenths that no card can show. */
//@nl
const W_r30phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r30phys8=(x,k)=>{ if(!x||!(x.p>0)||!(x.q>=1)||x.p>1e12||x.q>1e12) return null; const r=n=>{ const t=Math.round(Math.pow(n,1/k)); return Math.pow(t,k)===n?t:null; }; const a=r(x.p), b=r(x.q); return a&&b?Q(a,b):null; };
/* heavy-layer: the front of a full-height release moves at about half √(g′H) */
nl('30·phys8.front',{cite:'the heavy-layer technique',mk:()=>({}),
  say:(p,x,nm)=>'a layer of cold air released from behind a door its full height has its reduced pull times the door’s height, g′H, equal to '+nm+' square metres a second squared; its front moves at about half of √(g′H): give that speed in metres a second',
  f:x=>{ const s=RT_r30phys8(x,2); if(!s) return null; const r=qm(s,Q(1,2)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const s=RT_r30phys8(x,2); return s?W_r30phys8(qm(s,Q(1,2)),[['the half is left off',s],['the root is not taken',qm(x,Q(1,2))],['the pure number 0.7 for the door’s own depth is used with the door’s height',qm(s,Q(7,10))]]):[]; },
  ln:(x,p,r)=>'front ≈ ½ √'+qs(x)+' = '+r});
/* plume: the rising speed goes as the cube root of F/z, so k times as high rises at 1/∛k of the speed */
nl('30·phys8.slow',{cite:'the plume technique',mk:()=>({}),
  say:(p,x,nm)=>'far above a small steady fire, a plume’s rising speed goes as the cube root of its lift over its height, and the lift stays the same at every height; give how many times its first speed it rises at, at '+nm+' times the height',
  f:x=>{ const c=RT_r30phys8(x,3); if(!c||qe(x,Q(1))) return null; const r=qi(c); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const c=RT_r30phys8(x,3); return c?W_r30phys8(qi(c),[['the speed is taken to fall in proportion to the height',qi(x)],['the square root is taken, not the cube root',RT_r30phys8(qi(x),2)],['the speed is taken to grow with the cube root',c],['the speed is taken to fall as the height to the five thirds',qi(qm(qm(x,c),c))]]):[]; },
  ln:(x,p,r)=>{ const c=RT_r30phys8(x,3); return '1 ÷ ∛('+qs(x)+') = 1 ÷ '+(c?qs(c):'?')+' = '+r; }});
/* column: the height is about 8.2 Q^(1/4) metres; with Q in tens of kilowatts that is 82 times its fourth root */
nl('30·phys8.height',{cite:'the column technique',mk:()=>({}),
  say:(p,x,nm)=>'a fire gives out '+nm+' × 10⁴ watts of heat into still layered air, and a plume climbs to about 8.2 times the fourth root of its heat in watts, in metres; give how high its column climbs, in metres',
  f:x=>{ const r=RT_r30phys8(x,4); if(!r||r.q!==1) return null; const h=qm(r,Q(82)); return h.p<=999?h:null; },
  w:x=>{ const r=RT_r30phys8(x,4); return r?W_r30phys8(qm(r,Q(82)),[['the 10⁴ is left out',qm(r,Q(41,5))],['the square root is taken, not the fourth',qm(qm(r,r),Q(82))],['the fitted 8.2 is left out',qm(r,Q(10))],['the fourth root of 10⁴ is taken as 100',qm(r,Q(820))]]):[]; },
  ln:(x,p,r)=>{ const q=RT_r30phys8(x,4); return '8.2 × ('+qs(x)+' × 10⁴)^(1/4) = 8.2 × 10 × '+(q?qs(q):'?')+' = '+r; }});
/* column: height goes as the fourth root of the heat, so k times the height takes k⁴ times the heat */
nl('30·phys8.heat',{cite:'the column technique',mk:()=>({}),
  say:(p,x,nm)=>'a plume climbs in layered air to a height that goes as the fourth root of the heat given out each second; give how many times the heat a column needs to climb '+nm+' times as high',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>5) return null; return Q(n*n*n*n); },
  w:x=>{ const n=wh(x); return W_r30phys8(Q(n*n*n*n),[['twice the heat is taken to give twice the height',x],['the height is squared, not taken to the fourth',Q(n*n)],['the height is cubed',Q(n*n*n)]]); },
  ln:(x,p,r)=>qs(x)+'⁴ = '+r});
/* bell-plume: each second's smoke is laid along u metres of wind, Q/u grams a metre */
nl('30·phys8.line',{cite:'the bell-plume technique',mk:()=>pick([{u:Q(2)},{u:Q(4)},{u:Q(5)},{u:Q(10)},{u:Q(5,2)}]),
  say:(p,x,nm)=>'a chimney sends out '+nm+' grams of smoke a second into a wind of '+qs(p.u)+' metres a second, and each second’s smoke is laid along that many metres of wind; give the grams in each metre of plume',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(x,p.u); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30phys8(qd(x,p.u),[['the grams are multiplied by the wind',qm(x,p.u)],['the wind is left out',x],['the ratio is turned over',qd(p.u,x)]]),
  ln:(x,p,r)=>'Q ÷ u = '+qs(x)+' ÷ '+qs(p.u)+' = '+r});
/* back-trace: the look-ahead step uses the average of the wind at the start and at the plain guess */
nl('30·phys8.avg',{cite:'the back-trace technique',mk:()=>({k:pick([2,4,6,8,10,12])}),
  say:(p,x,nm)=>'a parcel of air stepped backwards has a wind of '+nm+' metres a second along its path at its start, and '+p.k+' metres a second at the plain step’s guess; give the wind the look-ahead step uses, in metres a second',
  f:(x,p)=>{ if(!x||!(x.p>0)||qe(x,Q(p.k))) return null; const r=qm(qa(x,Q(p.k)),Q(1,2)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30phys8(qm(qa(x,Q(p.k)),Q(1,2)),[['the wind at the start alone is used, a plain step',x],['the wind at the guess alone is used',Q(p.k)],['the two winds are added and not halved',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'(' +qs(x)+' + '+p.k+') ÷ 2 = '+r});
sd('30·phys8.counts','30·phys8','reduced pulls, height ratios, heats and grams a second',()=>pick([pick([1,4,9,16,25,36,64,100,Q(1,4),Q(9,4)]),pick([8,27,64,125,1000]),pick([8,27,64,Q(1,8)]),pick([2,3,4,5]),pick([16,81,256,625]),pick([10,20,30,50,60]),pick([3,5,7,9])]));
//@st
const OK_r30phys8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30phys8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30phys8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* heavy-layer: kelvin colder to the reduced pull g′ = 9.8 Δ/T */
T('30·phys8.pull','30·phys8','kelvin','metres a second gained each second','the heavy-layer technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>40) return null; const t=pk([280,294,300,350].filter(t=>OK_r30phys8(qm(q.v,Q(49,5*t))))); return t?{t}:null; },
  p=>'that is how much colder a layer of air is than the air around it, which is at '+p.t+' kelvin; the layer is heavier by about the difference of warmth over the absolute warmth, and feels a reduced pull g′, 9.8 times that share: find g′ in metres a second gained each second',
  (p,x)=>qm(x,Q(49,5*p.t)),
  (p,x)=>V_r30phys8(qm(x,Q(49,5*p.t)),[[Q(49,5),'the whole of gravity is used, as if the layer felt all of it'],[qd(x,Q(p.t)),'the share is given without multiplying by g'],[qm(x,Q(49,5*(p.t-273))),'the warmth around is taken in degrees Celsius'],[qm(qd(Q(p.t),x),Q(49,5)),'the share is turned over']]));
/* plume: height to radius, (6/5)αz */
T('30·phys8.radius','30·phys8','metres','metres','the plume technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<2||qf(q.v)>20000) return null; const m=pk([[Q(1,10),'0.1'],[Q(1,20),'0.05'],[Q(1,8),'0.125']].filter(([a])=>OK_r30phys8(qm(q.v,qm(a,Q(6,5)))))); return m?{a:m[0],t:m[1]}:null; },
  p=>'that is the height of smoke above a small steady fire on a still day; the plume swallows air at its edge at a share '+p.t+' of its rising speed, so its radius grows as (6/5)αz: find its radius there in metres',
  (p,x)=>qm(x,qm(p.a,Q(6,5))),
  (p,x)=>V_r30phys8(qm(x,qm(p.a,Q(6,5))),[[qm(x,p.a),'the 6/5 is left out'],[qm(x,qm(p.a,Q(12,5))),'the width across is given, not the radius'],[qm(x,qm(p.a,Q(5,6))),'the 6/5 is turned over']]));
/* back-trace: wind to the plain step back over h hours, in kilometres, 3.6 × wind × hours */
T('30·phys8.step','30·phys8','metres a second','kilometres','the back-trace technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const h=pk([1,2,3,6].filter(h=>OK_r30phys8(qm(q.v,Q(18*h,5))))); return h?{h}:null; },
  p=>'that is the wind at a parcel of air, taken as steady over a step of '+p.h+' hour'+(p.h===1?'':'s')+' run backwards in time; a plain step moves the parcel against the wind by the wind times the step: find how far it moves in kilometres',
  (p,x)=>qm(x,Q(18*p.h,5)),
  (p,x)=>V_r30phys8(qm(x,Q(18*p.h,5)),[[qm(x,Q(3600*p.h)),'the metres are not turned into kilometres'],[qm(x,Q(3*p.h,50)),'the hours are taken as minutes'],[qm(x,Q(p.h)),'the hours are multiplied straight by the metres a second'],[qm(x,Q(18,5)),'the step is taken as one hour']]));
//@src
S('30·phys8.s_cold','30·phys8','kelvin','a cold store’s air against a kitchen',()=>{ const n=pk([10,14,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' opens a cold store at '+AT()+': its air is '+n+' kelvin colder than the kitchen’s.'}; });
