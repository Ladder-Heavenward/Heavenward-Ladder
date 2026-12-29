/* 21·chem9 How Do You Carve a Chip Layer by Layer? (chemistry, rung 21). Techniques: layer, bow, spin, print-limit, etch, crystal-pit,
   polish, bond-test. Numbers only from the page: 0.11 nm a cycle; sputtering 20 nm a minute at 0.5 A, rate in proportion to current;
   bow R = r²/(2δ) (r = 50 mm, δ = 12.5 μm, R = 100 m), σ = M h_s²/(6 R h_f) with M = 180 GPa, h_s = 0.5 mm, h_f = 50 nm; coat 1.0 μm at
   2000 turns a minute, thickness as one over the root of the speed; line = k λ / reach, k near 0.3 and never below a quarter;
   etch 2 μm a minute against the coat's 0.05, mask = depth ÷ selectivity and half again, sideways 0.1 μm a minute; polish 200 nm a minute
   at 20 kPa and 1 m/s, rate in proportion to pressure times speed; hook F = 2T sin θ. Other currents, reaches, rates, wafer sizes and film
   thicknesses are cases, and loop angles are taken at sines of 3/5, 4/5 and 1 so the pull comes out exact.
   No link: the crystal-pit depth w/√2 and its 54.7° are never exact; the lean arctan(0.1/2) is not exact; the cycles count 30/0.11 is
   rounded up, and 0.11 nm a cycle gives hundredths; the blade test goes as one over L⁴ with E and thicknesses that give no short exact case. */
//@nl
/* spin: to make a coat thinner by a factor, scale the speed by that factor's square */
nl('21·chem9.spinfac',{cite:'the spin technique',mk:()=>({}),
  say:(p,x,nm)=>'a spun coat goes as one over the square root of the spin speed, and it is to be made thinner by a factor of '+nm+'; give the factor by which the spin speed must be raised',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.p<=30?qm(x,x):null,
  w:x=>[['the coat is taken to go in proportion to one over the speed',x],['the factor is doubled, not squared',qm(x,Q(2))],['the speed is lowered by the square, not raised',qi(qm(x,x))]],
  ln:(x,p,r)=>'thickness ∝ ω^(−1/2), so ω scales by '+qs(x)+'² = '+r});
sd('21·chem9.factors','21·chem9','factors a coat is thinned by',()=>pick([2,3,4,Q(3,2),Q(4,3),5,Q(5,2)]));
//@st
const PR_r21chem9=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21chem9={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21chem9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21chem9){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21chem9[b]) continue; const [lo,hi]=BS_r21chem9[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21chem9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21chem9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const rt_r21chem9=a=>{ if(!a||!(a.p>0)) return null; const r=n=>{ const m=Math.round(Math.sqrt(n)); return m*m===n?m:null; }; const p=r(a.p), q=r(a.q); return p&&q?Q(p,q):null; };
/* layer: minutes of sputtering to nanometres of film, the rate in proportion to the ion current (20 nm a minute at 0.5 A) */
T('21·chem9.layer','21·chem9','minutes','nanometres','the layer technique',
  q=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']].filter(([I])=>qf(q.v)<=120&&OK_r21chem9(qm(q.v,qm(I,Q(40))),'nanometres'))); return c?{I:c[0],Is:c[1]}:null; },
  p=>'that is how long a copper film is laid by knocking atoms off a plate with argon ions, at an ion current of '+p.Is+' A; the rate is in proportion to the current, and at 0.5 A it is 20 nm a minute: find the thickness laid in nanometres',
  (p,x)=>qm(x,qm(p.I,Q(40))),
  (p,x)=>V_r21chem9(qm(x,qm(p.I,Q(40))),'nanometres',[[qm(x,Q(20)),'the rate at 0.5 A is used whatever the current'],[qm(x,qm(p.I,Q(20))),'20 nm a minute is taken as the rate for each amp'],[qm(x,qd(Q(10),p.I)),'the current scales the rate the wrong way up'],[qd(x,qm(p.I,Q(40))),'the time is divided by the rate']]));
/* spin: turns a minute to micrometres of coat, t = t0 √(ω0/ω) */
T('21·chem9.spin','21·chem9','turns a minute','micrometres','the spin technique',
  (q,c)=>{ if(qf(q.v)<200||qf(q.v)>40000) return null; const C=pk([[2000,Q(1),'1.0'],[1000,Q(2),'2.0'],[3000,Q(3,2),'1.5']].filter(([w0,t0])=>{ const r=rt_r21chem9(qd(Q(w0),q.v)); return r&&!qe(r,Q(1))&&OK_r21chem9(qm(t0,r),'micrometres'); }));
    return C?{w0:C[0],t0:C[1],ts:C[2],r:rt_r21chem9(qd(Q(C[0]),q.v))}:null; },
  p=>'that is the speed a wafer is spun at to coat it with a light-sensitive liquid that leaves a coat '+p.ts+' μm thick at '+p.w0.toLocaleString('en-US')+' turns a minute; the coat goes as one over the square root of the spin speed: find the coat’s thickness in micrometres',
  (p,x)=>qm(p.t0,p.r),
  (p,x)=>V_r21chem9(qm(p.t0,p.r),'micrometres',[[qm(p.t0,qm(p.r,p.r)),'the coat is taken to go as one over the speed, in plain proportion'],[qd(p.t0,p.r),'the square root is turned upside down, so faster spinning thickens the coat'],[qm(p.t0,qm(qm(p.r,p.r),qm(p.r,p.r))),'the speed ratio is squared, not rooted']]));
/* print-limit: nanometres of wavelength to nanometres of finest line, k λ / (n sin θ) */
T('21·chem9.line','21·chem9','nanometres','nanometres','the print-limit technique',
  (q,c)=>{ if(qf(q.v)<100||qf(q.v)>700) return null; const C=[]; [[Q(3,10),'0.3'],[Q(1,4),'a quarter, the least one exposure allows'],[Q(2,5),'0.4']].forEach(k=>[[Q(3,4),'0.75'],[Q(6,5),'1.2'],[Q(5,4),'1.25'],[Q(1),'1']].forEach(n=>{ if(OK_r21chem9(qd(qm(k[0],q.v),n[0]),'nanometres')) C.push([k,n]); }));
    const c0=pk(C); return c0?{k:c0[0][0],ks:c0[0][1],n:c0[1][0],ns:c0[1][1]}:null; },
  p=>'that is the wavelength of the light that prints a pattern through a lens whose reach, n sin θ, is '+p.ns+', with a printing factor of '+p.ks+'; the finest line is the factor times the wavelength over the reach: find the finest line in nanometres',
  (p,x)=>qd(qm(p.k,x),p.n),
  (p,x)=>V_r21chem9(qd(qm(p.k,x),p.n),'nanometres',[[qm(qm(p.k,x),p.n),'the wavelength is multiplied by the reach, not divided'],[qd(x,p.n),'the printing factor is left out'],[qd(qm(p.k,x),qm(p.n,p.n)),'the reach is squared, as in the depth-of-focus rule'],[qm(p.k,x),'the reach is left out']]));
/* etch: micrometres of trench depth to micrometres of mask, depth ÷ selectivity and half again */
T('21·chem9.mask','21·chem9','micrometres','micrometres','the etch technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>200) return null; const C=pk([[2,'0.05',40],[2,'0.1',20],[3,'0.05',60],[1,'0.02',50]].filter(([a,b,S])=>OK_r21chem9(qm(q.v,Q(3,2*S)),'micrometres'))); return C?{a:C[0],b:C[1],S:C[2]}:null; },
  p=>'that is the depth of a trench to be cut by a plasma that eats the film at '+p.a+' μm a minute and the coat mask at '+p.b+' μm a minute; the selectivity is the film’s rate over the mask’s, and the mask must be the depth over the selectivity, and half again to spare: find the mask’s thickness in micrometres',
  (p,x)=>qm(x,Q(3,2*p.S)),
  (p,x)=>V_r21chem9(qm(x,Q(3,2*p.S)),'micrometres',[[x,'the mask is taken to be as thick as the etch is deep'],[qd(x,Q(p.S)),'the half again to spare is left off'],[qm(x,Q(1,p.S/2)),'the margin is taken as twice, not half again'],[qm(x,Q(3*p.S,2)),'the depth is multiplied by the selectivity']]));
/* etch: micrometres of trench depth to micrometres of undercut, the sideways rate times the time */
T('21·chem9.under','21·chem9','micrometres','micrometres','the etch technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>200) return null; const C=pk([[2,'0.1',Q(1,20)],[2,'0.2',Q(1,10)],[2,'0.5',Q(1,4)],[3,'0.3',Q(1,10)],[4,'0.2',Q(1,20)]].filter(([a,b,k])=>OK_r21chem9(qm(q.v,k),'micrometres'))); return C?{a:C[0],b:C[1],k:C[2]}:null; },
  p=>'that is the depth of a trench a plasma cuts at '+p.a+' μm a minute downward while it eats sideways under the mask’s edge at '+p.b+' μm a minute; the undercut is the sideways rate times the time the etch takes: find the undercut in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21chem9(qm(x,p.k),'micrometres',[[x,'the undercut is taken as wide as the trench is deep, as for a liquid that eats every way alike'],[qd(x,p.k),'the two rates are put the wrong way up'],[qm(x,qd(p.k,Q(2))),'the undercut is halved, as if shared between the two walls']]));
/* polish: nanometres to remove to minutes, the rate 10 P v nm a minute (200 at 20 kPa and 1 m/s) */
T('21·chem9.polish','21·chem9','nanometres','minutes','the polish technique',
  q=>{ if(qf(q.v)<20||qf(q.v)>6000) return null; const C=[]; [10,30,40].forEach(P=>[[Q(1,2),'0.5'],[Q(3,2),'1.5'],[Q(2),'2']].forEach(v=>{ if(OK_r21chem9(qd(q.v,qm(Q(10*P),v[0])),'minutes')&&qf(qd(q.v,qm(Q(10*P),v[0])))<=60) C.push([P,v]); })); const c0=pk(C); return c0?{P:c0[0],v:c0[1][0],vs:c0[1][1]}:null; },
  p=>'that is the film to polish off a wafer pressed on its pad at '+p.P+' kPa and moving across it at '+p.vs+' m/s; the removal rate is in proportion to pressure times speed, and at 20 kPa and 1 m/s it is 200 nm a minute: find the time in minutes',
  (p,x)=>qd(x,qm(Q(10*p.P),p.v)),
  (p,x)=>V_r21chem9(qd(x,qm(Q(10*p.P),p.v)),'minutes',[[qd(x,Q(200)),'the rate at 20 kPa and 1 m/s is used unchanged'],[qd(x,Q(10*p.P)),'the speed is left out of the rate'],[qd(x,qm(Q(200),p.v)),'the pressure is left out of the rate'],[qm(x,qd(qm(Q(10*p.P),p.v),Q(1000))),'the thickness is multiplied by the rate']]));
/* bow: micrometres of rise to metres of bend radius, R = r²/(2δ) (r in mm and δ in μm give metres) */
T('21·chem9.bow','21·chem9','micrometres','metres','the bow technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>200) return null; const C=pk([[50,100],[75,150],[100,200]].filter(([r])=>OK_r21chem9(qd(Q(r*r),qm(Q(2),q.v)),'metres'))); return C?{r:C[0],w:C[1]}:null; },
  p=>'that is how far the middle of a bowed wafer '+p.w+' mm across rises above its edge; a circle through the edge and the middle gives a right triangle, and since the rise is small the bend’s radius is the wafer’s radius squared over twice the rise: find the bend’s radius in metres',
  (p,x)=>qd(Q(p.r*p.r),qm(Q(2),x)),
  (p,x)=>V_r21chem9(qd(Q(p.r*p.r),qm(Q(2),x)),'metres',[[qd(Q(p.r*p.r),x),'the 2 is left out'],[qd(Q(500*p.r),x),'the wafer’s radius is not squared'],[qd(Q(p.r*p.r),qm(Q(2000),x)),'the rise is taken in millimetres'],[qd(Q(p.w*p.w),qm(Q(2),x)),'the wafer’s width is used for its radius']]));
/* bow: metres of bend radius to megapascals of film stress, σ = M h_s²/(6 R h_f), M = 180 GPa, h_s = 0.5 mm */
T('21·chem9.stress','21·chem9','metres','megapascals','the bow technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>2000) return null; const h=pk([50,100,150,250,500].filter(h=>OK_r21chem9(qd(Q(7500000),qm(q.v,Q(h))),'megapascals'))); return h?{h}:null; },
  p=>'that is the radius a wafer 0.5 mm thick, of stiffness 180 GPa, is bent to by a film '+p.h+' nm thick on its face; the film’s stress is the stiffness times the wafer’s thickness squared, over six times the radius times the film’s thickness: find the stress in megapascals',
  (p,x)=>qd(Q(7500000),qm(x,Q(p.h))),
  (p,x)=>{ const r=qd(Q(7500000),qm(x,Q(p.h))); return V_r21chem9(r,'megapascals',[[qm(r,Q(6)),'the 6 is left out'],[qd(r,Q(36)),'the 6 goes on top, not below'],[qd(r,Q(1000)),'the radius is taken in millimetres'],[qm(r,Q(2000)),'the wafer’s thickness is not squared']]); });
/* bond-test: newtons on the hook to newtons pulling each leg, T = F/(2 sin θ) */
T('21·chem9.pull','21·chem9','newtons','newtons','the bond-test technique',
  (q,c)=>{ if(qf(q.v)>100000) return null; const C=pk([[Q(3,5),'at the angle whose sine is 3/5 above level'],[Q(4,5),'at the angle whose sine is 4/5 above level'],[Q(1),'straight up']].filter(([s])=>OK_r21chem9(qd(q.v,qm(Q(2),s)),'newtons'))); return C?{s:C[0],a:C[1]}:null; },
  p=>'that is the upward force of a hook lifting the middle of a wire’s loop until it breaks, both legs of the loop rising '+p.a+'; the force is twice the pull in a leg times the sine of its angle: find the pull in the wire in newtons',
  (p,x)=>qd(x,qm(Q(2),p.s)),
  (p,x)=>V_r21chem9(qd(x,qm(Q(2),p.s)),'newtons',[[x,'the hook’s force is taken as the pull on the wire'],[qd(x,Q(2)),'the sine is left out'],[qd(qm(x,p.s),Q(2)),'the force is multiplied by the sine, not divided'],[qd(x,p.s),'the two legs are forgotten']]));
//@src
S('21·chem9.s_spin','21·chem9','turns a minute','a spinner’s speed',()=>{ const n=pk([500,4500,8000,18000,32000]), w=pk(WHO); return {v:Q(n),story:w+' sets a wafer spinner at '+AT()+' to '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('21·chem9.s_rise','21·chem9','micrometres','a bowed wafer',()=>{ const n=pk([[Q(5),'5'],[Q(10),'10'],[Q(25,2),'12.5'],[Q(20),'20'],[Q(25),'25']]), w=pk(WHO); return {v:n[0],story:w+' measures how far the middle of a bowed wafer rises at '+AT()+': '+n[1]+' micrometres.'}; });
