/* 9·chme How Are Juice and Coffee Concentrated and Dried? (chemical engineering). Techniques: juice-line, concentrate,
   freezing-out, roasting, battery, drying. Numbers only from the page: juice at 12 sugar degrees (grams of dissolved solids in
   100 g), 1000 kg of fruit giving 480 kg of juice; concentrate at 65 degrees, the solids over the share wanted, steam roughly the
   water off over the effects (four); freezing out to 45 degrees, 334 kJ a kg to freeze against 2260 to boil; green beans losing 17%
   in the roast; a battery yield of 45% against a home brew's 20%, brew at 20% solids, strengthened to 50%; powder at 3% water.
   Other strengths, effects and powders are said as cases.
   All techniques linked. */
//@nl
const W3_r09chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r09chme=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
/* concentrate: kilograms of juice that one kilogram of concentrate makes again, its degrees over the juice's */
nl('9·chme.back',{cite:'the concentrate technique',mk:()=>({d:pick([10,12,15])}),
  say:(p,x,nm)=>'a juice concentrate stands at '+nm+' sugar degrees and the juice it came from at '+p.d+'; give the kilograms of juice one kilogram of concentrate makes again with water added back',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.d),x)||qlt(Q(100),x)) return null; const r=qd(x,Q(p.d)); return OK_r09chme(r)?r:null; },
  w:(x,p)=>W3_r09chme(qd(x,Q(p.d)),[['the ratio is turned upside down',qd(Q(p.d),x)],['the water to add is given, not the juice it makes',qsub(qd(x,Q(p.d)),Q(1))],['the degrees are taken off, not divided',qsub(x,Q(p.d))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* freezing-out: the ice taken out is the juice less the solids over the share wanted, here 45 sugar degrees */
nl('9·chme.ice',{cite:'the freezing-out technique',mk:()=>({d:pick([9,10,15,5])}),
  say:(p,x,nm)=>'a batch of '+nm+' kg of juice at '+p.d+' sugar degrees is frozen out to 45, near the most a wash column can drain; give the ice taken out, in kilograms',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(45-p.d,45)); return OK_r09chme(r)?r:null; },
  w:(x,p)=>W3_r09chme(qm(x,Q(45-p.d,45)),[['the strong juice left is given, not the ice',qm(x,Q(p.d,45))],['the gap in degrees is taken as a share of the juice',qm(x,Q(45-p.d,100))],['all the water in the juice is taken as ice',qm(x,Q(100-p.d,100))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' × '+p.d+' ÷ 45 = '+r});
sd('9·chme.counts','9·chme','sugar degrees and kilograms of water',()=>pick([pick([45,50,60,65,48,36,30]),pick([30,45,60,90,180,360])]));
//@st
['kilograms','kilojoules of heat'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
const V3_r09chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* juice-line: kilograms of juice to kilograms of dissolved solids, the degrees as a percent */
T('9·chme.solids','9·chme','kilograms','kilograms','the juice-line technique',
  q=>{ const d=pk([10,12,15,8].filter(d=>{ const v=qm(q.v,Q(d,100)); return nice(v)&&qf(v)>=1&&qf(q.v)<=60000; })); return d?{d}:null; },
  p=>'that is a batch of pressed and screened juice reading '+p.d+' sugar degrees, the grams of dissolved solids in each 100 g of juice: find the dissolved solids, in kilograms',
  (p,x)=>qm(x,Q(p.d,100)),
  (p,x)=>V3_r09chme(qm(x,Q(p.d,100)),[[qm(x,Q(100-p.d,100)),'the water is given, not the solids'],[qd(qm(x,Q(100)),Q(p.d)),'the juice is divided by the share'],[qm(x,Q(p.d,10)),'the degrees are taken out of ten']]));
/* concentrate: kilograms of solids over the share wanted is the concentrate (or brew) made */
T('9·chme.conc','9·chme','kilograms','kilograms','the concentrate technique',
  q=>{ const c=pk([[65,'a juice concentrate'],[45,'a juice frozen out'],[50,'a coffee brew strengthened'],[20,'a coffee brew']].filter(c=>{ const v=qd(qm(q.v,Q(100)),Q(c[0])); return nice(v)&&qf(v)<=60000; })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the dissolved solids kept while water is taken out, to make '+p.t+' at '+p.s+'% solids: find the mass made, in kilograms',
  (p,x)=>qd(qm(x,Q(100)),Q(p.s)),
  (p,x)=>V3_r09chme(qd(qm(x,Q(100)),Q(p.s)),[[qm(x,Q(p.s,100)),'the solids are multiplied by the share'],[qd(qm(x,Q(100)),Q(100-p.s)),'the water’s share is used'],[qa(x,Q(p.s)),'the share is added on']]));
/* concentrate: kilograms of juice to the water taken out, the juice less the solids over the share wanted */
T('9·chme.water','9·chme','kilograms','kilograms','the concentrate technique',
  q=>{ const c=pk([[10,50],[12,48],[10,40],[15,45],[12,60],[10,60]].filter(([d,D])=>{ const v=qm(q.v,Q(D-d,D)); return nice(v)&&qf(q.v)<=60000; })); return c?{d:c[0],D:c[1]}:null; },
  p=>'that is a juice at '+p.d+' sugar degrees, concentrated to '+p.D+' with its dissolved solids kept: find the water taken out, in kilograms',
  (p,x)=>qm(x,Q(p.D-p.d,p.D)),
  (p,x)=>V3_r09chme(qm(x,Q(p.D-p.d,p.D)),[[qm(x,Q(p.d,p.D)),'the concentrate made is given, not the water'],[qm(x,Q(p.D-p.d,100)),'the gap in degrees is taken as a share of the juice'],[qm(x,Q(100-p.d,100)),'all the water in the juice is taken out']]));
/* concentrate: water boiled off to steam, roughly the water over the number of effects */
T('9·chme.steam','9·chme','kilograms','kilograms','the concentrate technique',
  q=>{ const e=pk([2,3,4,5,6].filter(e=>nice(qd(q.v,Q(e)))&&qf(q.v)<=60000)); return e?{e}:null; },
  p=>'that is the water boiled off a juice in an evaporator of '+p.e+' effects in a row, each at a lower pressure, each effect’s vapour boiling the next: find the steam it takes, roughly, in kilograms',
  (p,x)=>qd(x,Q(p.e)),
  (p,x)=>V3_r09chme(qd(x,Q(p.e)),[[x,'one kilogram of steam is taken for each kilogram boiled off, as in one effect'],[qm(x,Q(p.e)),'the effects multiply the steam'],[qd(x,Q(p.e+1)),'one effect too many is counted']]));
/* freezing-out: kilograms of water taken out to the heat, 334 kJ a kg frozen or 2260 boiled */
T('9·chme.freeze','9·chme','kilograms','kilojoules of heat','the freezing-out technique',
  q=>{ const c=pk([['frozen out as ice',334,2260],['boiled off in one stage',2260,334]].filter(c=>{ const v=qm(q.v,Q(c[1])); return nice(v)&&qf(v)<=99999; })); return c?{t:c[0],k:c[1],o:c[2]}:null; },
  p=>'that is the water to be '+p.t+' from a juice; freezing takes 334 kJ a kg and boiling 2260: find the heat to move, in kilojoules',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r09chme(qm(x,Q(p.k)),[[qm(x,Q(p.o)),'the other change’s heat is used'],[qd(x,Q(p.k)),'the kilograms are divided by the heat a kilogram'],[qa(x,Q(p.k)),'the heat a kilogram is added on']]));
/* roasting: kilograms of green beans to roasted beans, losing 17% as water and gas */
T('9·chme.roast','9·chme','kilograms','kilograms','the roasting technique',
  q=>{ const v=qm(q.v,Q(83,100)); return nice(v)&&qf(q.v)>=10&&qf(q.v)<=60000?{}:null; },
  ()=>'that is a batch of green coffee beans roasted in a turning drum to a medium roast, losing 17% of their mass as water and gases: find the roasted beans, in kilograms',
  (p,x)=>qm(x,Q(83,100)),
  (p,x)=>V3_r09chme(qm(x,Q(83,100)),[[qm(x,Q(17,100)),'the loss is given, not what is left'],[qm(x,Q(117,100)),'the loss is added on'],[qd(qm(x,Q(100)),Q(83)),'the beans are divided by the share left']]));
/* battery: kilograms of roasted coffee to kilograms of brew, the yield over the brew's strength */
T('9·chme.brew','9·chme','kilograms','kilograms','the battery technique',
  q=>{ const c=pk([[45,20],[40,20],[45,25],[48,24]].filter(([y,s])=>{ const v=qm(q.v,Q(y,s)); return nice(v)&&qf(v)<=60000; })); return c?{y:c[0],s:c[1]}:null; },
  p=>'that is roasted ground coffee brewed in a battery of columns with hot water under pressure, giving a yield of '+p.y+'% of its mass as dissolved solids, and the brew leaves at '+p.s+'% solids: find the brew, in kilograms',
  (p,x)=>qm(x,Q(p.y,p.s)),
  (p,x)=>V3_r09chme(qm(x,Q(p.y,p.s)),[[qm(x,Q(p.y,100)),'the dissolved solids are given, not the brew'],[qm(x,Q(20,p.s)),'a home brew’s yield of 20% is used'],[qm(x,Q(p.y*p.s,10000)),'the yield and the strength are multiplied']]));
/* drying: kilograms of dissolved solids to kilograms of powder holding a few percent of water */
T('9·chme.powder','9·chme','kilograms','kilograms','the drying technique',
  q=>{ const w=pk([3,4,5,2].filter(w=>{ const v=qd(qm(q.v,Q(100)),Q(100-w)); return nice(v)&&qf(v)<=60000; })); return w?{w}:null; },
  p=>'that is the dissolved solids in a coffee brew dried by a hot spray to a powder holding '+p.w+'% water: find the powder, in kilograms',
  (p,x)=>qd(qm(x,Q(100)),Q(100-p.w)),
  (p,x)=>V3_r09chme(qd(qm(x,Q(100)),Q(100-p.w)),[[qm(x,Q(100-p.w,100)),'the solids are multiplied by the share, not divided'],[qa(x,Q(p.w)),'the percent is added as kilograms'],[qd(qm(x,Q(100)),Q(p.w)),'the solids are divided by the water’s share']]));
//@src
S('9·chme.s_juice','9·chme','kilograms','pressed juice',()=>{ const n=pk([100,480,500,1000,2000,4800]), w=pk(WHO); return {v:Q(n),story:w+' weighs the screened juice from a pressing at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('9·chme.s_beans','9·chme','kilograms','green coffee beans',()=>{ const n=pk([100,200,240,300,500]), w=pk(WHO); return {v:Q(n),story:w+' loads green coffee beans into a roasting drum at '+AT()+': '+n+' kilograms.'}; });
