/* 9·bio3 What Do the Numbers on a Blood Test Say? (biology, rung 9). Techniques: per-cell, share-and-count, clotting-ratio, partner,
   particle-gap, correction, body-water, burn-fluid, clearance, charge-gap, expected-answer, fragility. Numbers only from the page:
   volume per cell over red count, cut-off 13; neutrophils 25 % + 5 % of the white count; young cells corrected by packed share over
   0.45 and halved; clotting ratio to the power 3/2; iron over carrying room, cut-off 20 %; particles 2 × sodium + sugar + urea;
   sodium + 1.6 for each 100 mg/dL of sugar over 100; calcium + 0.8 for each g/dL of albumin under 4; water 4, 2, 1 mL an hour a kg
   (first 10, next 10, above 20); water missing 0.6 × weight × (sodium ÷ 140 − 1); burn fluid 4 mL a kg for each part in 100 burned,
   half in 8 hours, half in 16; clearance urine level × flow ÷ plasma level; charge gap sodium − chloride − bicarbonate;
   expected carbon dioxide 1.5 × bicarbonate + 8. Other readings and weights are made-up cases near the page's.
   It reads numbers; it is no guide to treatment.
   No link: the fragility technique reads a salt strength halfway between two tubes off a table, not a step on one amount. */
//@nl
const W3_r09bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r09bio3=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
const SQ_r09bio3=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* per-cell: volume per cell over the red count sorts many small cells from few */
nl('9·bio3.cells',{cite:'the per-cell technique',mk:()=>({c:pick([4,5,6])}),
  say:(p,x,nm)=>'a blood count gives '+nm+' for the volume per cell, on the scale where 90 is usual, and '+p.c+' million million red cells a litre; give the volume per cell over the count, the ratio a cut-off of 13 sorts',
  f:(x,p)=>qpos(x)?OK_r09bio3(qd(x,Q(p.c))):null,
  w:(x,p)=>W3_r09bio3(qd(x,Q(p.c)),[['the count is put over the volume',qd(Q(p.c),x)],['the volume is multiplied by the count',qm(x,Q(p.c))],['the count is taken away, not divided',qa(x,Q(-p.c))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' = '+r});
/* share-and-count: neutrophils, ripe 25 % and nearly ripe 5 %, times the white count */
nl('9·bio3.neut',{cite:'the share-and-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a white count is '+nm+' thousand million a litre, and 25% of those cells are ripe neutrophils and 5% nearly ripe; give the neutrophils, in thousand million a litre',
  f:x=>qpos(x)?OK_r09bio3(qm(x,Q(3,10))):null,
  w:x=>W3_r09bio3(qm(x,Q(3,10)),[['the nearly ripe cells are left out',qm(x,Q(1,4))],['the share of 30 is taken as the count',Q(30)],['the count is divided by the share',qm(x,Q(10,3))],['the share is not divided by 100',qm(x,Q(30))]]),
  ln:(x,p,r)=>qs(x)+' × (25% + 5%) = '+r});
/* share-and-count: young red cells corrected to a normal packed share and halved for two days counted */
nl('9·bio3.young',{cite:'the share-and-count technique',mk:()=>pick([{h:'0.25',k:Q(5,9)},{h:'0.3',k:Q(2,3)},{h:'0.2',k:Q(4,9)},{h:'0.36',k:Q(4,5)}]),
  say:(p,x,nm)=>'young cells make up '+nm+' percent of the red cells in blood whose packed share is '+p.h+' against a normal 0.45, and in thin blood each young cell is counted for about two days; give the corrected figure',
  f:(x,p)=>qpos(x)?OK_r09bio3(qm(qm(x,p.k),Q(1,2))):null,
  w:(x,p)=>W3_r09bio3(qm(qm(x,p.k),Q(1,2)),[['the two days are not divided out',qm(x,p.k)],['the share is not corrected to a normal count',qm(x,Q(1,2))],['the packed shares are put the wrong way up',qm(qd(x,p.k),Q(1,2))],['the share is taken as it stands',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.h+' ÷ 0.45 ÷ 2 = '+r});
/* clotting-ratio: the ratio raised to the reagent's index, 3/2 */
nl('9·bio3.clot',{cite:'the clotting-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a plasma’s clotting time over the normal time is '+nm+' with a reagent whose index is 3/2; give the ratio the reference reagent would have given',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const a=SQ_r09bio3(x.p), b=SQ_r09bio3(x.q); return a&&b?OK_r09bio3(qm(x,Q(a,b))):null; },
  w:x=>{ const a=SQ_r09bio3(x.p), b=SQ_r09bio3(x.q); return W3_r09bio3(qm(x,Q(a,b)),[['the ratio is multiplied by the index, not raised to it',qm(x,Q(3,2))],['the ratio is squared',qm(x,x)],['the index is left out',x],['the root is taken alone',Q(a,b)]]); },
  ln:(x,p,r)=>{ const a=SQ_r09bio3(x.p), b=SQ_r09bio3(x.q); return qs(x)+'^(3/2) = '+qs(x)+' × √'+qs(x)+' = '+qs(x)+' × '+qs(Q(a,b))+' = '+r; }});
/* partner: iron carried over the carrying room, as a percent full */
nl('9·bio3.iron',{cite:'the partner technique',mk:()=>({c:pick([250,300,400,500])}),
  say:(p,x,nm)=>'blood carries '+nm+' micrograms of iron in a decilitre on a protein that could carry '+p.c+' if full; give how full it is, in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.c))?OK_r09bio3(qd(qm(x,Q(100)),Q(p.c))):null,
  w:(x,p)=>W3_r09bio3(qd(qm(x,Q(100)),Q(p.c)),[['the share is not multiplied by 100',qd(x,Q(p.c))],['the room is put over the iron',qd(Q(100*p.c),x)],['the iron is taken off the room',qsub(Q(p.c),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' × 100 = '+r});
/* particle-gap: measured particles less 2 × sodium + sugar + urea */
nl('9·bio3.osm',{cite:'the particle-gap technique',mk:()=>({m:pick([300,310,320,330,340]),na:pick([135,140]),u:pick([5,10])}),
  say:(p,x,nm)=>'plasma has sodium '+p.na+', sugar '+nm+' and urea '+p.u+' millimoles a litre, each sodium coming with a partner, and is measured at '+p.m+' millimoles of particles in a kilogram; give the gap',
  f:(x,p)=>{ const n=wh(x), s=2*p.na+p.u; return n&&n>=1&&s+n<p.m?Q(p.m-s-n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09bio3(Q(p.m-2*p.na-p.u-n),[['each sodium is counted once, without its partner',Q(p.m-p.na-p.u-n)],['sugar and urea are left out',Q(p.m-2*p.na)],['the sum is given, not the gap',Q(2*p.na+p.u+n)]]); },
  ln:(x,p,r)=>p.m+' − (2 × '+p.na+' + '+qs(x)+' + '+p.u+') = '+r});
/* correction: sodium raised 1.6 for each 100 mg/dL of sugar over 100 */
nl('9·bio3.sodium',{cite:'the correction technique',mk:()=>({s:pick([300,400,600])}),
  say:(p,x,nm)=>'sodium reads '+nm+' millimoles a litre in blood whose sugar is '+p.s+' milligrams a decilitre, and each 100 of sugar over 100 lowers sodium by about 1.6; give the corrected sodium',
  f:(x,p)=>qpos(x)&&qlt(Q(100),x)&&qlt(x,Q(200))?OK_r09bio3(qa(x,Q(8*(p.s-100)/100,5))):null,
  w:(x,p)=>{ const k=(p.s-100)/100; return W3_r09bio3(qa(x,Q(8*k,5)),[['the pull is taken off, not added back',qa(x,Q(-8*k,5))],['one step of 1.6 is added, whatever the sugar',qa(x,Q(8,5))],['the steps are counted from 0, not from 100',qa(x,Q(8*p.s/100,5))]]); },
  ln:(x,p,r)=>qs(x)+' + 1.6 × ('+p.s+' − 100) ÷ 100 = '+r});
/* correction: calcium raised 0.8 for each g/dL of albumin under 4 */
nl('9·bio3.calcium',{cite:'the correction technique',mk:()=>pick([{a:'2',k:Q(2)},{a:'2.5',k:Q(3,2)},{a:'3',k:Q(1)}]),
  say:(p,x,nm)=>'calcium reads '+nm+' milligrams a decilitre with albumin at '+p.a+' grams a decilitre against a normal 4, and each gram of albumin missing takes about 0.8 of calcium with it; give the corrected calcium',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?OK_r09bio3(qa(x,qm(Q(4,5),p.k))):null,
  w:(x,p)=>W3_r09bio3(qa(x,qm(Q(4,5),p.k)),[['the pull is taken off, not added back',qa(x,qm(Q(-4,5),p.k))],['the albumin itself is used, not how far it is from 4',qa(x,qm(Q(4,5),qa(Q(4),qm(p.k,Q(-1)))))],['the 0.8 a gram is left out',qa(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' + 0.8 × (4 − '+p.a+') = '+r});
/* charge-gap: sodium less chloride less bicarbonate */
nl('9·bio3.charge',{cite:'the charge-gap technique',mk:()=>pick([{c:104,b:24},{c:100,b:10},{c:105,b:20},{c:98,b:14}]),
  say:(p,x,nm)=>'sodium is '+nm+', chloride '+p.c+' and bicarbonate '+p.b+' millimoles a litre; give the gap of unmeasured negative charge',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c+p.b&&n-p.c-p.b<=60?Q(n-p.c-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09bio3(Q(n-p.c-p.b),[['the bicarbonate is left out',Q(n-p.c)],['the bicarbonate is added, not taken away',Q(n-p.c+p.b)],['the chloride is left out',Q(n-p.b)]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' − '+p.b+' = '+r});
/* expected-answer: the carbon dioxide expected, 1.5 × bicarbonate + 8 */
nl('9·bio3.co2',{cite:'the expected-answer technique',mk:()=>({}),
  say:(p,x,nm)=>'bicarbonate has fallen to '+nm+', and the lungs’ answer follows a line: carbon dioxide one and a half times the bicarbonate plus 8; give the carbon dioxide expected',
  f:x=>qpos(x)&&qlt(x,Q(30))?OK_r09bio3(qa(qm(x,Q(3,2)),Q(8))):null,
  w:x=>W3_r09bio3(qa(qm(x,Q(3,2)),Q(8)),[['the 8 is left off',qm(x,Q(3,2))],['the one and a half is left out',qa(x,Q(8))],['the 8 is added before multiplying',qm(qa(x,Q(8)),Q(3,2))]]),
  ln:(x,p,r)=>'1.5 × '+qs(x)+' + 8 = '+r});
/* clearance: urine level × urine flow ÷ plasma level */
nl('9·bio3.clear',{cite:'the clearance technique',mk:()=>pick([{f:2,P:'0.02',k:Q(1,50)},{f:1,P:'0.05',k:Q(1,20)},{f:2,P:'0.1',k:Q(1,10)},{f:1,P:'0.02',k:Q(1,50)}]),
  say:(p,x,nm)=>'urine holds '+nm+' milligrams of a marker in a millilitre and runs at '+p.f+' millilitre'+(p.f===1?'':'s')+' a minute, and plasma holds '+p.P+'; give the clearance, in millilitres of plasma a minute',
  f:(x,p)=>qpos(x)?OK_r09bio3(qd(qm(x,Q(p.f)),p.k)):null,
  w:(x,p)=>W3_r09bio3(qd(qm(x,Q(p.f)),p.k),[['the urine flow is left out',qd(x,p.k)],['the plasma level is put on top',qd(p.k,qm(x,Q(p.f)))],['the urine level is divided by the flow',qd(x,qm(Q(p.f),p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.f+' ÷ '+p.P+' = '+r});
sd('9·bio3.readings','9·bio3','blood readings',()=>pick([pick([60,63,72,90,48]),pick([2,3,4,5,10]),pick([4,6,9]),pick([Q(9,4),Q(4),Q(16,9),Q(25,16)]),pick([60,80,100,150]),pick([300,305,310,320,330]),pick([128,130,132,135,138,140]),pick([130,135,138,140,145]),pick([7,8,15,32]),pick([10,12,14,16]),pick([6,12,3])]));
//@st
const V3_r09bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* burn-fluid: the share of skin burned to the first day's fluid, 4 mL a kg for each part in 100 */
T('9·bio3.burn','9·bio3','percent','millilitres','the burn-fluid technique',
  q=>{ if(q.v.q!==1||q.v.p<1||q.v.p>50) return null; return {w:pk([50,60,70,80])}; },
  p=>'that is the share of the skin, in parts in a hundred, burned deeper than reddening on a grown body of '+p.w+' kg, and the first day’s fluid is 4 millilitres for each kilogram for each part in a hundred burned: find that fluid in millilitres',
  (p,x)=>qm(x,Q(4*p.w)),
  (p,x)=>V3_r09bio3(qm(x,Q(4*p.w)),[[qm(x,Q(2*p.w)),'only the half for the first 8 hours is given'],[qm(x,Q(4)),'the weight is left out'],[qm(x,Q(p.w)),'the 4 millilitres are left out']]));
/* burn-fluid: the first day's fluid to the rate an hour, half over 8 hours, half over the next 16 */
T('9·bio3.rate','9·bio3','millilitres','millilitres an hour','the burn-fluid technique',
  q=>{ if(qf(q.v)>20000) return null; const c=pk([['the first 8 hours from the burn',Q(16),Q(32),'the rate of the 16 hours after is given'],['the 16 hours after those',Q(32),Q(16),'the rate of the first 8 hours is given']].filter(c=>nice(qd(q.v,c[1])))); return c?{s:c[0],k:c[1],o:c[2],ow:c[3]}:null; },
  p=>'that is a burned body’s fluid for the first day, half given over the first 8 hours from the burn and half over the 16 after: find the rate over '+p.s+', in millilitres an hour',
  (p,x)=>qd(x,p.k),
  (p,x)=>V3_r09bio3(qd(x,p.k),[[qd(x,p.o),p.ow],[qd(x,Q(24)),'the day’s fluid is spread evenly over 24 hours'],[qd(x,Q(8)),'the whole day’s fluid is given in the first 8 hours']]));
/* body-water: body weight to water an hour, 4, 2 and 1 mL a kg in three pieces */
T('9·bio3.hourly','9·bio3','kilograms','millilitres an hour','the body-water technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=80?{}:null,
  ()=>'that is the weight of a patient who cannot drink, and water by drip is 4 millilitres an hour for each of the first 10 kilograms, 2 for each of the next 10 and 1 for each kilogram above 20: find the water an hour',
  (p,x)=>{ const w=x.p; return Q(4*Math.min(w,10)+2*Math.min(Math.max(w-10,0),10)+Math.max(w-20,0)); },
  (p,x)=>{ const w=x.p, r=Q(4*Math.min(w,10)+2*Math.min(Math.max(w-10,0),10)+Math.max(w-20,0)); return V3_r09bio3(r,[[Q(4*w),'the first step is used for every kilogram'],[Q(w),'the last step is used for every kilogram'],[Q(60+w),'every kilogram is counted again at 1 on top of the first two pieces'],[Q(2*w),'the middle step is used for every kilogram']]); },{par:1});
/* body-water: body weight to water missing, 0.6 × weight × (sodium ÷ 140 − 1) */
T('9·bio3.missing','9·bio3','kilograms','litres','the body-water technique',
  q=>{ if(qf(q.v)>120) return null; const c=pk([[147,Q(1,20)],[154,Q(1,10)],[161,Q(3,20)],[168,Q(1,5)]].filter(c=>nice(qm(q.v,qm(Q(3,5),c[1]))))); return c?{na:c[0],k:c[1]}:null; },
  p=>'that is the weight of someone short of water whose sodium reads '+p.na+' against a normal 140; about 0.6 of body weight is water, and the water missing is the body water times sodium over 140, less one: find the water missing, in litres',
  (p,x)=>qm(x,qm(Q(3,5),p.k)),
  (p,x)=>V3_r09bio3(qm(x,qm(Q(3,5),p.k)),[[qm(x,p.k),'the body’s water share of 0.6 is left out'],[qm(x,qm(Q(3,5),Q(p.na,140))),'the one is not taken away'],[qm(x,Q(3*(p.na-140),5)),'the sodium’s rise is not divided by 140']]));
//@src
S('9·bio3.s_weight','9·bio3','kilograms','a patient on the scale',()=>{ const n=pk([10,15,20,25,30,40,50,60,70]), w=pk(WHO); return {v:Q(n),story:w+' weighs a patient on the ward scale at '+AT()+': '+n+' kg.'}; });
S('9·bio3.s_burn','9·bio3','percent','a burn chart',()=>{ const n=pk([9,18,27,36,45]), w=pk(WHO); return {v:Q(n),story:w+' adds up a burn chart at '+AT()+' in nines: '+n+' parts in a hundred of the skin.'}; });
