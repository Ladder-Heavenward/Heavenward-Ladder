/* 17·chme12 How Hot Does a Reactor Get When Nothing Cools It? (chemical engineering, rung 17). Techniques: no-cooling-line, packed-bed,
   heat-chart, touching-point, hot-spot. Numbers only from the page: T = 420 + 290 X (X = 0.62 gives 600 °C); push lost ∝ L u² / d
   (3 to 6 mm pellets: 0.40 to 0.20 bar; speed up 20%: × 1.44); heat removed = UA (T − T_c), 20 kW for each K a cubic metre;
   safe rise ΔT* = R T_c² ÷ E (20.8 K at 500 K, 100 kJ/mol); wall per volume 4 ÷ d (40 mm: 100, 25 mm: 160 m² a m³).
   Other rises, shares, pushes, wall rates and widths are made-up cases.
   No link: the touching-point edge q₀ = L ÷ e and the heat made e^θ are never exact; only the safe rise's scaling is linked. */
//@nl
const W_r17chme12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const N_r17chme12=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* no-cooling-line: the gas temperature at share X converted, inlet plus full rise times X */
nl('17·chme12.line',{cite:'the no-cooling-line technique',mk:()=>({T:pick([380,400,420,440]),X:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,5),Q(2,5),Q(3,5)])}),
  say:(p,x,nm)=>'a catalyst bed without cooling takes gas in at '+p.T+' °C, its full rise is '+nm+' degrees, and the gas has converted '+qs(p.X)+' of its reacting gas; give the gas temperature, in °C',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>600*x.q) return null; const r=qa(Q(p.T),qm(x,p.X)); return N_r17chme12(r)?r:null; },
  w:(x,p)=>W_r17chme12(qa(Q(p.T),qm(x,p.X)),[['the full rise is counted at any share converted',qa(Q(p.T),x)],['the inlet temperature is left out',qm(x,p.X)],['the share left is used, not the share converted',qa(Q(p.T),qm(x,qsub(Q(1),p.X)))]]),
  ln:(x,p,r)=>'T = '+p.T+' + '+qs(x)+' × '+qs(p.X)+' = '+r});
/* hot-spot: wall per volume of a tube of width d is 4 ÷ d */
nl('17·chme12.wall',{cite:'the hot-spot technique',mk:()=>({}),
  say:(p,x,nm)=>'a cooled tube of catalyst is '+nm+' mm wide; give the square metres of wall it has for each cubic metre inside, four over the width in metres',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=400?qd(Q(4000),x):null; },
  w:x=>W_r17chme12(qd(Q(4000),x),[['the width is taken as the radius, two over it',qd(Q(2000),x)],['one over the width is used',qd(Q(1000),x)],['the radius is put where the width goes',qd(Q(8000),x)]]),
  ln:(x,p,r)=>'4 ÷ '+qs(x)+' mm = 4000 ÷ '+qs(x)+' = '+r+' m² a m³'});
sd('17·chme12.sizes','17·chme12','full rises and tube widths',()=>pick([200,240,280,300,320,20,25,40,50]));
//@st
const SI_r17chme12=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const KPA_r17chme12=v=>nice(v)&&SI_r17chme12(v,3,-3,9), KW_r17chme12=v=>nice(v)&&SI_r17chme12(v,3,-9,9);
const V_r17chme12=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17chme12=(a,b)=>qa(a,qn(b));
/* no-cooling-line: the full rise to how far the gas has warmed at share X converted */
T('17·chme12.rise','17·chme12','degrees','degrees','the no-cooling-line technique',
  (q,c)=>{ if(!(qf(q.v)<=600)) return null; const X=pk([Q(1,2),Q(1,4),Q(3,4),Q(1,5),Q(2,5),Q(3,5)].filter(X=>nice(qm(q.v,X)))); return X?{X}:null; },
  p=>'that is the full rise of a catalyst bed without cooling, the heat given out per mole of feed over the heat the feed needs per degree, and the temperature climbs in step with the share converted; the bed has converted '+qs(p.X)+' of its reacting gas: find how far the gas has warmed, in degrees',
  (p,x)=>qm(x,p.X),
  (p,x)=>V_r17chme12(qm(x,p.X),[[x,'the full rise is counted at any share converted'],[qm(x,sub_r17chme12(Q(1),p.X)),'the share left is used, not the share converted'],[qd(x,p.X),'the full rise is divided by the share']],nice));
/* packed-bed: the push lost goes as depth × speed² ÷ pellet size */
T('17·chme12.push','17·chme12','kilopascals','kilopascals','the packed-bed technique',
  (q,c)=>{ if(!(qf(q.v)<=500)) return null; const m=pk([['s',Q(6,5),'the gas speed is raised by a fifth'],['s',Q(2),'the gas speed is doubled'],['s',Q(3,2),'the gas speed is made half as much again'],['d',Q(2),'the pellets are made twice as large'],['d',Q(3),'the pellets are made three times as large'],['L',Q(2),'the bed is made twice as deep'],['L',Q(3,2),'the bed is made half as deep again']]
      .filter(m=>KPA_r17chme12(qm(q.v,m[0]==='s'?qm(m[1],m[1]):m[0]==='d'?qi(m[1]):m[1])))); return m?{k:m[0],f:m[1],t:m[2]}:null; },
  p=>'that is the push lost driving gas through a packed bed of pellets, which grows with the depth, about as the square of the speed and as one over the pellet size; '+p.t+', all else the same: find the new push lost, in kilopascals',
  (p,x)=>qm(x,p.k==='s'?qm(p.f,p.f):p.k==='d'?qi(p.f):p.f),
  (p,x)=>V_r17chme12(qm(x,p.k==='s'?qm(p.f,p.f):p.k==='d'?qi(p.f):p.f),p.k==='s'?[[qm(x,p.f),'the push is taken to grow in step with the speed'],[qm(x,qm(p.f,qm(p.f,p.f))),'the speed is cubed'],[qd(x,qm(p.f,p.f)),'faster gas is taken to lose less push']]
    :p.k==='d'?[[qm(x,p.f),'larger pellets are taken to lose more push'],[qd(x,qm(p.f,p.f)),'the push is taken to go as one over the size squared'],[x,'the pellet size is taken not to matter']]
    :[[qd(x,p.f),'a deeper bed is taken to lose less'],[qm(x,qm(p.f,p.f)),'the depth is squared like the speed'],[x,'the depth is taken not to matter']],KPA_r17chme12));
/* heat-chart: the gap above the coolant to the heat the wall removes, UA × (T − T_c) */
T('17·chme12.removed','17·chme12','degrees','kilowatts','the heat-chart technique',
  (q,c)=>{ if(!(qf(q.v)<=200)) return null; const k=pk([2,4,5,10,20,25].filter(k=>KW_r17chme12(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is how far a stirred tank, fed steadily, runs above the coolant in its jacket, and the wall passes '+p.k+' kilowatts for each degree of that gap, its pass rate times its area: find the heat the cooling removes, in kilowatts',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chme12(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the gap is divided by the wall’s rate'],[Q(p.k),'the wall’s rate alone is taken as the heat removed'],[qa(x,Q(p.k)),'the gap and the rate are added'],[qm(x,Q(2*p.k)),'the gap is counted from both sides of the wall']],KW_r17chme12));
/* touching-point: the safe rise R T_c² ÷ E when the coolant's temperature or the barrier changes */
T('17·chme12.safe','17·chme12','degrees','degrees','the touching-point technique',
  (q,c)=>{ if(!(qf(q.v)<=100)) return null; const m=pk([['T',Q(36,25),'the coolant runs at 600 kelvin instead of 500',Q(6,5)],['T',Q(25,16),'the coolant runs at 500 kelvin instead of 400',Q(5,4)],['T',Q(16,25),'the coolant runs at 400 kelvin instead of 500',Q(4,5)],['E',Q(1,2),'the change has twice the barrier energy'],['E',Q(2),'the change has half the barrier energy']].filter(m=>nice(qm(q.v,m[1])))); return m?{k:m[0],f:m[1],t:m[2],r:m[3]||null}:null; },
  p=>'that is the safe rise of a cooled reactor above its coolant, R times the coolant’s kelvin temperature squared over the barrier energy, the gap at which the heat line just touches the heat curve; '+p.t+': find the new safe rise, in degrees',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r17chme12(qm(x,p.f),p.k==='T'?[[qm(x,p.r),'the temperature is not squared'],[qd(x,p.f),'the temperature ratio is turned over'],[x,'the safe rise is taken as fixed whatever the coolant']]
    :[[qd(x,p.f),'the barrier is put on top'],[qm(x,qm(p.f,p.f)),'the barrier is squared as the temperature is'],[x,'the safe rise is taken as fixed whatever the barrier']],nice));
//@src
S('17·chme12.s_rise','17·chme12','degrees','the full rise of a feed',()=>{ const n=pk([200,240,280,300,320,160]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that the feed to an uncooled catalyst bed would warm '+n+' degrees if all its reacting gas turned.'}; });
S('17·chme12.s_gap','17·chme12','degrees','a tank above its coolant',()=>{ const n=pk([8,10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauges on a cooled reactor at '+AT()+': it runs '+n+' degrees above its coolant.'}; });
S('17·chme12.s_push','17·chme12','kilopascals','push lost through a bed',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' measures the push lost across a packed bed of catalyst at '+AT()+': '+n+' kilopascals.'}; });
