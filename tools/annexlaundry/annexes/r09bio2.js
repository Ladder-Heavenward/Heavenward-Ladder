/* 9·bio2 Why Does Size Change the Rules? (biology, rung 9). Techniques: fair-index, same-power, canon, body-water, dose-power,
   gut-over-need, dive-budget, seen-over-expected, drift. Numbers only from the page: weight goes as height squared in grown people;
   best-weight line 50 kg + 0.9 kg a cm over 152; canon 8 heads, measured about 7½, newborn 4; body water 0.6 × height² ÷ resistance
   (cm, ohms, litres; the resistances are made-up cases near the page's 450); a child 1/16 of the adult's weight gets 1/16 or 1/8 of the dose by power 1 or ¾; masses 256 times give 64 times
   the need and 4 times the stay; oxygen used ¼ litre a minute still and about three times that swimming; expected brain
   0.12 × M^⅔ (3375 g → 27, 64 000 g → 192, and 1000, 8000, 27 000 g by the same line); halving drop width gives 8 times the drops
   and 4 times the drift. Dose amounts here compare rules, as the page does; they are no guide to medicine.
   No link: the lean mass (water ÷ 0.73) leaves no small fraction, so the body-water link stops at litres. */
//@nl
const W3_r09bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const P4_r09bio2=x=>{ const t=[[16,1,Q(2)],[81,1,Q(3)],[256,1,Q(4)],[625,1,Q(5)],[1296,1,Q(6)],[1,16,Q(1,2)],[1,81,Q(1,3)],[16,81,Q(2,3)],[81,16,Q(3,2)]].find(t=>x&&x.p===t[0]&&x.q===t[1]); return t?t[2]:null; };
/* gut-over-need: the daily need goes as mass to the three quarters */
nl('9·bio2.need',{cite:'the gut-over-need technique',mk:()=>({}),
  say:(p,x,nm)=>'one animal is '+nm+' to the fourth power times as heavy as another of the same build, and the food a body needs each day goes as its mass to the power three quarters; give how many times the daily need it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W3_r09bio2(Q(n*n*n),[['the need is taken to go as the mass, power 1',Q(n*n*n*n)],['the power one quarter is used',Q(n)],['the power one half is used',Q(n*n)],['three quarters of the fourth power is taken, not the power',Q(3*n*n*n*n,4)]]); },
  ln:(x,p,r)=>'('+qs(x)+'⁴)^(3/4) = '+qs(x)+'³ = '+r});
/* gut-over-need: gut (power 1) over need (power ¾) goes as mass to the one quarter */
nl('9·bio2.gut',{cite:'the gut-over-need technique',mk:()=>({}),
  say:(p,x,nm)=>'one grazer is '+nm+' times as heavy as another of the same build; its gut goes as mass to the power 1 and its daily need as mass to the three quarters; give how many times as long each mouthful can stay in its gut',
  f:x=>P4_r09bio2(x),
  w:x=>{ const r=P4_r09bio2(x); return W3_r09bio2(r,[['the need’s power three quarters is used, not the difference of the powers',qm(r,qm(r,r))],['the gut’s ratio is given alone',x],['the power one half is used',qm(r,r)],['the mass ratio is divided by 4, not raised to one quarter',qd(x,Q(4))]]); },
  ln:(x,p,r)=>qs(x)+'^(1 − 3/4) = '+qs(x)+'^(1/4) = '+r});
/* fair-index: weight goes as height squared in grown people of one build */
nl('9·bio2.index',{cite:'the fair-index technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of grown people is '+nm+' times as tall as a group of the same build, and in grown people weight goes as height to the power 2; give how many times as heavy they are',
  f:x=>qpos(x)&&qlt(Q(1),x)?(r=>r.p<=999&&r.q<=12?r:null)(qm(x,x)):null,
  w:x=>W3_r09bio2(qm(x,x),[['weight is taken to go as height, power 1',x],['the height ratio is cubed, as for a newborn',qm(x,qm(x,x))],['the height ratio is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* seen-over-expected: brain over the brain the line expects, 0.12 × M^⅔ */
nl('9·bio2.brain',{cite:'the seen-over-expected technique',mk:()=>pick([{M:'1,000',E:12},{M:'3,375',E:27},{M:'8,000',E:48},{M:'27,000',E:108},{M:'64,000',E:192}]),
  say:(p,x,nm)=>'a mammal of '+p.M+' grams has a brain of '+nm+' grams, and the line through many mammals expects 0.12 times the body’s grams to the power two thirds, which is '+p.E+' grams here; give its brain over the brain expected',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.E)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const m=+p.M.replace(',',''); return W3_r09bio2(qd(x,Q(p.E)),[['the expected brain is put over the brain seen',qd(Q(p.E),x)],['the 0.12 is left out of the line',qd(x,Q(p.E*25/3))],['the brain is set over the body',qd(x,Q(m))],['the expected brain is taken away, not divided',qa(x,Q(-p.E))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (0.12 × '+p.M+'^(2/3)) = '+qs(x)+' ÷ '+p.E+' = '+r});
/* drift: a drop's volume goes as its width cubed, so the same liquid makes k³ times the drops */
nl('9·bio2.drops',{cite:'the drift technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a sprayer’s liquid makes '+nm+' drops, and a finer setting makes every drop '+(p.k===2?'half':'a third of')+' the width; give how many drops the same liquid makes',
  f:(x,p)=>{ const n=wh(x); return n&&n*p.k*p.k*p.k<=999?Q(n*p.k*p.k*p.k):null; },
  w:(x,p)=>W3_r09bio2(qm(x,Q(p.k*p.k*p.k)),[['the drops are taken to go as the width',qm(x,Q(p.k))],['the drops are taken to go as the width squared, as the fall speed does',qm(x,Q(p.k*p.k))],['the liquid is taken to make fewer drops',qd(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'³ = '+r});
sd('9·bio2.sizes','9·bio2','mass ratios, brains and drop counts',()=>pick([pick([16,81,256,625,1296]),pick([16,81,256,Q(1,16),Q(16,81)]),pick([16,81,625,Q(1,81),Q(81,16)]),pick([6,12,24,27,36,48,54,96,216]),pick([Q(3,2),Q(4,3),Q(5,4),Q(2),Q(3)]),pick([10,20,50,100])]));
//@st
const V3_r09bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* canon: a head's height to a figure's height, by the heads it counts */
T('9·bio2.heads','9·bio2','centimetres','centimetres','the canon technique',
  q=>{ if(qf(q.v)>40) return null; const c=pk([['a grown figure drawn by the book’s canon, 8 heads tall',Q(8),Q(15,2),'measured grown people’s 7½ heads are used for the canon'],['a measured grown person, about 7½ heads tall',Q(15,2),Q(8),'the book’s 8 heads are used for a measured person'],['a newborn, about 4 heads long',Q(4),Q(8),'the grown canon’s 8 heads are used for a baby']].filter(c=>nice(qm(q.v,c[1])))); return c?{s:c[0],k:c[1],o:c[2],ow:c[3]}:null; },
  p=>'that is the height of a head from chin to crown, on '+p.s+': find the whole height in centimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09bio2(qm(x,p.k),[[qm(x,p.o),p.ow],[qd(x,p.k),'the head is divided by the count, not multiplied'],[qa(x,p.k),'the count of heads is added to the head']]));
/* same-power: the best-weight line, 50 kg plus 0.9 kg for each centimetre over 152 */
T('9·bio2.line','9·bio2','centimetres','kilograms','the same-power technique',
  (q,c)=>q.v.q===1&&q.v.p>152&&q.v.p<=200?{}:null,
  ()=>'that is a grown person’s height, and an old rule reads a “best weight” off a line: 50 kilograms plus 0.9 kilograms for each centimetre over 152: find that weight in kilograms',
  (p,x)=>qa(Q(50),qm(qa(x,Q(-152)),Q(9,10))),
  (p,x)=>V3_r09bio2(qa(Q(50),qm(qa(x,Q(-152)),Q(9,10))),[[qm(x,Q(9,10)),'the 50 is left out and the centimetres counted from 0'],[qa(Q(50),qm(x,Q(9,10))),'the centimetres are counted from 0, not from 152'],[qa(Q(50),qa(x,Q(-152))),'the 0.9 a centimetre is left out']]),{par:1});
/* body-water: height to body water, 0.6 × height² ÷ resistance, the resistance a dealt case; a square, not walked back */
T('9·bio2.water','9·bio2','centimetres','litres','the body-water technique',
  (q,c)=>{ if(qf(q.v)<100||qf(q.v)>200) return null; const R=pk([400,450,500,540,600,720].filter(R=>{ const v=qd(qm(Q(3,5),qm(q.v,q.v)),Q(R)); return nice(v)&&qf(v)>=10&&qf(v)<=70; })); return R?{R}:null; },
  p=>'that is the height of a body through which a bathroom scale reads a resistance of '+p.R+' ohms, and body water is about 0.6 times the height in centimetres squared over the resistance: find the body water in litres',
  (p,x)=>qd(qm(Q(3,5),qm(x,x)),Q(p.R)),
  (p,x)=>V3_r09bio2(qd(qm(Q(3,5),qm(x,x)),Q(p.R)),[[qd(qm(x,x),Q(p.R)),'the fitted 0.6 is left out'],[qd(qm(Q(3,5),x),Q(p.R)),'the height is not squared'],[qd(qm(Q(5,3),qm(x,x)),Q(p.R)),'the height squared is divided by 0.6, not multiplied']]));
/* dose-power: a dose for a child 1/16 the adult's weight, by a rule of power 1 or three quarters */
T('9·bio2.dose','9·bio2','milligrams','milligrams','the dose-power technique',
  q=>{ if(qf(q.v)>2000) return null; const c=pk([['the weight rule, the weight ratio to the power 1',Q(1,16),Q(1,8),'the three-quarter rule is used'],['the three-quarter rule, the weight ratio to the power three quarters',Q(1,8),Q(1,16),'the weight rule is used']].filter(c=>nice(qm(q.v,c[1])))); return c?{s:c[0],k:c[1],o:c[2],ow:c[3]}:null; },
  p=>'that is an adult’s dose in a comparison of dose rules, not a guide to medicine; a child weighs 1/16 of the adult, and the rule is '+p.s+': find the child’s dose by that rule, in milligrams',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09bio2(qm(x,p.k),[[qm(x,p.o),p.ow],[qd(x,Q(2)),'the power one quarter is used, the gap between the rules'],[qm(x,Q(3,64)),'three quarters of the weight ratio is taken, not its power']]));
/* dive-budget: stored oxygen over the rate of use */
T('9·bio2.dive','9·bio2','litres','minutes','the dive-budget technique',
  q=>{ if(qf(q.v)>12) return null; const c=pk([['lying still, using about a quarter of a litre a minute',Q(4),Q(4,3),'the swimming rate is used for a still diver'],['swimming, using about three quarters of a litre a minute',Q(4,3),Q(4),'the still rate is used for a swimmer']].filter(c=>nice(qm(q.v,c[0+1])))); return c?{s:c[0],k:c[1],o:c[2],ow:c[3]}:null; },
  p=>'that is the oxygen stored in a diver’s lungs, blood and muscle, and the diver is '+p.s+': find the longest dive on that store, in minutes',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09bio2(qm(x,p.k),[[qm(x,p.o),p.ow],[qd(x,p.k),'the store is multiplied by the rate of use'],[qd(x,Q(3)),'the swimmer is taken to use 3 litres a minute']]));
/* drift: metres a fine spray drifts to the drift when its drops are k times narrower, fall speed as width squared */
T('9·bio2.drift','9·bio2','metres','metres','the drift technique',
  q=>{ if(qf(q.v)>60) return null; const c=pk([['half the width',Q(4),Q(2),Q(8)],['a quarter of the width',Q(16),Q(4),Q(64)],['twice the width',Q(1,4),Q(1,2),Q(1,8)]].filter(c=>nice(qm(q.v,c[1]))&&qf(q.v)*qf(c[1])<=300)); return c?{s:c[0],k:c[1],a:c[2],b:c[3]}:null; },
  p=>'that is how far a spray drifts in a side wind, and a new setting makes drops '+p.s+'; small drops fall at a speed that goes as their width squared, so they stay aloft and drift for longer or shorter in the same wind: find the new drift in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09bio2(qm(x,p.k),[[qm(x,p.a),'the drift is taken to go as the width'],[qm(x,p.b),'the drift is taken to go as the drop count, the width cubed'],[qd(x,p.k),'the change is turned the wrong way round']]));
//@src
S('9·bio2.s_head','9·bio2','centimetres','a head measured for a drawing',()=>{ const n=pk([18,20,22,23,24]), w=pk(WHO); return {v:Q(n),story:w+' measures a head from chin to crown for a drawing class at '+AT()+': '+n+' cm.'}; });
S('9·bio2.s_spray','9·bio2','metres','a spray in the wind',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' watches a coarse spray at '+AT()+' carry '+n+' m downwind before it lands.'}; });
