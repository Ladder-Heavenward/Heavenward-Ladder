/* 15·bio How Much Does Selection Shift a Trait? (evolution, rung 15). Techniques: mode, shift, gradient, fitness-climb, response,
   top-share, gene-spread, twin, setting-line. Numbers only from the page: a shift of 0.5 mm over a spread squared of 2, slope 0.25 a mm;
   mean fitness 2.1 rising by the spread squared over the mean; passed-on share 0.4, 10 cm giving 4 cm; the top-share table (half 0.80,
   a fifth 1.40, a tenth 1.76, a twentieth 2.06, a hundredth 2.67 spreads), a spread of 25 kg, passed-on share 0.3, halved when one parent
   is chosen; the effect of a copy a + d(q − p) (10 and 5, p 0.5 gives 10, p 0.8 gives 7), the passing-on part 2pqα²; twins 0.86 and 0.47
   giving 0.78. Other spreads, shares and correlations are made-up cases.
   No link: the mode and setting-line techniques read kinds of change and crossing lines, not amounts; the shift technique's weighted mean
   needs a whole list of birds, and its result is linked through the gradient's slope. */
//@nl
const W_r15bio=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gradient: the uphill slope, the shift over the trait's spread squared */
nl('15·bio.slope',{cite:'the gradient technique',mk:()=>({v:pick([Q(2),Q(4),Q(6,5),Q(1,2),Q(3),Q(5)])}),
  say:(p,x,nm)=>'selection shifts a trait’s mean among the fitness-weighted parents by '+nm+' mm, and the trait’s spread squared is '+qs(p.v)+' mm²; give the uphill slope, per mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,p.v):null,
  w:(x,p)=>W_r15bio(qd(x,p.v),[['the shift is multiplied by the spread squared',qm(x,p.v)],['the share is turned over',qd(p.v,x)],['the shift is taken as the slope',x],['the spread squared is squared again',qd(x,qm(p.v,p.v))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.v)+' = '+r});
/* fitness-climb: the rise in mean fitness, the spread squared of fitness over the mean fitness */
nl('15·bio.climb',{cite:'the fitness-climb technique',mk:()=>({v:pick([Q(1,4),Q(1,2),Q(1),Q(1,5),Q(1,10),Q(3,4)])}),
  say:(p,x,nm)=>'in a flask where each type breeds true, the mean fitness is '+nm+' offspring and the spread squared of fitness is '+qs(p.v)+'; give the rise in mean fitness over one generation',
  f:(x,p)=>qpos(x)&&qlt(x,Q(50))?qd(p.v,x):null,
  w:(x,p)=>W_r15bio(qd(p.v,x),[['the spread squared is given as the rise',p.v],['the spread squared is multiplied by the mean',qm(p.v,x)],['the share is turned over',qd(x,p.v)]]),
  ln:(x,p,r)=>qs(p.v)+' ÷ '+qs(x)+' = '+r});
/* top-share: the kept parents' shift to the response when only one parent is chosen, h²S/2 */
nl('15·bio.half',{cite:'the top-share technique',mk:()=>({h:pick([Q(3,10),Q(2,5),Q(1,2),Q(1,4),Q(3,5)])}),
  say:(p,x,nm)=>'the sires kept for breeding stand '+nm+' kg above their herd’s mean, the dams are not chosen, and the passed-on share is '+qs(p.h)+'; give the response in their offspring, in kg',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qd(qm(p.h,x),Q(2)):null,
  w:(x,p)=>W_r15bio(qd(qm(p.h,x),Q(2)),[['the response is not halved for one parent',qm(p.h,x)],['the passed-on share is left out',qd(x,Q(2))],['the shift is halved twice',qd(qm(p.h,x),Q(4))],['the whole shift comes back',x]]),
  ln:(x,p,r)=>qs(p.h)+' × '+qs(x)+' ÷ 2 = '+r});
/* twin: the passed-on share, twice the gap between the correlations, in percent */
const R_r15bio=(x,p)=>{ const n=x&&x.q===1?x.p:0; return n>p.r&&2*(n-p.r)<=100?p.r:n-p.g; };
nl('15·bio.twin',{cite:'the twin technique',mk:()=>({r:pick([47,40,30,50,35,45,25,20,10,60,70,15]),g:pick([39,10,15,20,25,30,5,12])}),
  say:(p,x,nm)=>'a trait correlates '+nm+' percent within identical twin pairs and '+(x&&x.q===1?R_r15bio(x,p):p.r)+' percent within fraternal pairs, who share their settings alike; give the passed-on share, in percent',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>100) return null; const r=R_r15bio(x,p); return r>0&&n>r&&2*(n-r)<=100?Q(2*(n-r)):null; },
  w:(x,p)=>{ const n=wh(x), r=R_r15bio(x,p); return W_r15bio(Q(2*(n-r)),[['the gap is not doubled',n-r],['the shared home’s share is given',2*r-n],['the identical twins’ correlation is taken as the passed-on share',n],['the fraternal correlation is doubled',2*r]]); },
  ln:(x,p,r)=>'2 × ('+qs(x)+' − '+R_r15bio(x,p)+') = '+r});
/* gene-spread: the effect of a copy, a + d(q − p) */
nl('15·bio.copy',{cite:'the gene-spread technique',mk:()=>pick([{d:5,p:Q(1,2)},{d:5,p:Q(4,5)},{d:2,p:Q(1,4)},{d:4,p:Q(3,4)},{d:3,p:Q(1,3)},{d:6,p:Q(2,3)},{d:5,p:Q(1,5)}]),
  say:(p,x,nm)=>'plants with two copies of one form of a gene stand '+nm+' cm above a middle height and those with none '+nm+' cm below it; those with one stand '+p.d+' cm above it, and '+qs(p.p)+' of the copies are of that form; give the effect of a copy, in cm',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(200),x)) return null; const r=qa(x,qm(Q(p.d),qsub(Q(1),qm(Q(2),p.p)))); return qpos(r)?r:null; },
  w:(x,p)=>{ const r=qa(x,qm(Q(p.d),qsub(Q(1),qm(Q(2),p.p)))); return W_r15bio(r,[['the one-copy height is left out',x],['the shares are taken the wrong way round, p − q',qa(x,qm(Q(p.d),qsub(qm(Q(2),p.p),Q(1))))],['the one-copy height is added whole',qa(x,Q(p.d))]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.d+' × ('+qs(qsub(Q(1),p.p))+' − '+qs(p.p)+') = '+r});
/* gene-spread: the passing-on part of the spread, 2pqα² */
nl('15·bio.gene',{cite:'the gene-spread technique',mk:()=>({p:pick([Q(1,2),Q(1,4),Q(4,5),Q(1,5),Q(3,4),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a gene’s effect of a copy is '+nm+' cm, and '+qs(p.p)+' of its copies are of that form; give the passing-on part of the spread, in cm²',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qm(qm(Q(2),qm(p.p,qsub(Q(1),p.p))),qm(x,x)):null,
  w:(x,p)=>{ const k=qm(p.p,qsub(Q(1),p.p)); return W_r15bio(qm(qm(Q(2),k),qm(x,x)),[['the 2 is left out',qm(k,qm(x,x))],['the effect is not squared',qm(qm(Q(2),k),x)],['the shares are left out',qm(x,x)],['p is squared in place of pq',qm(qm(Q(2),qm(p.p,p.p)),qm(x,x))]]); },
  ln:(x,p,r)=>'2 × '+qs(p.p)+' × '+qs(qsub(Q(1),p.p))+' × '+qs(x)+'² = '+r});
sd('15·bio.counts','15·bio','shifts, effects and correlations',()=>pick([pick([Q(1,2),Q(1),Q(2),Q(3),Q(5,2)]),pick([10,5,7,2,4,6,8]),pick([86,78,70,90,60,64]),pick([44,22,30,40])]));
//@st
const SI_r15bio=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15bio=v=>nice(v)&&SI_r15bio(v);
const V_r15bio=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15bio(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* response: the shift in the chosen parents to the response in their offspring, R = h²S */
T('15·bio.resp','15·bio','centimetres','centimetres','the response technique',
  q=>{ const h=pk([Q(2,5),Q(3,10),Q(1,2),Q(3,4),Q(1,4),Q(3,5)].filter(h=>OK_r15bio(qm(q.v,h))&&qf(q.v)<=200)); return h?{h}:null; },
  p=>'that is how far the plants chosen to breed stand above their field’s mean height, and the passed-on share, the slope of the best line of offspring on mid-parent, is '+qs(p.h)+': find how far the offspring’s mean moves, in centimetres',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r15bio(qm(x,p.h),[[x,'the offspring are taken to shift as far as their parents'],[qd(x,p.h),'the shift is divided by the passed-on share'],[qm(x,qa(Q(1),qn(p.h))),'the share not passed on is used']]));
/* top-share: the spread of a bell-shaped trait to the kept parents' shift, by the table of spreads */
T('15·bio.kept','15·bio','kilograms','kilograms','the top-share technique',
  q=>{ const c=pk([['half',Q(4,5)],['a fifth',Q(7,5)],['a tenth',Q(44,25)],['a twentieth',Q(103,50)],['a hundredth',Q(267,100)]].filter(c=>OK_r15bio(qm(q.v,c[1]))&&qf(q.v)<=200)); return c?{t:c[0],i:c[1]}:null; },
  p=>'that is the spread of a bell-shaped trait weighed in kilograms, and breeders keep only the top '+p.t+'; the table made from the bell puts the kept animals’ mean '+String(p.i.p/p.i.q)+' spreads above the whole mean: find how far above it they stand, in kilograms',
  (p,x)=>qm(x,p.i),
  (p,x)=>V_r15bio(qm(x,p.i),[[x,'the kept animals are taken one spread above the mean'],[qd(x,p.i),'the spread is divided by the table’s number'],[qd(qm(x,p.i),Q(2)),'the shift is halved here, as for a mid-parent']]));
//@src
S('15·bio.s_herd','15·bio','kilograms','a herd’s spread of weight',()=>{ const n=pk([25,20,30,40,15,50]), w=pk(WHO); return {v:Q(n),story:w+' weighs a year’s calves at weaning at '+AT()+' and finds the weights bell-shaped, with a spread of '+n+' kilograms.'}; });
S('15·bio.s_field','15·bio','centimetres','plants chosen to breed',()=>{ const n=pk([10,5,20,15,8,12]), w=pk(WHO); return {v:Q(n),story:w+' chooses the plants to breed from in a field at '+AT()+': they stand '+n+' centimetres above the field’s mean height.'}; });
