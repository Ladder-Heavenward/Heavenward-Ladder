/* 30·comp8 How Can a Computer Breed a Solution? (computing, rung 30). Techniques: parent-picking, pattern-count, chance-vector,
   bell-nudge, difference-step, small-change.
   Numbers only from the page: four timetables scored 1 to 4, a wheel spun four times, expected copies N times the share, spread
   N·p(1 − p); pointers in one spin round the expected count down or up; the one ranked r of N wins a drawn pair with chance
   (2r − 1)/N²; strings of 8 bits, 7 gaps, cuts made with chance 0.7, survival 1 − p_c·δ/(L − 1); p ← (1 − α)p + αb; the trial
   a + F(b − c) with F = 0.8, b − c with twice the pool's spread; a change of size d/10, the bell's cut r√n/(2d). Other scores, pool
   sizes, ratios and steps are made-up cases.
   No amount with a unit on the page, so no stations and no sources: number links only.
   No link: the bell-nudge technique's success-share rule widens by about 1.22 and narrows by about 0.82, rounded factors read off
   a table, so it has no exact amount; flips at 0.99 a fixed place make hundredths powers, so the pattern link leaves flips aside. */
//@nl
const W_r30comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r30comp8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r30comp8=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const FR_r30comp8=x=>qsub(x,Q(Math.floor(x.p/x.q)));
/* parent-picking: a wheel spun N times, scores adding to T; an answer scoring x expects N·x/T copies */
nl('30·comp8.copies',{cite:'the parent-picking technique',mk:()=>pick([{N:4,T:10},{N:4,T:20},{N:5,T:20},{N:6,T:30},{N:10,T:40},{N:8,T:12}]),
  say:(p,x,nm)=>'a pool of '+p.N+' answers has scores that add to '+p.T+', and a wheel with slices in proportion to score is spun '+p.N+' times; one answer scores '+nm+': give the copies it expects',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<p.T?G_r30comp8(qm(x,Q(p.N,p.T))):null; },
  w:(x,p)=>W_r30comp8(qm(x,Q(p.N,p.T)),[['its share of the total is given, not the copies',qm(x,Q(1,p.T))],['the score is taken as the copies',x],['one spin too few is counted',qm(x,Q(p.N-1,p.T))],['the share is multiplied by the total, not the spins',x]]),
  ln:(x,p,r)=>p.N+' × '+qs(x)+'/'+p.T+' = '+r});
/* parent-picking: the wheel's spread for an answer with share s = x/T over N spins, N·s(1 − s) */
nl('30·comp8.spread',{cite:'the parent-picking technique',mk:()=>pick([{N:4,T:4},{N:6,T:6},{N:10,T:10},{N:12,T:12},{N:5,T:5},{N:8,T:8}]),
  say:(p,x,nm)=>'a pool of '+p.N+' answers has scores that add to '+p.T+', and a wheel with slices in proportion to score is spun '+p.N+' times; one answer scores '+nm+': give the spread of its count of copies',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>=p.T) return null; const s=Q(n,p.T); return G_r30comp8(qm(Q(p.N),qm(s,qsub(Q(1),s)))); },
  w:(x,p)=>{ const s=qm(x,Q(1,p.T)); return W_r30comp8(qm(Q(p.N),qm(s,qsub(Q(1),s))),[['the expected copies are given, not the spread',qm(Q(p.N),s)],['the chance of a miss is left out',qm(Q(p.N),qm(s,s))],['one spin’s spread is given, not '+p.N+' spins’',qm(s,qsub(Q(1),s))]]); },
  ln:(x,p,r)=>p.N+' × '+qs(x)+'/'+p.T+' × (1 − '+qs(x)+'/'+p.T+') = '+r});
/* parent-picking: pointers in one spin round the expected count down or up; spread f(1 − f), f its part after the point */
nl('30·comp8.pointers',{cite:'the parent-picking technique',mk:()=>({}),
  say:(p,x,nm)=>'an answer expects '+nm+' copies, and its parents are picked by equally spaced pointers in one spin, so its count is the expected count rounded down or up; give the spread of its count',
  f:x=>{ if(!qpos(x)||x.q===1) return null; const f=FR_r30comp8(x); return G_r30comp8(qm(f,qsub(Q(1),f))); },
  w:x=>{ const f=FR_r30comp8(x); return W_r30comp8(qm(f,qsub(Q(1),f)),[['the chance of the extra copy is given, not the spread',f],['the chance of rounding down is given',qsub(Q(1),f)],['the part after the point is squared',qm(f,f)],['the spread is taken as 0, as if the count were sure',null]]); },
  ln:(x,p,r)=>{ const f=FR_r30comp8(x); return 'part after the point '+qs(f)+': '+qs(f)+' × (1 − '+qs(f)+') = '+r; }});
/* parent-picking: best of two drawn, N contests; the one ranked r from the bottom expects (2r − 1)/N copies */
nl('30·comp8.contest',{cite:'the parent-picking technique',mk:()=>({N:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a pool of '+p.N+' answers picks '+p.N+' parents, each by drawing two answers at random and keeping the better; one answer is ranked '+nm+' from the bottom: give the copies it expects',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=p.N?G_r30comp8(Q(2*n-1,p.N)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp8(Q(2*n-1,p.N),[['one contest’s chance is given, not the copies over '+p.N+' contests',Q(2*n-1,p.N*p.N)],['the 1 is left out of 2r − 1',Q(2*n,p.N)],['the ranks are taken as wheel slices',Q(2*n,p.N+1)],['every answer is taken to expect one copy',1]]); },
  ln:(x,p,r)=>'(2 × '+qs(x)+' − 1)/'+p.N+' = '+r});
/* pattern-count: m copies, fitness ratio f/f̄, span δ, cuts with chance p_c in strings of 8 bits (7 gaps), flips left aside */
nl('30·comp8.pattern',{cite:'the pattern-count technique',mk:()=>({k:pick([Q(6,5),Q(3,2),Q(5,4),Q(2)]),pc:pick([Q(7,10),Q(1,2)]),d:rint(1,6)}),
  say:(p,x,nm)=>'a pattern has '+nm+' copies in a pool of 8-bit strings, fitness '+qs(p.k)+' times the pool’s average and span '+p.d+'; cuts are made with chance '+qs(p.pc)+' at one of the 7 gaps, and flips are left aside: give the floor on its copies next round',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r30comp8(qm(qm(x,p.k),qsub(Q(1),qm(p.pc,Q(p.d,7))))):null; },
  w:(x,p)=>W_r30comp8(qm(qm(x,p.k),qsub(Q(1),qm(p.pc,Q(p.d,7)))),[['the span is divided by the 8 places, not the 7 gaps',qm(qm(x,p.k),qsub(Q(1),qm(p.pc,Q(p.d,8))))],['the cut is left out',qm(x,p.k)],['every cut is taken to fall, the chance '+qs(p.pc)+' left out',qm(qm(x,p.k),qsub(Q(1),Q(p.d,7)))],['the fitness ratio is left out',qm(x,qsub(Q(1),qm(p.pc,Q(p.d,7))))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' × (1 − '+qs(p.pc)+' × '+p.d+'/7) = '+r});
/* chance-vector: p ← (1 − α)p + αb */
nl('30·comp8.nudge',{cite:'the chance-vector technique',mk:()=>({a:pick([Q(1,10),Q(1,4),Q(1,2),Q(1,5)]),b:pick([0,1,1])}),
  say:(p,x,nm)=>'a chance vector holds '+nm+' for one bit, and the best sample of the round has that bit '+p.b+'; each chance moves '+qs(p.a)+' of the way toward the best sample’s bit: give the new chance',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?G_r30comp8(qa(qm(qsub(Q(1),p.a),x),qm(p.a,Q(p.b)))):null,
  w:(x,p)=>W_r30comp8(qa(qm(qsub(Q(1),p.a),x),qm(p.a,Q(p.b))),[['the weights are swapped',qa(qm(p.a,x),qm(qsub(Q(1),p.a),Q(p.b)))],['the step is added, not weighed',p.b?qa(x,p.a):qsub(x,p.a)],['the chance is moved all the way to the best bit',Q(p.b)],['the old chance is kept and the step forgotten',x]]),
  ln:(x,p,r)=>'(1 − '+qs(p.a)+') × '+qs(x)+' + '+qs(p.a)+' × '+p.b+' = '+r});
/* difference-step: one place of the trial, a + F(b − c) */
nl('30·comp8.trial',{cite:'the difference-step technique',mk:()=>{ const b=rint(0,6); let c=rint(0,6); if(c===b) c=b+1; return {b,c,F:pick([Q(4,5),Q(1,2),Q(3,4)])}; },
  say:(p,x,nm)=>'a difference step makes a trial from three pool members; in one place the first holds '+nm+', the second '+p.b+' and the third '+p.c+', and the scale is '+qs(p.F)+': give that place of the trial',
  f:(x,p)=>qpos(x)?G_r30comp8(qa(x,qm(p.F,Q(p.b-p.c)))):null,
  w:(x,p)=>W_r30comp8(qa(x,qm(p.F,Q(p.b-p.c))),[['the first member is left out',qm(p.F,Q(p.b-p.c))],['the scale is left out',qa(x,Q(p.b-p.c))],['the difference is taken the wrong way round',qa(x,qm(p.F,Q(p.c-p.b)))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.F)+' × ('+p.b+' − '+p.c+') = '+r});
/* difference-step: b − c of two independent members has twice the pool's spread */
nl('30·comp8.diffspread',{cite:'the difference-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a pool has spread '+nm+' in each place; two members b and c are drawn independently: give the spread of b − c in one place',
  f:x=>qpos(x)?G_r30comp8(qm(x,Q(2))):null,
  w:x=>W_r30comp8(qm(x,Q(2)),[['a difference is taken to have one member’s spread',x],['the width is doubled, so the spread is taken four times',qm(x,Q(4))],['the spreads are taken to cancel in a difference',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'spreads add: '+qs(x)+' + '+qs(x)+' = '+r});
/* small-change: a change of size d/k to a body of n traits; the bell's cut r√n/(2d) = √n/(2k) */
nl('30·comp8.cut',{cite:'the small-change technique',mk:()=>({k:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a body has '+nm+' traits and stands a distance d from the best; a random change of size d/'+p.k+' brings it nearer with chance about P(Z > r√n/(2d)): give the cut point on the standard bell',
  f:(x,p)=>{ const n=wh(x), s=n&&n>=4?RT_r30comp8(n):null; return s?G_r30comp8(Q(s,2*p.k)):null; },
  w:(x,p)=>{ const s=RT_r30comp8(wh(x)||0); return W_r30comp8(Q(s,2*p.k),[['the root is left off the count of traits',qm(x,Q(1,2*p.k))],['the 2 is left out',Q(s,p.k)],['the count of traits is left out',Q(1,2*p.k)]]); },
  ln:(x,p,r)=>'(d/'+p.k+') × √'+qs(x)+' ÷ (2d) = '+RT_r30comp8(wh(x))+'/'+(2*p.k)+' = '+r});
sd('30·comp8.counts','30·comp8','scores, ranks, copies and counts of traits',()=>pick([pick([1,2,3,4,5,6,7,8]),pick([4,9,16,25,36,100]),pick([Q(1,2),Q(1,4),Q(3,4),Q(8,5),Q(5,2),Q(2,5)]),pick([10,12,20])]));
