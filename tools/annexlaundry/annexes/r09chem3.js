/* 9·chem3 Where Does a Titration End When Nothing Changes Colour? (chemistry). Techniques: two-lines, own-share, bent-reading,
   jump, dip, corner-ratio, straightening. Numbers only from the page: G = 8.0 − 0.6v and G = 0.5v − 3.0 meet at 10.0 mL; base 0.100
   mol/L, 10.0 mL giving 1.00 mmol; T = 20.00 + 0.50v and T = 25.40 − 0.04v; I = 12.0 − 3.0v meeting 0.6; jump steps of 0.2 mL;
   0.50 mg/L of nitrogen, 2 NH₃ + 3 Cl₂, about 7.6 grams of chlorine a gram of nitrogen, dip 3.8 mg/L, 2.0 mg/L free giving 5.8;
   corner at 0.75, three partners to one; start 1.25 over step 2.5 giving a grip of 0.5. Other base strengths (0.2, 0.5 mol/L) and
   other line steps are cases.
   No link: the own-share technique adds and takes away table values like 426.2 and 349.8, tenths past what a card shows; the jump
   technique reads the biggest of a list of changes, then takes a middle, a reading of a table, not one move on an amount. */
//@nl
const W_r09chem3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* two-lines: a falling line a − m₁v and a rising line m₂v − b meet at v = (a + b) ÷ (m₁ + m₂) */
nl('9·chem3.meet',{cite:'the two-lines technique',mk:()=>pick([{m1:Q(3,5),m2:Q(1,2),b:Q(3),s1:'0.6',s2:'0.5'},{m1:Q(1),m2:Q(1,2),b:Q(1),s1:'1',s2:'0.5'},{m1:Q(2),m2:Q(1),b:Q(4),s1:'2',s2:'1'},{m1:Q(1,2),m2:Q(1,2),b:Q(2),s1:'0.5',s2:'0.5'}]),
  say:(p,x,nm)=>'before the end of a titration a reading falls as '+nm+' − '+p.s1+'v, and after it rises as '+p.s2+'v − '+qs(p.b)+', with v the millilitres added: give the v where the two lines meet',
  f:(x,p)=>qpos(x)?qd(qa(x,p.b),qa(p.m1,p.m2)):null,
  w:(x,p)=>W_r09chem3(qd(qa(x,p.b),qa(p.m1,p.m2)),[['the falling line is followed to zero',qd(x,p.m1)],['the rising line’s start is added on the wrong side',qlt(p.b,x)?qd(qsub(x,p.b),qa(p.m1,p.m2)):null],['the steps are taken away, not added',qe(p.m1,p.m2)?null:qd(qa(x,p.b),qsub(p.m1,p.m2))],['the starts are added but not divided',qa(x,p.b)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.s1+'v = '+p.s2+'v − '+qs(p.b)+', so v = ('+qs(x)+' + '+qs(p.b)+') ÷ '+qs(qa(p.m1,p.m2))+' = '+r});
/* corner-ratio: partners joining n to 1 put the corner at the share n/(n + 1) */
nl('9·chem3.corner',{cite:'the corner-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a partner molecule grips a metal ion '+nm+' to 1, and tubes are mixed in every share at a fixed total: give the partner’s share where the two straight pieces meet',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(n,n+1):null; },
  w:x=>{ const n=wh(x); return W_r09chem3(Q(n,n+1),[['the darkest tube is taken to sit at a half, always',Q(1,2)],['the metal’s share is given',Q(1,n+1)],['the ratio is read as partner over the total plus one more',Q(n,n+2)],['the share is taken as the ratio itself',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' : 1 is a share '+qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* straightening: the grip is the start over the step of the straightened line */
nl('9·chem3.grip',{cite:'the straightening technique',mk:()=>pick([{s:Q(5,2),ss:'2.5'},{s:Q(2),ss:'2'},{s:Q(4),ss:'4'},{s:Q(1,2),ss:'0.5'}]),
  say:(p,x,nm)=>'one over the darkness gain, against one over the benzene, falls on a straight line with start '+nm+' and step '+p.ss+': give the grip, in litres a mole',
  f:(x,p)=>qpos(x)?qd(x,p.s):null,
  w:(x,p)=>W_r09chem3(qd(x,p.s),[['the step is put over the start',qd(p.s,x)],['the start and step are multiplied',qm(x,p.s)],['the step is taken off the start',qlt(p.s,x)?qsub(x,p.s):null],['the start alone is taken as the grip',x]]),
  ln:(x,p,r)=>'K = '+qs(x)+' ÷ '+p.ss+' = '+r});
sd('9·chem3.readings','9·chem3','starts of lines and partner counts',()=>pick([pick([8,5,9,11]),pick([1,2,3,4,6]),pick([Q(5,4),Q(1),Q(3,2),Q(5,2)])]));
//@st
const V_r09chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-lines (with 8chem6's known-for-unknown): millilitres of base at the end to millimoles of acid, one for one */
T('9·chem3.mmol','9·chem3','millilitres','millimoles','the two-lines technique',
  q=>{ const c=pk([[Q(1,10),'0.100'],[Q(1,5),'0.200'],[Q(1,2),'0.500']].filter(([c])=>nice(qm(q.v,c))&&qf(q.v)<=100)); return c?{c:c[0],cs:c[1]}:null; },
  p=>'that is the base added up to the end of a titration, where the line before it and the line after it meet; the base is sodium hydroxide at '+p.cs+' mol/L, and each mole of it takes one mole of hydrochloric acid: find the acid that was there, in millimoles',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r09chem3(qm(x,p.c),[[qm(x,qm(p.c,Q(1000))),'the millilitres are taken as litres'],[qd(x,p.c),'the volume is divided by the strength'],[x,'each millilitre is counted as one millimole']]));
/* dip: milligrams a litre of nitrogen as ammonia to the chlorine dose at the dip, about 7.6 grams for each gram */
T('9·chem3.dip','9·chem3','milligrams a litre','milligrams a litre','the dip technique',
  q=>{ const v=qm(q.v,Q(38,5)); return nice(v)&&qf(q.v)<=60?{}:null; },
  ()=>'that is the nitrogen held as ammonia in pool water; chlorine breaks it to nitrogen gas, 2 NH₃ + 3 Cl₂ → N₂ + 6 HCl, about 7.6 grams of chlorine for each gram of nitrogen: find the chlorine dose at the dip, in milligrams a litre',
  (p,x)=>qm(x,Q(38,5)),
  (p,x)=>V_r09chem3(qm(x,Q(38,5)),[[qm(x,Q(3,2)),'the 3 to 2 of the moles is used as a ratio of masses'],[qd(x,Q(38,5)),'the nitrogen is divided by 7.6'],[qa(x,Q(38,5)),'7.6 is added, not multiplied']]));
/* dip: the dose at the dip to the dose for a wanted free chlorine, which rises one for one past the dip */
T('9·chem3.free','9·chem3','milligrams a litre','milligrams a litre','the dip technique',
  (q,c)=>qf(q.v)<=40&&nice(q.v)?{f:pk([1,2,3])}:null,
  p=>'that is the chlorine dose at the dip of a pool, where its ammonia is used up; past the dip every new chlorine stays free, one for one: find the dose that leaves '+p.f+' milligram'+(p.f===1?'':'s')+' a litre free, in milligrams a litre',
  (p,x)=>qa(x,Q(p.f)),
  (p,x)=>V_r09chem3(qa(x,Q(p.f)),[[Q(p.f),'only the free chlorine wanted is dosed'],[x,'the dose at the dip is taken to leave chlorine free'],[qa(x,Q(2*p.f)),'two chlorines are counted for each one left free']]),{par:1});
//@src
S('9·chem3.s_burette','9·chem3','millilitres','base at the end',()=>{ const n=pk([5,8,10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' finds the end of a titration at '+AT()+' where the two lines of conductance meet: '+n+' millilitres of base.'}; });
S('9·chem3.s_pool','9·chem3','milligrams a litre','ammonia in a pool',()=>{ const c=pk([[Q(1,2),'0.50'],[Q(1),'1.0'],[Q(1,4),'0.25'],[Q(5,4),'1.25']]), w=pk(WHO); return {v:c[0],story:w+' tests a pool at '+AT()+': its water holds '+c[1]+' mg/L of nitrogen as ammonia.'}; });
