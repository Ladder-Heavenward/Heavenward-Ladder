/* 30·econ8 How Likely Is a Borrower to Default, and What Is That Worth? (economics, rung 30). Techniques: expected-loss,
   extra-rate, shares-as-option, odds-points, protection, index-and-note, exposure.
   Numbers only from the page: a chance of default of 2% a year and 40% lost, on 200 thousand an expected loss of 1.6 thousand;
   an extra rate of 2% with 40% lost reads as a chance of 5%; 600 points for odds of 50 to 1, every 20 more points doubling them;
   protection at a steady hazard of 2% with 60% lost costs 1.2% = 120 basis points a year; a one-point move on 10 million is the
   face times the weighted years times a basis point. Other chances, shares lost and weighted years are made-up cases.
   No link: shares-as-option rolls back a tree of a thousand steps; exposure averages bells with widths read through √(2π). */
//@nl
const W_r30econ8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* extra-rate: chance of default ≈ extra rate ÷ share lost */
nl('30·econ8.chance',{cite:'the extra-rate technique',mk:()=>({L:pick([25,40,50,60,75])}),
  say:(p,x,nm)=>'a borrower’s bonds pay '+nm+' per cent a year over a safe lender’s, and '+p.L+'% of what is owed is lost at a default; read off the yearly chance of default, in per cent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.L,2))?qm(x,Q(100,p.L)):null,
  w:(x,p)=>W_r30econ8(qm(x,Q(100,p.L)),[['the extra rate is taken as the chance',x],['the extra rate is multiplied by the share lost',qm(x,Q(p.L,100))],['the share got back is used, not the share lost',qm(x,Q(100,100-p.L))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.L,100))+' = '+r});
/* protection: the fair yearly rate is the hazard times the share lost; in basis points, h% × L% × 100 */
nl('30·econ8.bp',{cite:'the protection technique',mk:()=>({L:pick([40,50,60,75])}),
  say:(p,x,nm)=>'a borrower has a steady hazard of default of '+nm+' per cent a year, and '+p.L+'% of what is owed is lost at a default; protection is paid for at a yearly rate while the borrower stands: give the fair rate in basis points, hundredths of a per cent',
  f:(x,p)=>{ const h=wh(x); return h&&h>0&&h<=12?Q(h*p.L):null; },
  w:(x,p)=>{ const h=wh(x); return W_r30econ8(Q(h*p.L),[['the share lost is left out',h*100],['the share got back is used',h*(100-p.L)],['the rate is left in per cent, not basis points',Q(h*p.L,100)],['the bank rate is taken to matter and the hazard is doubled',2*h*p.L]]); },
  ln:(x,p,r)=>qs(x)+'% × '+p.L+'% = '+qs(Q(wh(x)*p.L,100))+'% = '+r+' basis points'});
/* odds-points: 600 points for odds 50 to 1, each 20 more points doubling them */
nl('30·econ8.odds',{cite:'the odds-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a points card is set so that 600 points means odds of repaying of 50 to 1, and every 20 more points doubles the odds; a loan seeker scores '+nm+' points above 600: give the odds of repaying, to 1',
  f:x=>{ const s=wh(x); return s&&s>0&&s<=80&&s%20===0?qm(Q(50),qpow(Q(2),s/20)):null; },
  w:x=>{ const s=wh(x), k=s/20; return W_r30econ8(qm(Q(50),qpow(Q(2),k)),[['the points are taken to add to the odds, 50 more for each 20',50+50*k],['the doubling is taken for every 10 points',k<=2?qm(Q(50),qpow(Q(2),2*k)):null],['the odds are halved where they should double',qd(Q(50),qpow(Q(2),k))],['the extra points are added to the odds',50+s]]); },
  ln:(x,p,r)=>'50 × 2^('+qs(x)+'/20) = '+r});
/* odds-points: chances come from the odds, o to 1 gives o/(o + 1) */
nl('30·econ8.repay',{cite:'the odds-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a points card gives a loan seeker odds of repaying of '+nm+' to 1; points add log-odds, and chances come from the odds: give the chance of repaying',
  f:x=>{ const o=wh(x); return o&&o>=2&&o<=11?Q(o,o+1):null; },
  w:x=>{ const o=wh(x); return W_r30econ8(Q(o,o+1),[['the chance of default is given',Q(1,o+1)],['the odds are read as one less than the chance',Q(o-1,o)],['the odds are taken as the chance turned over',Q(1,o)]]); },
  ln:(x,p,r)=>qs(x)+'/('+qs(x)+' + 1) = '+r});
sd('30·econ8.counts','30·econ8','extra rates, hazards, odds and scores',()=>pick([pick([1,2,3,4,5,6]),pick([2,3,4,5,9,10,11]),pick([20,40,60,80])]));
//@st
const ok_r30econ8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* expected-loss: dollars owed to dollars of expected loss, chance times share lost times owed */
T('30·econ8.loss','30·econ8','dollars','dollars','the expected-loss technique',
  q=>{ const c=pk([[2,40],[1,60],[5,50],[2,50],[4,25],[3,40]].filter(([h,L])=>{ const r=qm(q.v,Q(h*L,10000)); return ok_r30econ8(r)&&nice(r)&&qf(q.v)<=99999; })); return c?{h:c[0],L:c[1]}:null; },
  p=>'that is what a borrower owes a lender for a year; the borrower fails within the year with chance '+p.h+'%, and the lender then loses '+p.L+'% of what is owed: find the expected credit loss in dollars',
  (p,x)=>qm(x,Q(p.h*p.L,10000)),
  (p,x)=>V_r30econ8(qm(x,Q(p.h*p.L,10000)),[[qm(x,Q(p.h,100)),'the share lost is left out, as if nothing were got back'],[qm(x,Q(p.h*(100-p.L),10000)),'the share got back is used, not the share lost'],[qm(x,Q(p.L,100)),'the chance of default is left out']]));
/* protection: dollars of face protected to dollars a year paid, at hazard times share lost */
T('30·econ8.cds','30·econ8','dollars','dollars','the protection technique',
  q=>{ const c=pk([[2,60],[1,40],[2,50],[3,60],[4,50],[1,75]].filter(([h,L])=>{ const r=qm(q.v,Q(h*L,10000)); return ok_r30econ8(r)&&nice(r)&&qf(q.v)<=99999; })); return c?{h:c[0],L:c[1]}:null; },
  p=>'that is the face of bonds protected by a contract that pays the share lost at a default, in return for a yearly rate while the borrower stands; the borrower’s hazard is a steady '+p.h+'% a year and '+p.L+'% is lost at a default, so the fair rate is the hazard times the share lost: find the yearly payment in dollars',
  (p,x)=>qm(x,Q(p.h*p.L,10000)),
  (p,x)=>V_r30econ8(qm(x,Q(p.h*p.L,10000)),[[qm(x,Q(p.h,100)),'the hazard alone is taken as the rate'],[qm(x,Q(p.h*(100-p.L),10000)),'the share got back is used'],[qm(x,Q(5*p.h*p.L,10000)),'the five years’ payments are counted as one year’s']]));
/* index-and-note: dollars of face to the one-point worth, face times weighted years times a basis point */
T('30·econ8.point','30·econ8','dollars','dollars','the index-and-note technique',
  q=>{ const y=pk([Q(3),Q(4),Q(7,2),Q(9,2)].filter(y=>{ const r=qm(q.v,qm(y,Q(1,10000))); return ok_r30econ8(r)&&nice(r)&&qf(q.v)>=10000&&qf(q.v)<=99999; })); return y?{y}:null; },
  p=>'that is the face of a protection contract whose payments are expected to run '+qs(p.y)+' weighted years; its one-point worth is the change in its worth when the borrower’s rate rises by one basis point, a hundredth of a per cent: find it in dollars',
  (p,x)=>qm(x,qm(p.y,Q(1,10000))),
  (p,x)=>V_r30econ8(qm(x,qm(p.y,Q(1,10000))),[[qm(x,qm(p.y,Q(1,100))),'a basis point is taken as a whole per cent'],[qm(x,Q(1,10000)),'the weighted years are left out'],[qm(x,Q(5,10000)),'the five years of the contract are used, not the weighted years']]));
//@src
S('30·econ8.s_loan','30·econ8','dollars','a loan to a small firm',()=>{ const n=pk([10000,20000,25000,40000,50000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' lends a bakery money for a year at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
