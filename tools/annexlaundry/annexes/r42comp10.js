/* 42·comp10 How Does a Machine Plan a Way to a Goal? (computing). Techniques: action-list, loose-plan, plan-as-clauses, and-or,
   deepening, playout, span, board, commitment, structure-mapping, concession.
   No amount with a unit on the page, so number links only, on what the page counts: 4!/(2! 2!) = 6 full orders kept by one loose
   plan; a letter for every fact and every action at every step; dots of deepening, Σ (d + 1 − i) bⁱ, and 2 b^(d/2) from both ends;
   a share's error about 1/(2√n) (n = 400 gives ± 0.025); a set of relations kept for each pair of spans; a side's risk, its own offer
   less the other's over its own ((80 − 30)/80 for a fee of a hundred).
   No link: action-list, and-or, board, commitment and structure-mapping change sets of facts, labels, a board, plans and mappings,
   not amounts. */
//@nl
const W_r42comp10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r42comp10=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const CH_r42comp10=(n,k)=>F_r42comp10(n)/(F_r42comp10(k)*F_r42comp10(n-k));
/* loose-plan: two chains of steps, each kept in its own order, any interleaving: (a + b)! ÷ (a! b!) full orders */
nl('42·comp10.orders',{cite:'the loose-plan technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a loose plan holds two chains of steps that must each keep their own order, one of '+nm+' steps and one of '+(p.b===1?'a single step':p.b+' steps')+', with no order between the chains: give how many full orders it stands for',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>20) return null; const r=CH_r42comp10(a+p.b,p.b); return r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42comp10(Q(CH_r42comp10(a+p.b,p.b)),[['every order of all the steps is counted, the needed orders ignored',a+p.b<=6?F_r42comp10(a+p.b):null],['one chain is taken to go wholly before the other',1],['the chains’ steps are added',a+p.b],['the chains’ lengths are multiplied',a*p.b]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.b+')! ÷ ('+qs(x)+'! · '+p.b+'!) = '+r});
/* plan-as-clauses: a letter for every fact at steps 0 to k and every action at steps 0 to k − 1 */
nl('42·comp10.letters',{cite:'the plan-as-clauses technique',mk:()=>({f:pick([4,6,8,9,10]),a:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a plan of '+nm+' steps is written as clauses over '+p.f+' facts and '+p.a+' actions, a fact letter at every step from the start to the end and an action letter for every step taken: give the letters',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1&&k<=40?Q(p.f*(k+1)+p.a*k):null; },
  w:(x,p)=>{ const k=wh(x); return W_r42comp10(Q(p.f*(k+1)+p.a*k),[['the facts at the start are left out',(p.f+p.a)*k],['the actions are given a letter at the end too',(p.f+p.a)*(k+1)],['each fact and action is given one letter, not one a step',p.f+p.a]]); },
  ln:(x,p,r)=>p.f+' · ('+qs(x)+' + 1) + '+p.a+' · '+qs(x)+' = '+r});
/* deepening: passes to depth 1, 2, …, d; the layer at depth i is redone d + 1 − i times */
const DP_r42comp10=(b,d)=>{ let s=0; for(let i=1;i<=d;i++) s+=(d+1-i)*Math.pow(b,i); return s; };
nl('42·comp10.redo',{cite:'the deepening technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'a depth-first search with '+p.b+' moves from every dot is run to depth 1, then 2, and so on up to depth '+nm+', starting afresh each time: give the dots it makes in all, not counting the start',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<1||d>10) return null; const r=DP_r42comp10(p.b,d); return r<=999?Q(r):null; },
  w:(x,p)=>{ const d=wh(x), L=Math.pow(p.b,d); let once=0; for(let i=1;i<=d;i++) once+=Math.pow(p.b,i); return W_r42comp10(Q(DP_r42comp10(p.b,d)),[['only the last pass is counted',L],['each layer is counted once, as in one search in layers',once],['the redoing is taken to cost d times the last pass',d*L]]); },
  ln:(x,p,r)=>'Σ (d + 1 − i) · '+p.b+'ⁱ for i = 1 to '+qs(x)+' = '+r});
/* deepening: two searches from both ends meeting in the middle make about 2 b^(d/2) dots, not b^d */
nl('42·comp10.ends',{cite:'the deepening technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'a plan '+nm+' moves long is sought from the start and back from the goal at once, '+p.b+' moves from every dot, and the two meet in the middle: give the dots in the two last layers together',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<2||d%2) return null; const r=2*Math.pow(p.b,d/2); return r<=999?Q(r):null; },
  w:(x,p)=>{ const d=wh(x); return W_r42comp10(Q(2*Math.pow(p.b,d/2)),[['one search to the full depth is counted',Math.pow(p.b,d)],['one end’s layer only',Math.pow(p.b,d/2)],['the depth is halved but the power not taken',2*p.b*d/2],['each end is searched to the full depth',2*Math.pow(p.b,d)]]); },
  ln:(x,p,r)=>'2 · '+p.b+'^('+qs(x)+' ÷ 2) = '+r});
/* playout: the share of wins after n tries has an error of about 1/(2√n) */
nl('42·comp10.spread',{cite:'the playout technique',mk:()=>({}),
  say:(p,x,nm)=>'a move has been tried in '+nm+' random games to the end; give about the error of its share of wins, one over twice the square root of the tries',
  f:x=>{ const n=wh(x); if(n===null||n<1) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&2*s<=12?Q(1,2*s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r42comp10(Q(1,2*s),[['the 2 is left out',Q(1,s)],['the root is not taken',Q(1,2*n)],['the 2 is put on top',Q(2,s)],['the error is taken over the tries, not their root',Q(1,n)]]); },
  ln:(x,p,r)=>'1 ÷ (2√'+qs(x)+') = '+r});
/* span: each pair of spans keeps its own set of possible relations; n spans make n(n − 1)/2 pairs */
nl('42·comp10.pairs',{cite:'the span technique',mk:()=>({}),
  say:(p,x,nm)=>'a calendar program is told about '+nm+' spans of time and keeps, for each pair of them, the set of the thirteen relations still possible: give the sets it keeps',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r42comp10(Q(n*(n-1)/2),[['each pair is counted twice, once each way round',n*(n-1)],['every span is paired with itself too',n*(n+1)/2],['the thirteen relations are counted for every span',13*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* concession: a side's risk is its own offer less the other's offer to it, over its own offer */
nl('42·comp10.risk',{cite:'the concession technique',mk:()=>({o:pick([10,20,30,40])}),
  say:(p,x,nm)=>'two sides share a fee of a hundred, and with no deal neither gets anything; one side asks '+nm+' for itself and the other offers it '+p.o+': give its risk, its own offer less the other’s, over its own',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>p.o&&a<=100?qd(Q(a-p.o),Q(a)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42comp10(qd(Q(a-p.o),Q(a)),[['the gap is taken over the whole fee',qd(Q(a-p.o),Q(100))],['the other’s offer is taken over its own',qd(Q(p.o),Q(a))],['the gap is taken over the other’s offer',qd(Q(a-p.o),Q(p.o))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.o+') ÷ '+qs(x)+' = '+r});
sd('42·comp10.counts','42·comp10','steps, spans, tries and offers',()=>pick([pick([1,2,3,4,5,6]),pick([4,6,8]),pick([4,9,16,25,36]),pick([50,60,70,80,90])]));
