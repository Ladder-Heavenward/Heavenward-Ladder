/* 8·eng9 Where Should the Damage Go? (design methods, rung 8: fractions as answers). Techniques: wear-part, sacrificial, spread,
   keep-apart. Numbers only from the page: pad least thickness m = 1.5 mm, wear w = 0.5 mm a month, check T = 3 months, keep while
   t − m ≥ w × T (3.4 keeps, 2.8 is renewed); block M ≥ r × T, 4 kg against 1.5 kg a year for 2 years; partners = B ÷ gcd(A, B),
   36 and 12 give 3, 37 and 12 give 37; 6 cables share 30 kN, each bears 7, L ÷ (n − 1) ≤ s: 30/5 = 6 holds, 30/4 = 7.5 does not.
   Other thicknesses, rates, tooth counts and loads in the links are made-up cases.
   No link: the crack-stopper half of the sacrificial technique compares a crack with a strap spacing and gives no amount. */
//@nl
const W3_r08eng9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08eng9=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
const GCD_r08eng9=(a,b)=>b?GCD_r08eng9(b,a%b):a;
/* wear-part: months a pad may stay, what is left above its least thickness over the wear a month */
nl('8·eng9.months',{cite:'the wear-part technique',mk:()=>pick([{m:Q(3,2),w:Q(1,2)},{m:Q(1),w:Q(1,2)},{m:Q(2),w:Q(1,4)},{m:Q(1),w:Q(1)},{m:Q(3,2),w:Q(1,4)}]),
  say:(p,x,nm)=>'a brake pad is '+nm+' mm thick, must keep at least '+qs(p.m)+' mm, and wears '+qs(p.w)+' mm a month; give the most months it may stay before it is renewed',
  f:(x,p)=>qpos(x)&&qlt(p.m,x)&&qlt(x,Q(31))?OK_r08eng9(qd(qsub(x,p.m),p.w)):null,
  w:(x,p)=>W3_r08eng9(qd(qsub(x,p.m),p.w),[['the least thickness is forgotten, so the pad is worn to nothing',qd(x,p.w)],['what is left is multiplied by the wear, not divided',qm(qsub(x,p.m),p.w)],['the least thickness is added, not taken off',qd(qa(x,p.m),p.w)]]),
  ln:(x,p,r)=>'(t − m) ÷ w = ('+qs(x)+' − '+qs(p.m)+') ÷ '+qs(p.w)+' = '+r});
/* sacrificial: the least metal a block must hold, the rate the water takes it times the years to the next renewal */
nl('8·eng9.block',{cite:'the sacrificial technique',mk:()=>({r:pick([Q(1,2),Q(3,4),Q(1),Q(3,2),Q(2)])}),
  say:(p,x,nm)=>'sea water eats a hull’s guard block at '+qs(p.r)+' kg a year, and the boat is next lifted out in '+nm+' years; give the least metal the block must hold, in kg',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=40?OK_r08eng9(qm(x,p.r)):null; },
  w:(x,p)=>W3_r08eng9(qm(x,p.r),[['the years are divided by the rate',qd(x,p.r)],['the rate is added to the years',qa(x,p.r)],['one year is taken, not all of them',p.r],['a year too many is counted',qm(qa(x,Q(1)),p.r)]]),
  ln:(x,p,r)=>'M ≥ r × T = '+qs(p.r)+' × '+qs(x)+' = '+r});
/* spread: a tooth of the small wheel meets the big wheel's count over the greatest common divisor */
nl('8·eng9.partners',{cite:'the spread technique',mk:()=>({a:pick([8,9,10,12,15])}),
  say:(p,x,nm)=>'a wheel of '+nm+' teeth drives a small wheel of '+p.a+'; give how many teeth of the big wheel one tooth of the small wheel ever meets',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=120?Q(n/GCD_r08eng9(n,p.a)):null; },
  w:(x,p)=>{ const n=wh(x), g=GCD_r08eng9(n,p.a); return W3_r08eng9(Q(n/g),[['the common divisor itself is given',g],['the small wheel’s count is put over the divisor',p.a/g],['the counts are divided as they stand',n%p.a===0?null:Q(n,p.a)],['every tooth is taken to meet every tooth',g>1?n:null],['the big count is divided by the small, rounded down',Math.floor(n/p.a)]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.a+') = '+GCD_r08eng9(wh(x),p.a)+'; '+qs(x)+' ÷ '+GCD_r08eng9(wh(x),p.a)+' = '+r});
/* spread: the hunting tooth, the fewest teeth past n that share no factor but one with the small wheel */
nl('8·eng9.hunt',{cite:'the spread technique',mk:()=>({a:pick([10,12,14,15,18])}),
  say:(p,x,nm)=>'a big wheel is to have at least '+nm+' teeth and drive a small wheel of '+p.a+'; give the fewest teeth from there up whose count shares no factor but 1 with '+p.a,
  f:(x,p)=>{ const n=wh(x); if(!(n>p.a)||n>200) return null; let k=n; while(GCD_r08eng9(k,p.a)!==1) k++; return Q(k); },
  w:(x,p)=>{ const n=wh(x); let k=n; while(GCD_r08eng9(k,p.a)!==1) k++; let j=k+1; while(GCD_r08eng9(j,p.a)!==1) j++; return W3_r08eng9(Q(k),[['one tooth is always added',n+1===k?null:n+1],['the count is kept, though it shares a factor',k===n?null:n],['the next count that shares no factor is skipped to',j],['an odd count is taken to be enough',n%2?null:n+1]]); },
  ln:(x,p,r)=>'step up from '+qs(x)+' until gcd with '+p.a+' is 1: '+r});
/* keep-apart: each remaining cable's share once one has broken */
nl('8·eng9.cables',{cite:'the keep-apart technique',mk:()=>({L:pick([24,30,36,60])}),
  say:(p,x,nm)=>'a footbridge’s load of '+p.L+' kN is shared evenly by '+nm+' cables, and the rest must carry it all after any one breaks; give each remaining cable’s share then, in kN',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=13?OK_r08eng9(Q(p.L,n-1)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08eng9(Q(p.L,n-1),[['the shares are checked as they are now, before any breaks',Q(p.L,n)],['two cables are taken to break',n>3?Q(p.L,n-2):null],['the broken cable is added, not taken away',n<12?Q(p.L,n+1):null],['the load is put on one cable',p.L],['the load is multiplied by the cables left, not divided',p.L*(n-1)]]); },
  ln:(x,p,r)=>'L ÷ (n − 1) = '+p.L+' ÷ ('+qs(x)+' − 1) = '+r});
sd('8·eng9.counts','8·eng9','tooth counts, cables and years',()=>pick([pick([36,37,24,30,40,48]),pick([6,5,7,4,3]),pick([2,3,4])]));
//@st
const V3_r08eng9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wear-part: millimetres of pad above its least thickness to months it may stay */
T('8·eng9.wear','8·eng9','millimetres','months','the wear-part technique',
  (q,c)=>{ if(qf(q.v)>12) return null; const w=pk([Q(1,2),Q(1,4),Q(1)].filter(w=>nice(qd(q.v,w))&&qf(q.v)/qf(w)<=60)); return w?{w}:null; },
  p=>'that is how much of a brake pad is left above the least thickness it must keep, and it wears '+qs(p.w)+' mm a month: find the most months it may stay before it is renewed',
  (p,x)=>qd(x,p.w),
  (p,x)=>V3_r08eng9(qd(x,p.w),[[qm(x,p.w),'what is left is multiplied by the wear, not divided'],[x,'the pad is taken to wear a millimetre a month'],[qd(qa(x,Q(3,2)),p.w),'the least thickness is counted as wear too']]));
/* sacrificial: kilograms of metal in a guard block to the years it lasts */
T('8·eng9.anode','8·eng9','kilograms','years','the sacrificial technique',
  (q,c)=>{ if(qf(q.v)>60) return null; const r=pk([Q(1,2),Q(1),Q(3,2),Q(2)].filter(r=>nice(qd(q.v,r))&&qf(q.v)/qf(r)<=80)); return r?{r}:null; },
  p=>'that is the metal in a block bolted to a steel hull, eaten by the sea water in place of the hull at '+qs(p.r)+' kg a year: find the years it lasts, the longest the boat may go before it is lifted out and the block renewed',
  (p,x)=>qd(x,p.r),
  (p,x)=>V3_r08eng9(qd(x,p.r),[[qm(x,p.r),'the metal is multiplied by the rate'],[qd(p.r,x),'the rate is divided by the metal'],[x,'a kilogram is taken to last a year']]));
/* keep-apart: kilonewtons of load on a bridge to each cable's share once one of n has broken */
T('8·eng9.cable','8·eng9','kilonewtons','kilonewtons','the keep-apart technique',
  (q,c)=>{ const n=pk([4,5,6,7].filter(n=>nice(qd(q.v,Q(n-1))))); return n?{n}:null; },
  p=>'that is the load a footbridge hangs from '+p.n+' cables that share it evenly; to be safe, the rest must carry it all after any one breaks: find each remaining cable’s share then, in kilonewtons',
  (p,x)=>qd(x,Q(p.n-1)),
  (p,x)=>V3_r08eng9(qd(x,Q(p.n-1)),[[qd(x,Q(p.n)),'the shares are checked as they are now, before any breaks'],[qd(x,Q(p.n-2)),'two cables are taken to break'],[qd(x,Q(p.n+1)),'the broken cable is added, not taken away']]));
//@src
S('8·eng9.s_pad','8·eng9','millimetres','a pad at a check',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' checks a bicycle’s brake pad at '+AT()+': '+n+' mm is left above its least thickness.'}; });
S('8·eng9.s_block','8·eng9','kilograms','a guard block for a hull',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' weighs a new guard block for a boat’s hull at '+AT()+': '+n+' kilograms.'}; });
