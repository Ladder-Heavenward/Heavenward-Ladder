/* 8·eng6 How Does a Weak Link Set the Limit? (engineering, rung 8). Techniques: weak-link, melt, set-force, once-or-reset.
   Numbers only from the page: a tow of hitch 15, chain 9, shackle 12 and rope 6 kN holding at most the least, 6; a weak link of 4 above
   working 3; tools drawing 10 A, a fuse of 13 A, a wire bearing 20 A; a valve face of 2 cm² and a spring of 120 N opening above
   60 N/cm²; a band 2 ≤ I ≤ 8, |I − 5| ≤ 3, tripping either side. The fuses 3, 5 and 13 A are the common plug-fuse ratings.
   Other strengths, faces, middles and half-widths are made-up cases. All techniques linked. */
//@nl
const W_r08eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* weak-link: a row of parts holds only while the load is at most every strength: the least of them */
nl('8·eng6.least',{cite:'the weak-link technique',mk:()=>({s:pick([[15,9,12],[8,10,14],[20,12,16],[6,9,7]])}),
  say:(p,x,nm)=>'a load passes in a row through parts that bear '+p.s[0]+', '+p.s[1]+' and '+p.s[2]+' kN and one more that bears '+nm+' kN; give the most the row holds, in kN',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1000))) return null; const m=Q(Math.min(...p.s)); return qlt(x,m)?x:m; },
  w:(x,p)=>{ const m=Q(Math.min(...p.s)), r=qlt(x,m)?x:m, M=Q(Math.max(...p.s)), all=qa(Q(p.s[0]+p.s[1]+p.s[2]),x);
    return W_r08eng6(r,[['the strongest part is taken',qlt(M,x)?x:M],['the strengths are added',all],['the last part is taken as the limit',x],['the least of the first three is taken, forgetting the last',m],['the second least is taken',[...p.s.map(v=>Q(v)),x].sort((a,b)=>a.p/a.q-b.p/b.q)[1]]]); },
  ln:(x,p,r)=>'least of '+p.s.join(', ')+' and '+qs(x)+' = '+r});
/* melt: the smallest plug fuse that stands the draw, set above the working current and below the wire's 20 A */
nl('8·eng6.fuse',{cite:'the melt technique',mk:()=>({}),
  say:(p,x,nm)=>'the tools on a circuit draw at most '+nm+' amps, and its wire bears up to 20 A before it overheats; plug fuses come at 3, 5 and 13 A: give the smallest fuse, in amps, that melts above the draw and below what the wire bears',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(13))) return null; return Q([3,5,13].find(v=>qlt(x,Q(v)))); },
  w:x=>{ const r=[3,5,13].find(v=>qlt(x,Q(v))); return W_r08eng6(Q(r),[3,5,13,20].filter(v=>v!==r).map(v=>[v===20?'the wire’s own limit is taken as the fuse':v<r?'a fuse at or below the draw is chosen, so it melts in ordinary work':'a larger fuse than needed is chosen, leaving less room below the wire',Q(v)])); },
  ln:(x,p,r)=>qs(x)+' < w < 20, smallest of 3, 5, 13 above '+qs(x)+': '+r});
/* once-or-reset: a band about a middle m with half-width h trips when |I − m| > h, at m − h and m + h */
nl('8·eng6.trip',{cite:'the once-or-reset technique',mk:()=>({h:pick([1,2,3,4]),lo:pick([true,false])}),
  say:(p,x,nm)=>'a cut-out guards a band of current with middle '+nm+' amps and half-width '+p.h+', tripping when |I − m| > '+p.h+'; give the trip value on the '+(p.lo?'low':'high')+' side, in amps',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(900))) return null; const r=p.lo?qsub(x,Q(p.h)):qa(x,Q(p.h)); return qpos(r)?r:null; },
  w:(x,p)=>W_r08eng6(p.lo?qsub(x,Q(p.h)):qa(x,Q(p.h)),[[p.lo?'the high side is given':'the low side is given',p.lo?qa(x,Q(p.h)):qsub(x,Q(p.h))],['the whole width is taken off or added',p.lo?qsub(x,Q(2*p.h)):qa(x,Q(2*p.h))],['the width of the band is given',Q(2*p.h)],['the middle is given',x]]),
  ln:(x,p,r)=>'trip at m '+(p.lo?'−':'+')+' h = '+qs(x)+(p.lo?' − ':' + ')+p.h+' = '+r});
sd('8·eng6.counts','8·eng6','strengths, draws and middles',()=>pick([pick([2,4,6,10,11]),pick([5,6,9,12,16])]));
//@st
const V_r08eng6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* set-force: newtons of a valve's spring to kilopascals of set pressure, force over area, 1 N/cm² = 10 kPa */
T('8·eng6.valve','8·eng6','newtons','kilopascals','the set-force technique',
  q=>{ const A=pk([2,4,5,8,10].filter(A=>{ const v=qd(qm(q.v,Q(10)),Q(A)); return nice(v)&&qf(v)<=60000; })); return A?{A}:null; },
  p=>'that is the force of the spring holding a relief valve shut on a face of '+p.A+' square centimetres; the valve opens when pressure times area passes the spring’s force, so its set pressure is the force over the area, and a newton a square centimetre is 10 kilopascals: find the set pressure in kilopascals',
  (p,x)=>qd(qm(x,Q(10)),Q(p.A)),
  (p,x)=>V_r08eng6(qd(qm(x,Q(10)),Q(p.A)),[[qm(x,Q(10*p.A)),'the force is multiplied by the area'],[qd(x,Q(p.A)),'the answer is left in newtons a square centimetre'],[qm(x,Q(10)),'the area is left out'],[qd(Q(10*p.A),x),'the area is put over the force']]));
//@src
S('8·eng6.s_valve','8·eng6','newtons','a relief valve’s spring',()=>{ const n=pk([60,100,120,200,300]), w=pk(WHO); return {v:Q(n),story:w+' tests the spring of a relief valve at '+AT()+': it holds the valve shut with '+n+' newtons.'}; });
