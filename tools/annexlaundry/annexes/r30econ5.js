/* 30·econ5 How Should Chances Be Weighed Before You Choose? (economics, rung 30). Techniques: test-pricing, spread-worth,
   mend-later, rule-risk, whole-range, beyond-use.
   Numbers only from the page: a launch gains −1000 or +1000, equally likely, so knowing first is worth 0.5 × 1000; the share
   who buy is 0.2 or 0.4, and each taster who likes the jam doubles the odds for 0.4 (one taster: 2/3); 40, 100 or 180 shoppers
   with chances 0.3, 0.4, 0.3, sales capped at 100 average 82; flour 1 coin a kilo ahead, 2.5 rush-bought, 0.3 sold back;
   a bad batch faulty 6 in 10, a good one 1 in 10; a range forecast even from 0 to 10 mm.
   No link: beyond-use scaling multiplies by 50,000 households, past what a card can show, and its interval uses 1.96 and a root. */
//@nl
const W_r30econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* test-pricing: two states equally likely, launching gains −g or +g and not launching 0: knowing first is worth g/2 */
nl('30·econ5.know',{cite:'the test-pricing technique',mk:()=>({}),
  say:(p,x,nm)=>'a launch gains '+nm+' coins if the share who buy is high and loses as many if it is low, the two equally likely, and not launching gains 0; give in coins the worth of knowing the share before choosing',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?qm(x,Q(1,2)):null; },
  w:x=>W_r30econ5(qm(x,Q(1,2)),[['the whole gain is counted, as if the share were surely high',x],['the average of launching, 0, is given',null],['the loss avoided and the gain are both counted',qm(x,Q(2))],['the worth is taken as a quarter, halving twice',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'½ × max(0, '+qs(x)+') + ½ × max(0, −'+qs(x)+') − 0 = '+r});
/* test-pricing: every taster who likes the jam doubles the odds for the higher share (0.4 against 0.2), from even odds */
nl('30·econ5.belief',{cite:'the test-pricing technique',mk:()=>({}),
  say:(p,x,nm)=>'the share of shoppers who would buy a jam is 0.2 or 0.4, equally likely, and each taster likes it with chance that share; '+nm+' tasters in turn all like it: turn the chances around and give the belief that the share is 0.4',
  f:x=>{ const k=wh(x); return k&&k>0&&k<=3?Q(Math.pow(2,k),Math.pow(2,k)+1):null; },
  w:x=>{ const k=wh(x), t=Math.pow(2,k); return W_r30econ5(Q(t,t+1),[['the tasters are taken to change nothing',Q(1,2)],['the belief in the low share is given',Q(1,t+1)],['the odds are given, not the belief',Q(t)],['the tasters liking are counted as a share of one more',Q(k,k+1)]]); },
  ln:(x,p,r)=>{ const t=Math.pow(2,wh(x)); return 'odds 1 × (0.4/0.2)^'+qs(x)+' = '+t+', belief '+t+'/('+t+' + 1) = '+r; }});
/* spread-worth: sales capped at c, shoppers 40, 100 or 180 with chances 0.3, 0.4, 0.3 */
nl('30·econ5.cap',{cite:'the spread-worth technique',mk:()=>({}),
  say:(p,x,nm)=>'a stall can sell at most '+nm+' jars a day, and a day brings 40, 100 or 180 shoppers who would buy, with chances 0.3, 0.4 and 0.3; give the average jars sold, judged over the spread',
  f:x=>{ const c=wh(x); if(!c||c<=40||c>=180) return null; const m=v=>Math.min(v,c); return Q(3*m(40)+4*m(100)+3*m(180),10); },
  w:x=>{ const c=wh(x), m=v=>Math.min(v,c); return W_r30econ5(Q(3*m(40)+4*m(100)+3*m(180),10),[['the plan is made at the average of 106 shoppers',Math.min(106,c)],['the cap is forgotten',106],['the cap is applied only to the best day',Q(3*40+4*100+3*m(180),10)]]); },
  ln:(x,p,r)=>{ const c=wh(x), m=v=>Math.min(v,c); return '0.3 × '+m(40)+' + 0.4 × '+m(100)+' + 0.3 × '+m(180)+' = '+r; }});
/* rule-risk: the rule "send back if the tested bolt is faulty" risks the cost of accepting a bad batch times the chance the bolt is sound */
nl('30·econ5.risk',{cite:'the rule-risk technique',mk:()=>({}),
  say:(p,x,nm)=>'a bad batch has 6 bolts in 10 faulty, one bolt is tested, and the rule sends the batch back if that bolt is faulty; accepting a bad batch costs '+nm+': give the rule’s risk when the batch is bad',
  f:x=>qpos(x)&&x.q===1?qm(x,Q(2,5)):null,
  w:x=>W_r30econ5(qm(x,Q(2,5)),[['the chance of a faulty bolt is used, not of a sound one',qm(x,Q(3,5))],['the rule is scored as always accepting',x],['the good batch’s 1 in 10 is used',qm(x,Q(1,10))]]),
  ln:(x,p,r)=>qs(x)+' × P(sound | bad) = '+qs(x)+' × 0.4 = '+r});
/* whole-range: an even forecast over 0 to L, outcome at the middle, scores 2 × (L/2)³/(3L²) = L/12 */
nl('30·econ5.crps',{cite:'the whole-range technique',mk:()=>({}),
  say:(p,x,nm)=>'a forecast puts the rain evenly from 0 to '+nm+' mm and the rain falls exactly at the middle of that range; total the squared misses of its yes-or-no forecasts at every threshold and give the score',
  f:x=>qpos(x)&&x.q===1?qm(x,Q(1,12)):null,
  w:x=>W_r30econ5(qm(x,Q(1,12)),[['only the thresholds below the outcome are totalled',qm(x,Q(1,24))],['the plain miss of the middle, 0, is taken',null],['the squares are left off the misses',qm(x,Q(1,4))],['the range is scored as a sure amount at its top',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'2 × ∫ from 0 to '+qs(x)+'/2 of (t/'+qs(x)+')² dt = '+qs(x)+'/12 = '+r});
sd('30·econ5.counts','30·econ5','tasters, caps, costs and ranges',()=>pick([pick([1,2,3]),pick([40,60,80,100,120,150,180]),pick([4,10,12,20,24,36,60]),pick([100,500,1000])]));
//@st
const ok_r30econ5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mend-later: kilograms short to coins, the shortfall rush-bought at 2.5 coins a kilo */
T('30·econ5.rush','30·econ5','kilograms','coins','the mend-later technique',
  q=>{ const r=qm(q.v,Q(5,2)); return qf(q.v)<=20000&&ok_r30econ5(r)&&nice(r)?{}:null; },
  ()=>'that is how much flour a bakery is short of once the week’s orders are in; the plan ordered ahead at 1 coin a kilo and names the repair, rush-buying the shortfall at 2.5 coins a kilo: find the cost of the repair in coins',
  (p,x)=>qm(x,Q(5,2)),
  (p,x)=>V_r30econ5(qm(x,Q(5,2)),[[x,'the price of ordering ahead is used'],[qm(x,Q(3,10)),'the sell-back price is used'],[qm(x,Q(3,2)),'only the extra over the price ahead is counted, though none of this flour was bought ahead']]));
/* mend-later: kilograms left over to coins brought back, sold back at 0.3 coins a kilo */
T('30·econ5.sell','30·econ5','kilograms','coins','the mend-later technique',
  q=>{ const r=qm(q.v,Q(3,10)); return qf(q.v)<=20000&&ok_r30econ5(r)&&nice(r)?{}:null; },
  ()=>'that is how much flour a bakery has left over from what it ordered ahead at 1 coin a kilo; the plan’s repair sells the excess back at 0.3 coins a kilo: find the coins brought back',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>V_r30econ5(qm(x,Q(3,10)),[[x,'the flour is taken to come back at what it cost'],[qm(x,Q(7,10)),'the loss on each kilo, 1 − 0.3, is given as what comes back'],[qm(x,Q(5,2)),'the rush price is used']]));
//@src
S('30·econ5.s_flour','30·econ5','kilograms','flour for a week’s baking',()=>{ const n=pk([10,20,30,40,60,80,100,140]), w=pk(WHO); return {v:Q(n),story:w+' checks the flour for next week’s baking at '+AT()+': once the orders are in, the bakery is '+n+' kilograms off from what was ordered ahead.'}; });
