/* 21·eng12 How Does a Part Step to Exact Positions? (engineering, rung 21). Techniques: step, slot-wheel, select, hold.
   Numbers only from the page: eight stations, 360° ÷ 8 = 45°; a step each 6 s, each tile on for 8 × 6 = 48 s; a slot wheel of six
   slots, centres 100 mm apart, crank 100 sin 30° = 50 mm; the crank engaged for 180° less a step, so the wheel moves 1/2 − 1/n of
   each turn (six slots: 1/3); six tools, from tool 1 to tool 5: 4 forward, 2 back, the fewer taken; an error of a thousandth of a
   radian at 0.5 m is 0.5 mm. Other counts and sizes are made-up cases.
   No link: the arc a station moves in one step, r × 2π/n, carries π; the pin's depth, 100 cos 30°, carries √3. */
//@nl
const W3_r21eng12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* step: a carrier with n equal stations steps by 360° over n */
nl('21·eng12.step',{cite:'the step technique',mk:()=>({}),
  say:(p,x,nm)=>'a turning table carries '+nm+' equal stations round a whole turn; give the angle it steps by, in degrees',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=72?qd(Q(360),x):null; },
  w:x=>W3_r21eng12(qd(Q(360),x),[['a half turn is shared out, not a whole one',qd(Q(180),x)],['one station is left out of the count, as the one being worked',x.p>2?qd(Q(360),Q(x.p-1)):null],['the gaps are counted one more than the stations',qd(Q(360),Q(x.p+1))]]),
  ln:(x,p,r)=>'360° ÷ '+qs(x)+' = '+r});
/* slot-wheel: the crank is engaged for 180° less a step, so the wheel moves 1/2 − 1/n of each crank turn */
nl('21·eng12.moving',{cite:'the slot-wheel technique',mk:()=>({}),
  say:(p,x,nm)=>'a slot wheel has '+nm+' slots, and its pin enters each square to the crank, so the crank is engaged for 180° less one step; give the share of each crank turn in which the wheel moves',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24?qsub(Q(1,2),qd(Q(1),x)):null; },
  w:x=>W3_r21eng12(qsub(Q(1,2),qd(Q(1),x)),[['the resting share is given',qa(Q(1,2),qd(Q(1),x))],['the engaged angle is set over half a turn, not a whole one',qsub(Q(1),qd(Q(2),x))],['the wheel is taken to move one slot’s share of the turn',qd(Q(1),x)]]),
  ln:(x,p,r)=>'(180° − 360° ÷ '+qs(x)+') ÷ 360° = 1/2 − 1/'+qs(x)+' = '+r});
/* select: from tool i to tool j is (j − i) by remainder on n forward, or n less that backward; take the fewer */
nl('21·eng12.select',{cite:'the select technique',mk:()=>{ const i=rint(1,6); let j=rint(1,6); while(j===i) j=rint(1,6); return {i,j}; },
  say:(p,x,nm)=>'a turret carries '+nm+' tools numbered round it and turns both ways, one tool a step; tool '+p.i+' is at the station and tool '+p.j+' is wanted; give the fewest steps that bring it round',
  f:(x,p)=>{ const n=wh(x); if(!n||n<Math.max(p.i,p.j)||n<3||n>40) return null; const fw=((p.j-p.i)%n+n)%n; return Q(Math.min(fw,n-fw)); },
  w:(x,p)=>{ const n=x.p, fw=((p.j-p.i)%n+n)%n, r=Math.min(fw,n-fw); return W3_r21eng12(Q(r),[['the forward count is always taken',fw],['the backward count is always taken',n-fw],['the tool numbers are added, not taken one from the other',(p.i+p.j)%n],['the whole turn is counted',n]]); },
  ln:(x,p,r)=>{ const n=x.p, fw=((p.j-p.i)%n+n)%n; return 'forward ('+p.j+' − '+p.i+') by remainder on '+n+' = '+fw+', backward '+n+' − '+fw+' = '+(n-fw)+': the fewer is '+r; }});
sd('21·eng12.counts','21·eng12','stations, slots and tools',()=>pick([4,5,6,8,10,12,20,24]));
//@st
const OK_r21eng12=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={metres:[-9,3],seconds:[-9,0]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r21eng12=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng12(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* step: each part spends n steps on a carrier of n stations */
T('21·eng12.dwell','21·eng12','seconds','seconds','the step technique',
  q=>{ const n=pk([4,6,8,10,12].filter(n=>qf(q.v)<=600&&OK_r21eng12(qm(q.v,Q(n)),'seconds'))); return n?{n}:null; },
  p=>'that is the time of one step of a turning table with '+p.n+' stations, every station working at each rest; a part put on at the first station comes off after one full turn of steps: find how long each part spends on the table, in seconds',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r21eng12(qm(x,Q(p.n)),'seconds',[[x,'one part a step is taken as the time each part spends'],[qd(x,Q(p.n)),'the step’s time is shared among the stations'],[qm(x,Q(p.n-1)),'the step that brings it back to the start is left out']]));
/* slot-wheel: with six slots the crank is the centre distance times the sine of half a step, sin 30° = 1/2 */
T('21·eng12.crank','21·eng12','millimetres','millimetres','the slot-wheel technique',
  q=>qf(q.v)>=10&&qf(q.v)<=2000&&OK_r21eng12(qd(q.v,Q(2)),'millimetres')?{}:null,
  ()=>'that is the distance between the centres of a crank and a slot wheel of six slots; the pin enters each slot square to the crank, so the crank is the centre distance times the sine of half a step, sin 30° = 1/2: find the crank’s length in millimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r21eng12(qd(x,Q(2)),'millimetres',[[x,'the crank is taken as long as the centre distance'],[qd(x,Q(6)),'the distance is shared among the six slots'],[qd(x,Q(3)),'the sine is taken as a third, as if the step were shared by the crank and the two slots it touches']]));
/* hold: an angle error of a step at radius r puts the work r times that angle off */
T('21·eng12.off','21·eng12','metres','millimetres','the hold technique',
  q=>{ const e=pk([1,2,5].filter(e=>qf(q.v)<=20&&OK_r21eng12(qm(q.v,Q(e)),'millimetres'))); return e?{e}:null; },
  p=>'that is the radius at which a station sits on an indexing table that stops within '+p.e+' thousandth'+(p.e===1?'':'s')+' of a radian of true; the arc at that radius is the radius times the angle: find how far off the work may sit, in millimetres',
  (p,x)=>qm(x,Q(p.e)),
  (p,x)=>V_r21eng12(qm(x,Q(p.e)),'millimetres',[[qm(x,Q(p.e,1000)),'the metres are not turned into millimetres'],[qm(x,Q(2*p.e)),'the diameter is used, not the radius'],[qd(Q(p.e),x),'the angle is divided by the radius']]));
//@src
S('21·eng12.s_step','21·eng12','seconds','a step of a turning table',()=>{ const n=pk([3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' times a turning table making floor tiles at '+AT()+': it steps once every '+n+' seconds.'}; });
S('21·eng12.s_table','21·eng12','metres','a table’s radius',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3,4),'0.75']]), w=pk(WHO); return {v:n[0],story:w+' measures an indexing table at '+AT()+': its stations sit '+n[1]+' metres from the centre.'}; });
