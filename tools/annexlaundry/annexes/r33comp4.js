/* 33·comp4 How Do You Undo a Blur? (computing, rung 33). Techniques: pushed-back, early-stop, jump-total, turns, memory, backward-state.
   No amount with a real unit on the page (pixels, readings and charges are plain numbers), so no stations and no sources: number links
   on what the page computes. Numbers from the page: ω below 2 over the square of the largest stretch; a charge of about 1/(ωk) after
   k steps; two readings 0 and 1 keep a jump shrunk by 2λ until λ reaches 1/2, then merge; a jump J split into n steps costs J²/n
   squared and J plain; each round of turns shrinks the distance by cos²α; dropping onto x + y = 2 ((1, 0.5) to (1.25, 0.75));
   1001 solves by nudging against 2. Readings, charges and angles other than the page's are cases.
   No link: the memory technique keeps two-number corrections for each set, which a single number in hand cannot carry. */
//@nl
const W_r33comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33comp4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* pushed-back: the largest ω that keeps the walk sound, 2 over the square of A's largest stretch */
nl('33·comp4.omega',{cite:'the pushed-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a blur is undone by repeating x ← x + ωAᵀ(b − Ax), and the blur’s largest stretch is '+nm+'; give the bound ω must stay below for the corrections to settle',
  f:x=>qpos(x)&&x.p<=30?G_r33comp4(qd(Q(2),qm(x,x))):null,
  w:x=>W_r33comp4(qd(Q(2),qm(x,x)),[['the stretch is not squared',qd(Q(2),x)],['the 2 is left out',qd(Q(1),qm(x,x))],['the bound is turned over',qd(qm(x,x),Q(2))]]),
  ln:(x,p,r)=>'ω < 2/σ² = 2/'+qs(x)+'² = '+r});
/* early-stop: k steps act as a charge of about 1/(ωk) */
nl('33·comp4.charge',{cite:'the early-stop technique',mk:()=>({w:pick([Q(1),Q(1,2),Q(3,2),Q(1,4)])}),
  say:(p,x,nm)=>'the pushed-back correction with ω = '+qs(p.w)+' is stopped after '+nm+' steps; give the charge on large answers that stopping acts as',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k<=40?G_r33comp4(qd(Q(1),qm(p.w,x))):null; },
  w:(x,p)=>W_r33comp4(qd(Q(1),qm(p.w,x)),[['the charge is taken to grow with the steps',qm(p.w,x)],['ω is left out',qd(Q(1),x)],['ω is put on top',qd(p.w,x)]]),
  ln:(x,p,r)=>'λ ≈ 1/(ωk) = 1/('+qs(p.w)+' · '+qs(x)+') = '+r});
/* jump-total: two readings cleaned with charge λ: the jump shrinks by 2λ, or the two merge once λ reaches half the jump */
nl('33·comp4.jump',{cite:'the jump-total technique',mk:()=>pick([{a:0,b:1},{a:0,b:2},{a:1,b:3},{a:2,b:6},{a:0,b:4},{a:3,b:5}]),
  say:(p,x,nm)=>'two neighbouring readings '+p.a+' and '+p.b+' are cleaned by making half the squared misfit plus '+nm+' times the jump total least; give the cleaned upper reading',
  f:(x,p)=>{ if(!qpos(x)||x.q>12) return null; const h=Q(p.b-p.a,2); return G_r33comp4(qlt(x,h)?qsub(Q(p.b),x):Q(p.a+p.b,2)); },
  w:(x,p)=>{ const h=Q(p.b-p.a,2), r=qlt(x,h)?qsub(Q(p.b),x):Q(p.a+p.b,2); return W_r33comp4(r,[['the whole shrink of 2λ is taken off the upper reading',qsub(Q(p.b),qm(Q(2),x))],['squared jumps are charged, which never merges the two',qa(Q(p.a+p.b,2),qd(Q(p.b-p.a),qm(Q(2),qa(Q(1),qm(Q(4),x)))))],['the reading is taken as kept',Q(p.b)],[qlt(x,h)?'the two are taken to merge already':'the jump is taken to survive, shrunk by λ',qlt(x,h)?Q(p.a+p.b,2):qsub(Q(p.b),x)]]); },
  ln:(x,p,r)=>(qlt(x,Q(p.b-p.a,2))?'λ = '+qs(x)+' is below half the jump: '+p.b+' − '+qs(x)+' = ':'λ = '+qs(x)+' is at least half the jump, so the two merge: ('+p.a+' + '+p.b+')/2 = ')+r});
/* jump-total: a jump J split into n even steps costs J²/n when squares are charged */
nl('33·comp4.ramp',{cite:'the jump-total technique',mk:()=>({n:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a jump of '+nm+' is split into a ramp of '+p.n+' even steps; give the charge on the ramp when each step is charged by its square',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=30?G_r33comp4(qd(qm(x,x),Q(p.n))):null,
  w:(x,p)=>W_r33comp4(qd(qm(x,x),Q(p.n)),[['each step is charged by its plain size, which keeps the whole jump',x],['the single jump’s squared charge is kept',qm(x,x)],['each step is squared but only one is counted',qd(qm(x,x),Q(p.n*p.n))]]),
  ln:(x,p,r)=>p.n+' · ('+qs(x)+'/'+p.n+')² = '+qs(x)+'²/'+p.n+' = '+r});
/* turns: closest points in turn on two flat pieces at angle α shrink the distance by cos²α a round */
nl('33·comp4.turns',{cite:'the turns technique',mk:()=>pick([{a:60,c:Q(1,4)},{a:45,c:Q(1,2)},{a:30,c:Q(3,4)}]),
  say:(p,x,nm)=>'closest points are taken in turn on two flat pieces that cross at '+p.a+'°, starting '+nm+' from their overlap; give the distance after two rounds',
  f:(x,p)=>qpos(x)?G_r33comp4(qm(x,qm(p.c,p.c))):null,
  w:(x,p)=>W_r33comp4(qm(x,qm(p.c,p.c)),[['only one round is taken',qm(x,p.c)],['the share taken off is used as the share kept',qm(x,qm(qsub(Q(1),p.c),qsub(Q(1),p.c)))],['the two rounds’ shares are added, not multiplied',qm(x,qm(Q(2),p.c))]]),
  ln:(x,p,r)=>'cos²'+p.a+'° = '+qs(p.c)+' a round: '+qs(x)+' · ('+qs(p.c)+')² = '+r});
/* turns: dropping a point onto the line x + y = c moves both coordinates by half the excess */
nl('33·comp4.drop',{cite:'the turns technique',mk:()=>pick([{b:Q(1,2),c:2},{b:Q(0),c:2},{b:Q(1),c:3},{b:Q(1,2),c:3},{b:Q(2),c:4}]),
  say:(p,x,nm)=>'a two-dot picture has its first dot at '+nm+' and its second at '+qs(p.b)+', and is dropped onto the closest point of the line x + y = '+p.c+'; give the new first dot',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qa(qsub(x,p.b),Q(p.c)),Q(2)); return G_r33comp4(r); },
  w:(x,p)=>W_r33comp4(qd(qa(qsub(x,p.b),Q(p.c)),Q(2)),[['only the first dot is moved, the second held',qsub(Q(p.c),p.b)],['the new second dot is given',qd(qa(qsub(p.b,x),Q(p.c)),Q(2))],['the excess is taken off the second dot only, the first kept',x],['the half excess is added, not taken off',qd(qa(qm(Q(3),x),qsub(p.b,Q(p.c))),Q(2))]]),
  ln:(x,p,r)=>'x − (x + y − '+p.c+')/2 = '+qs(x)+' − ('+qs(x)+' + '+qs(p.b)+' − '+p.c+')/2 = '+r});
/* backward-state: solves saved, n + 1 by nudging against 2 */
nl('33·comp4.solves',{cite:'the backward-state technique',mk:()=>({}),
  say:(p,x,nm)=>'a heat model of a wall has '+nm+' pieces, each with its own conductivity, and the slope of one misfit along every one is wanted; give how many solves the backward state saves against nudging each input',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r33comp4(Q(n-1),[['the nudging count is given, not the saving',Q(n+1)],['the solve with no nudge is forgotten',Q(n-2)],['the backward way is taken to need one solve, not two',Q(n)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) − 2 = '+r});
sd('33·comp4.counts','33·comp4','stretches, steps, readings and pieces',()=>pick([pick([Q(1),Q(2),Q(1,2),Q(3,2)]),pick([4,5,8,10,12,20]),pick([Q(1,4),Q(1,3),Q(3,4),Q(3,2)]),pick([3,4,6,8,12])]));
