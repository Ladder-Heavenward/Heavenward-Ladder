/* 17·eng3 How Fast Does Metal Corrode, and How Is It Protected? (engineering, rung 17). Techniques: seawater-ranking, corrosion-rate,
   push-pH, anode-sizing, damage-form, pit-score, slowing-rust, wear-allowance. Numbers only from the page: the seawater ranking
   (magnesium −1.60, zinc −1.03, aluminium alloy −0.87, plain steel −0.65, bronze −0.28, stainless −0.05, titanium 0.00 volts); for
   iron one microampere on each square centimetre is about 0.0116 mm a year; 0.025 A on each square metre of painted steel, a year of
   8,760 hours; the pit score Cr + 3.3 Mo + 16 N; the pit ratio, deepest pit over even loss (0.4 over 0.01); the loss as a power of
   time, read on log paper (weathering 20, 28, 40 µm at 1, 4, 16 years: power 1/4; plain 40 to 320: power 3/4); about a millimetre a
   face for weathering steel. Other areas, currents, percentages and times are cases. Logs only at powers of 2.
   No link: the push-pH borders (1.23 − 0.059 pH) give thousandths that the number links cannot carry, and their reason waits for
   rung 25; the zinc a kilogram really gives (about 663 A h) is a rounded chain, so the anode's mass is never exact; the damage-form
   technique names a form from its look, not from an amount. */
//@nl
const W3_r17eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17eng3=x=>{ let n=wh(x); if(!(n>=2)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* pit-score: chromium + 3.3 molybdenum + 16 nitrogen, in percent */
nl('17·eng3.pren',{cite:'the pit-score technique',mk:()=>pick([{m:2,n:Q(1,20)},{m:3,n:Q(1,4)},{m:4,n:Q(1,4)},{m:0,n:Q(1,20)},{m:2,n:Q(1,10)},{m:3,n:Q(1,5)}]),
  say:(p,x,nm)=>'a stainless steel has '+nm+' percent chromium, '+p.m+' percent molybdenum and '+qs(p.n)+' percent nitrogen: give its pit score',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(31))||qlt(x,Q(10))) return null; const r=qa(qa(x,Q(33*p.m,10)),qm(Q(16),p.n)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17eng3(qa(qa(x,Q(33*p.m,10)),qm(Q(16),p.n)),[['the weights are swapped, 16 for molybdenum and 3.3 for nitrogen',qa(qa(x,Q(16*p.m)),qm(Q(33,10),p.n))],['the percentages are added with no weights',qa(qa(x,Q(p.m)),p.n)],['the nitrogen is left out',qa(x,Q(33*p.m,10))],['the molybdenum is left out',qa(x,qm(Q(16),p.n))]]),
  ln:(x,p,r)=>qs(x)+' + 3.3 × '+p.m+' + 16 × '+qs(p.n)+' = '+r});
/* pit-score: the pit ratio, deepest pit over the even loss from weight */
nl('17·eng3.pitratio',{cite:'the pit-score technique',mk:()=>({d:pick([100,200,400,500,600])}),
  say:(p,x,nm)=>'a coupon’s weight loss, spread evenly, is '+nm+' micrometres of wall, and its deepest pit is '+p.d+' micrometres: give the pit ratio',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.d))) return null; const r=qd(Q(p.d),x); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17eng3(qd(Q(p.d),x),[['the ratio is taken the wrong way up',qd(x,Q(p.d))],['the even loss is taken off the pit, not divided into it',qsub(Q(p.d),x)],['the ratio is taken as 1, as for even thinning',Q(1)]]),
  ln:(x,p,r)=>p.d+' ÷ '+qs(x)+' = '+r});
/* slowing-rust: the power of time from the loss's growth over 16 years, read as a slope on log paper */
nl('17·eng3.power',{cite:'the slowing-rust technique',mk:()=>({}),
  say:(p,x,nm)=>'a steel coupon’s loss grows '+nm+' fold from year 1 to year 16, and the loss is a power of the time: give the power, the slope on log paper',
  f:x=>{ const k=L2_r17eng3(x); return k&&k<=8?Q(k,4):null; },
  w:x=>{ const k=L2_r17eng3(x); return W3_r17eng3(Q(k,4),[['the growth is divided by the years, as if the line were straight on plain paper',qd(x,Q(16))],['the log of the growth is not divided by the log of 16',Q(k)],['the logs are divided the wrong way up',Q(4,k)],['the growth is divided by the 15 years between',qd(x,Q(15))]]); },
  ln:(x,p,r)=>'log '+qs(x)+' ÷ log 16 = '+L2_r17eng3(x)+' log 2 ÷ 4 log 2 = '+r});
sd('17·eng3.counts','17·eng3','percents, growths and losses',()=>pick([pick([2,4,8,16]),pick([17,18,20,22,25]),pick([5,10,20,40,50])]));
//@st
const OK_r17eng3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r17eng3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['amp hours']='amp hour';
/* corrosion-rate: microamps leaving one square centimetre of iron to micrometres lost in a year, about 11.6 µm for each */
T('17·eng3.rate','17·eng3','microamps','micrometres','the corrosion-rate technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const r=qm(q.v,Q(58,5)); return OK_r17eng3(r,'micrometres')&&V_r17eng3(r,'micrometres',[[qm(q.v,Q(116,5)),''],[qm(q.v,Q(29,5)),''],[qm(q.v,Q(29,25)),''],[qd(q.v,Q(58,5)),'']]).length>=3?{}:null; },
  ()=>'that is the corrosion current leaving one square centimetre of iron in water; run through the chain from charge to moles of electrons, two for each iron atom, to grams and to volume over area, one microampere on each square centimetre takes about 0.0116 mm a year: find the thickness lost in a year, in micrometres',
  (p,x)=>qm(x,Q(58,5)),
  (p,x)=>V_r17eng3(qm(x,Q(58,5)),'micrometres',[[qm(x,Q(116,5)),'the two electrons each iron atom gives are forgotten, so twice the atoms leave'],[qm(x,Q(29,5)),'the charge is shared among the two electrons twice over'],[qm(x,Q(29,25)),'the millimetres are turned into micrometres by a hundred, not a thousand'],[qd(x,Q(58,5)),'the current is divided by the fixed number instead of multiplied']]));
/* seawater-ranking: the current each square centimetre of a taker can take to the current each square centimetre of the giver loses */
T('17·eng3.area','17·eng3','microamps','microamps','the seawater-ranking technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const C=pk([[1000,10],[400,20],[50,10],[10,40],[200,5],[100,25]].filter(([A,a])=>{ const r=qm(q.v,Q(A,a)); return OK_r17eng3(r,'microamps')&&V_r17eng3(r,'microamps',[[qm(q.v,Q(a,A)),''],[qm(q.v,Q(A)),''],[q.v,'']]).length>=3; })); return C?{A:C[0],a:C[1]}:null; },
  p=>'that is the current each square centimetre of a higher metal in the seawater ranking can take; it has '+p.A.toLocaleString('en-US')+' cm² in the water and is joined to a lower metal with '+p.a+' cm², and all the taker’s current must leave through the giver: find the current leaving each square centimetre of the giver, in microamps',
  (p,x)=>qm(x,Q(p.A,p.a)),
  (p,x)=>V_r17eng3(qm(x,Q(p.A,p.a)),'microamps',[[qm(x,Q(p.a,p.A)),'the areas are put the wrong way up, so a small giver looks safe'],[qm(x,Q(p.A)),'the giver’s area is left out'],[x,'the giver is taken to lose what the taker takes on each square centimetre']]));
/* anode-sizing: square metres of painted steel under water to amps needed, 0.025 A on each square metre */
T('17·eng3.need','17·eng3','square metres','amps','the anode-sizing technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>4000) return null; const r=qd(q.v,Q(40)); return OK_r17eng3(r,'amps')&&V_r17eng3(r,'amps',[[qm(q.v,Q(40)),''],[qd(q.v,Q(4)),''],[qd(q.v,Q(400)),'']]).length>=3?{}:null; },
  ()=>'that is the painted steel of a hull or pontoon below the water; through the paint’s flaws it needs about 0.025 amperes pushed into each square metre to stay in the metal region of its map: find the current the zinc blocks must give, in amps',
  (p,x)=>qd(x,Q(40)),
  (p,x)=>V_r17eng3(qd(x,Q(40)),'amps',[[qm(x,Q(40)),'the area is multiplied by 40 instead of by 0.025'],[qd(x,Q(4)),'0.025 is read as 0.25'],[qd(x,Q(400)),'0.025 is read as 0.0025']]));
/* anode-sizing: amps a block must give to amp hours over a life of years, 8,760 hours a year */
T('17·eng3.life','17·eng3','amps','amp hours','the anode-sizing technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const L=pk([Q(1,2),Q(1),Q(2),Q(3),Q(5)].map(x=>x.p/x.q).filter(L=>{ const r=qm(q.v,Q(8760*L)); return qf(r)<=60000&&OK_r17eng3(r,'amp hours')&&V_r17eng3(r,'amp hours',[[qm(q.v,Q(2*L,2)),''],[qm(q.v,Q(730*L,2)),''],[qm(q.v,Q(24*L)),''],[qm(q.v,Q(8760)),''],[qm(q.v,Q(8760*L*2)),'']]).length>=3; })); return L?{L}:null; },
  p=>'that is the current a set of zinc blocks must give to protect a steel surface, and they are to last '+(p.L===0.5?'half a year, a year being 8,760 hours':p.L+' year'+(p.L===1?'':'s')+' of 8,760 hours each')+': find the charge they must give, in amp hours',
  (p,x)=>qm(x,Q(8760*p.L)),
  (p,x)=>V_r17eng3(qm(x,Q(8760*p.L)),'amp hours',[[qm(x,Q(2*p.L,2)),'the years are not turned into hours'],[qm(x,Q(730*p.L,2)),'the years are turned into days, not hours'],[qm(x,Q(24*p.L)),'each year is counted as one day of 24 hours'],[qm(x,Q(8760)),p.L===1?'':'only one year is counted'],[qm(x,Q(8760*p.L*2)),'the hours are counted twice']]));
/* slowing-rust: micrometres lost by year 1 to micrometres lost at a later year, by the fitted power of time */
T('17·eng3.later','17·eng3','micrometres','micrometres','the slowing-rust technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const C=pk([[16,'1/4',2],[16,'3/4',8],[4,'1/2',2],[16,'1/2',4],[81,'1/4',3],[4,'1/4',null]].filter(([t,n,k])=>k&&OK_r17eng3(qm(q.v,Q(k)),'micrometres')&&V_r17eng3(qm(q.v,Q(k)),'micrometres',[[qm(q.v,Q(t)),''],[qa(q.v,Q(k)),''],[qm(q.v,qm(Q(t),Q(n==='1/4'?1:n==='1/2'?2:3,4))),'']]).length>=3)); return C?{t:C[0],n:C[1],k:C[2]}:null; },
  p=>'that is the thickness a steel lost to rust in its first year at a test site, and its loss fits a power of time, a straight line of slope '+p.n+' on log paper: find the loss by year '+p.t+', '+p.t+' to the power '+p.n+' times the first year’s, in micrometres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17eng3(qm(x,Q(p.k)),'micrometres',[[qm(x,Q(p.t)),'the loss is taken to grow in step with the years'],[qa(x,Q(p.k)),'the factor is added, not multiplied'],[qm(x,qm(Q(p.t),Q(p.n==='1/4'?1:p.n==='1/2'?2:3,4))),'the years are multiplied by the power instead of raised to it']]));
/* wear-allowance: millimetres strength needs to the plate thickness, about a millimetre a face for weathering steel */
T('17·eng3.allow','17·eng3','millimetres','millimetres','the wear-allowance technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const f=pk([1,2]); const r=qa(q.v,Q(f)); return OK_r17eng3(r,'millimetres')&&V_r17eng3(r,'millimetres',[[qa(q.v,Q(2*f===2?2:1)),''],[qm(q.v,Q(2)),''],[qa(q.v,Q(f+2)),''],[qa(q.v,Q(1,10)),'']]).length>=3?{f}:null; },
  p=>'that is the thickness a weathering-steel plate needs for strength in a mild place; '+(p.f===2?'both its faces meet the weather':'only one face meets the weather')+', and the design rule adds about a millimetre to each face the weather reaches: find the plate’s thickness, in millimetres',
  (p,x)=>qa(x,Q(p.f)),
  (p,x)=>V_r17eng3(qa(x,Q(p.f)),'millimetres',[[qa(x,Q(p.f===2?1:2)),p.f===2?'only one face is allowed for':'both faces are allowed for, though one is sheltered'],[qm(x,Q(2)),'the thickness is doubled'],[qa(x,Q(p.f+2)),'the allowance is counted on every face of the cut ends too'],[qa(x,Q(1,10)),'a tenth of a millimetre is added, the fit rather than the rule']]),{par:1});
//@src
S('17·eng3.s_plate','17·eng3','microamps','a test plate in a harbour',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' hangs a steel plate in the harbour at '+AT()+' and measures the corrosion current leaving one square centimetre of it: '+n+' microamps.'}; });
S('17·eng3.s_hull','17·eng3','square metres','painted steel below the water',()=>{ const n=pk([20,40,60,80,120]), w=pk(WHO); return {v:Q(n),story:w+' measures the painted steel of a pontoon below the water at '+AT()+': '+n+' square metres.'}; });
