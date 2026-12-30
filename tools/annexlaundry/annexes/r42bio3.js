/* 42·bio3 When Do Trees Lie? (biology, evolution). Techniques: unsorted, fitting, long-branch, worn-out, sister-difference,
   tree-walk, wait-skyline. No amount with a real unit a station could carry (times are in units of 2N generations, rates in
   changes a place), so number links on the page's numbers: a gene tree disagrees with chance (2/3)e^(−t), read backwards to the
   chance of no meeting; over a thousand places the wrong grouping leads about 80 to 40 (shares 0.08 and 0.04); the share that
   differs is (3/4)(1 − e^(−4d/3)); an ancestor is its sisters' average weighted by one over their link lengths, its own link
   lengthened by the product over the sum (1 + ½); a swap is proposed with chance 1/(2(n − 3)) and accepted with the least of 1 and
   the ratio of heights (6 : 3 : 1); each wait gives N ≈ w k(k − 1)/4 (k = 5, w = 400: 2000). Times at exact logs are said as cases.
   No link: the fitting technique, whose copies and losses are read off the shapes of two trees, not from a number. */
//@nl
const K3_r42bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r42bio3=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* unsorted: with shared time t = ln k, a gene tree disagrees with chance (2/3)e^(−t) = 2/(3k) */
nl('42·bio3.unsorted',{cite:'the unsorted technique',mk:()=>({}),
  say:(p,x,nm)=>'the two closest of three kinds shared an ancestor for ln '+nm+' units of 2N generations before the third split off; give the chance a gene’s tree disagrees with the tree of kinds',
  f:x=>{ const k=wh(x); return k&&k>=2?OK_r42bio3(Q(2,3*k)):null; },
  w:x=>{ const k=wh(x); return K3_r42bio3(Q(2,3*k),[['the chance that the copies fail to meet is given',Q(1,k)],['only one of the two wrong trees is counted',Q(1,3*k)],['all three pairs are counted as wrong',Q(3,3*k)],['the two thirds are left as they are',Q(2,3)]]); },
  ln:(x,p,r)=>'(2/3)e^(−ln '+qs(x)+') = 2/(3 · '+qs(x)+') = '+r});
/* unsorted: read backwards, the share that disagrees gives the chance of no meeting, e^(−t) = 3s/2 */
nl('42·bio3.unmet',{cite:'the unsorted technique',mk:()=>({}),
  say:(p,x,nm)=>'a share '+nm+' of the gene trees of three kinds disagree with the tree of kinds, split equally between the two wrong trees; give the chance that two copies failed to meet in the shared ancestor, e^(−t)',
  f:x=>x&&x.p>0&&qlt(x,Q(2,3))?OK_r42bio3(qm(x,Q(3,2))):null,
  w:x=>K3_r42bio3(qm(x,Q(3,2)),[['the share is taken as the chance',x],['the share is multiplied by two thirds, not divided',qm(x,Q(2,3))],['the share is tripled, as if one wrong tree only',qm(x,Q(3))]]),
  ln:(x,p,r)=>'e^(−t) = (3/2) · '+qs(x)+' = '+r});
/* long-branch: shares 0.08 for the wrong grouping and 0.04 for the true one, so a lead of 0.04 a place */
nl('42·bio3.lead',{cite:'the long-branch technique',mk:()=>({}),
  say:(p,x,nm)=>'four kinds with two long links on separate sides of a short one are read at '+nm+' places; about 0.08 of places join the two long-link kinds and about 0.04 the true pair; give by how many places the wrong grouping leads',
  f:x=>{ const n=wh(x); return n&&n>=25&&n<=24975?OK_r42bio3(Q(n,25)):null; },
  w:x=>{ const n=wh(x); return K3_r42bio3(Q(n,25),[['the wrong grouping’s places alone are given',Q(2*n,25)],['the two shares are added',Q(3*n,25)],['the lead is halved',Q(n,50)]]); },
  ln:(x,p,r)=>qs(x)+' × (0.08 − 0.04) = '+r});
/* worn-out: with d = (3/4) ln k, the share that differs is (3/4)(1 − 1/k) */
nl('42·bio3.worn',{cite:'the worn-out technique',mk:()=>({}),
  say:(p,x,nm)=>'two kinds are (3/4) ln '+nm+' changes a place apart, each change landing on any of the other three letters; give the share of places that differ, (3/4)(1 − e^(−4d/3))',
  f:x=>{ const k=wh(x); return k&&k>=2?OK_r42bio3(qm(Q(3,4),qsub(Q(1),Q(1,k)))):null; },
  w:x=>{ const k=wh(x), r=qm(Q(3,4),qsub(Q(1),Q(1,k))); return K3_r42bio3(r,[['the three quarters are left off',qsub(Q(1),Q(1,k))],['the share that agrees is given',qsub(Q(1),r)],['the ceiling 3/4 is given',Q(3,4)]]); },
  ln:(x,p,r)=>'(3/4)(1 − 1/'+qs(x)+') = '+r});
/* sister-difference: an ancestor is its two sisters' values weighted by one over their link lengths */
nl('42·bio3.anc',{cite:'the sister-difference technique',mk:()=>{ const [a,b]=pick([[1,2],[2,1],[1,3],[3,1]]); return {a,b,s:pick([2,4,6,8,10])}; },
  say:(p,x,nm)=>'one sister kind scores '+nm+' on its link of length '+p.a+', and the other scores '+p.s+' on its link of length '+p.b+'; give their ancestor’s score, the average weighted by one over the link lengths',
  f:(x,p)=>x&&x.p>0?OK_r42bio3(qd(qa(qm(x,Q(p.b)),Q(p.s*p.a)),Q(p.a+p.b))):null,
  w:(x,p)=>K3_r42bio3(qd(qa(qm(x,Q(p.b)),Q(p.s*p.a)),Q(p.a+p.b)),[['the link lengths are ignored',qm(qa(x,Q(p.s)),Q(1,2))],['each score is weighted by its own link length',qd(qa(qm(x,Q(p.a)),Q(p.s*p.b)),Q(p.a+p.b))],['the scores are added, not averaged',qa(x,Q(p.s))],['the other sister’s score is given',Q(p.s)],['the lengths are added on, not used as weights',qd(qa(x,Q(p.s)),Q(p.a+p.b))]]),
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+p.a+' + '+p.s+' ÷ '+p.b+') ÷ (1/'+p.a+' + 1/'+p.b+') = '+r});
/* sister-difference: the ancestor's own link is lengthened by the product over the sum of its daughters' links */
nl('42·bio3.len',{cite:'the sister-difference technique',mk:()=>{ const [a,b]=pick([[1,1],[1,2],[2,2],[1,3],[2,3]]); return {a,b}; },
  say:(p,x,nm)=>'an ancestor’s own link is '+nm+' long, and its two daughters’ links are '+p.a+' and '+p.b+'; give the length its link takes in the next split',
  f:(x,p)=>x&&x.p>0?OK_r42bio3(qa(x,Q(p.a*p.b,p.a+p.b))):null,
  w:(x,p)=>K3_r42bio3(qa(x,Q(p.a*p.b,p.a+p.b)),[['the daughters’ links are added on whole',qa(x,Q(p.a+p.b))],['their average is added',qa(x,Q(p.a+p.b,2))],['the link is left as it was',x],['the sum over the product is added',qa(x,Q(p.a+p.b,p.a*p.b))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.a+' · '+p.b+'/('+p.a+' + '+p.b+') = '+r});
/* tree-walk: a swap round an inside link proposes each of 2(n − 3) neighbours alike */
nl('42·bio3.propose',{cite:'the tree-walk technique',mk:()=>({}),
  say:(p,x,nm)=>'a walk among trees with '+nm+' named ends proposes a swap round an inside link; give the chance it proposes one given neighbour',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=9?Q(1,2*(n-3)):null; },
  w:x=>{ const n=wh(x); return K3_r42bio3(Q(1,2*(n-3)),[['one swap is counted for each inside link',Q(1,n-3)],['every link is counted, not only the inside ones',Q(1,2*n-3)],['the neighbours are counted, not the chance',Q(2*(n-3))]]); },
  ln:(x,p,r)=>'1/(2('+qs(x)+' − 3)) = '+r});
/* tree-walk: with four ends, a move to a given other tree is proposed with chance ½ and accepted with the least of 1 and the ratio */
nl('42·bio3.accept',{cite:'the tree-walk technique',mk:()=>({h:pick([1,2,3,6])}),
  say:(p,x,nm)=>'a walk among the three trees of four kinds stands on a tree of height '+nm+', prior times likelihood; give the chance its next step moves to the tree of height '+p.h+', proposed with chance one half',
  f:(x,p)=>x&&x.p>0?OK_r42bio3(qm(Q(1,2),qlt(Q(p.h),x)?qd(Q(p.h),x):Q(1))):null,
  w:(x,p)=>{ const a=qlt(Q(p.h),x)?qd(Q(p.h),x):Q(1); return K3_r42bio3(qm(Q(1,2),a),[['the proposal’s half is left off',a],['the ratio is turned upside down',qm(Q(1,2),qd(x,Q(p.h)))],['every proposal is taken as accepted',Q(1,2)],['the ratio is not capped at 1',qm(Q(1,2),qd(Q(p.h),x))],['the chance of staying is given',qsub(Q(1),qm(Q(1,2),a))]]); },
  ln:(x,p,r)=>'½ · least of (1, '+p.h+' ÷ '+qs(x)+') = '+r});
/* wait-skyline: a wait of w while k lines remain gives N ≈ w k(k − 1)/4 */
nl('42·bio3.skyline',{cite:'the wait-skyline technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'in a dated gene tree the wait to the next meeting while '+p.k+' lines remain is '+nm+' hundred generations; give the guess of the population’s size, in hundreds',
  f:(x,p)=>x&&x.p>0?OK_r42bio3(qd(qm(x,Q(p.k*(p.k-1))),Q(4))):null,
  w:(x,p)=>K3_r42bio3(qd(qm(x,Q(p.k*(p.k-1))),Q(4)),[['the average wait 4N/(k(k − 1)) is used the wrong way round',qd(qm(x,Q(4)),Q(p.k*(p.k-1)))],['the 4 is taken as 2',qd(qm(x,Q(p.k*(p.k-1))),Q(2))],['k² is used for k(k − 1)',qd(qm(x,Q(p.k*p.k)),Q(4))],['the 4 is left off',qm(x,Q(p.k*(p.k-1)))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.k+' · '+(p.k-1)+' ÷ 4 = '+r});
sd('42·bio3.counts','42·bio3','ancestor times, places, scores and waits',()=>pick([pick([2,3,4,6,8,9]),pick([100,200,500,1000]),pick([2,4,6,8,10,Q(1,2)]),pick([4,5,6,8,30,90])]));
