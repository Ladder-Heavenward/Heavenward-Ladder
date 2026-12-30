/* 30·stat19 How Do You Know a Test Measures Anything? (statistics, rung 30). Techniques: item checks (top less bottom),
   steadiness, spread-parts, shared-share, grid-of-ways, needs-table, judged-mark.
   Numbers only from the page: right-or-wrong spreads p(1 − p) (0.8 gives 0.16, 0.6 gives 0.24); top three less bottom three;
   k/(k − 1) × (1 − Σ question spreads/total spread); essays 7.5, markers 5, rest 1 per direction, three markers, so
   (7.5 − 1)/3, and the ranking share σp²/(σp² + σe²/n); loadings squared and averaged, against the squared correlation 0.6² = 0.36;
   skills B and C each needing A give five allowed sets; judges' sums 3.0, 2.8, 3.2 averaged to 3.0.
   No amounts with real units (scores and shares), so number links only.
   No link: grid-of-ways orders correlations rather than computing one; the item-total correlation needs roots that are not exact. */
//@nl
const W_r30stat19=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30stat19=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* steadiness: a right-or-wrong question's spread is the share right times the share wrong */
nl('30·stat19.qspread',{cite:'the steadiness technique',mk:()=>({}),
  say:(p,x,nm)=>'a right-or-wrong question is answered right by a share '+nm+' of the pupils; give its spread, as the steadiness number uses it',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const v=qm(x,qsub(Q(1),x)); return OK_r30stat19(v)?v:null; },
  w:x=>W_r30stat19(qm(x,qsub(Q(1),x)),[['the share right is squared',qm(x,x)],['the share wrong is given',qsub(Q(1),x)],['the share right is taken as the spread',x],['the share wrong is squared',qm(qsub(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(x)+') = '+r});
/* item checks: the share right among the top g scorers less the share right among the bottom g */
nl('30·stat19.tell',{cite:'the question-check technique',mk:()=>({g:pick([3,4,5,6]),b:pick([0,1])}),
  say:(p,x,nm)=>'of the top '+p.g+' scorers on a quiz, those who get one question right number '+nm+', and of the bottom '+p.g+', '+p.b+'; give the share right among the top less the share right among the bottom',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<=p.g?Q(n-p.b,p.g):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat19(Q(n-p.b,p.g),[['the bottom group is left out',Q(n,p.g)],['both groups are counted together, so the gap is over twice as many',Q(n-p.b,2*p.g)],['the two counts are added, not subtracted',Q(n+p.b,p.g)],['the gap is given as a count, not a share',n-p.b]]); },
  ln:(x,p,r)=>qs(x)+'/'+p.g+' − '+p.b+'/'+p.g+' = '+r});
/* steadiness: k/(k − 1) × (1 − S/T) with S the questions' spreads added and T the total's spread */
nl('30·stat19.steady',{cite:'the steadiness technique',mk:()=>({k:pick([3,4,5]),S:pick([Q(1),Q(1,2)])}),
  say:(p,x,nm)=>'a quiz has '+p.k+' questions whose spreads add to '+qs(p.S)+', and the spread of the totals is '+nm+'; give the quiz’s steadiness, the share of the totals’ spread that is not noise',
  f:(x,p)=>{ if(!qpos(x)||!qlt(p.S,x)) return null; const v=qm(Q(p.k,p.k-1),qsub(Q(1),qd(p.S,x))); return OK_r30stat19(v)&&!qlt(Q(1),v)?v:null; },
  w:(x,p)=>W_r30stat19(qm(Q(p.k,p.k-1),qsub(Q(1),qd(p.S,x))),[['the factor k/(k − 1) is left out',qsub(Q(1),qd(p.S,x))],['the noise share is scaled and given',qm(Q(p.k,p.k-1),qd(p.S,x))],['the factor is turned over',qm(Q(p.k-1,p.k),qsub(Q(1),qd(p.S,x)))]]),
  ln:(x,p,r)=>p.k+'/'+(p.k-1)+' × (1 − '+qs(p.S)+' ÷ '+qs(x)+') = '+r});
/* spread-parts: the essays' own spread is their line's average less the rest's, over the markers */
nl('30·stat19.parts',{cite:'the spread-parts technique',mk:()=>({e:pick([1,2]),m:pick([2,3,4])}),
  say:(p,x,nm)=>'essays each marked by '+p.m+' markers give squares per direction of '+nm+' on the essays’ line and '+p.e+' on the leftover line; give the essays’ own spread',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.e),x)) return null; const v=qd(qsub(x,Q(p.e)),Q(p.m)); return OK_r30stat19(v)?v:null; },
  w:(x,p)=>W_r30stat19(qd(qsub(x,Q(p.e)),Q(p.m)),[['the noise is not taken off',qd(x,Q(p.m))],['the markers do not divide',qsub(x,Q(p.e))],['the noise is added, not taken off',qd(qa(x,Q(p.e)),Q(p.m))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.e+') ÷ '+p.m+' = '+r});
/* spread-parts: for ranking, the dependable share is σp² over σp² plus the noise spread averaged over the markers */
nl('30·stat19.depend',{cite:'the spread-parts technique',mk:()=>({e:pick([1,2]),m:pick([2,3,4])}),
  say:(p,x,nm)=>'essays have their own spread '+nm+', the noise spread is '+p.e+', and each essay’s mark is the average of '+p.m+' markers; give the dependable share for ranking the essays',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,qa(x,Q(p.e,p.m))); return OK_r30stat19(v)?v:null; },
  w:(x,p)=>W_r30stat19(qd(x,qa(x,Q(p.e,p.m))),[['the noise is not divided by the markers',qd(x,qa(x,Q(p.e)))],['the markers multiply the noise',qd(x,qa(x,Q(p.e*p.m)))],['the essays’ spread is divided by the noise alone',qd(x,Q(p.e,p.m))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.e+'/'+p.m+') = '+r});
/* shared-share: two traits share the square of their correlation, set against each scale's average squared tie */
nl('30·stat19.shared',{cite:'the shared-share technique',mk:()=>({}),
  say:(p,x,nm)=>'two traits correlate '+nm+'; give the share of spread they share, to set against each scale’s average squared tie',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const v=qm(x,x); return OK_r30stat19(v)?v:null; },
  w:x=>W_r30stat19(qm(x,x),[['the correlation is not squared',x],['the correlation is doubled, not squared',qm(x,Q(2))],['the share not shared is given',qsub(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* needs-table: one base skill and n skills each needing only it allow 1 + 2ⁿ sets of skills */
nl('30·stat19.sets',{cite:'the needs-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a base skill is needed by '+nm+' further skills, which need nothing else and not each other; give how many sets of skills a pupil can hold, the empty set included',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(1+Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r30stat19(Q(1+Math.pow(2,n)),[['every set of the skills is allowed, order ignored',Math.pow(2,n+1)],['the empty set is left out',Math.pow(2,n)],['one set is counted for each skill held in turn',n+2]]); },
  ln:(x,p,r)=>'1 + 2 ^ '+qs(x)+' = '+r});
/* judged-mark: the pass mark is the judges' sums averaged */
nl('30·stat19.mark',{cite:'the judged-mark technique',mk:()=>({a:pick([Q(5,2),Q(3),Q(7,2),Q(4)]),b:pick([Q(5,2),Q(3),Q(7,2),Q(4)])}),
  say:(p,x,nm)=>'three judges add their chances for a just-good-enough candidate, and their sums are '+qs(p.a)+', '+qs(p.b)+' and '+nm+'; give the pass mark',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(20),x)) return null; const v=qd(qa(qa(x,p.a),p.b),Q(3)); return OK_r30stat19(v)?v:null; },
  w:(x,p)=>W_r30stat19(qd(qa(qa(x,p.a),p.b),Q(3)),[['the sums are added, not averaged',qa(qa(x,p.a),p.b)],['the last judge is left out',qd(qa(p.a,p.b),Q(2))],['the highest sum is taken, to be safe',qlt(x,p.a)?(qlt(p.a,p.b)?p.b:p.a):(qlt(x,p.b)?p.b:x)]]),
  ln:(x,p,r)=>'('+qs(p.a)+' + '+qs(p.b)+' + '+qs(x)+') ÷ 3 = '+r});
sd('30·stat19.counts','30·stat19','shares, spreads, skills and sums',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(3,5)]),pick([2,3,4]),pick([3,4,5,6]),pick([Q(13,2),Q(15,2),9,2,3])]));
