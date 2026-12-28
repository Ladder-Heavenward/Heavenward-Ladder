/* 15·marine How Does the Sea Eat a Hull? (boats and ships, rung 15). Techniques: coating-system, paint-to-order, anode-placement,
   anode-weight, impressed-current, self-polishing, fouling-control. Numbers only from the page: 9,000 m², 300 µm dry, 60% solids, the
   spread 10 × solids ÷ thickness, 40% lost; the 90/10 rule and its floor of nine tenths; blocks read 1.05 V below, guarded at 0.80, 0.1 Ω
   to the sea, 2.5 A; bare steel needs 0.15 A a square metre, 2% bare at first and 10% at the end, the mean of the two; 2000 A h a kg,
   four fifths usable (zinc 780); five years of 8,760 h; 400 A at 12 V; wear 1, 4 and 6 µm a month idle, at 12 and at 18 knots;
   60 t of fuel a day and a tenth more for light slime. Other thicknesses, shares, resistances and fuels are made-up cases.
   No link: the coating-system technique orders layers by their jobs, not by amounts. */
//@nl
const F_r15marine=a=>a.p/a.q;
const W_r15marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* anode-weight: the number of blocks, the last day's current over one block's current, rounded up */
nl('15·marine.blocks',{cite:'the anode-weight technique',mk:()=>({b:pick([Q(5,2),Q(2),Q(3),Q(4),Q(5)])}),
  say:(p,x,nm)=>'a hull’s anodes must give '+nm+' amps on the last day before docking, and each block gives '+qs(p.b)+' A; give the fewest blocks it must carry',
  f:(x,p)=>{ if(!qpos(x)||F_r15marine(x)>2000) return null; const n=Math.ceil(F_r15marine(qd(x,p.b))-1e-9); return n>=2&&n<=999?Q(n):null; },
  w:(x,p)=>{ const e=F_r15marine(qd(x,p.b)), n=Math.ceil(e-1e-9); return W_r15marine(Q(n),[['the blocks are counted down, not up, leaving the hull short',Math.floor(e+1e-9)===n?n-1:Math.floor(e)],['the current is multiplied by a block’s current',qm(x,p.b)],['the first day’s current, a fifth of the last, is used',Math.ceil(e/5-1e-9)],['one more block is added for luck',n+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.b)+' = '+qs(qd(x,p.b))+', rounded up: '+r});
/* paint-to-order: the spread of a paint, square metres a litre, 10 times its solids percent over the dry thickness */
nl('15·marine.spread',{cite:'the paint-to-order technique',mk:()=>({t:pick([100,150,200,250,300,120])}),
  say:(p,x,nm)=>'a paint is '+nm+' percent solids by volume and is laid '+p.t+' µm dry; give how many square metres each litre covers',
  f:(x,p)=>{ const s=wh(x); return s&&s>=10&&s<=100?qd(Q(10*s),Q(p.t)):null; },
  w:(x,p)=>W_r15marine(qd(Q(10*x.p),Q(p.t)),[['the thickness is put over the solids',qd(Q(p.t),Q(10*x.p))],['the 10 is left out',qd(x,Q(p.t))],['the solids are forgotten, every litre drying whole',qd(Q(1000),Q(p.t))]]),
  ln:(x,p,r)=>'10 × '+qs(x)+' ÷ '+p.t+' = '+r});
sd('15·marine.counts','15·marine','currents and solids shares',()=>pick([pick([135,27,81,100,60,45]),pick([60,50,75,80,40])]));
//@st
const SI_r15marine=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15marine=v=>nice(v)&&SI_r15marine(v);
const V_r15marine=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15marine(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* paint-to-order: the hull's area to the litres to order, area times thickness over 10 times solids, over the share that reaches the steel */
T('15·marine.order','15·marine','square metres','litres','the paint-to-order technique',
  (q,c)=>{ if(qf(q.v)>50000) return null; const k=pk([[300,60,Q(3,5)],[300,60,Q(3,4)],[150,50,Q(3,5)],[200,80,Q(4,5)],[250,50,Q(1,2)],[100,50,Q(4,5)],[150,75,Q(3,4)]].filter(([t,s,r])=>OK_r15marine(qd(qd(qm(q.v,Q(t)),Q(10*s)),r)))); return k?{t:k[0],s:k[1],r:k[2]}:null; },
  p=>'that is a hull’s area to be painted '+p.t+' µm dry with a paint '+p.s+' percent solids by volume, each litre covering ten times the solids percent over the thickness in square metres, and only '+qs(p.r)+' of what is sprayed reaches the steel: find the litres to order',
  (p,x)=>qd(qd(qm(x,Q(p.t)),Q(10*p.s)),p.r),
  (p,x)=>V_r15marine(qd(qd(qm(x,Q(p.t)),Q(10*p.s)),p.r),[[qd(qm(x,Q(p.t)),Q(10*p.s)),'the paint lost on the air is left out'],[qd(qd(qm(x,Q(10*p.s)),Q(p.t)),p.r),'the solids multiply and the thickness divides'],[qm(qd(qm(x,Q(p.t)),Q(10*p.s)),p.r),'the share that reaches the steel multiplies instead of dividing']]));
/* paint-to-order: a stated dry thickness to the floor under the readings allowed below it, nine tenths of it */
T('15·marine.floor','15·marine','micrometres','micrometres','the paint-to-order technique',
  (q,c)=>qf(q.v)<=2000&&OK_r15marine(qm(q.v,Q(9,10)))?{}:null,
  ()=>'that is the stated dry thickness of a ballast tank’s paint; at least 90 of every 100 gauge readings must reach it, and none of the rest may fall below nine tenths of it: find that floor in micrometres',
  (p,x)=>qm(x,Q(9,10)),
  (p,x)=>V_r15marine(qm(x,Q(9,10)),[[qm(x,Q(1,10)),'only the tenth is given'],[qm(x,Q(11,10)),'a tenth is added, as for a ceiling'],[qm(x,Q(1,2)),'the floor is taken as half']]));
/* anode-placement: an anode's push to the guarded line to its current, over its resistance to the sea */
T('15·marine.anode','15·marine','volts','amps','the anode-placement technique',
  (q,c)=>{ if(qf(q.v)>5) return null; const R=pk([Q(1,10),Q(1,8),Q(1,5),Q(1,4),Q(1,20),Q(1,2)].filter(R=>OK_r15marine(qd(q.v,R))&&qf(qd(q.v,R))<=50)); return R?{R}:null; },
  p=>'that is the push of an aluminium block on a hull, from its own reading to the guarded line, and the block meets the sea through '+qs(p.R)+' Ω, set by its size and shape: find the current it gives, in amps',
  (p,x)=>qd(x,p.R),
  (p,x)=>V_r15marine(qd(x,p.R),[[qm(x,p.R),'the push is multiplied by the resistance'],[qd(Q(21,20),p.R),'the block’s whole reading, 1.05 V, is used, not its push to the line'],[qd(qa(x,Q(4,5)),p.R),'the guarded line is added to the push']]));
/* anode-weight: a hull's area to the current its bare steel needs, 0.15 A a square metre on the bare share */
T('15·marine.need','15·marine','square metres','amps','the anode-weight technique',
  (q,c)=>{ if(qf(q.v)>50000) return null; const b=pk([Q(1,50),Q(1,10),Q(1,20),Q(1,25),Q(1,5)].filter(b=>OK_r15marine(qm(qm(q.v,Q(3,20)),b)))); return b?{b}:null; },
  p=>'that is a hull’s area under water, '+qs(qm(p.b,Q(100)))+' percent of it bare where the paint is worn, and bare steel in moving seawater needs 0.15 A on each square metre to hold it at the guarded line: find the current in amps',
  (p,x)=>qm(qm(x,Q(3,20)),p.b),
  (p,x)=>V_r15marine(qm(qm(x,Q(3,20)),p.b),[[qm(x,Q(3,20)),'the whole hull is taken as bare'],[qm(x,p.b),'the 0.15 A a square metre is left out'],[qd(qm(x,p.b),Q(3,20)),'the area is divided by the current a square metre']]));
/* anode-weight: the first day's current to the mean current, the last day's being k times it, a straight line */
T('15·marine.mean','15·marine','amps','amps','the anode-weight technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const k=pk([5,3,4,2].filter(k=>OK_r15marine(qd(qm(q.v,Q(1+k)),Q(2))))); return k?{k}:null; },
  p=>'that is the current a hull needs on the first day after painting; the paint wears steadily, so the current rises in a straight line to '+p.k+' times as much on the last day: find the mean current over the time, in amps',
  (p,x)=>qd(qm(x,Q(1+p.k)),Q(2)),
  (p,x)=>V_r15marine(qd(qm(x,Q(1+p.k)),Q(2)),[[qm(x,Q(p.k)),'the last day’s current is used'],[qd(qm(x,Q(p.k)),Q(2)),'the last day’s current is halved, the first day’s left out'],[qm(x,Q(1+p.k)),'the two ends are added but not halved']]));
/* anode-weight: the mean current to the kilograms of alloy, the area under the current over the usable charge a kilogram */
T('15·marine.weight','15·marine','amps','kilograms','the anode-weight technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const k=pk([[5,1600,'aluminium alloy'],[4,1600,'aluminium alloy'],[2,1600,'aluminium alloy'],[5,624,'zinc'],[1,1600,'aluminium alloy']].filter(([y,u])=>OK_r15marine(qd(qm(q.v,Q(8760*y)),Q(u))))); return k?{y:k[0],u:k[1],m:k[2]}:null; },
  p=>'that is the mean current a hull’s anodes must give over the '+p.y+' year'+(p.y===1?'':'s')+' between dockings, '+(8760*p.y).toLocaleString('en-US')+' hours, and each kilogram of '+p.m+' gives '+p.u.toLocaleString('en-US')+' amp hours that can be counted: find the anodes’ weight in kilograms',
  (p,x)=>qd(qm(x,Q(8760*p.y)),Q(p.u)),
  (p,x)=>V_r15marine(qd(qm(x,Q(8760*p.y)),Q(p.u)),[[qd(qm(x,Q(8760*p.y)),Q(p.u*5/4)),'the whole charge of each kilogram is counted, not four fifths'],[qd(qm(x,Q(365*p.y)),Q(p.u)),'the time is counted in days, not hours'],[qd(qm(x,Q(8760)),Q(p.u)),'only one year is counted']]));
/* impressed-current: a supply's current to its power at 12 V */
T('15·marine.supply','15·marine','amps','watts','the impressed-current technique',
  (q,c)=>{ if(qf(q.v)>800) return null; const V=pk([12,24,10,8].filter(V=>OK_r15marine(qm(q.v,Q(V))))); return V?{V}:null; },
  p=>'that is the current a hull’s supply drives from its titanium anodes into the sea, at '+p.V+' V, the controller holding the hull at its set point: find the power the supply gives, in watts',
  (p,x)=>qm(x,Q(p.V)),
  (p,x)=>V_r15marine(qm(x,Q(p.V)),[[qd(x,Q(p.V)),'the current is divided by the voltage'],[qd(Q(p.V),x),'the voltage is divided by the current'],[qa(x,Q(p.V)),'the current and voltage are added']]));
/* self-polishing: months in one state to the film worn, by the wear a month the maker gives for that state */
T('15·marine.wear','15·marine','months','micrometres','the self-polishing technique',
  (q,c)=>{ if(qf(q.v)>120) return null; const k=pk([[1,'lying idle'],[4,'sailing at 12 knots'],[6,'sailing at 18 knots']].filter(k=>OK_r15marine(qm(q.v,Q(k[0]))))); return k?{r:k[0],s:k[1]}:null; },
  p=>'that is the time a ship spends '+p.s+', and its self-polishing paint wears '+p.r+' µm a month in that state: find the film worn, in micrometres',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r15marine(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the months are divided by the wear'],[qm(x,Q(p.r===6?4:6)),'the wear for another speed is read'],[qm(x,Q(12*p.r)),'the wear is taken as a month’s for each of twelve']]));
/* self-polishing: the film worn in a year to the film by the next docking, plus the reserve */
T('15·marine.reserve','15·marine','micrometres','micrometres','the self-polishing technique',
  (q,c)=>{ if(qf(q.v)>200) return null; const k=pk([[5,65],[5,50],[3,40],[4,60],[5,100]].filter(([y,r])=>OK_r15marine(qa(qm(q.v,Q(y)),Q(r))))); return k?{y:k[0],r:k[1]}:null; },
  p=>'that is the self-polishing film a ship wears away in a usual year; it docks every '+p.y+' years and keeps '+p.r+' µm in reserve: find the film to lay, in micrometres',
  (p,x)=>qa(qm(x,Q(p.y)),Q(p.r)),
  (p,x)=>V_r15marine(qa(qm(x,Q(p.y)),Q(p.r)),[[qm(x,Q(p.y)),'the reserve is left out'],[qa(x,Q(p.r)),'only one year is counted'],[qm(qa(x,Q(p.r)),Q(p.y)),'the reserve is laid again each year']]),{par:1});
/* fouling-control: a day's fuel to the extra fuel that light slime costs, a tenth */
T('15·marine.slime','15·marine','tonnes','tonnes','the fouling-control technique',
  (q,c)=>qf(q.v)<=5000&&OK_r15marine(qm(q.v,Q(1,10)))?{}:null,
  ()=>'that is the fuel a ship burns at sea with a clean hull, and light slime raises the power needed at the same speed by a tenth: find the extra fuel the slime costs, in tonnes',
  (p,x)=>qm(x,Q(1,10)),
  (p,x)=>V_r15marine(qm(x,Q(1,10)),[[qm(x,Q(11,10)),'the whole fuel with slime is given, not the extra'],[x,'heavy shell growth, nearly doubling it, is taken for light slime'],[qd(x,Q(100)),'a tenth is read as a hundredth']]));
//@src
S('15·marine.s_hull','15·marine','square metres','a hull under water',()=>{ const n=pk([9000,6000,4000,20000,12000,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s plans at '+AT()+': '+n.toLocaleString('en-US')+' square metres of hull under water.'}; });
S('15·marine.s_idle','15·marine','months','a ship’s idle time',()=>{ const n=pk([3,2,4,6,1,5]), w=pk(WHO); return {v:Q(n),story:w+' reads a tanker’s year at '+AT()+': it lay idle for '+n+' month'+(n===1?'':'s')+'.'}; });
S('15·marine.s_fuel','15·marine','tonnes','a ship’s fuel',()=>{ const n=pk([60,40,80,120,30,150]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s log at '+AT()+': '+n+' tonnes of fuel burnt in a day at sea.'}; });
