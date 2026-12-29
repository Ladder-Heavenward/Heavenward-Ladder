/* 24·phys5 How Do Daughters Build Up From a Decaying Parent? (physics, rung 24). Techniques: chain, steady-share, draw-off,
   lingering-heat, sorting, repository-clock, pairing.
   Numbers from the page: molybdenum-99 66 hours feeding technetium-99m 6 hours; a somewhat quicker daughter settles at λ_B/(λ_B − λ_A)
   times the parent's activity; a far slower parent: the daughter is back to nearly full after about ten of its own half-lives;
   heat 0.066 t^(−0.2) of the running power, t in seconds; a thousandfold fall takes ten half-lives and a millionfold twenty
   (tritium 12.3, caesium-137 30, americium-241 432 years); strands still single 1/(1 + kC₀t). The times 32, 1,024 and a hundred
   thousand seconds are picked because their −0.2 powers are exact (1/2, 1/4, 1/10).
   No link: the chain's daughter count and the draw-off peak ln(λ_B/λ_A)/(λ_B − λ_A) are exponentials and logs that are not exact;
   the repository clock works in powers of ten far past what a card can show (10⁻¹³ m/s, 10¹⁵ s). */
//@nl
const W_r24phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r24phys5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* steady-share: a somewhat quicker daughter settles at T_A/(T_A − T_B) times the parent's activity */
nl('24·phys5.steady',{cite:'the steady-share technique',mk:()=>({b:pick([2,3,6,10])}),
  say:(p,x,nm)=>'a parent with a half-life of '+nm+' hours feeds a daughter with a half-life of '+p.b+' hours; each decay rate is ln 2 over its half-life, and the daughter’s activity settles at λ_B/(λ_B − λ_A) times the parent’s: give that ratio',
  f:(x,p)=>x.p>p.b*x.q&&x.p<=200*x.q?G_r24phys5(qd(x,qa(x,Q(-p.b)))):null,
  w:(x,p)=>{ const d=qa(x,Q(-p.b)); return W_r24phys5(qd(x,d),[['the daughter’s half-life is put on top',qd(Q(p.b),d)],['the ratio of the half-lives is given',qd(x,Q(p.b))],['the daughter is taken to keep exact pace, as under a far slower parent',Q(1)]]); },
  ln:(x,p,r)=>'λ_B/(λ_B − λ_A) = T_A/(T_A − T_B) = '+qs(x)+'/('+qs(x)+' − '+p.b+') = '+r});
/* lingering-heat: 0.066 t^(−0.2) of the running power */
nl('24·phys5.after',{cite:'the lingering-heat technique',mk:()=>{ const c=pick([[2,'32 seconds'],[4,'1,024 seconds, about 17 minutes'],[10,'a hundred thousand seconds, a little over a day']]); return {d:c[0],t:c[1]}; },
  say:(p,x,nm)=>'a reactor that ran a long time at '+nm+' megawatts stops; its heat t seconds later is about 0.066 t^(−0.2) of the running power, and at '+p.t+' t^(−0.2) is 1/'+p.d+': give the heat then, in megawatts',
  f:(x,p)=>x.p>0?G_r24phys5(qm(x,Q(66,1000*p.d))):null,
  w:(x,p)=>W_r24phys5(qm(x,Q(66,1000*p.d)),[['the fall with time is left out',qm(x,Q(66,1000))],['the 0.066 is left out',qm(x,Q(1,p.d))],['0.066 is read as 0.66',qm(x,Q(66,100*p.d))]]),
  ln:(x,p,r)=>'0.066 × 1/'+p.d+' × '+qs(x)+' = '+r});
/* pairing: the share still single, 1/(1 + kC₀t) */
nl('24·phys5.pair',{cite:'the pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'single strands pair two at a time, C′ = −kC², and after a while the pairing rate times the starting amount times the time, kC₀t, is '+nm+'; give the share still single',
  f:x=>x.p>0?G_r24phys5(Q(x.q,x.q+x.p)):null,
  w:x=>W_r24phys5(Q(x.q,x.q+x.p),[['the share already paired is given',Q(x.p,x.q+x.p)],['the 1 is left off the bottom',Q(x.q,x.p)],['two must meet, so the share is squared',qm(Q(x.q,x.q+x.p),Q(x.q,x.q+x.p))]]),
  ln:(x,p,r)=>'C/C₀ = 1/(1 + kC₀t) = 1/(1 + '+qs(x)+') = '+r});
sd('24·phys5.figures','24·phys5','half-lives, powers and pairings',()=>pick([pick([12,20,30,60,66]),pick([500,1000,2000,3000]),pick([1,2,3,4,9,Q(1,2)])]));
//@st
const SI_r24phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys5(v);
const V_r24phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24phys5=v=>v.p/v.q;
/* sorting: a half-life to the store time, ten half-lives for a thousandfold fall, twenty for a millionfold */
const WT_r24phys5=(x,k)=>V_r24phys5(qm(x,Q(k)),k===10?[[qm(x,Q(3)),'the three noughts of a thousand are taken as three half-lives'],[qm(x,Q(20)),'the millionfold rule is used'],[qm(x,Q(5)),'each half-life is taken to cut it fourfold']]:[[qm(x,Q(6)),'the six noughts of a million are taken as six half-lives'],[qm(x,Q(10)),'the thousandfold rule is used'],[qm(x,Q(40)),'each thousandfold is taken to need twenty half-lives']]);
T('24·phys5.store','24·phys5','years','years','the sorting technique',
  q=>{ if(F_r24phys5(q.v)>1000) return null; const k=pk([10,20].filter(k=>OK_r24phys5(qm(q.v,Q(k)))&&WT_r24phys5(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the half-life of the longest-lived element in a store of waste, and the store is kept until its activity has fallen '+(p.k===10?'a thousandfold; since 2¹⁰ is about 1,000, that takes ten half-lives':'a millionfold; since 2²⁰ is about a million, that takes twenty half-lives')+': find how long the store must be kept, in years',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>WT_r24phys5(x,p.k));
/* draw-off: under a far slower parent a daughter is back to nearly full after about ten of its own half-lives */
const WG_r24phys5=x=>V_r24phys5(qm(x,Q(10)),[[x,'one half-life, half back, is taken as nearly full'],[qm(x,Q(2)),'two half-lives, three quarters back, are taken as nearly full'],[qm(x,Q(20)),'the millionfold twenty half-lives are used']]);
T('24·phys5.regrow','24·phys5','hours','hours','the draw-off technique',
  q=>F_r24phys5(q.v)<=500&&OK_r24phys5(qm(q.v,Q(10)))&&WG_r24phys5(q.v).length===3?{}:null,
  ()=>'that is the half-life of a daughter rinsed off a column under a parent far longer-lived; after each rinse it regrows, and it is back to nearly full after about ten of its own half-lives: find that time in hours',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>WG_r24phys5(x));
//@src
S('24·phys5.s_waste','24·phys5','years','a store of waste',()=>{ const c=pk([['tritium in water',Q(123,10),'12.3'],['caesium-137',Q(30),'30'],['americium-241',Q(432),'432']]), w=pk(WHO); return {v:c[1],story:w+' sorts a store of waste at '+AT()+': its longest-lived part is '+c[0]+', with a half-life of '+c[2]+' years.'}; });
S('24·phys5.s_column','24·phys5','hours','a technetium column',()=>{ const w=pk(WHO); return {v:Q(6),story:w+' rinses technetium-99m off a molybdenum column at '+AT()+': its half-life is 6 hours.'}; });
