/* 15·bio3 How Do You Read a Total From a Curve? (animals, rung 15). Techniques: pickup, dye-curve, sugar-area, coping, breath-marker,
   clotting-curve, clot-trace, stream. Numbers only from the page: 250 mL of oxygen a minute, 200 and 150 mL a litre, pickup 50, 5 L a minute;
   5 mg of dye over an area of 60 mg·s/L, 1/12 L a second; sugar areas 780 and 1506 mmol·min/L over 120 minutes, fasting 5.0 and 7.4, rises
   180 and 618; the healthy product 2000 (sensitivity 10 with 200, 4 with 500, 4 with 250 giving 1000); hydrogen 8 at the start and 45 at the
   top, a rise of 20 parts per million or more; thrombin readings 2 minutes apart adding to 735, 1470 nM·min; a stream 0.5 m deep, air share
   0.1, resting level 9.0, a night fall of 0.3 with an air term of 0.2 giving breathing 0.5, production 16.0 and breathing 12.0 mg/L a day,
   8 and 6 g a square metre. Other contents, doses, areas, depths and readings are made-up cases.
   No link: the clot-trace technique reads four features off one trace (a time, a slope as the instrument's angle, a width, a narrowing),
   each pointing to a part of clotting, not an amount worked from another; the mixing test is a yes or no. */
//@nl
const W_r15bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sugar-area: the rise area, the sugar area less the fasting level times the time */
const RC_r15bio3=[{f:Q(5),T:120},{f:Q(11,2),T:120},{f:Q(6),T:120},{f:Q(9,2),T:120},{f:Q(5),T:90},{f:Q(6),T:60},{f:Q(37,5),T:120},{f:Q(5),T:60},{f:Q(4),T:30},{f:Q(5),T:30},{f:Q(9,2),T:60}];
const R_r15bio3=(x,p)=>{ if(!x||!qpos(x)) return null; for(let i=0;i<RC_r15bio3.length;i++){ const c=RC_r15bio3[(i+p.r)%RC_r15bio3.length]; if(qlt(qm(c.f,Q(c.T)),x)) return c; } return null; };
nl('15·bio3.rise',{cite:'the sugar-area technique',mk:()=>({r:rint(0,10)}),
  say:(p,x,nm)=>{ const c=R_r15bio3(x,p)||RC_r15bio3[p.r]; return 'a blood-sugar curve after a test drink has a sugar area of '+nm+' mmol·min/L over '+c.T+' minutes, and the fasting level was '+qs(c.f)+' mmol/L; give the rise area the drink caused, in mmol·min/L'; },
  f:(x,p)=>{ const c=R_r15bio3(x,p); return c?qsub(x,qm(c.f,Q(c.T))):null; },
  w:(x,p)=>{ const c=R_r15bio3(x,p); return c?W_r15bio3(qsub(x,qm(c.f,Q(c.T))),[['the whole sugar area is taken as the drink’s effect',x],['the fasting level alone is taken off, not times the time',qsub(x,c.f)],['the area is divided by the time, the average level',qd(x,Q(c.T))],['the fasting level times the time is added',qa(x,qm(c.f,Q(c.T)))]]):[]; },
  ln:(x,p,r)=>{ const c=R_r15bio3(x,p); return qs(x)+' − '+qs(c.f)+' × '+c.T+' = '+r; }});
/* sugar-area: the average level over the test, the area over the time */
nl('15·bio3.avg',{cite:'the sugar-area technique',mk:()=>({T:pick([120,60,90,30])}),
  say:(p,x,nm)=>'a blood-sugar curve has an area of '+nm+' mmol·min/L over '+p.T+' minutes; give the average sugar level over that time, in mmol/L',
  f:(x,p)=>qpos(x)&&qlt(Q(p.T),x)?qd(x,Q(p.T)):null,
  w:(x,p)=>W_r15bio3(qd(x,Q(p.T)),[['the area is multiplied by the time',qm(x,Q(p.T))],['the time is taken in hours, not minutes',qd(x,Q(p.T/30))],['the area is halved, as if it were a triangle',qd(x,Q(2*p.T))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' = '+r});
/* coping: the secretion the healthy curve asks for at a sensitivity, 2000 over the sensitivity */
nl('15·bio3.cope',{cite:'the coping technique',mk:()=>({k:pick([2000,1000,1200,2400])}),
  say:(p,x,nm)=>'on the healthy curve insulin secretion times insulin sensitivity is '+p.k.toLocaleString('en-US')+'; a person’s sensitivity reads '+nm+'; give the secretion that would keep them on the curve',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(p.k))?qd(Q(p.k),x):null,
  w:(x,p)=>W_r15bio3(qd(Q(p.k),x),[['the product is multiplied by the sensitivity',qm(Q(p.k),x)],['the sensitivity is taken off the product',qsub(Q(p.k),x)],['the curve is read as halving, so half the product over the sensitivity',qd(Q(p.k/2),x)]]),
  ln:(x,p,r)=>p.k+' ÷ '+qs(x)+' = '+r});
/* coping: how far a person falls below the curve, the product as a share of the healthy one */
const SC_r15bio3=[[4,2000],[10,2000],[5,2000],[8,2000],[4,1000],[10,1000],[2,200],[5,100],[10,100],[4,120],[3,60],[6,240],[2,40]];
const SS_r15bio3=(x,p)=>{ if(!x||!qpos(x)) return null; for(let i=0;i<SC_r15bio3.length;i++){ const [s,k]=SC_r15bio3[(i+p.r)%SC_r15bio3.length], v=qd(qm(x,Q(s)),Q(k)); if(v.q<=12&&qlt(v,Q(3))&&!qe(v,Q(1))) return {s,k}; } return null; };
nl('15·bio3.short',{cite:'the coping technique',mk:()=>({r:rint(0,12)}),
  say:(p,x,nm)=>{ const c=SS_r15bio3(x,p)||{s:SC_r15bio3[p.r][0],k:SC_r15bio3[p.r][1]}; return 'a person’s insulin sensitivity reads '+c.s+' and their secretion '+nm+'; on the healthy curve secretion times sensitivity is '+c.k.toLocaleString('en-US')+'; give their product as a share of the healthy one'; },
  f:(x,p)=>{ const c=SS_r15bio3(x,p); return c?qd(qm(x,Q(c.s)),Q(c.k)):null; },
  w:(x,p)=>{ const c=SS_r15bio3(x,p); return c?W_r15bio3(qd(qm(x,Q(c.s)),Q(c.k)),[['the secretion alone is set against the healthy product',qd(x,Q(c.k))],['the share is turned over',qd(Q(c.k),qm(x,Q(c.s)))],['the sensitivity divides instead of multiplying',qd(x,Q(c.s*c.k))],['the shortfall is given, not the share',qsub(Q(1),qd(qm(x,Q(c.s)),Q(c.k)))]]):[]; },
  ln:(x,p,r)=>{ const c=SS_r15bio3(x,p); return qs(x)+' × '+c.s+' ÷ '+c.k+' = '+r; }});
/* breath-marker: the rise over the starting level, in parts per million */
nl('15·bio3.breath',{cite:'the breath-marker technique',mk:()=>({s:pick([8,5,12,3,10,15,6])}),
  say:(p,x,nm)=>'a breath test for unabsorbed sugar starts at '+p.s+' parts per million of hydrogen and reaches '+nm+' at its highest; give the rise over the starting level, in parts per million, which counts as unabsorbed sugar at 20 or more',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=200?Q(n-p.s):null; },
  w:(x,p)=>W_r15bio3(Q(x.p-p.s),[['the highest reading is read without the starting level',x],['the starting level is added',Q(x.p+p.s)],['the line of 20 is taken off instead of the start',x.p-20]]),
  ln:(x,p,r)=>qs(x)+' − '+p.s+' = '+r});
/* clotting-curve: all the thrombin made, the area by strips topped with midpoint readings */
nl('15·bio3.thromb',{cite:'the clotting-curve technique',mk:()=>({h:pick([Q(2),Q(1),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a thrombin curve is read at the middles of strips '+qs(p.h)+' minute'+(qlt(Q(1),p.h)?'s':'')+' wide, and the readings add to '+nm+' nM; give the area under it, all the thrombin made, in nM·min',
  f:(x,p)=>qpos(x)?qm(x,p.h):null,
  w:(x,p)=>W_r15bio3(qm(x,p.h),[['the strip width is left out',x],['the sum is divided by the width',qd(x,p.h)],['the sum is halved as if the strips were triangles',qd(qm(x,p.h),Q(2))]]),
  ln:(x,p,r)=>qs(p.h)+' × '+qs(x)+' = '+r});
/* stream: the night's breathing, the fall of oxygen plus the air term, share k of the gap below the resting level */
nl('15·bio3.night',{cite:'the stream technique',mk:()=>pick([{k:Q(1,10),g:2},{k:Q(1,10),g:1},{k:Q(1,5),g:1},{k:Q(1,10),g:3},{k:Q(1,4),g:2},{k:Q(1,5),g:2}]),
  say:(p,x,nm)=>'at night a stream’s oxygen falls '+nm+' mg/L an hour while it sits '+p.g+' mg/L below its resting level, and the air gives back '+qs(p.k)+' of that gap each hour; give the stream’s breathing, in mg/L an hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qa(x,qm(p.k,Q(p.g))):null,
  w:(x,p)=>W_r15bio3(qa(x,qm(p.k,Q(p.g))),[['the air term is left out, so the fall is taken as the breathing',x],['the air term is taken off, as if the air took oxygen away',qsub(x,qm(p.k,Q(p.g)))],['the whole gap is taken as the air term',qa(x,Q(p.g))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.k)+' × '+p.g+' = '+r});
sd('15·bio3.counts','15·bio3','areas, readings and falls',()=>pick([pick([780,1506,1200,900,960]),pick([200,250,500,100,400]),pick([45,30,40,28,50]),pick([735,300,120,60]),pick([Q(3,10),Q(1,2),Q(2,5),1])]));
//@st
const SI_r15bio3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15bio3=v=>nice(v)&&SI_r15bio3(v);
const V_r15bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15bio3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millilitres of oxygen a minute']='millilitre of oxygen a minute';
/* pickup: oxygen taken up each minute to the blood flow, over the pickup of each litre (artery less vein) */
T('15·bio3.fick','15·bio3','millilitres of oxygen a minute','litres a minute','the pickup technique',
  q=>{ const c=pk([[200,150],[200,160],[190,140],[200,140],[180,150],[200,175],[195,155]].filter(([a,b])=>OK_r15bio3(qd(q.v,Q(a-b)))&&qf(q.v)<=3000)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the oxygen a body takes in each minute, all of it carried off by the blood through the lungs; each litre of blood leaves the lungs with '+p.a+' mL of oxygen and came back with '+p.b+' mL: find the blood flow, in litres a minute',
  (p,x)=>qd(x,Q(p.a-p.b)),
  (p,x)=>V_r15bio3(qd(x,Q(p.a-p.b)),[[qd(x,Q(p.a)),'the oxygen leaving the lungs is used, not the pickup'],[qd(x,Q(p.b)),'the oxygen coming back is used, not the pickup'],[qd(x,Q(p.a+p.b)),'the two contents are added, not taken apart'],[qm(x,Q(p.a-p.b)),'the uptake is multiplied by the pickup']]));
/* dye-curve: a dose of marker to the flow, the dose over the area under its first pass */
T('15·bio3.dye','15·bio3','milligrams','litres a second','the dye-curve technique',
  q=>{ const A=pk([60,40,50,30,80,100,120,20].filter(A=>OK_r15bio3(qd(q.v,Q(A)))&&qf(q.v)<=100)); return A?{A}:null; },
  p=>'that is a dose of dye put once into a vein, and the area under its concentration curve at an artery, on its first pass, is '+p.A+' mg·s/L: find the blood flow, in litres a second',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r15bio3(qd(x,Q(p.A)),[[qm(x,Q(p.A)),'the dose is multiplied by the area'],[qd(x,Q(2*p.A)),'the second rise of dye coming back is kept, doubling the area'],[qd(Q(p.A),x),'the area is divided by the dose']]));
/* stream: a day's production in mg/L to grams of oxygen a square metre, times the depth */
T('15·bio3.depth','15·bio3','milligrams a litre','grams a square metre','the stream technique',
  q=>{ const d=pk([Q(1,2),Q(1,4),Q(3,4),Q(1),Q(2),Q(3,2),Q(2,5)].filter(d=>OK_r15bio3(qm(q.v,d))&&qf(q.v)<=200)); return d?{d}:null; },
  p=>'that is the oxygen a stream makes in a day, the area under its daylight production rate, and the stream is '+qs(p.d)+' m deep; a milligram a litre is a gram a cubic metre: find the oxygen made under each square metre, in grams a square metre',
  (p,x)=>qm(x,p.d),
  (p,x)=>V_r15bio3(qm(x,p.d),[[qd(x,p.d),'the amount is divided by the depth'],[x,'the depth is left out'],[qm(x,qm(p.d,Q(1000))),'litres are taken for cubic metres']]));
/* stream: the oxygen made under each square metre to the oxygen a whole reach makes, times its area */
T('15·bio3.reach','15·bio3','grams a square metre','grams','the stream technique',
  q=>{ const A=pk([10,20,50,100,200,40,25].filter(A=>OK_r15bio3(qm(q.v,Q(A)))&&qf(q.v)<=100)); return A?{A}:null; },
  p=>'that is the oxygen a stream makes in a day under each square metre of its bed, and the reach studied covers '+p.A+' square metres: find the oxygen the whole reach makes in a day, in grams',
  (p,x)=>qm(x,Q(p.A)),
  (p,x)=>V_r15bio3(qm(x,Q(p.A)),[[qd(x,Q(p.A)),'the amount is divided by the area'],[qm(x,Q(2*p.A)),'the day and the night are counted as two days'],[qa(x,Q(p.A)),'the area is added']]));
//@src
S('15·bio3.s_mouth','15·bio3','millilitres of oxygen a minute','oxygen taken in at rest',()=>{ const n=pk([250,200,300,240,350]), w=pk(WHO); return {v:Q(n),story:w+' breathes through a mouthpiece that measures oxygen at '+AT()+': '+n+' millilitres of oxygen taken in a minute.'}; });
S('15·bio3.s_dye','15·bio3','milligrams','a dose of green dye',()=>{ const n=pk([5,4,6,10,3]), w=pk(WHO); return {v:Q(n),story:w+' draws up a dose of green dye for a flow test at '+AT()+': '+n+' milligrams.'}; });
S('15·bio3.s_stream','15·bio3','milligrams a litre','a stream’s day of oxygen',()=>{ const n=pk([16,12,20,10,8]), w=pk(WHO); return {v:Q(n),story:w+' sums a stream’s daylight oxygen production from a sensor at '+AT()+': '+n+' milligrams a litre over the day.'}; });
