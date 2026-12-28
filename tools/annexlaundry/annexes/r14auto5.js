/* 14·auto5 How Much Pressure Is Lost Down a Long Hose? (road vehicles, rung 14). Techniques: hose-loss, wide-hose, lift-budget,
   settling. Numbers only from the page: the maker's table, 0.70 m of head for each 10 m of 75 mm hose at 10 litres a second; speed
   height v² ÷ 2g, g 9.8, two more for the wand, couplings and valve and one for the flow's own motion; loss as one over the width to
   the fifth; 70 kPa of vacuum, water 1,000 kg a cubic metre; liquid 1.5 m below ground, inlet 2.5 m above; loss as the flow squared
   (10 to 15 litres a second); settling flow as the root of the head left over the losses.
   Other table figures, fitting counts, depths, flows and widths (50 mm hose) are cases. */
//@nl
const W_r14auto5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hose-loss: every loss grows as the flow squared */
nl('14·auto5.square',{cite:'the hose-loss technique',mk:()=>pick([[10,15],[10,20],[10,5],[8,12],[12,6],[6,9]].map(([a,b])=>({a,b}))),
  say:(p,x,nm)=>'a suction hose loses '+nm+' metres of head at a flow of '+p.a+' litres a second, every loss growing as the flow squared; give the head it loses at '+p.b+' litres a second, in metres',
  f:(x,p)=>qpos(x)?qm(x,Q(p.b*p.b,p.a*p.a)):null,
  w:(x,p)=>W_r14auto5(qm(x,Q(p.b*p.b,p.a*p.a)),[['the loss is taken to grow as the flow, not its square',qm(x,Q(p.b,p.a))],['the ratio of the flows is turned over',qm(x,Q(p.a*p.a,p.b*p.b))],['the flow is cubed',qm(x,Q(p.b*p.b*p.b,p.a*p.a*p.a))]]),
  ln:(x,p,r)=>'loss ∝ flow²: '+qs(x)+' × ('+p.b+' ÷ '+p.a+')² = '+r});
/* settling: the flow grows as the root of the head left over the losses at a measured flow */
nl('14·auto5.settle',{cite:'the settling technique',mk:()=>pick([[Q(4),Q(2)],[Q(9,4),Q(3,2)],[Q(1,4),Q(1,2)],[Q(16,9),Q(4,3)],[Q(25,16),Q(5,4)],[Q(9),Q(3)]].map(([k,r])=>({k,r}))),
  say:(p,x,nm)=>'a vacuum truck’s hose carries '+nm+' litres a second when tested, and the head left after the lift is '+qs(p.k)+' times the losses at that flow; give the settling flow, where the losses use up exactly the head left, in litres a second',
  f:(x,p)=>qpos(x)?qm(x,p.r):null,
  w:(x,p)=>W_r14auto5(qm(x,p.r),[['the flow is taken to grow as the head, not its root',qm(x,p.k)],['the ratio is turned over',qd(x,p.r)],['the measured flow is kept',x],['the ratio is squared, not rooted',qm(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'Q = '+qs(x)+' × √'+qs(p.k)+' = '+qs(x)+' × '+qs(p.r)+' = '+r});
sd('14·auto5.flows','14·auto5','heads in metres and flows in litres a second',()=>pick([Q(29,10),Q(21,10),2,3,4,6,8,10,12,15,20]));
//@st
const OK_r14auto5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||v.p>1e15) return false;
  const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=(/^([a-z-]+)/.exec(String(u||''))||['',''])[1], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; }
    let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d>1&&v.q<=12&&v.p<=60000; }
  return v.q<=12&&v.p<=60000; };
const V_r14auto5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14auto5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r14auto5=(cases,F,W,u,x)=>{ const cs=cases.filter(p=>OK_r14auto5(F(p,x),u)&&W(p,x).length>=2); return cs.length?pk(cs):null; };
/* lift-budget: the tank's vacuum in kilopascals to a head of water, pressure ÷ (1000 × 9.8) */
const F_r14auto5_head=(p,x)=>qm(x,Q(5,49)),
  X_r14auto5_head=(p,x)=>V_r14auto5(F_r14auto5_head(p,x),'metres',[[qm(x,Q(49,5)),'the pressure is multiplied by g instead of divided'],[qm(x,Q(1,9800)),'the kilopascals are taken as pascals'],[x,'g is left out, so a kilopascal is taken as a metre'],[qm(x,Q(1,10)),'g is taken as 10, not 9.8'],[qm(x,Q(5000,49)),'the density is left out']]);
T('14·auto5.head','14·auto5','kilopascals','metres','the lift-budget technique',
  q=>qf(q.v)>=5&&qf(q.v)<=101?P_r14auto5([{}],F_r14auto5_head,X_r14auto5_head,'metres',q.v):null,
  p=>'that is how far a vacuum truck’s pump holds its tank below the outside air; booked as a height of liquid as heavy as water, 1,000 kg a cubic metre, it is the pressure over the density times 9.8: find that head, in metres',
  F_r14auto5_head,X_r14auto5_head);
/* lift-budget: the vacuum's head to the head left for losses, less the lift from the liquid's surface to the inlet (taken away) */
const F_r14auto5_left=(p,x)=>qa(x,qn(qa(p.d,p.h))),
  X_r14auto5_left=(p,x)=>V_r14auto5(F_r14auto5_left(p,x),'metres',[[qa(x,qn(p.h)),'the depth of the liquid below the ground is left out of the lift'],[qa(x,qn(qa(p.h,qn(p.d)))),'the depth below the ground is taken to help, not to add to the lift'],[qa(p.d,p.h),'the lift is given, not the head left']]);
T('14·auto5.left','14·auto5','metres','metres','the lift-budget technique',
  q=>qf(q.v)<=10.3?P_r14auto5([Q(1),Q(3,2),Q(2)].flatMap(d=>[Q(2),Q(5,2),Q(3)].map(h=>({d,h}))).filter(p=>qf(q.v)>qf(p.d)+qf(p.h)+0.1),F_r14auto5_left,X_r14auto5_left,'metres',q.v):null,
  p=>'that is the head a vacuum truck’s tank vacuum gives; the liquid in a buried tank stands '+qf(p.d)+' m below the ground and the hose enters the truck’s tank '+qf(p.h)+' m above it: find the head left for the hose’s losses, in metres',
  F_r14auto5_left,X_r14auto5_left,{par:1});
/* hose-loss: a hose's length to the head it loses, the table's loss for each 10 m times the lengths */
const F_r14auto5_hose=(p,x)=>qm(x,qm(p.k,Q(1,10))),
  X_r14auto5_hose=(p,x)=>V_r14auto5(F_r14auto5_hose(p,x),'metres',[[p.k,'one length’s loss is given for the whole run'],[qm(x,p.k),'the table’s figure is taken for each metre, not each 10 m'],[qd(x,qm(p.k,Q(10))),'the length is divided by the table’s figure']]);
T('14·auto5.hose','14·auto5','metres','metres','the hose-loss technique',
  q=>qf(q.v)>=5&&qf(q.v)<=120?P_r14auto5([[Q(7,10),'75 mm suction hose at 10 litres a second'],[Q(3,2),'suction hose at a high flow'],[Q(1,2),'suction hose'],[Q(2,5),'suction hose at a low flow']].map(([k,w])=>({k,w})),F_r14auto5_hose,X_r14auto5_hose,'metres',q.v):null,
  p=>'that is the length of a run of '+p.w+'; the maker’s table gives a loss of '+qs(p.k)+' m of head for each 10 m, and lengths end to end lose in proportion to their length: find the head lost along the run, in metres',
  F_r14auto5_hose,X_r14auto5_hose);
/* hose-loss: a speed height to the head lost in the fittings and the flow's own motion, n + 1 speed heights */
const F_r14auto5_fit=(p,x)=>qm(x,Q(p.n+1)),
  X_r14auto5_fit=(p,x)=>V_r14auto5(F_r14auto5_fit(p,x),'metres',[[qm(x,Q(p.n)),'the flow’s own motion, lost in the tank, is left out'],[x,'only one speed height is counted for all the fittings'],[qm(x,Q(p.n+2)),'the flow’s own motion is counted at both ends']]);
T('14·auto5.fit','14·auto5','metres','metres','the hose-loss technique',
  q=>qf(q.v)<=3?P_r14auto5([1,2,3,4].map(n=>({n})),F_r14auto5_fit,X_r14auto5_fit,'metres',q.v):null,
  p=>'that is the speed height of the flow in a suction hose; the wand, couplings and valve together are rated at '+p.n+' speed height'+(p.n===1?'':'s')+', and one more is spent because the liquid is still moving when it reaches the truck: find the head lost to them, in metres',
  F_r14auto5_fit,X_r14auto5_fit);
/* wide-hose: the loss along one hose to the loss along another twice or half as wide, as one over the width to the fifth */
const PW_r14auto5=(r,n)=>{ let v=Q(1); for(let i=0;i<n;i++) v=qm(v,r); return v; };
const F_r14auto5_wide=(p,x)=>qm(x,PW_r14auto5(Q(p.a,p.b),5)),
  X_r14auto5_wide=(p,x)=>V_r14auto5(F_r14auto5_wide(p,x),'metres',[[qm(x,Q(p.a,p.b)),'the loss is taken to go as one over the width'],[qm(x,PW_r14auto5(Q(p.a,p.b),4)),'only the speed height is followed, one over the width to the fourth'],[qm(x,PW_r14auto5(Q(p.a,p.b),2)),'the loss is taken to go as the speed, one over the width squared'],[qm(x,PW_r14auto5(Q(p.b,p.a),5)),'the ratio of the widths is turned over']]);
T('14·auto5.wide','14·auto5','metres','metres','the wide-hose technique',
  q=>qf(q.v)<=200?P_r14auto5([[50,100],[100,50],[60,120],[120,60]].map(([a,b])=>({a,b})),F_r14auto5_wide,X_r14auto5_wide,'metres',q.v):null,
  p=>'that is the head lost along a run of '+p.a+' mm suction hose; at the same flow, through the same length, a hose’s loss goes as one over its width to the fifth power: find the head lost through '+p.b+' mm hose instead, in metres',
  F_r14auto5_wide,X_r14auto5_wide);
//@src
S('14·auto5.s_vac','14·auto5','kilopascals','a vacuum truck’s gauge',()=>{ const n=pk([49,56,63,70,77]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a vacuum truck’s tank at '+AT()+': '+n+' kilopascals below the outside air.'}; });
S('14·auto5.s_hose','14·auto5','metres','a hose laid out',()=>{ const n=pk([10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' lays suction hose across a garden at '+AT()+': '+n+' metres of it.'}; });
S('14·auto5.s_sh','14·auto5','metres','a speed height',()=>{ const n=pk([[Q(1,10),'0.1'],[Q(1,4),'0.25'],[Q(2,5),'0.4'],[Q(13,50),'0.26'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:n[0],story:w+' works out the speed height of the flow in a suction hose at '+AT()+': '+n[1]+' metres.'}; });
