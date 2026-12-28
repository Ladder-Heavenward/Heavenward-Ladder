/* 17·meas4 How Old Is It? (measuring instruments, rung 17). Techniques: ring-count, crossdating, year-pair, ice-count, thinning,
   carbon-count, calibration, clock-choice. Numbers only from the page: 212 rings + 20 mm ÷ 2 mm a ring + 5 years to the boring height;
   share of rises and falls together against the half expected by chance; two counts of year pairs (1984, 2016) give the mean ± half the
   gap; one year slipped in 200 down an ice core; layers thin in a straight line, H/λ₀ the scale in years (12,000); about one carbon-14
   atom in eight thousand decays in a year; the carbon-13 shortfall is doubled for carbon-14; the fixed rule with 5568 years against 5730;
   a decay clock runs out near ten half-lives. Other widths, depths, shares and slip rates are cases.
   Logs only where exact: the fixed rule is counted in halvings (shares left that are powers of 2).
   No link: the thinning age (H/λ₀) ln(H/(H − z)) and the clock-choice error (T/ln 2) ΔA/A carry ln 2 or ln 10 and are never exact,
   so the thinning links take the scale H/λ₀ and the depth where a layer has thinned to a share, and clock-choice takes the ten half-lives. */
//@nl
const W3_r17meas4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17meas4=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* ring-count: rings on the core, plus the rings missed to the pith, plus the years to grow to the boring height */
nl('17·meas4.ring',{cite:'the ring-count technique',mk:()=>pick([{d:20,w:2,h:5},{d:12,w:2,h:4},{d:15,w:3,h:6},{d:16,w:4,h:3},{d:18,w:3,h:5}]),
  say:(p,x,nm)=>'a core bored a metre up a tree holds '+nm+' rings from the bark inward; it missed the pith by '+p.d+' mm, the inner rings are '+p.w+' mm wide, and the tree took about '+p.h+' years to grow to that height; give its first age in years',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=900?Q(n+p.d/p.w+p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17meas4(Q(n+p.d/p.w+p.h),[['the rings on the core are taken as the age',n],['the years to grow to the boring height are left out',n+p.d/p.w],['the gap to the pith is multiplied by the ring width, not divided',n+p.d*p.w+p.h],['the rings missed to the pith are left out',n+p.h]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.d+' ÷ '+p.w+' + '+p.h+' = '+r});
/* crossdating: at one place the series agree in a share s of the changes; the excess over the half expected by chance */
nl('17·meas4.agree',{cite:'the crossdating technique',mk:()=>({s:pick([Q(4,5),Q(7,10),Q(9,10),Q(3,5),Q(2,3)])}),
  say:(p,x,nm)=>'a beam’s ring series is slid along a master series, and at one place the two are compared over '+nm+' changes from year to year; they rise or fall together in '+qs(p.s)+' of them; give how many more changes agree there than the half expected by chance',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=200&&qm(x,p.s).q===1?qm(x,qsub(p.s,Q(1,2))):null; },
  w:(x,p)=>W3_r17meas4(qm(x,qsub(p.s,Q(1,2))),[['the changes that agree are given, not the excess over chance',qm(x,p.s)],['the half expected by chance is given',qm(x,Q(1,2))],['the changes that disagree are counted',qm(x,qsub(Q(1),p.s))],['the years are counted, one more than the changes',qm(qa(x,Q(1)),qsub(p.s,Q(1,2)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' − '+qs(x)+' ÷ 2 = '+r});
/* thinning: a year's layer at a share s of the way down, thinning in a straight line to nothing at the bed */
nl('17·meas4.layer',{cite:'the thinning technique',mk:()=>({s:pick([Q(1,2),Q(1,4),Q(3,4),Q(9,10),Q(2,3)])}),
  say:(p,x,nm)=>'an ice sheet thins each year’s layer in a straight line from '+nm+' cm at the top to nothing at the bed; give the layer’s thickness in cm at a depth of '+qs(p.s)+' of the sheet',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,qsub(Q(1),p.s)):null,
  w:(x,p)=>W3_r17meas4(qm(x,qsub(Q(1),p.s)),[['the share of the depth is taken as the share of the layer left',qm(x,p.s)],['the thinning is left out',x],['the layer is divided by the share left, not multiplied',qd(x,qsub(Q(1),p.s))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.s)+') = '+r});
/* carbon-count: about one carbon-14 atom in eight thousand decays in a year */
nl('17·meas4.decays',{cite:'the carbon-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a sample holds '+nm+' million carbon-14 atoms, and about one in eight thousand of them decays in a year; give the decays in a year',
  f:x=>qpos(x)&&qlt(x,Q(8))?qm(x,Q(125)):null,
  w:x=>W3_r17meas4(qm(x,Q(125)),[['eight thousand is read as eight hundred',qm(x,Q(1250))],['the millions are read as thousands',qm(x,Q(1,8))],['one in eight thousand is read as one in eighty thousand',qm(x,Q(25,2))]]),
  ln:(x,p,r)=>qs(x)+' million ÷ 8 thousand = '+qs(x)+' × 125 = '+r});
/* carbon-count: carbon-14 is twice as much heavier, so its shortfall from the plant's preference is twice carbon-13's */
nl('17·meas4.heavy',{cite:'the carbon-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a sample’s share of carbon-13 falls short by '+nm+' parts in a thousand because plants take in light carbon more readily; carbon-14 is twice as much heavier, so give the shortfall of its carbon-14 share from that cause, in parts in a thousand',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(2)):null,
  w:x=>W3_r17meas4(qm(x,Q(2)),[['the carbon-13 shortfall is used as it is',x],['the shortfall is halved, not doubled',qm(x,Q(1,2))],['two parts are added, not the shortfall doubled',qa(x,Q(2))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* calibration: the fixed rule counts the age in half-lives of 5568 years, the log to base 2 of the starting share over the share left */
nl('17·meas4.halvings',{cite:'the calibration technique',mk:()=>({}),
  say:(p,x,nm)=>'by the fixed rule a radiocarbon age is 5568 years times the log to base 2 of the starting share over the share left; a sample keeps one part in '+nm+' of its starting carbon-14; give its radiocarbon age in half-lives of 5568 years',
  f:x=>{ const k=L2_r17meas4(x); return k&&k>=2&&k<=10?Q(k):null; },
  w:x=>{ const k=L2_r17meas4(x); return W3_r17meas4(Q(k),[['the parts are counted as half-lives',x],['one half-life is taken to lose one part, so the parts lost are counted',wh(x)-1],['the share is halved, not logged',qm(x,Q(1,2))],['each half-life is taken as two halvings',2*k],['the first halving is taken as free',k-1],['one halving too many is counted',k+1]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
sd('17·meas4.counts','17·meas4','counts of rings, changes, parts and atoms',()=>pick([pick([140,212,180,96,60]),pick([20,30,40,50,60]),pick([4,8,16,32,64,128]),pick([2,3,4,6,Q(1,2)]),pick([12,20,24,30])]));
//@st
const OK_r17meas4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-9,9],hertz:[0,9],'watt-hours':[0,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17meas4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17meas4=(a,b)=>qa(a,qn(b));
/* ring-count: millimetres from the core's innermost ring to the pith, to the years those missing rings stand for */
T('17·meas4.pith','17·meas4','millimetres','years','the ring-count technique',
  (q,c)=>{ const w=pk([Q(1),Q(2),Q(3),Q(3,2),Q(5,2)].filter(w=>qf(q.v)<=60&&OK_r17meas4(qd(q.v,w),'years')&&V_r17meas4(qd(q.v,w),'years',[[qm(q.v,w),''],[qd(q.v,qm(w,Q(2))),''],[q.v,''],[qa(qd(q.v,w),Q(1)),'']]).length>=3)); return w?{w}:null; },
  p=>'that is how far the innermost ring of a tree core lies from the pith, which the core missed; the inner rings are '+qs(p.w)+' mm wide each, so the distance over that width counts the rings missed: find the years they stand for',
  (p,x)=>qd(x,p.w),
  (p,x)=>V_r17meas4(qd(x,p.w),'years',[[qm(x,p.w),'the distance is multiplied by the ring width, not divided'],[qd(x,qm(p.w,Q(2))),'the distance is halved as if it were across the whole tree'],[x,'each millimetre is taken as a year'],[qa(qd(x,p.w),Q(1)),'the pith is counted as one more ring']]));
/* year-pair: two counts of one slab, the count taken as their mean, give or take half the gap */
T('17·meas4.pairs','17·meas4','years','years','the year-pair technique',
  (q,c)=>{ const d=pk([32,20,10,6,40].filter(d=>q.v.q===1&&q.v.p>=50&&OK_r17meas4(qa(q.v,Q(d/2)),'years'))); return d?{d}:null; },
  p=>'that is one person’s count of year pairs, a pale and a dark layer each, down a frozen slab of a lake bed; a second person counting apart finds '+p.d+' more, and the count is taken as the mean of the two, give or take half the gap: find the mean, in years',
  (p,x)=>qa(x,Q(p.d/2)),
  (p,x)=>V_r17meas4(qa(x,Q(p.d/2)),'years',[[qa(x,Q(p.d)),'the second count is taken alone'],[x,'the first count is kept'],[sub_r17meas4(x,Q(p.d/2)),'half the gap is taken off, not added'],[qa(x,Q(p.d/4)),'half the gap is halved again']]),{par:1});
/* ice-count: a count down an ice core, pinned at a dated acid spike that shows one year missed for every m counted */
T('17·meas4.ice','17·meas4','years','years','the ice-count technique',
  (q,c)=>{ const m=pk([9,19,49,99,199].filter(m=>q.v.q===1&&q.v.p%m===0&&q.v.p<=40000&&OK_r17meas4(qm(q.v,Q(m+1,m)),'years'))); return m?{m}:null; },
  p=>'that is a count of yearly layers down an ice core to an acid spike from an eruption of known date; the date shows the count missed one year for every '+p.m+' it counted, an error that grows with depth in step with the count: find the true years down to the spike',
  (p,x)=>qm(x,Q(p.m+1,p.m)),
  (p,x)=>V_r17meas4(qm(x,Q(p.m+1,p.m)),'years',[[qa(x,Q(1)),'one year is added once, not one for every '+p.m],[qm(x,Q(p.m-1,p.m)),'the missed years are taken off, not added'],[x,'the count is kept as it is'],[qa(x,Q(p.m)),'the slip rate is added as years']]));
/* thinning: metres of ice sheet to the scale H/λ₀ in years, λ₀ the yearly layer at the top */
T('17·meas4.scale','17·meas4','metres','years','the thinning technique',
  (q,c)=>{ const cm=pk([25,20,10,50,30].filter(cm=>qf(q.v)>=100&&qf(q.v)<=4000&&OK_r17meas4(qm(q.v,Q(100,cm)),'years'))); return cm?{cm}:null; },
  p=>'that is the thickness of an ice sheet whose yearly layer is '+p.cm+' cm thick at the top and thins in a straight line to nothing at the bed; the age at any depth is the sheet’s thickness over the top layer times a log: find that scale, H over λ₀, in years',
  (p,x)=>qm(x,Q(100,p.cm)),
  (p,x)=>V_r17meas4(qm(x,Q(100,p.cm)),'years',[[qm(x,Q(p.cm,100)),'the thickness is multiplied by the layer, not divided'],[qd(x,Q(p.cm)),'the layer in centimetres is taken as metres'],[qm(x,Q(200,p.cm)),'the layer’s mean thickness, half the top one, is used'],[qm(x,Q(50,p.cm)),'the layer is doubled for the two seasons in it']]));
/* thinning: metres of ice sheet to the depth where a year's layer is a k-th of its thickness at the top */
T('17·meas4.thin','17·meas4','metres','metres','the thinning technique',
  (q,c)=>{ const k=pk([10,4,5,3].filter(k=>qf(q.v)>=100&&qf(q.v)<=4000&&OK_r17meas4(qm(q.v,Q(k-1,k)),'metres'))); return k?{k}:null; },
  p=>'that is the thickness of an ice sheet whose yearly layers thin in a straight line from the top to nothing at the bed: find the depth at which a year’s layer is a '+({10:'tenth',4:'quarter',5:'fifth',3:'third'})[p.k]+' as thick as at the top, in metres',
  (p,x)=>qm(x,Q(p.k-1,p.k)),
  (p,x)=>V_r17meas4(qm(x,Q(p.k-1,p.k)),'metres',[[qd(x,Q(p.k)),'the depth is counted up from the bed, not down from the top'],[qm(x,Q(1,2)),'the halfway depth is taken whatever the share'],[x,'the bed itself is taken'],[qm(x,Q(p.k,p.k+1)),'the share left is taken as one part in one more than '+p.k]]));
/* calibration: an age by the fixed rule with 5568 years, to the age the same share gives with 5730 years */
T('17·meas4.libby','17·meas4','years','years','the calibration technique',
  (q,c)=>q.v.q===1&&q.v.p<=50000&&OK_r17meas4(qm(q.v,Q(955,928)),'years')?{}:null,
  ()=>'that is a radiocarbon age worked by the fixed rule with the half-life of 5568 years first measured; worked with the better half-life of 5730 years, the same share left gives an age larger in the ratio 5730 to 5568 (the calibration curve takes up such gaps): find that age, in years',
  (p,x)=>qm(x,Q(955,928)),
  (p,x)=>V_r17meas4(qm(x,Q(955,928)),'years',[[qm(x,Q(928,955)),'the ratio is turned over'],[qm(x,Q(27,928)),'only the change is given, not the new age'],[x,'the age is kept as it is'],[qa(x,Q(162)),'the gap between the half-lives is added once']]));
/* clock-choice: a half-life to the oldest age the clock reaches, near ten half-lives */
T('17·meas4.reach','17·meas4','years','years','the clock-choice technique',
  (q,c)=>qf(q.v)>=10&&qf(q.v)<=6000&&OK_r17meas4(qm(q.v,Q(10)),'years')?{}:null,
  ()=>'that is the half-life of a decay clock; after about ten half-lives what is left sinks toward the blank and the clock runs out: find the oldest age it can reach, in years',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r17meas4(qm(x,Q(10)),'years',[[x,'one half-life is taken as the reach'],[qm(x,Q(2)),'the clock is taken to run out where a quarter is left'],[qm(x,Q(9)),'the half-lives are counted as the gaps between ten marks'],[qd(x,Q(10)),'the half-life is divided by ten, not multiplied']]));
//@src
S('17·meas4.s_rc','17·meas4','years','a radiocarbon age for charcoal',()=>{ const n=pk([5568,11136,2784,16704,8352]), w=pk(WHO); return {v:Q(n),story:w+' has charcoal from an old hearth dated at '+AT()+': its radiocarbon age by the fixed rule is '+n.toLocaleString('en-US')+' years.'}; });
S('17·meas4.s_ice','17·meas4','years','a count down an ice core',()=>{ const n=pk([199,398,990,1990,495,980,2850]), w=pk(WHO); return {v:Q(n),story:w+' counts yearly layers down an ice core at '+AT()+': '+n.toLocaleString('en-US')+' years to a strong acid spike.'}; });
