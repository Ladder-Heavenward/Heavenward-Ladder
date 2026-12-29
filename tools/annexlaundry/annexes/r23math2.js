/* 23·math2 How Do You Squeeze More From a Few Terms? (mathematics, rung 23). Techniques: three-total jump, repeat, average, ratio-fit,
   zero-step. Numbers only from the page: tea at 80, 56, 41.6 °C, gaps 24 and 14.4, share 0.6, room 20 °C; 2k + 1 totals fix k
   geometric pieces; averaging, ½a₀ + ¼d₀ + ⋯, the first piece of the n-th difference list of 1/(k + 1) is 1/(n + 1), the tail at
   most twice its first piece (share ½); the smallest ratio fit 2x/(2 + x) is the jump of 0, x, x − x²/2; trapezoid errors run in h².
   The cooling cases (gaps of 24 then 12 and so on) are made-up teaching numbers.
   No link: Randy's bigger ratio fit (6x + 3x²)/(6 + 6x + x²) comes out over denominators the cards cannot show for most x; the full
   zero-step fit through three sums needs three amounts at once. */
//@nl
const W_r23math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r23math2=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* three-total jump: the gaps after the first add to a geometric leftover, g·r/(1 − r) */
nl('23·math2.left',{cite:'the three-total jump technique',mk:()=>pick([{a:1,b:2},{a:1,b:3},{a:2,b:3},{a:3,b:4},{a:1,b:4},{a:3,b:5}]),
  say:(p,x,nm)=>'the gaps of a sequence of running totals start at '+nm+', and every gap is '+p.a+'/'+p.b+' of the one before; give what all the gaps after the first add to, the leftover the three-total jump puts back',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,Q(p.a,p.b-p.a)); return OK_r23math2(v)?v:null; },
  w:(x,p)=>W_r23math2(qm(x,Q(p.a,p.b-p.a)),[['only the next gap is counted',qm(x,Q(p.a,p.b))],['the first gap is counted in as well',qm(x,Q(p.b,p.b-p.a))],['the share is turned over in the leftover, (1 − r)/r',qm(x,Q(p.b-p.a,p.a))],['the leftover is taken as the gap over 1 + r',qm(x,Q(p.b,p.a+p.b))]]),
  ln:(x,p,r)=>qs(x)+' × ('+p.a+'/'+p.b+') ÷ (1 − '+p.a+'/'+p.b+') = '+r});
/* repeat: k geometric pieces in the gap need 2k + 1 neighbouring totals */
nl('23·math2.totals',{cite:'the repeat technique',mk:()=>({}),
  say:(p,x,nm)=>'the gap of a sequence to its limit is a sum of geometric pieces, '+nm+' of them, each with its own share; give how many neighbouring totals the fuller fit needs to fix the limit exactly',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=40?Q(2*k+1):null; },
  w:x=>{ const k=wh(x); return W_r23math2(Q(2*k+1),[['the equations are counted, one for the limit and one for each piece',k+1],['the limit itself is forgotten among the unknowns',2*k],['three totals are taken for every piece, as the three-total jump uses',3*k]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 = '+r});
/* average: the first piece of the n-th difference list of 1/(k + 1) is 1/(n + 1) */
nl('23·math2.diff',{cite:'the average technique',mk:()=>({}),
  say:(p,x,nm)=>'a sum whose signs take turns has pieces 1/(k + 1), and each new list is the neighbouring differences of the one before; give the first piece of the list taken '+nm+' times over, n!/(n + 1)!',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=wh(x); return W_r23math2(Q(1,n+1),[['the count of lists is read one short, 1/n',Q(1,n)],['the n! is left on top, as if the bottom were n + 1 alone',n<=6?Q([1,1,2,6,24,120,720][n],n+1):null],['the halving of the average is put in as well',Q(1,2*(n+1))]]); },
  ln:(x,p,r)=>qs(x)+'! ÷ ('+qs(x)+' + 1)! = 1/('+qs(x)+' + 1) = '+r});
/* average: when each piece of the new sum is under half the one before, the tail is under twice its first piece */
nl('23·math2.tail',{cite:'the average technique',mk:()=>({}),
  say:(p,x,nm)=>'the averaged sum is cut off, and its first piece left out is '+nm+'; each piece after it is less than half the one before, so the leftover is a geometric sum with share ½: give the most the tail can be',
  f:x=>qpos(x)&&x.p<=499?qm(x,Q(2)):null,
  w:x=>W_r23math2(qm(x,Q(2)),[['only the first piece left out is counted',x],['the share ½ is used as the whole leftover, piece × ½',qm(x,Q(1,2))],['the leftover is taken as piece ÷ (1 + ½)',qm(x,Q(2,3))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − ½) = '+r});
/* ratio-fit: the smallest ratio fit of ln(1 + x), the jump of 0, x and x − x²/2, is 2x/(2 + x) */
nl('23·math2.ratio',{cite:'the ratio-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'the power sum of ln(1 + x) is matched by its smallest ratio fit, 2x/(2 + x), the three-total jump of the totals 0, x and x − x²/2; give its value at x = '+nm+', even past the sum’s reach of 1',
  f:x=>{ if(!qpos(x)) return null; const v=qd(qm(Q(2),x),qa(Q(2),x)); return OK_r23math2(v)?v:null; },
  w:x=>W_r23math2(qd(qm(Q(2),x),qa(Q(2),x)),[['the two pieces of the power sum are used, x − x²/2',qsub(x,qm(qm(x,x),Q(1,2)))],['the bottom is dropped to 2',x],['the 2 on top is left off',qd(x,qa(Q(2),x))]]),
  ln:(x,p,r)=>'2 · '+qs(x)+' ÷ (2 + '+qs(x)+') = '+r});
/* zero-step: halving the step cuts an h² error to a quarter, so the finer sum is still off by a third of the gap between the two */
nl('23·math2.zero',{cite:'the zero-step technique',mk:()=>({}),
  say:(p,x,nm)=>'two trapezoid sums for one area, one with twice the strips of the other, differ by '+nm+' thousandths; the error runs in h², so halving the step cuts it to a quarter: give how many thousandths the finer sum is still off',
  f:x=>qpos(x)&&x.p<=999?qm(x,Q(1,3)):null,
  w:x=>W_r23math2(qm(x,Q(1,3)),[['the error is taken to run in h, so it halves',x],['the gap is taken as the finer sum’s error',x],['the coarse sum’s error, four thirds of the gap, is given',qm(x,Q(4,3))],['a quarter of the gap is taken',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'error of the finer sum = gap ÷ (4 − 1) = '+qs(x)+' ÷ 3 = '+r});
sd('23·math2.counts','23·math2','gaps, pieces and points',()=>pick([pick([1,2,3,4,5]),pick([24,12,36,48,60,6,9]),pick([1,2,3,4,6,Q(1,2)])]));
//@st
const SI_r23math2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r23math2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23math2(v);
const V_r23math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r23math2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r23math2=(a,b)=>qa(a,qn(b));
/* three-total jump: the third of three readings, the gaps g₁ then g₂ shrinking by one share, to the temperature it heads for */
T('23·math2.room','23·math2','degrees','degrees','the three-total jump technique',
  (q,c)=>{ const cs=[[24,12],[20,10],[30,20],[18,12],[24,16],[16,12],[32,24]].filter(([a,b])=>{ const L=SB_r23math2(q.v,qd(qm(Q(b),Q(b)),Q(a-b))); return qf(q.v)<=95&&qf(L)>=5&&OKS_r23math2(L); }); const g=pk(cs); return g?{a:g[0],b:g[1]}:null; },
  p=>'that is the third of three readings of a cooling cup taken five minutes apart; it fell '+p.a+' degrees and then '+p.b+', and every gap is the same share of the one before, so the three-total jump takes off the second gap squared over the difference of the gaps: find the temperature it is heading for',
  (p,x)=>SB_r23math2(x,qd(qm(Q(p.b),Q(p.b)),Q(p.a-p.b))),
  (p,x)=>{ const r=SB_r23math2(x,qd(qm(Q(p.b),Q(p.b)),Q(p.a-p.b))); return V_r23math2(r,[[SB_r23math2(x,Q(p.b)),'only one more gap of the same size is taken off'],[SB_r23math2(x,qd(qm(Q(p.b),Q(p.b)),Q(p.a))),'only the next gap, the share times the last, is taken off'],[SB_r23math2(x,qd(qm(Q(p.a),Q(p.b)),Q(p.a-p.b))),'the gaps are put the wrong way up in the share'],[qa(x,qd(qm(Q(p.b),Q(p.b)),Q(p.a-p.b))),'the leftover is added, as if the cup were warming']]); },{par:1});
//@src
S('23·math2.s_tea','23·math2','degrees','a cup of tea cooling',()=>{ const n=pk([50,56,60,64,70,72,80]), w=pk(WHO); return {v:Q(n),story:w+' reads the temperature of a cup of tea at '+AT()+': '+n+' degrees.'}; });
