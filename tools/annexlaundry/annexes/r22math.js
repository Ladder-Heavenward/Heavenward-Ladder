/* 22·math Can a Stack of Books Lean Out Forever? (analysis and calculus, rung 22). Techniques: lean-out, stretch-share, staged-carry,
   shift-and-subtract, no-better-than-nine, thin-horn, hiding-shells. Numbers only from the page: block k + 1 juts 1/(2(k + 1)), the
   lean is half the harmonic sum (four books 25/24); a stretch share is the step over the path's length then; doubling the path makes
   the shares a geometric sum that settles at twice the first; n loads cost 2n − 1 walks a stretch (mule eats one apple a km);
   Σ k rᵏ = r/(1 − r)² (coin 2, die 6); doubling turning points give walks 1 + 2Sₖ₊₁/xₖ, heading to 9; the horn holds π(1 − 1/b);
   hiding shells add to one shell's light over p, and k shells cover 1 − (1 − p)ᵏ of the sky. The fodder in kilograms and the mule's
   eating rate are made-up cases of the page's staged carry.
   No link: the skin of the horn (2π ln b) and the walk's ceiling over a forest are not exact rationals. */
//@nl
const W_r22math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const H_r22math=n=>{ let s=Q(0); for(let k=1;k<=n;k++) s=qa(s,Q(1,k)); return s; };
/* lean-out: the block under the top k juts 1/(2(k + 1)) past the next */
nl('22·math.jut',{cite:'the lean-out technique',mk:()=>({}),
  say:(p,x,nm)=>'in a stack with one block on each level, the blocks resting on one block number '+nm+', and together they balance on its edge; give how far that block juts past the block under it, in block lengths',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=5?Q(1,2*(k+1)):null; },
  w:x=>{ const k=wh(x); return W_r22math(Q(1,2*(k+1)),[['the count of blocks it carries is used without the block itself',Q(1,2*k)],['the half is forgotten',Q(1,k+1)],['every block is taken to jut half a length, like the top one',Q(1,2)],['the jut is taken to grow with the load',Q(k+1,2)]]); },
  ln:(x,p,r)=>'1 ÷ (2 · ('+qs(x)+' + 1)) = '+r});
/* lean-out: the whole lean of n blocks is half the harmonic sum */
nl('22·math.lean',{cite:'the lean-out technique',mk:()=>({}),
  say:(p,x,nm)=>'a stack of '+nm+' equal blocks, one on each level, leans out as far as it can past a table’s edge; give the lean of its top block, in block lengths',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=3?qm(H_r22math(n),Q(1,2)):null; },
  w:x=>{ const n=wh(x); return W_r22math(qm(H_r22math(n),Q(1,2)),[['the half is forgotten: the harmonic sum itself',H_r22math(n)],['every block is taken to jut half a length',Q(n,2)],['only the top block’s jut is counted',Q(1,2)],['the bottom block’s jut is left out',qm(H_r22math(n-1),Q(1,2))]]); },
  ln:(x,p,r)=>'½(1 + ½'+(wh(x)===3?' + ⅓':'')+') = '+r});
/* stretch-share: the share walked in one step is the step over the path's length then */
nl('22·math.share',{cite:'the stretch-share technique',mk:()=>({c:pick([1,2,3])}),
  say:(p,x,nm)=>'a path that stretches evenly is '+nm+' metres long during one step, and a walker covers '+p.c+' metre'+(p.c===1?'':'s')+' of it in that step; give the stretch share of the step',
  f:(x,p)=>qpos(x)&&qlt(Q(p.c),x)?qd(Q(p.c),x):null,
  w:(x,p)=>W_r22math(qd(Q(p.c),x),[['the share is turned over',qd(x,Q(p.c))],['the distance is added instead of the share',Q(p.c)],['the length after the next stretch of one metre is used',qd(Q(p.c),qa(x,Q(1)))]]),
  ln:(x,p,r)=>p.c+' ÷ '+qs(x)+' = '+r});
/* stretch-share: a path that doubles each step makes the shares a geometric sum, settling at twice the first */
nl('22·math.double',{cite:'the stretch-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a walker’s first step covers one part in '+nm+' of a path, and the path then doubles in length after every step while the step stays the same; give the share of the path the walker can ever cover',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(2,n):null; },
  w:x=>{ const n=wh(x); return W_r22math(Q(2,n),[['only the first step is counted',Q(1,n)],['the shares are taken to wander, so the walker arrives',Q(1)],['only the first two steps are added',Q(3,2*n)],['the share is turned over',Q(n,2)]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' · (1 + ½ + ¼ + ⋯) = 2/'+qs(x)+' = '+r});
/* staged-carry: with n loads still to move, each stretch is walked 2n − 1 times */
nl('22·math.walks',{cite:'the staged-carry technique',mk:()=>({}),
  say:(p,x,nm)=>'a carrier moves a pile of '+nm+' full loads forward in stages, one load at a time, coming back for each load but the last; give how many times each stretch is walked',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r22math(Q(2*n-1),[['a walk back is counted for the last load too',2*n],['each load is taken to need one walk only',n],['a walk back is added for the carrier’s return home',2*n+1]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 1 = '+r});
/* shift-and-subtract: Σ k rᵏ = r/(1 − r)² */
nl('22·math.mean',{cite:'the shift-and-subtract technique',mk:()=>({}),
  say:(p,x,nm)=>'an endless sum adds pieces k · rᵏ for k = 1, 2, 3, … with r = '+nm+'; give the sum',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(x,qm(qa(Q(1),qn(x)),qa(Q(1),qn(x)))):null,
  w:x=>{ const u=qa(Q(1),qn(x)); return W_r22math(qd(x,qm(u,u)),[['the shifted copy’s geometric sum is not divided by 1 − r again',qd(x,u)],['the powers are started one too low, as if the pieces were (k + 1)rᵏ',qd(Q(1),qm(u,u))],['the counts are forgotten, leaving a plain geometric sum from 1',qd(Q(1),u)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(x)+')² = '+r});
/* shift-and-subtract: the mean wait for a first success of chance p a try is 1/p */
nl('22·math.wait',{cite:'the shift-and-subtract technique',mk:()=>({}),
  say:(p,x,nm)=>'each try succeeds with chance '+nm+', the tries independent, and tries go on until the first success; give the number of tries on average, the sum of each count times its chance',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(Q(1),x):null,
  w:x=>{ const u=qa(Q(1),qn(x)); return W_r22math(qd(Q(1),x),[['the failures before the success are counted, not the tries',qd(u,x)],['the chance of failure is used in place of success',qd(Q(1),u)],['the chance is taken as the wait',x]]); },
  ln:(x,p,r)=>'Σ k (1 − p)ᵏ⁻¹ p = 1/p = 1 ÷ '+qs(x)+' = '+r});
/* shift-and-subtract on a finite sum: Sₙ = 1·½ + 2·¼ + … + n·(½)ⁿ = 2 − (n + 2)/2ⁿ */
nl('22·math.finite',{cite:'the shift-and-subtract technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin’s pieces k · (½)ᵏ are added for k = 1 to '+nm+', a finite sum; give it',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(Math.pow(2,n+1)-n-2,Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x), P=Math.pow(2,n); return W_r22math(Q(2*P-n-2,P),[['the endless sum is given',Q(2)],['the counts are forgotten, leaving 1 − (½)ⁿ',Q(P-1,P)],['the end piece is put one place off',Q(2*P-n-1,P)]]); },
  ln:(x,p,r)=>'2 − ('+qs(x)+' + 2)/2^'+qs(x)+' = '+r});
/* no-better-than-nine: doubling turning points 1, 2, 4, …; gate just past xₖ: walk over distance 1 + 2Sₖ₊₁/xₖ */
nl('22·math.nine',{cite:'the no-better-than-nine technique',mk:()=>({}),
  say:(p,x,nm)=>'a searcher of a line swaps sides each trip, with turning points 1, 2, 4, 8, … units, and the gate lies just past turning point number '+nm+'; give the walk over the gate’s distance, 1 + 2Sₖ₊₁/xₖ',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=5?qa(Q(1),Q(2*(Math.pow(2,k+1)-1),Math.pow(2,k-1))):null; },
  w:x=>{ const k=wh(x), xk=Math.pow(2,k-1); return W_r22math(qa(Q(1),Q(2*(Math.pow(2,k+1)-1),xk)),[['the long-run limit is given',9],['the running total is stopped one trip early',qa(Q(1),Q(2*(Math.pow(2,k)-1),xk))],['each trip is counted one way only',qa(Q(1),Q(Math.pow(2,k+1)-1,xk))]]); },
  ln:(x,p,r)=>{ const k=wh(x); return '1 + 2 · '+(Math.pow(2,k+1)-1)+' ÷ '+Math.pow(2,k-1)+' = '+r; }});
/* thin-horn: the horn from x = 1 to b under 1/x holds π(1 − 1/b) */
nl('22·math.horn',{cite:'the thin-horn technique',mk:()=>({}),
  say:(p,x,nm)=>'a horn is spun from y = 1/x between x = 1 and x = '+nm+'; give its volume as a multiple of π',
  f:x=>qpos(x)&&qlt(Q(1),x)?qa(Q(1),qn(qd(Q(1),x))):null,
  w:x=>W_r22math(qa(Q(1),qn(qd(Q(1),x))),[['only the cut-off end, 1/b, is given',qd(Q(1),x)],['the endless horn’s volume is given',Q(1)],['the area under 1/x² is taken as b − 1',qa(x,Q(-1))]]),
  ln:(x,p,r)=>'1 − 1 ÷ '+qs(x)+' = '+r});
/* hiding-shells: equal shells each hiding share p: Σ (1 − p)ᵏ = 1/p shells' light */
nl('22·math.hide',{cite:'the hiding-shells technique',mk:()=>({}),
  say:(p,x,nm)=>'endless equal shells of stars each send the same light, and each hides a share '+nm+' of what lies behind it; give the light that reaches us, in units of one shell’s light',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(Q(1),x):null,
  w:x=>{ const u=qa(Q(1),qn(x)); return W_r22math(qd(Q(1),x),[['the share let through is used in place of the share hidden',qd(Q(1),u)],['the nearest shell, hidden by none, is left out',qd(u,x)],['hiding is taken to leave one shell only',Q(1)]]); },
  ln:(x,p,r)=>'Σ (1 − p)ᵏ = 1/p = 1 ÷ '+qs(x)+' = '+r});
/* hiding-shells: k shells each hiding share p cover 1 − (1 − p)ᵏ of the sky */
nl('22·math.cover',{cite:'the hiding-shells technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'each shell of stars hides a share '+nm+' of what lies behind it; give the share of the sky that the first '+p.k+' shells cover together',
  f:(x,p)=>{ if(!(qpos(x)&&qlt(x,Q(1)))) return null; let u=Q(1); for(let i=0;i<p.k;i++) u=qm(u,qa(Q(1),qn(x))); return qa(Q(1),qn(u)); },
  w:(x,p)=>{ let u=Q(1), pp=Q(1); for(let i=0;i<p.k;i++){ u=qm(u,qa(Q(1),qn(x))); pp=qm(pp,x); } return W_r22math(qa(Q(1),qn(u)),[['the small-share shortcut kp is used where the share is not small',qm(x,Q(p.k))],['the light let through is given',u],['the shares are multiplied',pp]]); },
  ln:(x,p,r)=>'1 − (1 − '+qs(x)+')^'+p.k+' = '+r});
sd('22·math.counts','22·math','blocks, loads, turning points and shares',()=>pick([pick([1,2,3,4,5]),pick([2,3,4,5,6,10,12]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)]),pick([Q(3,2),Q(4,3),2,3,4,6])]));
//@st
/* staged-carry: kilometres of stretch to kilograms of fodder eaten, walked 2n − 1 times with n loads to move */
T('22·math.carry','22·math','kilometres','kilograms','the staged-carry technique',
  q=>{ const c=pk([[2,1],[3,1],[2,2],[3,2],[4,1]].filter(([n,e])=>{ const v=qm(q.v,Q((2*n-1)*e)); return nice(v)&&[1,2,5,10].includes(v.q)&&qf(v)<=999; })); return c?{n:c[0],e:c[1]}:null; },
  p=>'that is a stretch of a crossing walked by a pack mule that eats '+p.e+' kg of fodder for each kilometre it walks, loaded or not, while '+p.n+' full loads are still to move; each stretch is walked once for every load and once back for every load but the last: find the fodder the pile loses over it, in kilograms',
  (p,x)=>qm(x,Q((2*p.n-1)*p.e)),
  (p,x)=>[[qm(x,Q(2*p.n*p.e)),'a walk back is counted for the last load too'],[qm(x,Q(p.n*p.e)),'each load is taken to be walked once'],[qm(x,Q(p.e)),'the stretch is taken to be walked once']]);
//@src
S('22·math.s_waste','22·math','kilometres','a stretch of a crossing',()=>{ const n=pk([10,20,25,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' plans to carry fodder across a waste from '+AT()+' in stages; the first stage is '+n+' km.'}; });
