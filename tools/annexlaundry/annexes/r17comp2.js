/* 17·comp2 How Well Can You Do Without Knowing What Comes Next? (computing, rung 17). Techniques: doubling, trace, hindsight,
   halving, weight. Numbers only from the page: a gate just past turning point 2ᵏ costs a walk of 9 · 2ᵏ − 2 (34 for 4); turning
   points growing by r give a ratio heading to 1 + 2r²/(r − 1) (9 for 2, 10 for 3); least-recent ≤ k(hindsight + 1); a trace always
   asking for the page just thrown out, among k + 1 pages, makes least-recent fault every time and hindsight at most once in k;
   a mistake leaves at most ¾ of the weight, (1 + β)/2 with a factor β. Other turning points, frame counts and weights are cases.
   No link: the mistake bound itself, (m ln 2 + ln n) ÷ ln (4/3), is never exact; the clue weights double and halve on a rule that
   needs the whole vote, not one number. */
//@nl
const W_r17comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* doubling: turning points growing by a factor r give a ratio to hindsight heading to 1 + 2r²/(r − 1) */
nl('17·comp2.ratio',{cite:'the doubling technique',mk:()=>({}),
  say:(p,x,nm)=>'a searcher along a line in fog walks out and back to turning points that grow by a factor of '+nm+' each time, swapping sides; give the ratio to hindsight the plan heads to as the turning points grow',
  f:x=>{ if(!qpos(x)||x.q>4||!qlt(Q(1),x)||!qlt(x,Q(8))) return null; return qa(Q(1),qd(qm(Q(2),qm(x,x)),qsub(x,Q(1)))); },
  w:x=>W_r17comp2(qa(Q(1),qd(qm(Q(2),qm(x,x)),qsub(x,Q(1)))),[['the 1 for the final walk out to the target is left off',qd(qm(Q(2),qm(x,x)),qsub(x,Q(1)))],['the factor is not squared',qa(Q(1),qd(qm(Q(2),x),qsub(x,Q(1))))],['the turning points are taken on one side only, so the 2 is lost',qa(Q(1),qd(qm(x,x),qsub(x,Q(1))))],['doubling’s 9 is taken for every factor',Q(9)],['r + 1 is used below the line, not r − 1',qa(Q(1),qd(qm(Q(2),qm(x,x)),qa(x,Q(1))))]]),
  ln:(x,p,r)=>'1 + 2 · '+qs(x)+'² ÷ ('+qs(x)+' − 1) = '+r});
/* trace: pages asked in a cycle of k + 1 with k frames make first-in and least-recent fault on every request */
nl('17·comp2.cycle',{cite:'the trace technique',mk:()=>({k:pick([3,4,2])}),
  say:(p,x,nm)=>'a trace asks for '+(p.k+1)+' pages in turn, over and over, for '+nm+' rounds, and the fast memory holds '+p.k+' pages, starting empty; run the first-in rule and give the faults',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*(p.k+1)<=999?Q(n*(p.k+1)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17comp2(Q(n*(p.k+1)),[['only the first round is taken to fault',p.k+1],['the faults are counted by the frames, not the pages',n*p.k],['each round is taken to fault once, on the page that did not fit',n],['the first round’s faults are left out as the memory filling',(n-1)*(p.k+1)]]); },
  ln:(x,p,r)=>'each request is for the page thrown out longest ago: '+qs(x)+' × '+(p.k+1)+' = '+r});
/* hindsight: least-recent makes at most k times (hindsight + 1) faults with k frames */
nl('17·comp2.lru',{cite:'the hindsight technique',mk:()=>({k:pick([3,4,5,8])}),
  say:(p,x,nm)=>'the hindsight rule makes '+nm+' faults on a trace with '+p.k+' frames; cutting the trace into stretches of at most '+p.k+' different pages, give the most faults the least-recent rule can make',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&p.k*(n+1)<=999?Q(p.k*(n+1)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17comp2(Q(p.k*(n+1)),[['the stretch after the last boundary is forgotten',p.k*n],['least-recent is taken to match the hindsight rule',n],['one fault a stretch is taken for least-recent too',n+1],['the frames are added, not multiplied',n+1+p.k]]); },
  ln:(x,p,r)=>p.k+' × ('+qs(x)+' + 1) = '+r});
/* hindsight: a trace always asking for the page just thrown out makes least-recent fault every time, the hindsight rule once in k */
nl('17·comp2.adv',{cite:'the hindsight technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a trace of '+nm+' requests among '+(p.k+1)+' pages always asks for the page least-recent has just thrown out, with '+p.k+' frames full from the start; give the most faults the hindsight rule makes on it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.k&&n%p.k===0&&n<=999?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17comp2(Q(n/p.k),[['the hindsight rule is taken to fault every time too',n],['once in k + 1 requests is used',n%(p.k+1)===0?n/(p.k+1):null],['the frames are taken off the requests',n-p.k],['least-recent’s faults over the frames are doubled',2*n/p.k]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* halving and weight: a mistake leaves at most (1 + β)/2 of the total weight, ¾ for halving */
nl('17·comp2.shrink',{cite:'the weight technique',mk:()=>({b:pick([Q(1,2),Q(1,2),Q(1,3),Q(3,4),Q(1,4)])}),
  say:(p,x,nm)=>'advisers’ weights add to '+nm+' before a morning on which the weighted vote is wrong; every wrong adviser’s weight is multiplied by '+qs(p.b)+': give the most the total can be afterwards',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(200))?qm(x,qd(qa(Q(1),p.b),Q(2))):null,
  w:(x,p)=>W_r17comp2(qm(x,qd(qa(Q(1),p.b),Q(2))),[['the whole total is multiplied by the factor',qm(x,p.b)],['the wrong half is taken to vanish',qm(x,Q(1,2))],['the total is taken not to change',x],['the wrong half is cut by the factor twice over',qm(x,qd(qa(Q(1),qm(p.b,p.b)),Q(2)))]]),
  ln:(x,p,r)=>'at least half the weight was wrong: '+qs(x)+' × (1 + '+qs(p.b)+') ÷ 2 = '+r});
sd('17·comp2.counts','17·comp2','growth factors, rounds and weights',()=>pick([2,3,Q(3,2),4,5,6,8,10,12,Q(11,2),7]));
//@st
/* doubling: how far along a fence a gate lies, just past a turning point 2ᵏ, to the whole walk 9 · 2ᵏ − 2 */
T('17·comp2.fence','17·comp2','metres','metres','the doubling technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p; return n>=1&&n<=1024&&(n&(n-1))===0?{n}:null; },
  p=>'that is how far along a fence a gate lies, just past one of the turning points 1, 2, 4, 8 … metres, on that turning point’s side; a searcher who knows neither side nor distance walks out and back to turning points that double, swapping sides, turns back a hair short of the gate, and finds it on a later trip: find the whole walk, in metres',
  (p,x)=>Q(9*p.n-2),
  (p,x)=>{ const r=Q(9*p.n-2), o=[]; for(const [v,why] of [[Q(9*p.n),'the hair short of the gate is taken as reaching the turning point and back, 2 too many'],[Q(8*p.n-2),'the last walk out to the gate is left off'],[Q(5*p.n-2),'the trip to the far side is left out'],[Q(p.n),'the walk is taken as straight there, with hindsight'],[Q(17*p.n-2),'the gate is found only on a trip after the next']]) if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); return o.slice(0,3); },{par:1});
//@src
S('17·comp2.s_fence','17·comp2','metres','a gate along a fence',()=>{ const n=pk([4,8,16,32,64,2]), w=pk(WHO); return {v:Q(n),story:w+' walks a long fence in fog at '+AT()+'; the gate, it turns out, lies just past '+n+' metres along it.'}; });
