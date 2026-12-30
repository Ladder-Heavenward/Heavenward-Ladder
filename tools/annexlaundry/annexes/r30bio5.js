/* 30·bio5 How Do You Map a Gene From Families? (biology, rung 30). Techniques: sac-count, pinch-distance, log-odds,
   home-assignment, fading-excess, strand-guess.
   No amount with a real unit is worked on the page (map units are swaps per hundred copies; the rest are counts of sacs, young
   and animals, and shares), so no stations and no sources: number links only.
   Numbers from the page: map length 50(T + 6Q)/total units, the plain mixed share (T/2 + Q)/total; the distance to the pinch point
   is half the share of alternating sacs, times 100; a litter's chance at r over its chance at 1/2, r^k (1 − r)^(n − k)/(1/2)^n;
   resting chances p², 2pq, q²; D shrinks by the factor 1 − r a generation; an unsure animal is split in proportion AB·ab to Ab·aB;
   an animal varying at k sites has 2^(k − 1) pairings. Sac counts, litters, shares and r other than the page's are made-up cases.
   The log base 10 of the litter's ratio, the score itself, is not linked: it is exact only for powers of ten. All techniques linked. */
//@nl
const W_r30bio5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r30bio5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const P_r30bio5=(b,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,b); return r; };
/* sac-count: map length 50(T + 6Q)/total from the both-sacs T and the new-sacs Q */
nl('30·bio5.sac',{cite:'the sac-count technique',mk:()=>({n:pick([50,100]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'a cross of two genes on one strand gives '+p.n+' sacs of four spores: '+nm+' both-sacs, '+p.k+' new-'+(p.k===1?'sac':'sacs')+' and the rest parent-sacs; with at most two swaps between the genes, give the map length 50(T + 6Q)/total, in units',
  f:(x,p)=>{ const t=wh(x); return t&&t>0&&t+p.k<p.n?G_r30bio5(Q(50*(t+6*p.k),p.n)):null; },
  w:(x,p)=>{ const t=wh(x); return W_r30bio5(Q(50*(t+6*p.k),p.n),[['the plain share of mixed spores, (T/2 + Q)/total, is taken, missing the doubles',Q(100*t+200*p.k,2*p.n)],['the 6 in front of the new-sacs is left off',Q(50*(t+p.k),p.n)],['a swap is taken to mix every strand, so the half is not taken',Q(100*(t+6*p.k),p.n)],['each new-sac is counted as one swap, not four',Q(50*(t+2*p.k),p.n)]]); },
  ln:(x,p,r)=>'50 × ('+qs(x)+' + 6 · '+p.k+')/'+p.n+' = '+r});
/* pinch-distance: half the share of alternating sacs, times 100 */
nl('30·bio5.pinch',{cite:'the pinch-distance technique',mk:()=>({n:pick([50,100,200])}),
  say:(p,x,nm)=>'in a mould whose spores lie in a row, '+p.n+' sacs are read and the alternating sacs among them number '+nm+'; give the gene’s distance from the pinch point, half the share of alternating sacs times 100, in units',
  f:(x,p)=>{ const a=wh(x); return a&&a>0&&3*a<=p.n?G_r30bio5(Q(50*a,p.n)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r30bio5(Q(50*a,p.n),[['the share is not halved, though a swap mixes only two of the four strands',Q(100*a,p.n)],['the share is halved twice',Q(25*a,p.n)],['the share of sacs that do not alternate is used',Q(50*(p.n-a),p.n)],['the alternating sacs are taken as units straight off',Q(a)]]); },
  ln:(x,p,r)=>'½ × '+qs(x)+'/'+p.n+' × 100 = '+r});
/* log-odds: a litter of n young with no swapped one, at share r: its chance over its chance at 1/2 is (2(1 − r))^n */
nl('30·bio5.lod',{cite:'the log-odds technique',mk:()=>({r:pick([Q(1,4),Q(1,3)])}),
  say:(p,x,nm)=>'a parent whose strands are known is mated to a pure recessive, and a litter of '+nm+' young shows none with a swapped strand; at a share r = '+qs(p.r)+' sent out mixed, give the litter’s chance over its chance at r = 1/2, the odds whose log base 10 is its linkage score',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=4?G_r30bio5(P_r30bio5(qm(Q(2),qa(Q(1),qn(p.r))),n)):null; },
  w:(x,p)=>{ const n=wh(x), b=qm(Q(2),qa(Q(1),qn(p.r))); return W_r30bio5(P_r30bio5(b,n),[['the ratio is turned upside down',P_r30bio5(qi(b),n)],['the chance of a swap is used for young with none',P_r30bio5(qm(Q(2),p.r),n)],['one young’s ratio is multiplied by the count of young, not raised to it',qm(b,Q(n))],['the chance at r = 1/2 is left out',P_r30bio5(qa(Q(1),qn(p.r)),n)]]); },
  ln:(x,p,r)=>'(2 · (1 − '+qs(p.r)+'))^'+qs(x)+' = '+r});
/* home-assignment: the resting chance of an animal's kind at one marker, p² or 2pq */
nl('30·bio5.home',{cite:'the home-assignment technique',mk:()=>({m:pick([0,1])}),
  say:(p,x,nm)=>'in a population at rest a form has share '+nm+' at one marker; give the resting chance that an animal from there carries '+(p.m?'that form once, with the other form':'that form twice'),
  f:(x,p)=>x&&x.p>0&&x.p<x.q?G_r30bio5(p.m?qm(Q(2),qm(x,qa(Q(1),qn(x)))):qm(x,x)):null,
  w:(x,p)=>{ const q=qa(Q(1),qn(x)), r=p.m?qm(Q(2),qm(x,q)):qm(x,x); return W_r30bio5(r,p.m?[['the 2 is left off: one order only',qm(x,q)],['the chance of carrying it twice is given',qm(x,x)],['the share itself is given',x],['the shares are added, not multiplied',Q(1)]]:[['the share is not squared',x],['the mixed chance 2pq is given',qm(Q(2),qm(x,q))],['the other form’s chance, q², is given',qm(q,q)],['the share is doubled, not squared',qm(Q(2),x)]]); },
  ln:(x,p,r)=>p.m?'2pq = 2 · '+qs(x)+' · '+qs(qa(Q(1),qn(x)))+' = '+r:'p² = '+qs(x)+'² = '+r});
/* fading-excess: D_t = (1 − r)^t D_0 */
nl('30·bio5.fade',{cite:'the fading-excess technique',mk:()=>({r:pick([Q(1,3),Q(1,4),Q(1,2)]),t:pick([1,2])}),
  say:(p,x,nm)=>'two genes have a pairing excess of '+nm+' in a flock with random mating and nothing else acting, and a share '+qs(p.r)+' of strands is joined by a swap each generation; give the excess after '+p.t+' '+(p.t===1?'generation':'generations'),
  f:(x,p)=>x&&x.p>0&&!qlt(Q(1,4),x)?G_r30bio5(qm(x,P_r30bio5(qa(Q(1),qn(p.r)),p.t))):null,
  w:(x,p)=>W_r30bio5(qm(x,P_r30bio5(qa(Q(1),qn(p.r)),p.t)),[['the swapped share is kept, not the whole share',qm(x,P_r30bio5(p.r,p.t))],['the rule for genes on different strands, half each generation, is used',qm(x,P_r30bio5(Q(1,2),p.t))],['the share swapped is taken off in equal steps',qm(x,qa(Q(1),qn(qm(p.r,Q(p.t)))))],['the share swapped is taken off the excess itself',qsub(x,p.r)],['one generation too many is counted',qm(x,P_r30bio5(qa(Q(1),qn(p.r)),p.t+1))]]),
  ln:(x,p,r)=>qs(x)+' · (1 − '+qs(p.r)+')'+(p.t===1?'':'²')+' = '+r});
/* strand-guess: the part of an unsure animal given to AB with ab, AB·ab/(AB·ab + Ab·aB) */
nl('30·bio5.split',{cite:'the strand-guess technique',mk:()=>pick([{b:2,c:2,d:1},{b:1,c:1,d:1},{b:2,c:1,d:1},{b:3,c:2,d:1},{b:1,c:2,d:2},{b:2,c:3,d:2}]),
  say:(p,x,nm)=>'the sure strands count '+nm+' AB, '+p.b+' ab, '+p.c+' Ab and '+p.d+' aB; an animal that is Aa Bb is split between AB with ab and Ab with aB in proportion to the products of the shares: give the part given to AB with ab',
  f:(x,p)=>{ const a=wh(x); return a&&a>0?G_r30bio5(Q(a*p.b,a*p.b+p.c*p.d)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r30bio5(Q(a*p.b,a*p.b+p.c*p.d),[['the part given to Ab with aB is given',Q(p.c*p.d,a*p.b+p.c*p.d)],['the counts are added, not multiplied',Q(a+p.b,a+p.b+p.c+p.d)],['the odds of the two pairings are given, not the share',Q(a*p.b,p.c*p.d)],['the animal is split evenly',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.b+'/('+qs(x)+' · '+p.b+' + '+p.c+' · '+p.d+') = '+r});
/* strand-guess: an animal varying at k sites has 2^(k − 1) pairings */
nl('30·bio5.pairs',{cite:'the strand-guess technique',mk:()=>({}),
  say:(p,x,nm)=>'an animal’s reading has two different letters at '+nm+' sites; each site picks a strand, and swapping every choice gives the same pair: give how many strand pairings could explain the reading',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=10?Q(Math.pow(2,k-1)):null; },
  w:x=>{ const k=wh(x); return W_r30bio5(Q(Math.pow(2,k-1)),[['the swapped choices are counted as different pairs',Q(Math.pow(2,k))],['one pairing is counted for each site',Q(k)],['the sites are squared',Q(k*k)],['two pairings are counted for each site',Q(2*k)]]); },
  ln:(x,p,r)=>'2^('+qs(x)+' − 1) = '+r});
sd('30·bio5.counts','30·bio5','counts of sacs, young and sites, and shares of forms',()=>pick([pick([3,4,5,6,8,9,10,12,13,18,26]),pick([1,2,3,4]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(1,6),Q(3,4)])]));
