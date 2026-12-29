/* 28·chme How Does a Computer Find Where Many Reactions and Readings Settle? (chemical engineering, rung 28). Techniques: lowest-G,
   element-price, cut-stream, all-at-once, meter-closing, wrong-meter.
   Numbers from the page: ξ/(1 − ξ) = K, K = 1.5 gives ξ = 0.6; each substance's g is the price of its atoms (CH₄ = C + 4H,
   H₂ = 2H, H₂O = 2H + O, CO = C + O); fresh feed 100 kmol/h, half turned each pass, R(k+1) = 0.5(100 + R(k)), R → 100, M = 200,
   a tenth turned leaves a slope round the loop of nine tenths; meters 100 (doubt 2), 40 and 35 (doubt 1), 30 (doubt 3), miss −5,
   sum of doubts squared 15, each meter taking the miss times its doubt squared over that sum; the wrong-meter test, the miss over
   the doubts added by squares. Other ratios at rest, feeds, shares turned and doubt sets are made-up cases.
   All techniques linked. */
//@nl
const W_r28chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28chme=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* lowest-G: at the bottom of the bowl the branched share ξ obeys ξ/(1 − ξ) = K, so ξ = K/(1 + K) */
nl('28·chme.settle',{cite:'the lowest-G technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas that bends into its branched twin has ratio at rest K = '+nm+', and at the bottom of the bowl of free energy the branched share ξ obeys ξ/(1 − ξ) = K; give the share ξ of the gas fed that is branched at the settling mix',
  f:x=>x.p>0?G_r28chme(qd(x,qa(Q(1),x))):null,
  w:x=>W_r28chme(qd(x,qa(Q(1),x)),[['the share left straight is given',qd(Q(1),qa(Q(1),x))],['the reactor is taken to turn all of it, beating the bottom of the bowl',Q(1)],['the ratio at rest is read as the share itself',x],['the ratio is shared over 2 + K',qd(x,qa(Q(2),x))]]),
  ln:(x,p,r)=>'ξ = K ÷ (1 + K) = '+qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* element-price: a substance's g at the settling mix is the price of its atoms, g(CH₄) = λ_C + 4λ_H */
nl('28·chme.price',{cite:'the element-price technique',mk:()=>({c:pick([1,2,3,5,6])}),
  say:(p,x,nm)=>'at the settling mix of a steam reformer the price on hydrogen is '+nm+' and the price on carbon is '+p.c+', and each substance’s g is the sum of the prices of its atoms; give the g of methane, CH₄',
  f:(x,p)=>x.p>0?G_r28chme(qa(Q(p.c),qm(Q(4),x))):null,
  w:(x,p)=>W_r28chme(qa(Q(p.c),qm(Q(4),x)),[['the four hydrogen atoms are counted as one',qa(Q(p.c),x)],['the hydrogen is counted as two molecules of H₂, two atoms each, so twice over',qa(Q(p.c),qm(Q(8),x))],['the 4 is put on the carbon',qa(qm(Q(4),Q(p.c)),x)],['the hydrogen is counted as H₂, two atoms',qa(Q(p.c),qm(Q(2),x))]]),
  ln:(x,p,r)=>'g(CH₄) = λ_C + 4λ_H = '+p.c+' + 4 · '+qs(x)+' = '+r});
/* cut-stream: one pass round the loop, R(k+1) = (1 − s)(F + R(k)) */
nl('28·chme.pass',{cite:'the cut-stream technique',mk:()=>pick([{s:Q(1,2),F:100},{s:Q(1,2),F:60},{s:Q(1,4),F:100},{s:Q(1,10),F:100},{s:Q(1,3),F:30}]),
  say:(p,x,nm)=>'a recycle loop is solved unit by unit: fresh feed '+p.F+' kmol/h meets the guessed recycle of '+nm+' kmol/h at the mixer, the reactor turns '+qs(p.s)+' of what enters each pass, and the separator sends all the unturned feed back; give the next guess of the recycle, in kmol/h',
  f:(x,p)=>x.p>0?G_r28chme(qm(qsub(Q(1),p.s),qa(Q(p.F),x))):null,
  w:(x,p)=>W_r28chme(qm(qsub(Q(1),p.s),qa(Q(p.F),x)),[['the fresh feed is forgotten at the mixer',qm(qsub(Q(1),p.s),x)],['the turned share is sent back, not the unturned',qm(p.s,qa(Q(p.F),x))],['only the fresh feed passes the reactor, the recycle added after',qa(qm(qsub(Q(1),p.s),Q(p.F)),x)]]),
  ln:(x,p,r)=>'R = (1 − '+qs(p.s)+')('+p.F+' + '+qs(x)+') = '+r});
/* cut-stream: the gap to the answer shrinks by the slope round the loop each pass */
nl('28·chme.gap',{cite:'the cut-stream technique',mk:()=>pick([{s:Q(1,2),n:2},{s:Q(1,2),n:3},{s:Q(3,4),n:2},{s:Q(2,3),n:2},{s:Q(1,2),n:4}]),
  say:(p,x,nm)=>'a guessed recycle is '+nm+' kmol/h short of its settled value, and the reactor turns '+qs(p.s)+' of what enters each pass, so the slope round the loop is '+qs(qsub(Q(1),p.s))+'; give how far short it is after '+p.n+' more passes, in kmol/h',
  f:(x,p)=>x.p>0?G_r28chme(qm(x,qpow(qsub(Q(1),p.s),p.n))):null,
  w:(x,p)=>W_r28chme(qm(x,qpow(qsub(Q(1),p.s),p.n)),[['the share turned is taken as the slope round the loop',qm(x,qpow(p.s,p.n))],['the slope is used once, as for one pass',qm(x,qsub(Q(1),p.s))],['the slope is multiplied by the passes, not raised to them',qm(x,qm(Q(p.n),qsub(Q(1),p.s)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(qsub(Q(1),p.s))+')'+(p.n===2?'²':p.n===3?'³':'⁴')+' = '+r});
/* all-at-once: M = F + R and R = (1 − s)M give M = F/s at once */
nl('28·chme.mix',{cite:'the all-at-once technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a mixer takes fresh feed of '+nm+' kmol/h and the recycle, the reactor turns '+qs(p.s)+' of what enters, and all the unturned feed comes back; solve M = F + R and R = (1 − s)M together and give the flow through the mixer, in kmol/h',
  f:(x,p)=>x.p>0?G_r28chme(qd(x,p.s)):null,
  w:(x,p)=>W_r28chme(qd(x,p.s),[['the share turned is multiplied in, not divided',qm(x,p.s)],['the unturned share is divided by',qd(x,qsub(Q(1),p.s))],['only one pass of recycle is counted',qm(x,qsub(Q(2),p.s))],['the recycle alone is given',qd(qm(x,qsub(Q(1),p.s)),p.s)]]),
  ln:(x,p,r)=>'M = F ÷ s = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* meter-closing: each meter takes the miss times its doubt squared over the sum of the doubts squared */
nl('28·chme.close',{cite:'the meter-closing technique',mk:()=>{ const D=pick([[2,1,1,3],[1,2,2],[1,1,2],[2,2,1],[1,2,3]]); return {D,i:rint(0,D.length-1)}; },
  say:(p,x,nm)=>'a balance’s meters have doubts '+p.D.join(', ')+' t/h and the balance misses by '+nm+' t/h; closing the meters by the smallest weighed corrections, give the size of the correction to the meter with doubt '+p.D[p.i]+', in t/h',
  f:(x,p)=>{ if(!(x.p>0)) return null; const s=p.D.reduce((a,d)=>a+d*d,0); return G_r28chme(qm(x,Q(p.D[p.i]*p.D[p.i],s))); },
  w:(x,p)=>{ const s=p.D.reduce((a,d)=>a+d*d,0), t=p.D.reduce((a,d)=>a+d,0), d=p.D[p.i]; return W_r28chme(qm(x,Q(d*d,s)),[['the miss is shared evenly among the meters',qd(x,Q(p.D.length))],['the doubts are not squared',qm(x,Q(d,t))],['the miss is put on this meter alone',x],['the share goes as one over the doubt squared',qm(x,Q(1,d*d))]]); },
  ln:(x,p,r)=>{ const s=p.D.reduce((a,d)=>a+d*d,0), d=p.D[p.i]; return qs(x)+' × '+d+'² ÷ '+s+' = '+r; }});
/* wrong-meter: the miss over the meters' doubts added by squares */
nl('28·chme.test',{cite:'the wrong-meter technique',mk:()=>({D:pick([[2,1,2],[1,2,2,4],[3,4],[2,3,6],[2,4,4],[1,4,8]])}),
  say:(p,x,nm)=>'a balance misses by '+nm+' t/h and its meters have doubts '+p.D.join(', ')+' t/h; before closing, give how many doubts the miss is, the doubts added by squares',
  f:(x,p)=>{ if(!(x.p>0)) return null; const s=Math.round(Math.sqrt(p.D.reduce((a,d)=>a+d*d,0))); return G_r28chme(qd(x,Q(s))); },
  w:(x,p)=>{ const q2=p.D.reduce((a,d)=>a+d*d,0), s=Math.round(Math.sqrt(q2)), t=p.D.reduce((a,d)=>a+d,0); return W_r28chme(qd(x,Q(s)),[['the doubts are added plainly, not by squares',qd(x,Q(t))],['the sum of the squares is not rooted',qd(x,Q(q2))],['the miss is weighed against the largest doubt alone',qd(x,Q(Math.max(...p.D)))]]); },
  ln:(x,p,r)=>{ const q2=p.D.reduce((a,d)=>a+d*d,0); return qs(x)+' ÷ √('+p.D.map(d=>d+'²').join(' + ')+') = '+qs(x)+' ÷ '+Math.round(Math.sqrt(q2))+' = '+r; }});
sd('28·chme.figures','28·chme','ratios at rest, flows and misses',()=>pick([Q(3,2),Q(1),Q(3),Q(1,2),Q(4),Q(100),Q(50),Q(5),Q(15),Q(17),Q(30),Q(6),Q(2)]));
//@st
const SI_r28chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r28chme=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r28chme(v)&&v.p/v.q<=99999;
const V_r28chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r28chme(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lowest-G: moles of straight gas fed to moles branched at the settling mix, ξ = K/(1 + K) */
const WB_r28chme=(p,x)=>V_r28chme(qm(x,qd(p.K,qa(Q(1),p.K))),[[x,'the reactor is taken to turn all of it, beating the bottom of the bowl'],[qm(x,qd(Q(1),qa(Q(1),p.K))),'the share left straight is given'],[qm(x,p.K),'the ratio at rest is read as the moles turned per mole fed'],[qm(x,qd(p.K,qa(Q(2),p.K))),'the ratio is shared over 2 + K']]);
T('28·chme.branched','28·chme','moles','moles','the lowest-G technique',
  q=>{ if(!(q.v.p>0)) return null; const K=pk([Q(3,2),Q(1),Q(3),Q(1,3),Q(4)].filter(K=>OK_r28chme(qm(q.v,qd(K,qa(Q(1),K))))&&WB_r28chme({K},q.v).length===3)); return K?{K}:null; },
  p=>'that is the straight-chain gas fed to a reactor held where the ratio at rest of branched to straight is '+qs(p.K)+'; at the bottom of the bowl of free energy the branched share ξ obeys ξ/(1 − ξ) = K, the most any reactor there can give: find the moles branched at the settling mix',
  (p,x)=>qm(x,qd(p.K,qa(Q(1),p.K))),
  (p,x)=>WB_r28chme(p,x));
/* all-at-once: moles of fresh feed to moles through the mixer, M = F/s */
const WM_r28chme=(p,x)=>V_r28chme(qd(x,p.s),[[qm(x,p.s),'the share turned is multiplied in, not divided'],[qd(x,qsub_r28chme(Q(1),p.s)),'the unturned share is divided by'],[qm(x,qsub_r28chme(Q(2),p.s)),'only one pass of recycle is counted'],[qa(x,qm(x,p.s)),'the turned share is added to the feed']]);
const qsub_r28chme=(a,b)=>qa(a,qn(b));
T('28·chme.mixer','28·chme','moles','moles','the all-at-once technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([Q(1,2),Q(1,4),Q(2,5),Q(4,5),Q(1,5)].filter(s=>OK_r28chme(qd(q.v,s))&&WM_r28chme({s},q.v).length===3)); return s?{s}:null; },
  p=>'that is the fresh feed to a mixer, reactor and separator, where the reactor turns '+qs(p.s)+' of what enters and the separator returns all the unturned feed; writing M = F + R and R = (1 − s)M and solving them together: find the moles through the mixer',
  (p,x)=>qd(x,p.s),
  (p,x)=>WM_r28chme(p,x));
/* cut-stream: moles of fresh feed to moles of settled recycle, R = F(1 − s)/s */
const WR_r28chme=(p,x)=>V_r28chme(qd(qm(x,qsub_r28chme(Q(1),p.s)),p.s),[[qm(x,qsub_r28chme(Q(1),p.s)),'only the first pass round the loop is counted'],[qd(qm(x,p.s),qsub_r28chme(Q(1),p.s)),'the turned and unturned shares are swapped'],[qd(x,p.s),'the flow through the mixer is given, not the recycle'],[x,'the recycle is taken to match the fresh feed whatever the share']]);
T('28·chme.recycle','28·chme','moles','moles','the cut-stream technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([Q(1,4),Q(2,5),Q(4,5),Q(1,5),Q(3,4)].filter(s=>OK_r28chme(qd(qm(q.v,qsub_r28chme(Q(1),s)),s))&&WR_r28chme({s},q.v).length===3)); return s?{s}:null; },
  p=>'that is the fresh feed to a recycle loop solved unit by unit, the reactor turning '+qs(p.s)+' of what enters each pass and the separator returning all the unturned feed; the guessed recycle settles where R = (1 − s)(F + R): find the moles of recycle it settles at',
  (p,x)=>qd(qm(x,qsub_r28chme(Q(1),p.s)),p.s),
  (p,x)=>WR_r28chme(p,x));
/* meter-closing: tonnes of miss to tonnes of correction on one meter, the miss times d² over the sum of d² */
const DS_r28chme=[[2,1,1,3],[1,2,2],[1,1,2],[1,3],[3,4],[1,2]];
const WC_r28chme=(p,x)=>{ const s=p.D.reduce((a,d)=>a+d*d,0), t=p.D.reduce((a,d)=>a+d,0), d=p.d; return V_r28chme(qm(x,Q(d*d,s)),[[qd(x,Q(p.D.length)),'the miss is shared evenly among the meters'],[qm(x,Q(d,t)),'the doubts are not squared, so the share is '+d+' over '+t],[x,'the miss is put on this meter alone'],[qm(x,Q(1,d*d)),'the share goes as one over the doubt squared'],[qm(x,Q(d,s)),'the doubt is not squared on top']]); };
T('28·chme.correct','28·chme','tonnes','tonnes','the meter-closing technique',
  q=>{ if(!(q.v.p>0)) return null; const C=[]; DS_r28chme.forEach(D=>[...new Set(D)].forEach(d=>{ const s=D.reduce((a,e)=>a+e*e,0); if(OK_r28chme(qm(q.v,Q(d*d,s)))&&WC_r28chme({D,d},q.v).length===3) C.push({D,d}); })); return C.length?pk(C):null; },
  p=>'that is how far an hour’s steam balance misses, in against out, with '+p.D.length+' meters of doubt '+p.D.slice(0,-1).join(', ')+' and '+p.D[p.D.length-1]+' tonnes; closing the meters by the smallest weighed corrections, each meter takes the miss times its doubt squared over '+p.D.reduce((a,e)=>a+e*e,0)+', the sum of the doubts squared: find the correction to a meter of doubt '+p.d+', in tonnes',
  (p,x)=>qm(x,Q(p.d*p.d,p.D.reduce((a,e)=>a+e*e,0))),
  (p,x)=>WC_r28chme(p,x));
//@src
S('28·chme.s_feed','28·chme','moles','butane fed to a test reactor',()=>{ const n=pk([20,40,60,100,120,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' feeds straight-chain butane to a small test reactor at '+AT()+': '+n+' moles.'}; });
S('28·chme.s_miss','28·chme','tonnes','a steam balance that misses',()=>{ const n=pk([5,10,15,30,45,60]), w=pk(WHO); return {v:Q(n),story:w+' adds up an hour of steam meters at '+AT()+', boiler against users, and finds the balance misses by '+n+' tonnes.'}; });
