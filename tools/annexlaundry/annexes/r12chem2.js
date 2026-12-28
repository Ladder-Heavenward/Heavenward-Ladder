/* 12·chem2 How Strong Must a Brine or Syrup Be? (chemistry, rung 12). Techniques: equilibrium, acid-share, set-point, bath,
   boil-to-chill, straight-to-vapour. Numbers only from the page: a 2% brine, s = 0.02 (pool + s); curing salt 6.25% nitrite, dosed
   120 ppm of the pool; vinegar 5% acid, cucumber about 96% water, 1 kg of liquid; jam at about 65% (two thirds) dissolved solids,
   setting about 4 degrees above water's boiling point (95 °C on a mountain, 99 °C); dye 2% on the cloth, bath ratio 10 or 5, salt
   60 g a litre of bath, a padded cloth carrying 0.7 kg of liquid a kilogram; lettuce 4.0 J a gram a degree, 2,450 J a gram boiled off;
   melting 334 J and boiling 2,500 J a gram near 0 °C. Other shares, doses and drops are made-up cases, said as such (the page's 23 degree
   drop gives no exact case). All techniques linked. */
//@nl
const W3_r12chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bath: a padded cloth carrying w kg of liquid a kilogram needs liquid of 2% ÷ w to leave 2% dye on it */
nl('12·chem2.pad',{cite:'the bath technique',mk:()=>({}),
  say:(p,x,nm)=>'each kilogram of cloth leaves the squeeze rollers carrying '+nm+' kg of dye liquid; to leave 2% dye on the weight of the cloth, give the dye’s share of the liquid in the trough, in percent',
  f:x=>qpos(x)&&qlt(x,Q(3))?qd(Q(2),x):null,
  w:x=>W3_r12chem2(qd(Q(2),x),[['the share is multiplied by the liquid carried',qm(Q(2),x)],['the trough is made at the share wanted on the cloth',Q(2)],['the cloth’s own weight is added to the liquid',qd(Q(2),qa(Q(1),x))]]),
  ln:(x,p,r)=>'trough share = 2% ÷ '+qs(x)+' = '+r+'%'});
/* set-point: jam sets about 4 degrees above water's boiling point that day */
nl('12·chem2.setpt',{cite:'the set-point technique',mk:()=>({}),
  say:(p,x,nm)=>'where a cook lives water boils at '+nm+' °C; jam at two thirds sugar boils about 4 degrees above water that day; give the set mark on the thermometer, in °C',
  f:x=>{ const n=wh(x); return n&&n>=85&&n<=100?Q(n+4):null; },
  w:x=>{ const n=wh(x); return W3_r12chem2(Q(n+4),[['the sea-level mark is used everywhere',Q(104)],['the rise is taken off',Q(n-4)],['the four-fifths sugar rise is used',Q(n+12)]]); },
  ln:(x,p,r)=>'set mark = '+qs(x)+' + 4 = '+r});
/* equilibrium: a curing salt 6.25% nitrite is weighed out as the nitrite over 1/16 */
nl('12·chem2.cure',{cite:'the equilibrium technique',mk:()=>({}),
  say:(p,x,nm)=>'a brine needs '+nm+' grams of nitrite; the curing salt is plain salt with 6.25% nitrite in it, a sixteenth; give the grams of curing salt to weigh out',
  f:x=>qpos(x)&&qlt(x,Q(40))?qm(x,Q(16)):null,
  w:x=>W3_r12chem2(qm(x,Q(16)),[['the nitrite is multiplied by its share, not divided',qd(x,Q(16))],['the curing salt is taken as all nitrite',x],['6.25 is used as a whole number',qm(x,Q(25,4))]]),
  ln:(x,p,r)=>'curing salt = '+qs(x)+' ÷ 0.0625 = '+r});
sd('12·chem2.counts','12·chem2','liquid carried, boiling points and nitrite in grams',()=>pick([pick([Q(7,10),Q(1,2),Q(4,5),Q(1)]),pick([90,95,96,98,100]),pick([Q(3,5),Q(1,2),Q(3,4),Q(6,5)])]));
//@st
const V3_r12chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* equilibrium: meat and water in grams to the salt for an even brine of share c, s = c (pool + s), s = pool × c ÷ (1 − c) */
T('12·chem2.brine','12·chem2','grams','grams','the equilibrium technique',
  (q,c)=>{ const k=pk([Q(1,50),Q(1,25),Q(1,20),Q(1,10)].filter(k=>qf(q.v)<=20000&&nice(qd(qm(q.v,k),qa(Q(1),qn(k)))))); return k?{k}:null; },
  p=>'that is the meat and water together in a brining tub; the salt is to end at '+qs(qm(p.k,Q(100)))+'% of everything in the tub once it has spread, the salt itself included: find the salt in grams',
  (p,x)=>qd(qm(x,p.k),qa(Q(1),qn(p.k))),
  (p,x)=>V3_r12chem2(qd(qm(x,p.k),qa(Q(1),qn(p.k))),[[qm(x,p.k),'the salt is left out of the pool it is a share of'],[qd(qm(x,p.k),qa(Q(1),p.k)),'the share is set over the pool plus the share'],[qm(x,qm(p.k,Q(100))),'the percent is used as a whole number']]));
/* equilibrium: the pool in grams to the curing salt for a dose in parts per million, pool × ppm ÷ a million ÷ 0.0625 */
T('12·chem2.dose','12·chem2','grams','grams','the equilibrium technique',
  (q,c)=>{ const d=pk([120,150,100].filter(d=>qf(q.v)<=40000&&nice(qm(q.v,Q(16*d,1000000))))); return d?{d}:null; },
  p=>'that is the meat and water in a curing tub; the nitrite is dosed at '+p.d+' parts in a million of it, and the curing salt is plain salt with 6.25% nitrite: find the curing salt to weigh out, in grams',
  (p,x)=>qm(x,Q(16*p.d,1000000)),
  (p,x)=>V3_r12chem2(qm(x,Q(16*p.d,1000000)),[[qm(x,Q(p.d,1000000)),'the nitrite is given, not the curing salt'],[qm(x,Q(p.d,16000000)),'the nitrite is multiplied by its share in the salt'],[qm(x,Q(16*p.d,10000)),'parts in a million are read as percent']]));
/* acid-share: grams of acid in a jar to its share of the liquid plus the cucumber's water, 96% of the cucumber */
T('12·chem2.acid','12·chem2','grams','percent','the acid-share technique',
  (q,c)=>{ const m=pk([500,625,1000,1250,1875,2000,2500].filter(k=>{ const P=1000+k*24/25; return qf(q.v)<=150&&nice(qd(qm(q.v,Q(100)),Q(P))); })); return m?{c:m,P:1000+m*24/25}:null; },
  p=>'that is the acid in a jar packed with '+p.c.toLocaleString('en-US')+' g of cucumber, about 96% water, under 1,000 g of vinegar and water; over a few days the acid spreads into the cucumber’s water too: find the share it settles at, in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.P)),
  (p,x)=>V3_r12chem2(qd(qm(x,Q(100)),Q(p.P)),[[qd(qm(x,Q(100)),Q(1000)),'the acid is set over the liquid alone'],[qd(qm(x,Q(100)),Q(1000+p.c)),'the whole cucumber is counted, not only its water'],[qd(x,Q(p.P)),'the share is not turned into percent']]));
/* set-point: dissolved solids, which stay, to the jam's mass at its set share, solids ÷ share */
T('12·chem2.jam','12·chem2','grams','grams','the set-point technique',
  (q,c)=>{ const k=pk([[Q(2,3),'two thirds'],[Q(13,20),'65%']].filter(k=>qf(q.v)<=5000&&nice(qd(q.v,k[0])))); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the dissolved solids in a pan of fruit and sugar, which stay as the water boils off; jam sets when they are '+p.t+' of it: find the mass the batch must boil down to, in grams',
  (p,x)=>qd(x,p.k),
  (p,x)=>V3_r12chem2(qd(x,p.k),[[qm(x,p.k),'the solids are multiplied by the share'],[qd(x,qa(Q(1),qn(p.k))),'the water’s share is used, not the solids’'],[qm(x,qa(Q(1),p.k)),'the share is added on top of the solids']]));
/* bath: kilograms of cloth to grams of dye counted on the cloth */
T('12·chem2.dye','12·chem2','kilograms','grams','the bath technique',
  (q,c)=>{ const k=pk([2,1,3].filter(k=>qf(q.v)<=50&&nice(qm(q.v,Q(10*k))))); return k?{k}:null; },
  p=>'that is the cotton cloth going into a dye bath; the recipe asks for '+p.k+'% dye on the weight of the cloth: find the dye in grams',
  (p,x)=>qm(x,Q(10*p.k)),
  (p,x)=>V3_r12chem2(qm(x,Q(10*p.k)),[[qm(x,Q(100*p.k)),'the dye is counted on a bath ten times the cloth'],[qm(x,Q(p.k,100)),'the kilograms are not turned into grams'],[qm(x,Q(p.k)),'the percent is read as grams a kilogram']]));
/* bath: kilograms of cloth to litres of bath, by the bath ratio */
T('12·chem2.bath','12·chem2','kilograms','litres','the bath technique',
  q=>{ const r=pk([10,5,8].filter(r=>qf(q.v)<=100&&nice(qm(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the cloth to be dyed at a bath ratio of '+p.r+' to one, the bath’s weight over the cloth’s, a kilogram of bath taken as a litre: find the bath in litres',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V3_r12chem2(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the ratio is turned over'],[qm(x,Q(p.r+1)),'the cloth is counted in the bath'],[Q(p.r),'the ratio is taken as the litres']]));
/* bath: litres of bath to grams of salt, 60 g in each litre, counted on the bath */
T('12·chem2.salt','12·chem2','litres','grams','the bath technique',
  q=>qf(q.v)<=500&&nice(qm(q.v,Q(60)))?{}:null,
  ()=>'that is the bath in a dyeing tub; the recipe puts 60 g of salt in each litre of bath to push the dye onto the cotton: find the salt in grams',
  (p,x)=>qm(x,Q(60)),
  (p,x)=>V3_r12chem2(qm(x,Q(60)),[[qm(x,Q(6)),'the salt is counted on the cloth, a tenth of the bath'],[Q(60),'one litre’s salt is given for the whole bath'],[qd(x,Q(60)),'the litres are divided by the grams a litre']]));
/* boil-to-chill: grams of food to grams of water boiled off, mass × 4.0 × drop ÷ 2,450 */
T('12·chem2.chill','12·chem2','grams','grams','the boil-to-chill technique',
  (q,c)=>{ const d=pk([[Q(49,2),'26.5 °C to 2 °C'],[Q(49,4),'14.25 °C to 2 °C']].filter(d=>qf(q.v)<=20000&&nice(qm(q.v,qd(qm(Q(4),d[0]),Q(2450)))))); return d?{d:d[0],t:d[1]}:null; },
  p=>'that is the lettuce in a vacuum cooler, cooled from '+p.t+' by boiling its own water; it takes about 4.0 J a gram for each degree, and each gram of water boiled off takes about 2,450 J: find the water lost in grams',
  (p,x)=>qm(x,qd(qm(Q(4),p.d),Q(2450))),
  (p,x)=>V3_r12chem2(qm(x,qd(qm(Q(4),p.d),Q(2450))),[[qm(x,qd(p.d,Q(2450))),'the specific heat is left out'],[qm(x,qd(qm(Q(4),p.d),Q(2260))),'the heat to boil water at 100 °C is used'],[qm(x,qd(Q(4),Q(2450))),'the drop in temperature is left out'],[qm(x,qd(qm(Q(4),p.d),Q(334))),'the melting heat is used, not the boiling heat']]));
/* straight-to-vapour: grams of water in frozen food to joules, melting and boiling heats together, 334 + 2,500 a gram */
T('12·chem2.vapour','12·chem2','grams','joules','the straight-to-vapour technique',
  q=>qf(q.v)<=1000&&nice(qm(q.v,Q(2834)))?{}:null,
  ()=>'that is the water frozen in a tray of coffee grains in a freeze-dryer, which leaves as vapour without melting; each gram takes the melting heat, 334 J, and the boiling heat near 0 °C, 2,500 J, together: find the heat in joules',
  (p,x)=>qm(x,Q(2834)),
  (p,x)=>V3_r12chem2(qm(x,Q(2834)),[[qm(x,Q(2500)),'the melting heat is left out'],[qm(x,Q(2260)),'the boiling heat at 100 °C is used alone'],[qm(x,Q(334)),'only the melting heat is counted']]));
//@src
S('12·chem2.s_tub','12·chem2','grams','meat in a brining tub',()=>{ const n=pk([2400,2450,3600,3800,4800,4900,5000,9800]), w=pk(WHO); return {v:Q(n),story:w+' puts meat and water in a brining tub at '+AT()+': '+n.toLocaleString('en-US')+' grams together.'}; });
S('12·chem2.s_cloth','12·chem2','kilograms','cloth to dye',()=>{ const n=pk([2,5,10,20,25]), w=pk(WHO); return {v:Q(n),story:w+' weighs cotton cloth for dyeing at '+AT()+': '+n+' kg.'}; });
S('12·chem2.s_jar','12·chem2','grams','acid for a pickle jar',()=>{ const n=pk([16,22,24,28,32,33,42,44,48,56]), w=pk(WHO); return {v:Q(n),story:w+' makes up the vinegar and water for a jar of pickles at '+AT()+': it holds '+n+' grams of acid.'}; });
S('12·chem2.s_lettuce','12·chem2','grams','lettuce to chill',()=>{ const n=pk([500,1000,2000,2500,5000]), w=pk(WHO); return {v:Q(n),story:w+' loads lettuce into a vacuum cooler at '+AT()+': '+n.toLocaleString('en-US')+' grams.'}; });
