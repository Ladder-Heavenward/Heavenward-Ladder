/* 30·stat25 How Do You Draw From a Belief You Cannot Add Up? (statistics, rung 30). Techniques: propose-accept, one-at-a-time,
   agreement, sliding, past-start, even-visit, live-point.
   Numbers only from the page: accept with chance the least of 1 and π(b)J(b → a) over π(a)J(a → b), or π(b) over π(a) + π(b);
   a yes tray of two seeds has two sprouts with chance θ/(2 − θ) (θ = 1/2: 1/3); the pooled spread (n − 1)/n · W + B/n;
   sliding on U = θ²/2 with a step 0.5: half a push, a whole move, half a push (θ = 1, p = 1: θ to 1.375); ten dice and their
   totals, the least total one way.
   Heights, chances and counts are plain numbers, so number links only. No link: the agreement ratio is a square root, and the
   live-point shares e^(−i/N) are not exact; past-start works on whole states of one dealt chain, not on an amount. */
//@nl
const W_r30stat25=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const M_r30stat25=v=>qlt(Q(1),v)?Q(1):v;
/* propose-accept: accept with chance the least of 1 and the height ratio times the proposals' own ratio */
nl('30·stat25.accept',{cite:'the propose-accept technique',mk:()=>pick([{j:Q(1),t:'as often as'},{j:Q(1,2),t:'half as often as'},{j:Q(2),t:'twice as often as'},{j:Q(1,3),t:'a third as often as'},{j:Q(3),t:'three times as often as'}]),
  say:(p,x,nm)=>'a chain at a proposes a move to b, where the belief’s height is '+nm+' times the height at a, and the move from b back to a would be proposed '+p.t+' this one; give the chance of accepting',
  f:(x,p)=>qpos(x)?M_r30stat25(qm(x,p.j)):null,
  w:(x,p)=>W_r30stat25(M_r30stat25(qm(x,p.j)),[['the proposals’ own ratio is left out',M_r30stat25(x)],['the proposals’ ratio is turned upside down',M_r30stat25(qd(x,p.j))],['the chance is not capped at 1',qm(x,p.j)],['the gentler rule is mixed in, the ratio over one more',qd(qm(x,p.j),qa(Q(1),qm(x,p.j)))]]),
  ln:(x,p,r)=>'least of 1 and '+qs(x)+' × '+qs(p.j)+' = '+r});
/* propose-accept: the gentler rule accepts with chance π(b) over π(a) + π(b), a ratio x over 1 + x */
nl('30·stat25.gentle',{cite:'the propose-accept technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain with a symmetric proposal moves from a toward b, where the belief’s height is '+nm+' times the height at a; by the gentler rule, give the chance of accepting, π(b) over π(a) + π(b)',
  f:x=>qpos(x)?qd(x,qa(Q(1),x)):null,
  w:x=>W_r30stat25(qd(x,qa(Q(1),x)),[['the ratio of heights is taken as the chance',x],['the chance of staying is given',qd(Q(1),qa(Q(1),x))],['the least of 1 and the ratio is taken, the other rule',M_r30stat25(x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* one-at-a-time: a tray of two seeds with at least one sprout has two with chance θ/(2 − θ) */
nl('30·stat25.two',{cite:'the one-at-a-time technique',mk:()=>({}),
  say:(p,x,nm)=>'each seed sprouts with chance '+nm+', a tray holds two seeds, and a tray is known to have at least one sprout; give the chance it has two, the given chance drawn from for the hidden count',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(x,qsub(Q(2),x)):null,
  w:x=>W_r30stat25(qd(x,qsub(Q(2),x)),[['the yes is not used, so the plain chance of two is given',qm(x,x)],['the chance of exactly one sprout is given',qd(qm(Q(2),qsub(Q(1),x)),qsub(Q(2),x))],['the sprouting chance itself is given',x]]),
  ln:(x,p,r)=>'θ² ÷ (θ² + 2θ(1 − θ)) = θ/(2 − θ) = '+qs(x)+' ÷ (2 − '+qs(x)+') = '+r});
/* agreement: the pooled guess of the spread, (n − 1)/n · W + B/n */
nl('30·stat25.pool',{cite:'the agreement technique',mk:()=>pick([{n:2,b:Q(1,2)},{n:4,b:Q(1,4)},{n:4,b:Q(1)},{n:3,b:Q(1,3)},{n:5,b:Q(1,5)}]),
  say:(p,x,nm)=>'several chains each keep '+p.n+' draws, their average within-chain spread W is '+nm+' and the spread of their averages, B/n, is '+qs(p.b)+'; give the pooled guess of the spread',
  f:(x,p)=>qpos(x)?qa(qm(x,Q(p.n-1,p.n)),p.b):null,
  w:(x,p)=>W_r30stat25(qa(qm(x,Q(p.n-1,p.n)),p.b),[['the (n − 1)/n is left off',qa(x,p.b)],['the spread between chains is left out',qm(x,Q(p.n-1,p.n))],['the two spreads are averaged',qm(qa(x,p.b),Q(1,2))]]),
  ln:(x,p,r)=>(p.n-1)+'/'+p.n+' × '+qs(x)+' + '+qs(p.b)+' = '+r});
/* sliding: on U = θ²/2 with step ε, half a push then a whole move: θ + ε(p − εθ/2) */
nl('30·stat25.slide',{cite:'the sliding technique',mk:()=>pick([{e:Q(1,2),p:1},{e:Q(1,2),p:2},{e:Q(1),p:1},{e:Q(1),p:2}]),
  say:(p,x,nm)=>'a ball slides on the landscape U = θ²/2, whose slope is θ, from θ = '+nm+' with a push of '+p.p+' and a step of '+qs(p.e)+'; take half a push from the slope, then a whole move: give where θ is then',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(x,qm(p.e,qsub(Q(p.p),qm(qm(p.e,Q(1,2)),x)))); return qpos(r)?r:null; },
  w:(x,p)=>W_r30stat25(qa(x,qm(p.e,qsub(Q(p.p),qm(qm(p.e,Q(1,2)),x)))),[['the half push is left out',qa(x,qm(p.e,Q(p.p)))],['a whole push is taken first, not half',qa(x,qm(p.e,qsub(Q(p.p),qm(p.e,x))))],['the move is not scaled by the step',qa(x,qsub(Q(p.p),qm(qm(p.e,Q(1,2)),x)))]]),
  ln:(x,p,r)=>'push '+p.p+' − '+qs(qm(p.e,Q(1,2)))+' × '+qs(x)+', then θ = '+qs(x)+' + '+qs(p.e)+' × that = '+r});
/* even-visit: n dice show a total two above the least in C(n + 1, 2) ways */
nl('30·stat25.ways',{cite:'the even-visit technique',mk:()=>({}),
  say:(p,x,nm)=>'a walk counts how many ways '+nm+' dice can show each total; give how many ways they show a total two above the least',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r30stat25(Q(n*(n+1)/2),[['only one die is moved up two',n],['only two dice each moved up one are counted',n*(n-1)/2],['each die is taken to have two ways',2*n]]); },
  ln:(x,p,r)=>'one die up two: '+qs(x)+'; two dice up one: '+(wh(x)*(wh(x)-1)/2)+'; '+qs(x)+' + '+(wh(x)*(wh(x)-1)/2)+' = '+r});
sd('30·stat25.counts','30·stat25','ratios, chances, spreads and dice',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(2),Q(3)]),pick([2,3,4,5,6,10]),pick([Q(1,2),Q(1),Q(2),Q(4)])]));
