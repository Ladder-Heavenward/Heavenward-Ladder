/* 16·inde5 How Fast Can a Web of Film or Foil Run Through Rolls? (industrial engineering, rung 16). Techniques: calender, roll-coat,
   cell. Numbers only from the page: an arch of pressure peaking at 15 MPa over a contact 30 mm long (a = 15 mm), 4/3 p a a metre, rolls
   2 m long (600 kN); an applicator film of 20 µm run 25% faster (25 µm); a coat thicker by 2(2y/W − 1)² µm towards the edges of a
   1.2 m strip; an oven 40 m long and a cure of 20 s; cells falling 4.0 to 3.6 cm³/m² over a run, a metre wide, half delivered, two
   fifths printed. Other pressures, contacts, roll lengths, ratios, ovens, cures, coats and runs are made-up cases.
   No link: the sheet leaving a fifth thicker than the gap is said only as "about", so no exact link is built on it. */
//@st
const SIB_r16inde5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r16inde5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r16inde5[b]) continue; const [lo,hi]=SIB_r16inde5[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16inde5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16inde5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pick a case whose answer the walk can write and that has three distinct slips; whole answers first */
const C_r16inde5=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r16inde5(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); };
const N_r16inde5=x=>x.p/x.q;
/* calender: the peak pressure to the force pushing the rolls apart, the area under an even arch, 4/3 p a, times the roll's length */
const F_r16inde5_cal=(p,x)=>qm(x,Q(4*p.a*p.L2,6)),
  W_r16inde5_cal=(p,x)=>V_r16inde5(F_r16inde5_cal(p,x),'kilonewtons',[[qm(x,Q(2*p.a*p.L2,2)),'the peak pressure is multiplied by the whole contact, as if the pressure stood at its peak all the way'],[qm(x,Q(8*p.a*p.L2,6)),'the contact’s whole length is put for a, its half'],[qm(x,Q(4*p.a,3)),'the force for one metre of roll is given for the whole roll'],[qm(x,Q(p.a*p.L2,2)),'the pressure is taken as a triangle, not an arch']]);
T('16·inde5.cal','16·inde5','megapascals','kilonewtons','the calender technique',
  q=>N_r16inde5(q.v)>=1&&N_r16inde5(q.v)<=100?C_r16inde5([15,12,9,6,10].flatMap(a=>[3,4,5,6].map(L2=>({a,L2}))),F_r16inde5_cal,W_r16inde5_cal,'kilonewtons',q):null,
  p=>'that is the peak pressure of a melt in the gap between two calender rolls '+String(p.L2/2)+' m long; the pressure is an even arch over a contact '+(2*p.a)+' mm long, rising from nothing to its peak at the middle and back, whose area is 4/3 of the peak times half the contact: find the force pushing the rolls apart, in kilonewtons',
  F_r16inde5_cal,W_r16inde5_cal);
/* roll-coat: the applicator's film to the wet coat on the strip, times the applicator's speed over the strip's */
const F_r16inde5_coat=(p,x)=>qm(x,p.k),
  W_r16inde5_coat=(p,x)=>V_r16inde5(F_r16inde5_coat(p,x),'micrometres',[[qd(x,p.k),'the ratio is turned round, as if a faster applicator thinned the coat'],[x,'the coat is taken as the applicator’s film'],[qm(x,qa(p.k,Q(-1))),'only the applicator’s extra speed is counted']]);
T('16·inde5.coat','16·inde5','micrometres','micrometres','the roll-coat technique',
  q=>N_r16inde5(q.v)>=1&&N_r16inde5(q.v)<=200?C_r16inde5([[Q(5,4),'a quarter faster than'],[Q(3,2),'half as fast again as'],[Q(6,5),'a fifth faster than'],[Q(4,3),'a third faster than'],[Q(2),'twice as fast as']].map(([k,t])=>({k,t})),F_r16inde5_coat,W_r16inde5_coat,'micrometres',q):null,
  p=>'that is the wet film a metering roll leaves on a reverse roll coater’s applicator, which turns '+p.t+' the strip moves and wipes its whole film onto it; volume in equals volume out: find the wet coat on the strip in micrometres',
  F_r16inde5_coat,W_r16inde5_coat);
/* roll-coat: the oven's length to the fastest strip, the length over the curing time */
const F_r16inde5_oven=(p,x)=>qd(x,Q(p.t)),
  W_r16inde5_oven=(p,x)=>V_r16inde5(F_r16inde5_oven(p,x),'metres a second',[[qm(x,Q(p.t)),'the length is multiplied by the curing time'],[qd(Q(p.t),x),'the time is divided by the length'],[qd(x,Q(60*p.t)),'the curing time is taken in minutes']]);
T('16·inde5.oven','16·inde5','metres','metres a second','the roll-coat technique',
  q=>N_r16inde5(q.v)>=5&&N_r16inde5(q.v)<=300?C_r16inde5([10,15,20,25,30,40,60].map(t=>({t})),F_r16inde5_oven,W_r16inde5_oven,'metres a second',q):null,
  p=>'that is the length of a curing oven on a coil coating line, and each metre of strip must stay in it '+p.t+' s for the paint to cure: find the fastest the strip can run, in metres a second',
  F_r16inde5_oven,W_r16inde5_oven);
/* roll-coat: the strip's speed to the wet paint used, the speed times the integral of the coat across the width, h0 + c/3 on average */
const PC_r16inde5=[[19,3,Q(5,4)],[24,3,Q(1)],[14,3,Q(3,2)],[29,3,Q(1)],[9,3,Q(3,2)]];
const F_r16inde5_paint=(p,x)=>qm(qm(x,p.W),Q(60*(3*p.h+p.c),3000)),
  W_r16inde5_paint=(p,x)=>V_r16inde5(F_r16inde5_paint(p,x),'litres a minute',[[qm(qm(x,p.W),Q(60*p.h,1000)),'the thicker edges are left out'],[qm(qm(x,p.W),Q(60*(p.h+p.c),1000)),'the edges’ extra is taken across the whole width'],[qm(qm(x,p.W),Q(60*(3*p.h+2*p.c),3000)),'the extra is averaged as two thirds, the integral over −1 to 1 not halved'],[qm(qm(x,p.W),Q(3*p.h+p.c,3000)),'the litres a second are given as litres a minute']]);
T('16·inde5.paint','16·inde5','metres a second','litres a minute','the roll-coat technique',
  q=>N_r16inde5(q.v)>=0.1&&N_r16inde5(q.v)<=5?C_r16inde5(PC_r16inde5.map(([h,c,W])=>({h,c,W})),F_r16inde5_paint,W_r16inde5_paint,'litres a minute',q):null,
  p=>'that is the speed of a strip '+N_r16inde5(p.W)+' m wide through a roll coater; the wet coat is '+p.h+' µm in the middle and thicker by '+p.c+'(2y/W − 1)² µm towards the edges, so its integral across the width is the width times '+p.h+' and a third of '+p.c+': find the wet paint used, in litres a minute',
  F_r16inde5_paint,W_r16inde5_paint);
/* cell: a run's length to the ink used, the integral of a cell volume falling straight, times width and the two shares */
const CL_r16inde5=[[Q(4),Q(18,5),Q(1,2),Q(2,5)],[Q(5),Q(4),Q(1,2),Q(2,5)],[Q(4),Q(18,5),Q(1,2),Q(1,2)],[Q(6),Q(5),Q(2,5),Q(1,2)],[Q(3),Q(13,5),Q(1,2),Q(1,2)]];
const F_r16inde5_ink=(p,x)=>qm(qm(x,qd(qa(p.a,p.b),Q(2000))),qm(p.s,p.r)),
  W_r16inde5_ink=(p,x)=>V_r16inde5(F_r16inde5_ink(p,x),'litres',[[qm(qm(x,qd(p.a,Q(1000))),qm(p.s,p.r)),'the cells are taken to stay clean, the starting volume all the run'],[qm(x,qd(qa(p.a,p.b),Q(2000))),'the share delivered and the share printed are left out'],[qm(qm(x,qd(p.b,Q(1000))),qm(p.s,p.r)),'the end volume is used for all the run'],[qm(qm(x,qd(qa(p.a,p.b),Q(2))),qm(p.s,p.r)),'the cubic centimetres are taken as litres']]);
T('16·inde5.ink','16·inde5','metres','litres','the cell technique',
  q=>N_r16inde5(q.v)>=100&&N_r16inde5(q.v)<=99999?C_r16inde5(CL_r16inde5.map(([a,b,s,r])=>({a,b,s,r})),F_r16inde5_ink,W_r16inde5_ink,'litres',q):null,
  p=>'that is the length of a print run on film a metre wide; the metering roll’s cells hold '+String(N_r16inde5(p.a))+' cm³ a square metre at the start, falling straight to '+String(N_r16inde5(p.b))+' by the end, '+qs(p.s)+' of what they hold reaches the film, and '+qs(p.r)+' of the area is printed: find the ink used, in litres',
  F_r16inde5_ink,W_r16inde5_ink);
//@src
S('16·inde5.s_cal','16·inde5','megapascals','a calender’s peak pressure',()=>{ const n=pk([10,12,15,18,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the computed pressure curve of a calender at '+AT()+': it peaks at '+n+' megapascals.'}; });
S('16·inde5.s_film','16·inde5','micrometres','a metered film',()=>{ const n=pk([16,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' sets the metering gap of a roll coater at '+AT()+' to leave a wet film of '+n+' micrometres on the applicator.'}; });
S('16·inde5.s_oven','16·inde5','metres','a curing oven',()=>{ const n=pk([20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' paces out the curing oven of a coil coating line at '+AT()+': it is '+n+' metres long.'}; });
S('16·inde5.s_run','16·inde5','metres','a print run',()=>{ const n=pk([10000,20000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' prints a run of food wrap at '+AT()+': '+n.toLocaleString('en-US')+' metres of film.'}; });
