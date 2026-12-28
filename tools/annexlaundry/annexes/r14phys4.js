/* 14·phys4 Where Is the Best Trade-off? (physics, rung 14). Techniques: cheapest-wire, least-shape, best-hop.
   Numbers only from the page: a cost k/x + mx is least where its parts are equal, x = √(k/m), total 2√(km); loss cost 600 000/A and
   copper 8A dollars a year (about 274 mm²); twice the current, four times the loss cost, twice the best area; a trench adds a constant;
   a flat crystal of area S, top cost a, side cost b, top length √(bS/a), energy 4√(abS) (36, 1, 4: 12 by 3, energy 48);
   a hop's penalty r/ℓ + B/(Tr³), best hop r*⁴ = 3Bℓ/T, least penalty 4/3 r*/ℓ (16: 2 and 8/3); cooled sixteen times, the hop doubles.
   Other costs, areas and currents are made-up cases. All techniques linked. */
//@nl
const W_r14phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SQ_r14phys4=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* cheapest-wire: k/A + mA is least at A = √(k/m) */
nl('14·phys4.area',{cite:'the cheapest-wire technique',mk:()=>({m:pick([Q(1),Q(4),Q(9),Q(16),Q(1,4),Q(4,9),Q(2),Q(1,9)])}),
  say:(p,x,nm)=>'a cable’s yearly loss cost is '+nm+' over its cross-section and the yearly charge on its copper is '+qs(p.m)+' times its cross-section, in the same money: give the cross-section where the total is least',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10000))?SQ_r14phys4(qd(x,p.m)):null,
  w:(x,p)=>{ const A=SQ_r14phys4(qd(x,p.m)); return W_r14phys4(A,[['the square root is not taken',qd(x,p.m)],['the ratio is turned over',qd(Q(1),A)],['the least total, twice either part, is given',qm(Q(2),qm(A,p.m))],['the copper charge is taken as the loss cost’s equal at area 1',qd(x,qm(Q(2),p.m))]]); },
  ln:(x,p,r)=>'equal parts: '+qs(x)+' ÷ A = '+qs(p.m)+' A, A = √('+qs(x)+' ÷ '+qs(p.m)+') = '+r});
/* cheapest-wire: the least total, the two equal parts, 2√(km) */
nl('14·phys4.least',{cite:'the cheapest-wire technique',mk:()=>({m:pick([Q(1),Q(4),Q(9),Q(16),Q(1,4),Q(2),Q(8)])}),
  say:(p,x,nm)=>'a cable’s yearly loss cost is '+nm+' over its cross-section and its copper charge '+qs(p.m)+' times its cross-section, in the same money: give the least yearly total',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(10000))) return null; const s=SQ_r14phys4(qm(x,p.m)); return s?qm(Q(2),s):null; },
  w:(x,p)=>{ const s=SQ_r14phys4(qm(x,p.m)); return W_r14phys4(qm(Q(2),s),[['only one of the two equal parts is given',s],['the cost at a cross-section of 1 is taken',qa(x,p.m)],['the best cross-section is given, not the cost',SQ_r14phys4(qd(x,p.m))],['each part is counted twice',qm(Q(4),s)]]); },
  ln:(x,p,r)=>'2√('+qs(x)+' × '+qs(p.m)+') = '+r});
/* least-shape: a flat crystal of area S with top cost a and side cost b has top length √(bS/a) */
nl('14·phys4.side',{cite:'the least-shape technique',mk:()=>pick([{a:1,b:4},{a:4,b:1},{a:1,b:9},{a:4,b:9},{a:9,b:4},{a:1,b:16},{a:9,b:1}]),
  say:(p,x,nm)=>'a flat crystal one layer thick is a rectangle of area '+nm+', its top and bottom faces costing '+p.a+' a unit of length and its sides '+p.b+': give the length of its top in its least-energy shape',
  f:(x,p)=>qpos(x)&&qlt(x,Q(2000))?SQ_r14phys4(qd(qm(Q(p.b),x),Q(p.a))):null,
  w:(x,p)=>{ const r=SQ_r14phys4(qd(qm(Q(p.b),x),Q(p.a))); return W_r14phys4(r,[['a square is taken as the least shape',SQ_r14phys4(x)],['the costs are swapped, so the costly faces come out long',SQ_r14phys4(qd(qm(Q(p.a),x),Q(p.b)))],['the square root is not taken',qd(qm(Q(p.b),x),Q(p.a))],['the side’s length is given',qd(x,r)]]); },
  ln:(x,p,r)=>'top = √('+p.b+' × '+qs(x)+' ÷ '+p.a+') = '+r});
/* least-shape: the least energy, 4√(abS) */
nl('14·phys4.energy',{cite:'the least-shape technique',mk:()=>pick([{a:1,b:4},{a:1,b:9},{a:4,b:9},{a:1,b:16},{a:4,b:1}]),
  say:(p,x,nm)=>'a flat crystal one layer thick is a rectangle of area '+nm+', its top and bottom costing '+p.a+' a unit of length and its sides '+p.b+': give its surface energy in its least-energy shape, all four faces',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(2000))) return null; const s=SQ_r14phys4(qm(Q(p.a*p.b),x)); return s?qm(Q(4),s):null; },
  w:(x,p)=>{ const s=SQ_r14phys4(qm(Q(p.a*p.b),x)), q=SQ_r14phys4(x); return W_r14phys4(qm(Q(4),s),[['each pair of faces is counted once, not twice',qm(Q(2),s)],['a square is taken as the least shape',q?qm(Q(2*(p.a+p.b)),q):null],['only the top and bottom are counted',qm(Q(2),s)],['the energy is taken as the costs times the area',qm(Q(p.a+p.b),x)]]); },
  ln:(x,p,r)=>'4√('+p.a+' × '+p.b+' × '+qs(x)+') = '+r});
/* best-hop: the best hop is the fourth root of 3Bℓ/T */
nl('14·phys4.hop',{cite:'the best-hop technique',mk:()=>({}),
  say:(p,x,nm)=>'a hopping electron’s penalty is r/ℓ + B/(Tr³), and in units where ℓ is 1, 3Bℓ/T is '+nm+': give the best hop length, where the slope of the penalty is zero',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(10000))) return null; const s=SQ_r14phys4(x); return s?SQ_r14phys4(s):null; },
  w:x=>{ const r=SQ_r14phys4(SQ_r14phys4(x)); return W_r14phys4(r,[['the square root is taken, as for k/x plus mx',SQ_r14phys4(x)],['the fourth power is divided by 4',qd(x,Q(4))],['the least penalty, four thirds of the hop, is given',qm(Q(4,3),r)]]); },
  ln:(x,p,r)=>'r*⁴ = '+qs(x)+', r* = '+r});
/* best-hop: the least penalty is 4/3 of the best hop over ℓ */
nl('14·phys4.pen',{cite:'the best-hop technique',mk:()=>({}),
  say:(p,x,nm)=>'a hopping electron’s best hop is '+nm+' times its material’s length ℓ, and there the energy part of its penalty is a third of the distance part: give the least penalty',
  f:x=>qpos(x)&&qlt(x,Q(500))?qm(Q(4,3),x):null,
  w:x=>W_r14phys4(qm(Q(4,3),x),[['the two parts are taken as equal at the best',qm(Q(2),x)],['the energy part is left out',x],['only the energy part is given',qd(x,Q(3))]]),
  ln:(x,p,r)=>'P* = '+qs(x)+' + '+qs(x)+' ÷ 3 = '+r});
/* best-hop: cooled k⁴ times, the best hop grows k times */
nl('14·phys4.cool',{cite:'the best-hop technique',mk:()=>pick([{k:2,c:'one sixteenth'},{k:3,c:'one eighty-first'}]),
  say:(p,x,nm)=>'a hopping electron’s best hop is '+nm+' nm long, and the film is cooled to '+p.c+' of its temperature, in kelvin: give the new best hop in nm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r14phys4(qm(x,Q(p.k)),[['the hop is taken to grow with the temperature’s fall itself',qm(x,Q(Math.pow(p.k,4)))],['the square root of the fall is used',qm(x,Q(p.k*p.k))],['colder is taken to mean shorter hops',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × ∜'+Math.pow(p.k,4)+' = '+qs(x)+' × '+p.k+' = '+r});
sd('14·phys4.sums','14·phys4','loss costs, areas and hop numbers',()=>pick([pick([16,81,256,625]),pick([36,16,64,144,100,4,9,81]),pick([2,3,Q(3,2),Q(1,2)]),pick([16,81,256,625,Q(1,16)])]));
//@st
const F_r14phys4=a=>a.p/a.q;
const SI_r14phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14phys4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cheapest-wire: square millimetres of best area at one current to the best area at k times the current */
T('14·phys4.scale','14·phys4','square millimetres','square millimetres','the cheapest-wire technique',
  q=>{ if(F_r14phys4(q.v)>5000) return null; const k=pk([[Q(2),'twice'],[Q(3),'three times'],[Q(3,2),'one and a half times'],[Q(1,2),'half']].filter(k=>SI_r14phys4(qm(q.v,k[0])))); return k?{k:k[0],w:k[1]}:null; },
  p=>'that is the cheapest cross-section for a copper cable at its current; the loss cost goes as the current squared over the area, the copper charge as the area: find the cheapest cross-section for '+p.w+' the current, in square millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r14phys4(qm(x,p.k),[[qm(x,qm(p.k,p.k)),'the area is taken to grow as the loss cost, the current squared'],[x,'the area is taken not to depend on the current'],[qd(x,p.k),'a bigger current is taken to need less copper']]));
/* cheapest-wire: square millimetres of cross-section to the yearly charge on the copper, 8 dollars a year for each, per kilometre */
T('14·phys4.copper','14·phys4','square millimetres','dollars a year','the cheapest-wire technique',
  q=>F_r14phys4(q.v)<=5000&&SI_r14phys4(qm(q.v,Q(8)))?{}:null,
  ()=>'that is the cross-section of a kilometre of copper cable, and every square millimetre is copper bought and laid at a yearly charge of 8 dollars: find the yearly charge on its copper, in dollars a year',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>V_r14phys4(qm(x,Q(8)),[[qd(x,Q(8)),'the area is divided by the charge'],[x,'the 8 dollars are left out'],[qm(x,Q(16)),'the loss cost, equal at the best area only, is added in at every area']]));
/* cheapest-wire: dollars a year of loss cost at the cheapest area to the yearly total, the parts equal, plus a trench */
T('14·phys4.total','14·phys4','dollars a year','dollars a year','the cheapest-wire technique',
  (q,c)=>{ if(F_r14phys4(q.v)>50000) return null; const t=pk([0,500,1000,2000].filter(t=>SI_r14phys4(qa(qm(q.v,Q(2)),Q(t))))); return t===undefined||t===null?null:{t}; },
  p=>'that is one of the two yearly costs of a cable at its cheapest cross-section, its losses or the charge on its copper, which are equal there'+(p.t?', and digging its trench adds '+p.t+' dollars a year whatever the size':'')+': find the total yearly cost in dollars a year',
  (p,x)=>qa(qm(x,Q(2)),Q(p.t)),
  (p,x)=>V_r14phys4(qa(qm(x,Q(2)),Q(p.t)),[[qa(x,Q(p.t)),'the other of the two equal costs is left out'],[qm(x,Q(2)),'the trench is left out'],[qm(qa(x,Q(p.t)),Q(2)),'the trench is counted twice with the parts'],[qa(qm(x,Q(4)),Q(p.t)),'the loss cost is taken to grow four times']]));
//@src
S('14·phys4.s_area','14·phys4','square millimetres','a cable’s cheapest cross-section',()=>{ const n=pk([100,150,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' finds the cheapest cross-section for a copper cable at its present current at '+AT()+': '+n+' square millimetres.'}; });
S('14·phys4.s_loss','14·phys4','dollars a year','a cable’s yearly losses',()=>{ const n=pk([800,1200,1500,2190,2500]), w=pk(WHO); return {v:Q(n),story:w+' works out a cable’s yearly loss cost at its cheapest cross-section at '+AT()+': '+n.toLocaleString('en-US')+' dollars a year.'}; });
