/* 17·chme11 How Does a Catalyst Surface Do Its Work, and How Is It Measured? (chemical engineering, rung 17). Techniques: surface-steps,
   film, film-test, cold-gas, steady-heating. Numbers only from the page: film f = 5 and surface s = 20 a second, rate C over 1/f + 1/s,
   the skin sees f/(f + s) of the gas strength; the film's constant grows as the square root of the gas speed; one-point reading: one-layer
   amount = amount taken up × (1 − 0.3); a nitrogen molecule covers about 0.162 nm², so a millimole one molecule deep covers about
   6.02 × 10²⁰ × 0.162 nm², about 97.5 m²; a sample one-fifth nickel oxide. Other constants, speeds, shares and samples are made-up cases.
   No link: surface-steps (the slowest step sets the rate) only picks the smallest of given rates; the seeming barrier of the film-test
   needs logs of 2.2 and 1.06, not exact; the hydrogen a steady-heating trace should use needs nickel oxide's 74.7 g a mole, never exact. */
//@nl
const W_r17chme11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const N_r17chme11=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* film: a still film and a surface in a row, the hindrances 1/f and 1/s add: the pair's constant is fs/(f + s) */
nl('17·chme11.film',{cite:'the film technique',mk:()=>({s:pick([5,10,20,30,60,80])}),
  say:(p,x,nm)=>'a still film round catalyst pellets passes gas with a constant of '+nm+' a second, and the surface beyond it burns with a constant of '+p.s+' a second; the hindrances, one over each constant, add: give the constant of the two in a row, a second',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>400*x.q) return null; const r=qd(qm(x,Q(p.s)),qa(x,Q(p.s))); return N_r17chme11(r)?r:null; },
  w:(x,p)=>W_r17chme11(qd(qm(x,Q(p.s)),qa(x,Q(p.s))),[['the two constants are added, not their hindrances',qa(x,Q(p.s))],['the slower of the two is taken alone',qlt(x,Q(p.s))?x:Q(p.s)],['the two constants are averaged',qd(qa(x,Q(p.s)),Q(2))],['the hindrances are added but not turned back over',qd(qa(x,Q(p.s)),qm(x,Q(p.s)))]]),
  ln:(x,p,r)=>'1 ÷ (1/'+qs(x)+' + 1/'+p.s+') = '+qs(x)+' · '+p.s+' ÷ ('+qs(x)+' + '+p.s+') = '+r});
/* film: the strength at the pellet's skin as a share of the strength in the gas, f/(f + s) */
nl('17·chme11.skin',{cite:'the film technique',mk:()=>({s:pick([5,10,20,30,60,80])}),
  say:(p,x,nm)=>'a still film round catalyst pellets has a constant of '+nm+' a second and the surface a constant of '+p.s+' a second; in steady running the film passes what the surface burns: give the strength at the skin as a share of the strength in the gas',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>400*x.q) return null; const r=qd(x,qa(x,Q(p.s))); return N_r17chme11(r)?r:null; },
  w:(x,p)=>W_r17chme11(qd(x,qa(x,Q(p.s))),[['the film’s share of the hindrance is given instead',qd(Q(p.s),qa(x,Q(p.s)))],['the film’s constant is set over the surface’s, not over the sum',qd(x,Q(p.s))],['the skin is taken to see the gas’s full strength',Q(1)]]),
  ln:(x,p,r)=>'C_s ÷ C = f ÷ (f + s) = '+qs(x)+' ÷ ('+qs(x)+' + '+p.s+') = '+r});
/* film-test: the film's constant grows as the square root of the gas speed */
nl('17·chme11.speed',{cite:'the film-test technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a still film round catalyst pellets has a constant of '+nm+' a second; a test runs the gas '+(p.k*p.k)+' times as fast over '+(p.k*p.k)+' times the catalyst, so each kilogram of gas meets the same catalyst, and the film’s constant grows as the square root of the speed: give the new constant, a second',
  f:(x,p)=>qpos(x)&&x.q>=1&&N_r17chme11(qm(x,Q(p.k)))?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17chme11(qm(x,Q(p.k)),[['the constant is taken to grow in step with the speed',qm(x,Q(p.k*p.k))],['faster gas is taken to thicken the film',qd(x,Q(p.k))],['the film is taken not to care how fast the gas runs, as the surface does not',x]]),
  ln:(x,p,r)=>qs(x)+' · √'+(p.k*p.k)+' = '+qs(x)+' · '+p.k+' = '+r});
sd('17·chme11.consts','17·chme11','film and surface constants, a second',()=>pick([5,10,20,4,8,15,30,40]));
//@st
const SI_r17chme11=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const MG_r17chme11=v=>nice(v)&&SI_r17chme11(v,-3,-6,3);
const V_r17chme11=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cold-gas: the nitrogen taken up at three tenths of the liquid pressure to the one-layer amount, times one less that fraction */
T('17·chme11.layer','17·chme11','millimoles','millimoles','the cold-gas technique',
  (q,c)=>{ const v=qm(q.v,Q(7,10)); return qf(q.v)<=2000&&nice(v)?{}:null; },
  ()=>'that is the nitrogen a cleaned sample of catalyst carrier takes up at liquid-nitrogen cold, read at three tenths of the pressure at which nitrogen turns liquid; there the one-layer amount, enough to cover the surface one molecule deep, is the amount taken up times one less that fraction: find the one-layer amount in millimoles',
  (p,x)=>qm(x,Q(7,10)),
  (p,x)=>V_r17chme11(qm(x,Q(7,10)),[[qm(x,Q(3,10)),'the fraction itself is used, not one less it'],[x,'all the gas taken up is counted as one layer'],[qd(x,Q(7,10)),'the amount is divided by one less the fraction'],[qm(x,Q(13,10)),'the fraction is added on instead of taken off']],nice));
/* cold-gas: the one-layer amount to the surface area, a millimole of nitrogen one molecule deep covering about 97.5 m² */
T('17·chme11.area','17·chme11','millimoles','square metres','the cold-gas technique',
  (q,c)=>{ const v=qm(q.v,Q(195,2)); return qf(v)<=60000&&nice(v)?{}:null; },
  ()=>'that is the one-layer amount of nitrogen on a cleaned sample, the gas that covers its surface exactly one molecule deep; each molecule covers about 0.162 square nanometres, so a millimole of them, 6.02 × 10²⁰ molecules, covers about 97.5 square metres: find the surface area in square metres',
  (p,x)=>qm(x,Q(195,2)),
  (p,x)=>V_r17chme11(qm(x,Q(195,2)),[[qm(x,Q(195,20)),'the area a millimole covers is read ten times too small'],[qm(qm(x,Q(10,7)),Q(195,2)),'the one-layer amount is divided by one less three tenths a second time'],[qm(x,Q(195,4)),'each molecule is taken to cover half its patch'],[qm(x,Q(195)),'each molecule is taken to cover twice its patch']],nice));
/* steady-heating: a weighed sample to the nickel oxide in it, the share by weight */
T('17·chme11.oxide','17·chme11','milligrams','milligrams','the steady-heating technique',
  (q,c)=>{ if(!(qf(q.v)<=5000)) return null; const m=pk([[20,Q(1,5)],[25,Q(1,4)],[10,Q(1,10)],[50,Q(1,2)],[40,Q(2,5)]].filter(([n,s])=>MG_r17chme11(qm(q.v,s)))); return m?{n:m[0],s:m[1]}:null; },
  p=>'that is a weighed sample of a fresh catalyst delivered as nickel oxide on a carrier, '+p.n+' percent of it nickel oxide by weight; a steady-heating trace under dilute hydrogen will count how much of that oxide turns to metal: find the nickel oxide in the sample, in milligrams',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r17chme11(qm(x,p.s),[[qm(x,qa(Q(1),qn(p.s))),'the carrier’s share is taken instead'],[qd(x,p.s),'the sample is divided by the share'],[qm(x,Q(p.n,1000)),'the percent is read as parts in a thousand'],[x,'the whole sample is taken as oxide']],MG_r17chme11));
//@src
S('17·chme11.s_take','17·chme11','millimoles','nitrogen taken up by a carrier',()=>{ const n=pk([10,20,30,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs out a few grams of alumina pellets at '+AT()+', cleans them by heating under vacuum, and cools them in liquid nitrogen: at three tenths of the liquid pressure they take up '+n+' millimoles of nitrogen gas.'}; });
S('17·chme11.s_sample','17·chme11','milligrams','a sample for a heating test',()=>{ const n=pk([50,100,200,250,500]), w=pk(WHO); return {v:Q(n),story:w+' weighs a sample of a fresh nickel catalyst for a steady-heating test at '+AT()+': '+n+' mg.'}; });
