/* 13·eng3 How Can a Load Work Its Own Control? (engineering, rung 13). Techniques: seal, grip, set-point, self-acting.
   Numbers only from the page: a dished cover pressed from inside an opening of 400 square cm, 5 N a square cm to 2000 N (F = pA,
   F ÷ p = A); tongs that squeeze each face with 1.5 times the log's weight and grip with a share of 0.4, 2 × 0.4 × 1.5 = 1.2 ≥ 1;
   a dishwasher dosing half a gram for each litre that passes. Other areas, shares, multiples and doses are cases.
   No link: the set-point technique has no amounts on the page (it names materials that change at a set heat, not by how much).
   No new units: kilopascals to newtons, newtons to newtons, litres to grams. */
//@nl
/* grip: the least lever multiple k that holds every load, from 2μk ≥ 1, so k = 1 ÷ (2μ) */
const W3_r13eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
nl('13·eng3.least',{cite:'the grip technique',mk:()=>({}),
  say:(p,x,nm)=>'self-acting tongs grip a load on two faces, each face with a grip share of '+nm+' of its squeeze, and each face is squeezed with k times the load; the grip holds every load once 2 × share × k is at least 1: give the least k that does',
  f:x=>qpos(x)&&x.q<=12&&!qlt(Q(1),x)?qi(qm(Q(2),x)):null,
  w:x=>W3_r13eng3(qi(qm(Q(2),x)),[['the two faces are forgotten, so k = 1 ÷ share',qi(x)],['the share is doubled instead of divided into 1',qm(Q(2),x)],['the 2 and the share are swapped, 2 ÷ share',qd(Q(2),x)],['k is taken as half the share',qd(x,Q(2))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × k ≥ 1, so k ≥ 1 ÷ (2 × '+qs(x)+') = '+r});
sd('13·eng3.shares','13·eng3','grip shares',()=>pick([Q(2,5),Q(1,2),Q(1,4),Q(3,10),Q(1,3),Q(3,4),Q(1,5)]));
//@st
const OK_r13eng3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],watts:[-6,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0];
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13eng3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r13eng3=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* seal: the pressure held behind a cover fitted from inside to the push on its seat, F = pA; a kilopascal is 0.1 N a square cm */
T('13·eng3.seal','13·eng3','kilopascals','newtons','the seal technique',
  q=>{ const A=pk([400,100,200,500,1000,50].filter(A=>qf(q.v)<=5000&&OK_r13eng3(qm(q.v,Q(A,10)),'newtons'))); return A?{A}:null; },
  p=>'that is the pressure held back by a dished cover fitted from inside an opening of '+p.A+' square cm, so the pressure presses it onto its seat; a kilopascal is 0.1 newton a square centimetre, and the push on the seat is the pressure times the area: find the push in newtons',
  (p,x)=>qm(x,Q(p.A,10)),
  (p,x)=>V_r13eng3(qm(x,Q(p.A,10)),'newtons',[[qm(x,Q(p.A)),'the kilopascals are taken as newtons a square centimetre'],[qd(x,Q(p.A)),'the pressure is divided by the area'],[qm(x,Q(10*p.A)),'the square centimetres are changed to square metres by 100, not 10,000'],[qm(x,Q(p.A,10000)),'the kilo is dropped, so the pascals are taken as kilopascals']]));
/* grip: a load's weight to the grip of two faces, 2μkW, each face squeezed with k times the weight through the levers; every case has
   2μk above 1, so the grip is never the weight handed back unchanged */
T('13·eng3.grip','13·eng3','newtons','newtons','the grip technique',
  (q,c)=>{ const cs=[]; [[Q(2,5),Q(3,2)],[Q(1,2),Q(3,2)],[Q(1,4),Q(3)],[Q(3,10),Q(2)],[Q(1,2),Q(2)],[Q(2,5),Q(5,2)]].forEach(([m,k])=>{ if(qf(q.v)<=20000&&OK_r13eng3(qm(q.v,qm(Q(2),qm(m,k))),'newtons')) cs.push({m,k}); }); return cs.length?pk(cs):null; },
  p=>'that is the weight of a log held in self-acting tongs whose levers squeeze each of its two faces with '+D_r13eng3(p.k)+' times the weight, each face gripping with a share of '+D_r13eng3(p.m)+' of its squeeze: find the grip of the two faces together, in newtons',
  (p,x)=>qm(x,qm(Q(2),qm(p.m,p.k))),
  (p,x)=>V_r13eng3(qm(x,qm(Q(2),qm(p.m,p.k))),'newtons',[[qm(x,qm(p.m,p.k)),'only one face is counted'],[qm(x,qm(Q(2),p.k)),'the grip share is left out, so the squeeze is taken as the grip'],[qm(x,qm(Q(2),p.m)),'the lever multiple is left out'],[qm(x,p.k),'the squeeze on one face is taken as the grip']]));
/* self-acting: water through a dishwasher's soap holder to the soap dosed, a fixed dose a litre whatever the flow */
T('13·eng3.dose','13·eng3','litres','grams','the self-acting technique',
  q=>{ const k=pk([Q(1,2),Q(1,4),Q(1),Q(2),Q(3,4)].filter(k=>qf(q.v)<=2000&&OK_r13eng3(qm(q.v,k),'grams'))); return k?{k}:null; },
  p=>'that is the water that passes through the holes of a dishwasher’s soap holder, which dissolves '+D_r13eng3(p.k)+' gram'+(qe(p.k,Q(1))?'':'s')+' for each litre that passes, whatever the flow: find the soap dosed, in grams',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r13eng3(qm(x,p.k),'grams',[[qd(x,p.k),'the litres are divided by the dose a litre'],[x,'one gram a litre is taken'],[qa(x,p.k),'the dose a litre is added to the litres'],[qd(p.k,x),'the dose a litre is divided by the litres']]));
//@src
S('13·eng3.s_steam','13·eng3','kilopascals','steam behind a cover',()=>{ const n=pk([50,100,200,300,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge of a small boiler at '+AT()+': the steam stands at '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('13·eng3.s_log','13·eng3','newtons','a log to lift',()=>{ const n=pk([2000,4000,5000,8000,10000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a log for the grapple at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
