/* 21·meas12 How Does a Lab Tell What Is in a Mixture? (measuring instruments, rung 21). Techniques: gas-chromatograph, detector,
   liquid-chromatograph, mass-detector, energy-sorting, crystal-sorting. Numbers only from the page: split 50 to 1, so 1/(50 + 1) onto the
   column; 3000 cm at 35 cm/s, about 86 s for a compound never held; 60 to 240 °C at 4 a minute, 45 minutes; a marker of 10.0 mg in
   100.0 mg of oil, area ratio over answer factor times the marker’s mass; the push as one over the grain width squared, 5 to 2.5 µm four
   times; light loss the log of in over out, in proportion to the amount on the straight stretch; standards 25 area per mg/L, 3700 ÷ 25 = 148; a heavy twin of 10 ng/L, 0.62 × 10 = 6.2;
   counts over a certified bar’s counts times its parts, 1200/1260 × 2.10; wave in nm 1.240 over the kilovolt-energy; sin θ = λ/2d.
   Other splits, speeds, rates, ratios, factors, grains, slopes, bars, energies and spacings are cases.
   No link of its own for the light loss as a log (it needs an in-over-out ratio that is an exact power of ten, which a chain almost
   never hands in). */
//@nl
const W3_r21meas12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r21meas12=v=>v&&sm(v)&&v.p>0?v:null;
/* gas-chromatograph: a split of r to 1 sends 1/(r + 1) of the vapour onto the column */
nl('21·meas12.split',{cite:'the gas-chromatograph technique',mk:()=>({r:pick([9,19,24,49,50,99])}),
  say:(p,x,nm)=>'a gas chromatograph’s inlet boils '+nm+' nanolitres of sample and splits the vapour '+p.r+' to 1, vent to column; give the nanolitres that go onto the column',
  f:(x,p)=>qpos(x)?R_r21meas12(qd(x,Q(p.r+1))):null,
  w:(x,p)=>W3_r21meas12(qd(x,Q(p.r+1)),[['the split is read as the column’s share of the whole',qd(x,Q(p.r))],['the vent’s part is given, not the column’s',qsub(x,qd(x,Q(p.r+1)))],['the ratio is multiplied in, not divided',qm(x,Q(p.r+1))]]),
  ln:(x,p,r)=>qs(x)+' × 1/('+p.r+' + 1) = '+r});
/* liquid-chromatograph: within the straight stretch the light loss is in proportion to the amount in the cell */
nl('21·meas12.loss',{cite:'the liquid-chromatograph technique',mk:()=>pick([[50,25],[100,50],[20,10],[40,25],[60,30],[30,20]]),
  say:(p,x,nm)=>'in a liquid chromatograph’s light cell a standard of '+p[0]+' mg/L gives a light loss of '+p[1]+' hundredths, and a drink’s peak gives '+nm+' hundredths, both on the detector’s straight stretch; give the amount in the drink, in mg/L',
  f:(x,p)=>qpos(x)?R_r21meas12(qm(x,Q(p[0],p[1]))):null,
  w:(x,p)=>W3_r21meas12(qm(x,Q(p[0],p[1])),[['the standard’s ratio is turned upside down',qm(x,Q(p[1],p[0]))],['the loss is read as the amount',x],['the standard’s loss is taken off, not divided into',qm(qsub(x,Q(p[1])),Q(p[0],p[1]))]]),
  ln:(x,p,r)=>qs(x)+' × '+p[0]+' ÷ '+p[1]+' = '+r});
/* liquid-chromatograph: an area read against the standards' straight line, area over the slope */
nl('21·meas12.line',{cite:'the liquid-chromatograph technique',mk:()=>({s:pick([25,20,40,50,10])}),
  say:(p,x,nm)=>'a liquid chromatograph’s standards lie on a straight line of '+p.s+' area for each mg/L, and a drink’s peak has area '+nm+'; give the amount in the drink, in mg/L',
  f:(x,p)=>qpos(x)?R_r21meas12(qd(x,Q(p.s))):null,
  w:(x,p)=>W3_r21meas12(qd(x,Q(p.s)),[['the area is multiplied by the slope',qm(x,Q(p.s))],['the slope is taken off the area',qsub(x,Q(p.s))],['the slope is divided by the area',qd(Q(p.s),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* mass-detector: the area ratio of compound to heavy twin times the twin added */
nl('21·meas12.twin',{cite:'the mass-detector technique',mk:()=>({t:pick([10,5,20,50])}),
  say:(p,x,nm)=>'a heavy twin of a culprit is added to a water sample at '+p.t+' ng/L, and the area of the culprit’s main piece over the twin’s is '+nm+'; give the culprit in the water, in ng/L',
  f:(x,p)=>qpos(x)?R_r21meas12(qm(x,Q(p.t))):null,
  w:(x,p)=>W3_r21meas12(qm(x,Q(p.t)),[['the ratio is divided by the twin',qd(x,Q(p.t))],['the twin is divided by the ratio',qd(Q(p.t),x)],['the ratio is added to the twin',qa(x,Q(p.t))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.t+' = '+r});
/* energy-sorting: counts over a certified bar's counts times its parts in a hundred */
nl('21·meas12.bar',{cite:'the energy-sorting technique',mk:()=>pick([[1260,Q(21,10)],[1000,Q(2)],[800,Q(2)],[1500,Q(3)],[600,Q(3,2)],[900,Q(9,4)],[300,Q(1)],[400,Q(2)],[200,Q(1)],[100,Q(1,2)],[120,Q(3,2)],[500,Q(1)]]),
  say:(p,x,nm)=>'a hand X-ray analyser counts '+nm+' X rays at molybdenum’s energy on a bar, and '+p[0].toLocaleString('en-US')+' in the same time on a certified bar of '+qs(p[1])+' parts in 100; give the bar’s molybdenum, in parts in 100',
  f:(x,p)=>qpos(x)?R_r21meas12(qm(qd(x,Q(p[0])),p[1])):null,
  w:(x,p)=>W3_r21meas12(qm(qd(x,Q(p[0])),p[1]),[['the counts’ ratio is turned upside down',qm(qd(Q(p[0]),x),p[1])],['the certified bar’s amount is read as the part’s',p[1]],['the answer is taken as parts in a thousand',qd(qm(qd(x,Q(p[0])),p[1]),Q(10))],['the counts are compared but the certified amount left out',qd(x,Q(p[0]))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p[0]+' × '+qs(p[1])+' = '+r});
/* crystal-sorting: sin θ is the wave over twice the plane spacing (both in picometres) */
const DS_r21meas12=x=>{ if(!x||!(x.p>0)) return null; for(const d of [50,60,75,80,90,100,120,125,150,180,200,240,250,300,400,500,600]){ const s=qd(x,Q(2*d)); if(qlt(s,Q(1))&&sm(s)&&!qlt(s,Q(1,10))) return d; } return null; };
nl('21·meas12.sin',{cite:'the crystal-sorting technique',mk:()=>({}),
  say:(p,x,nm)=>'an X ray of wave '+nm+' picometres is to be picked out in the first order by a crystal whose planes are '+(DS_r21meas12(x)||'a few hundred')+' picometres apart; give sin θ for the angle the crystal must be set at',
  f:x=>{ const d=DS_r21meas12(x); return d?R_r21meas12(qd(x,Q(2*d))):null; },
  w:x=>{ const d=DS_r21meas12(x); return d?W3_r21meas12(qd(x,Q(2*d)),[['the 2 is left out',qd(x,Q(d))],['the counter’s angle is taken for the crystal’s, so the 2 is doubled again',qd(x,Q(4*d))],['the spacing is put on top',qd(Q(2*d),x)]]):[]; },
  ln:(x,p,r)=>'sin θ = λ ÷ 2d = '+qs(x)+' ÷ (2 × '+DS_r21meas12(x)+') = '+r});
sd('21·meas12.counts','21·meas12','areas, counts, ratios and waves',()=>pick([pick([1000,500,2000,250]),pick([10,100,1000]),pick([3700,2500,1250,5000,1000]),pick([Q(3,5),Q(1,2),Q(6,5),2]),pick([1200,1260,600,900,1800]),pick([300,240,400,480])]));
//@st
const OK_r21meas12=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; if(v.q<=12&&v.p<=60000) return true; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas12=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas12(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21meas12=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21meas12(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const QF_r21meas12=v=>v.p/v.q, SUB_r21meas12=(a,b)=>qa(a,qn(b));
/* gas-chromatograph: a column's length to the time a compound never held takes, length over the gas's speed */
const F_r21meas12_hold=(p,x)=>qd(qm(x,Q(100)),Q(p.v)),
  W_r21meas12_hold=(p,x)=>V_r21meas12(F_r21meas12_hold(p,x),'seconds',[[qd(x,Q(p.v)),'metres are divided by centimetres a second, so the hundred is lost'],[qd(qm(x,Q(p.v)),Q(100)),'the length is multiplied by the speed'],[qd(qm(x,Q(200)),Q(p.v)),'the gas is taken to go there and back']]);
T('21·meas12.hold','21·meas12','metres','seconds','the gas-chromatograph technique',
  q=>q&&q.v&&QF_r21meas12(q.v)>=1&&QF_r21meas12(q.v)<=120?P_r21meas12(q,[25,30,35,40,50,20].map(v=>({v})),F_r21meas12_hold,W_r21meas12_hold,'seconds'):null,
  p=>'that is the length of a gas chromatograph’s coiled column, and the helium runs through it at '+p.v+' cm a second; a compound the film never holds takes the length over that speed: find the time it takes in seconds',
  F_r21meas12_hold,W_r21meas12_hold);
/* gas-chromatograph: the oven's top heat to the minutes of warming, from the start at s degrees, r degrees a minute */
const F_r21meas12_oven=(p,x)=>qd(SUB_r21meas12(x,Q(p.s)),Q(p.r)),
  W_r21meas12_oven=(p,x)=>V_r21meas12(F_r21meas12_oven(p,x),'minutes',[[qd(x,Q(p.r)),'the oven is taken to start from nothing'],[qd(qa(x,Q(p.s)),Q(p.r)),'the start is added, not taken off'],[qm(SUB_r21meas12(x,Q(p.s)),Q(p.r)),'the rise is multiplied by the rate']]);
T('21·meas12.oven','21·meas12','degrees','minutes','the gas-chromatograph technique',
  (q,c)=>q&&q.v&&QF_r21meas12(q.v)>70&&QF_r21meas12(q.v)<=400?P_r21meas12(q,[[60,4],[60,5],[40,10],[50,5],[60,10],[40,8],[60,2]].filter(([s])=>QF_r21meas12(q.v)>s+5).map(([s,r])=>({s,r})),F_r21meas12_oven,W_r21meas12_oven,'minutes'):null,
  p=>'that is the top of a gas chromatograph’s oven, in degrees Celsius; it starts at '+p.s+' °C and warms steadily by '+p.r+' degrees a minute: find the warming time in minutes',
  F_r21meas12_oven,W_r21meas12_oven);
/* detector: the marker's mass to the compound's mass, the area ratio over the answer factor times the marker */
const F_r21meas12_mark=(p,x)=>qm(x,qd(p.a,p.F)),
  W_r21meas12_mark=(p,x)=>V_r21meas12(F_r21meas12_mark(p,x),'milligrams',[[qm(x,p.a),'the answer factor is left out, as if every compound answered alike'],[qm(x,qm(p.a,p.F)),'the factor is multiplied in, not divided out'],[qm(x,qd(p.F,p.a)),'the ratio and the factor are swapped']]);
T('21·meas12.mark','21·meas12','milligrams','milligrams','the detector technique',
  q=>q&&q.v&&QF_r21meas12(q.v)<=1000?P_r21meas12(q,[[Q(33,10),Q(9,10)],[Q(3,2),Q(3,4)],[Q(6,5),Q(4,5)],[Q(2),Q(1,2)],[Q(9,5),Q(9,10)],[Q(1),Q(5,4)],[Q(12,5),Q(4,5)]].map(([a,F])=>({a,F})),F_r21meas12_mark,W_r21meas12_mark,'milligrams'):null,
  p=>'that is the mass of a marker added to an oil sample; the compound’s peak area over the marker’s is '+qs(p.a)+', and the answer factor found from a standard is '+qs(p.F)+': find the compound’s mass in milligrams',
  F_r21meas12_mark,W_r21meas12_mark);
/* detector: a compound's mass to its share of the sample, in percent */
const F_r21meas12_share=(p,x)=>qd(qm(x,Q(100)),Q(p.M)),
  W_r21meas12_share=(p,x)=>V_r21meas12(F_r21meas12_share(p,x),'percent',[[qd(x,Q(p.M)),'the share is not turned into parts in a hundred'],[qd(qm(x,Q(100)),Q(p.M+10)),'the 10 mg of marker is counted as part of the sample'],[qd(qm(Q(p.M),Q(100)),x),'the sample is divided by the compound']]);
T('21·meas12.share','21·meas12','milligrams','percent','the detector technique',
  q=>q&&q.v&&QF_r21meas12(q.v)<=500?P_r21meas12(q,[100,200,50,250,500].filter(M=>QF_r21meas12(q.v)<M).map(M=>({M})),F_r21meas12_share,W_r21meas12_share,'percent'):null,
  p=>'that is the mass of one compound found in '+p.M+' mg of oil, with 10 mg of marker added beside it: find the compound’s share of the oil in percent',
  F_r21meas12_share,W_r21meas12_share);
/* liquid-chromatograph: the push for one grain size to the push for another, as one over the width squared */
const F_r21meas12_push=(p,x)=>qm(x,qm(qd(Q(p.a),p.b),qd(Q(p.a),p.b))),
  W_r21meas12_push=(p,x)=>V_r21meas12(F_r21meas12_push(p,x),'kilopascals',[[qm(x,qd(Q(p.a),p.b)),'the widths’ ratio is not squared'],[qm(x,qm(qd(p.b,Q(p.a)),qd(p.b,Q(p.a)))),'finer grains are taken to need less push'],[x,'the push is taken not to change with the grains']]);
T('21·meas12.push','21·meas12','kilopascals','kilopascals','the liquid-chromatograph technique',
  q=>q&&q.v&&QF_r21meas12(q.v)<=200000?P_r21meas12(q,[[5,Q(5,2)],[4,Q(2)],[3,Q(2)],[2,Q(3)],[5,Q(10)],[3,Q(3,2)]].map(([a,b])=>({a,b})),F_r21meas12_push,W_r21meas12_push,'kilopascals'):null,
  p=>'that is the push a liquid chromatograph’s pump needs through a column of grains '+p.a+' µm across; the column is packed instead with grains '+qs(p.b)+' µm across, same length and same flow, and the push goes as one over the grain width squared: find the new push in kilopascals',
  F_r21meas12_push,W_r21meas12_push);
/* crystal-sorting: an X ray's energy to its wave, 1240 over the energy in electronvolts, in nanometres */
const F_r21meas12_wave=(p,x)=>qd(Q(1240),x),
  W_r21meas12_wave=(p,x)=>V_r21meas12(F_r21meas12_wave(p,x),'nanometres',[[qd(x,Q(1240)),'the energy is divided by 1240, the wrong way up'],[qd(Q(12400),x),'the 1.240 is read as 12.40'],[qd(Q(2480),x),'the wave is doubled, as if it were twice the plane spacing']]);
T('21·meas12.wave','21·meas12','electronvolts','nanometres','the crystal-sorting technique',
  (q,c)=>q&&q.v&&QF_r21meas12(q.v)>=100&&QF_r21meas12(q.v)<=60000?P_r21meas12(q,[{}],F_r21meas12_wave,W_r21meas12_wave,'nanometres'):null,
  ()=>'that is the energy of an X ray an element gives back; its wave in nanometres is 1.240 over its energy in thousands of electronvolts: find the wave in nanometres',
  F_r21meas12_wave,W_r21meas12_wave);
//@src
S('21·meas12.s_marker','21·meas12','milligrams','a marker added to an oil',()=>{ const n=pk([5,10,10,20,25]), w=pk(WHO); return {v:Q(n),story:w+' weighs a marker compound into a sample of lavender oil at '+AT()+': '+n+' milligrams.'}; });
S('21·meas12.s_xray','21·meas12','electronvolts','an X-ray line',()=>{ const n=pk([2480,3100,4960,6200,8000,12400]), w=pk(WHO); return {v:Q(n),story:w+' picks out an element’s main X ray on a bench analyser at '+AT()+': '+n.toLocaleString('en-US')+' electronvolts.'}; });
S('21·meas12.s_column','21·meas12','metres','a coiled column',()=>{ const n=pk([15,21,28,30,60]), w=pk(WHO); return {v:Q(n),story:w+' fits a new coiled column in a gas chromatograph at '+AT()+': it is '+n+' metres long.'}; });
