/* 25·chem5 How Do You Make Mostly One Hand of a Molecule? (chemistry, rung 25). Techniques: face-pick, closed-chair, hand-source,
   used-up, pair-curve, growing-excess.
   Numbers only from the page: a ratio of paces ten for every 5.7 kJ/mol of barrier at 25 °C; three parts to one; a catalyst at
   0.001 mol or less a mole of product, a thousand turns or more; with fast swapping the excess (s − 1)/(s + 1), 9/11 at s = 10;
   2R = (1 − c)(1 − e), 2S = (1 − c)(1 + e); the pair curve 2e/(1 + e²); 55 parts to 45 locks 45 with 45 and leaves 10, making 5
   like pairs. Other turn counts, ratios and parts are cases.
   No link: closed-chair (sides of a chain, no amount); the used-up line s = ln[(1 − c)(1 − e)]/ln[(1 − c)(1 + e)] gives logs that
   come out exact only in rare cases, so the used-up technique is linked by the fast-swap excess and the slow hand kept. */
//@nl
const W_r25chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r25chem5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* face-pick: products in the ratio of paces r to 1, so the major one is r/(r + 1) of the whole */
nl('25·chem5.face',{cite:'the face-pick technique',mk:()=>({}),
  say:(p,x,nm)=>'a partner meets the far face from a handed neighbour’s largest group '+nm+' times as fast as the near face, and nothing runs back; give the major product’s share of the whole',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qd(x,qa(x,Q(1))); return OK_r25chem5(r)?r:null; },
  w:x=>W_r25chem5(qd(x,qa(x,Q(1))),[['the minor product’s share is given',qd(Q(1),qa(x,Q(1)))],['the excess, major less minor, is given',qd(qsub(x,Q(1)),qa(x,Q(1)))],['the share is taken as the ratio over itself less one',qd(x,qsub(x,Q(1)))]]),
  ln:(x,p,r)=>qs(x)+'/('+qs(x)+' + 1) = '+r});
/* face-pick: a ratio of paces of ten to the power n is a barrier gap of 5.7n kJ/mol at 25 °C */
nl('25·chem5.gap',{cite:'the face-pick technique',mk:()=>({}),
  say:(p,x,nm)=>'at 25 °C two paths to the two hands run at paces in the ratio ten to the power '+nm+'; each 5.7 kJ/mol of barrier gap is a ratio of ten: give the gap in kJ/mol',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=17?Q(57*n,10):null; },
  w:x=>{ const n=wh(x); return n?W_r25chem5(Q(57*n,10),[['5.7 is taken for the whole ratio, whatever its power',Q(57,10)],['each ratio of ten is taken as 2.7 kJ/mol, the three-to-one gap',Q(27*n,10)],['the power of ten is added to 5.7, not multiplied',Q(57+10*n,10)]]):[]; },
  ln:(x,p,r)=>'Δ = 5.7 × '+qs(x)+' = '+r});
/* used-up: when the hands swap fast, the product's excess is (s − 1)/(s + 1) */
nl('25·chem5.swap',{cite:'the used-up technique',mk:()=>({}),
  say:(p,x,nm)=>'an enzyme uses one hand '+nm+' times as fast as the other, and the two hands swap with each other far faster still, so they stay half and half; give the excess of the product, of the fast hand',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qd(qsub(x,Q(1)),qa(x,Q(1))); return OK_r25chem5(r)?r:null; },
  w:x=>W_r25chem5(qd(qsub(x,Q(1)),qa(x,Q(1))),[['the fast hand’s share is given, not the excess',qd(x,qa(x,Q(1)))],['the difference is divided by the ratio, not by one more than it',qd(qsub(x,Q(1)),x)],['the whole start is taken to become one hand',Q(1)]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1)/('+qs(x)+' + 1) = '+r});
/* used-up: what is kept of the slow hand, (1 − c)(1 + e), with c the share used and e the leftover's excess */
nl('25·chem5.kept',{cite:'the used-up technique',mk:()=>pick([{k:Q(1,2)},{k:Q(1,3)},{k:Q(1,4)},{k:Q(2,5)}]),
  say:(p,x,nm)=>'a half-and-half mix is used up until '+qs(p.k)+' of it is left, and the leftover’s excess is '+nm+'; with 2S = (1 − c)(1 + e), give the share of the slow hand kept',
  f:(x,p)=>{ if(!(x.p>0)||!(x.p<x.q)) return null; const r=qm(p.k,qa(Q(1),x)); return OK_r25chem5(r)?r:null; },
  w:(x,p)=>W_r25chem5(qm(p.k,qa(Q(1),x)),[['the share of the whole mix kept is given',p.k],['the excess is taken off, giving the fast hand kept',qm(p.k,qsub(Q(1),x))],['the 2 on the left is forgotten, giving the slow hand as a share of the mix',qd(qm(p.k,qa(Q(1),x)),Q(2))]]),
  ln:(x,p,r)=>'2S = '+qs(p.k)+' × (1 + '+qs(x)+') = '+r});
/* pair-curve: with only like pairs working, the product's excess over best is 2e/(1 + e²) */
nl('25·chem5.pair',{cite:'the pair-curve technique',mk:()=>({}),
  say:(p,x,nm)=>'a zinc catalyst holds two helper molecules that pair at random, and only like pairs work; the helper’s excess is '+nm+': give the product’s excess as a share of what a pure helper gives',
  f:x=>{ if(!(x.p>0)||!(x.p<x.q)) return null; const r=qd(qm(Q(2),x),qa(Q(1),qm(x,x))); return OK_r25chem5(r)?r:null; },
  w:x=>W_r25chem5(qd(qm(Q(2),x),qa(Q(1),qm(x,x))),[['purity in is taken as purity out, the straight line',x],['the 2 is left off',qd(x,qa(Q(1),qm(x,x)))],['the excess is not squared below',qd(qm(Q(2),x),qa(Q(1),x))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+'/(1 + '+qs(x)+'²) = '+r});
/* growing-excess: mixed pairs form first, locking the minor hand away; the major hand left over makes like pairs */
nl('25·chem5.lock',{cite:'the growing-excess technique',mk:()=>({b:pick([45,40,30,20])}),
  say:(p,x,nm)=>'a helper is '+nm+' parts of one hand to '+p.b+' of the other, and mixed pairs hold far more firmly than like pairs, so they form first and sit idle; give how many like pairs are left to work',
  f:(x,p)=>{ const a=wh(x); return a&&a>p.b&&(a-p.b)%2===0?Q((a-p.b)/2):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r25chem5(Q((a-p.b)/2),[['the parts left over are counted as pairs',Q(a-p.b)],['the major hand is all paired with itself',Q(a/2)],['the mixed pairs are counted',Q(p.b)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+')/2 = '+r});
sd('25·chem5.seed','25·chem5','ratios, excesses and parts',()=>pick([pick([3,4,5,7,9,10,11]),pick([Q(1,2),Q(1,3),Q(1,2),Q(1,3),Q(1,4),Q(2,5)]),pick([55,60,70,50]),pick([1,2,3,4,5,6])]));
//@st
const SI_r25chem5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK2_r25chem5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25chem5(v);
const V_r25chem5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK2_r25chem5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r25chem5=v=>v.p/v.q;
/* hand-source: moles of product to millimoles of handed catalyst, one catalyst for T turns */
const WC_r25chem5=(x,T)=>V_r25chem5(qm(x,Q(1000,T)),[[qm(x,Q(1000)),'a mole of handed material is spent a mole, as for a bolted helper'],[qd(x,Q(T)),'the catalyst’s moles are written as millimoles'],[qm(x,Q(T,1000)),'the turns multiply instead of dividing'],[qm(x,Q(100,T)),'a mole is taken as a hundred millimoles'],[qm(x,Q(10000,T)),'a mole is taken as ten thousand millimoles']]);
T('25·chem5.cat','25·chem5','moles','millimoles','the hand-source technique',
  q=>{ if(F_r25chem5(q.v)>500) return null; const T=pk([1000,2000,5000,10000].filter(T=>OK2_r25chem5(qm(q.v,Q(1000,T)))&&WC_r25chem5(q.v,T).length===3)); return T?{T}:null; },
  p=>'that is the one-handed product to be made with a handed catalyst, each catalyst molecule steering '+p.T.toLocaleString('en-US')+' turns before it is spent: find the catalyst needed in millimoles',
  (p,x)=>qm(x,Q(1000,p.T)),
  (p,x)=>WC_r25chem5(x,p.T));
//@src
S('25·chem5.s_make','25·chem5','moles','one hand of a scent molecule',()=>{ const n=pk([5,10,20,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' must make one hand of a scent molecule at '+AT()+': '+n+' moles of it.'}; });
