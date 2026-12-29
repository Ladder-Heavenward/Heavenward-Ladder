/* 21·eng8 How Do Waves and Phases Do the Work? (engineering, rung 21). Techniques: turn-angle, quarter-turn, part-cycle, swing.
   Numbers only from the page: a pendulum of period 2 s, θ = 2πt/T (0.5 s a quarter turn); F sin²θ = F/2 (1 − cos 2θ), sin² + cos² = 1;
   a heater on 6 minutes in 10, 0.6 × 2000 W = 1200 W; switch-on at π/2 passes 0.5; work on a swing at ½ F v cos φ. Other periods,
   pushes, speeds and gaps in phase (0, π/3, and angles of 3-4-5 triangles) are made-up cases.
   No link: the mean flow of two pumps, 2q/π, carries π; the switch-on share 1 − α/π + sin 2α/(2π) is exact only at α = π/2, where
   it is a plain half (left to the part-cycle station's on share); the turn angle itself in radians carries π, so the link gives it
   in turns. */
//@nl
const W3_r21eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* turn-angle: how far round its cycle a swing has gone is t over T of a turn */
nl('21·eng8.turn',{cite:'the turn-angle technique',mk:()=>({T:pick([2,3,4,6,8,10,12])}),
  say:(p,x,nm)=>'a pendulum swings across and back once every '+p.T+' seconds; give how far round its cycle it has gone after '+nm+' seconds, counted in whole turns, a whole turn being 2π',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10*p.T))&&qd(x,Q(p.T)).q<=12?qd(x,Q(p.T)):null,
  w:(x,p)=>W3_r21eng8(qd(x,Q(p.T)),[['the period is put over the time',qd(Q(p.T),x)],['one swing across is taken as a whole cycle',qd(qm(x,Q(2)),Q(p.T))],['a cycle is taken as two periods',qd(x,Q(2*p.T))]]),
  ln:(x,p,r)=>'θ ÷ 2π = t ÷ T = '+qs(x)+' ÷ '+p.T+' = '+r});
/* quarter-turn: a push F sin²θ = F/2 (1 − cos 2θ) averages F/2 over a cycle */
nl('21·eng8.mean',{cite:'the quarter-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'one loop of a relay pushes as F sin²θ, with F '+nm+' newtons; give its average push over a cycle, by the half-arc rule sin²θ = (1 − cos 2θ) ÷ 2, in newtons',
  f:x=>qpos(x)&&qlt(x,Q(999))?qd(x,Q(2)):null,
  w:x=>W3_r21eng8(qd(x,Q(2)),[['the largest push is taken as the average',x],['the half is taken twice',qd(x,Q(4))],['the average of the square is taken as a third, as for a straight line squared',qd(x,Q(3))]]),
  ln:(x,p,r)=>'F sin²θ = F ÷ 2 − (F ÷ 2) cos 2θ, and cos 2θ averages 0: '+qs(x)+' ÷ 2 = '+r});
sd('21·eng8.counts','21·eng8','times and pushes',()=>pick([pick([1,2,3,4,5,6]),pick([10,20,40,50,100])]));
//@st
const OK_r21eng8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), w0=m?m[1]:'', T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21eng8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* part-cycle: a switch on a minutes in b passes its on share of the full power */
T('21·eng8.duty','21·eng8','watts','watt hours','the part-cycle technique',
  q=>{ if(qf(q.v)>5000) return null; const C=pk([[6,10],[1,2],[3,4],[2,5],[1,4]].filter(([a,b])=>OK_r21eng8(qm(q.v,Q(a,b)),'watt hours'))); if(!C) return null; const h=pk([1,2,3,4].filter(h=>OK_r21eng8(qm(q.v,Q(C[0]*h,C[1])),'watt hours'))); return h?{a:C[0],b:C[1],h}:null; },
  p=>'that is the full power of a heater whose timer switches it on '+p.a+' minute'+(p.a===1?'':'s')+' in every '+p.b+', run for '+p.h+' hour'+(p.h===1?'':'s')+'; a contact switched so passes its on share of the full: find the energy it uses, in watt hours',
  (p,x)=>qm(x,Q(p.a*p.h,p.b)),
  (p,x)=>V_r21eng8(qm(x,Q(p.a*p.h,p.b)),'watt hours',[[qm(x,Q(p.h)),'the heater is taken as on all the time'],[qm(x,Q((p.b-p.a)*p.h,p.b)),'the off share is used'],[qm(x,Q(p.a,p.b)),'the hours are left out'],[qm(x,Q(p.b*p.h,p.a)),'the share is turned over']]));
/* swing: a push does work on a swing at ½ F v cos φ */
T('21·eng8.swing','21·eng8','newtons','watts','the swing technique',
  q=>{ if(qf(q.v)>2000) return null; const v=pk([1,2,3,4]), C=pk([[Q(1),null,'in step with the swing, a gap in phase of 0'],[Q(1,2),null,'lagging the swing by a gap in phase of π/3'],[Q(4,5),Q(3,5),'lagging the swing by a gap in phase whose cosine is 4/5'],[Q(3,5),Q(4,5),'lagging the swing by a gap in phase whose cosine is 3/5']].filter(([c])=>OK_r21eng8(qm(q.v,qm(Q(v,2),c)),'watts'))); return C?{v,c:C[0],s:C[1],g:C[2]}:null; },
  p=>'that is the largest push of a drive on a swing whose largest speed is '+p.v+' metre'+(p.v===1?'':'s')+' a second, the push '+p.g+'; over a turn it does work at half the push times the speed times the cosine of the gap: find the average power, in watts',
  (p,x)=>qm(x,qm(Q(p.v,2),p.c)),
  (p,x)=>V_r21eng8(qm(x,qm(Q(p.v,2),p.c)),'watts',[[qm(x,qm(Q(p.v),p.c)),'the half is left out'],[qm(x,Q(p.v,2)),'the gap in phase is ignored'],[p.s?qm(x,qm(Q(p.v,2),p.s)):null,'the sine is used for the cosine'],[qd(qm(x,p.c),Q(2*p.v)),'the speed divides instead of multiplies']]));
//@src
S('21·eng8.s_heat','21·eng8','watts','a heater on a timer',()=>{ const n=pk([1000,1200,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on a heater at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
S('21·eng8.s_drive','21·eng8','newtons','a drive on a swing',()=>{ const n=pk([10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' pushes a swing at '+AT()+' with a largest push of '+n+' newtons.'}; });
