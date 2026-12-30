/* 31·comp6 How Does a Machine Find Groups No One Labelled? (computing, rung 31). Techniques: spread-seeding, crowd-chain, link-axes,
   window-average, round-making, hidden-kind, few-cuts, thinness-ratio.
   Numbers only from the page: the next centre drawn with chance squared distance over the total (441 + 400 of 1063); the link strain
   w(xᵢ − xⱼ)², weights 1 and 0.5; a window average (1 + 2 + 3)/3 = 2; along an axis of stretch 9 a reading is divided by its root 3;
   J ticks give 2ᴶ − 1 free shares and K kinds use K − 1 + KJ numbers (7 and 7); the first cut isolates the far reading with chance
   16/20; a thinness ratio of 5 over 1. Distances, weights and stretches in the links are made-up cases.
   No station: the readings carry kilometres and degrees only as labels; every technique works on the plain numbers.
   No link: the crowd-chain technique sorts points into crowded, edge and alone, a labelling, not an amount. */
//@nl
const W_r31comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r31comp6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* spread-seeding: chance a point is the next centre = its squared distance over the total of all the squared distances */
nl('31·comp6.seed',{cite:'the spread-seeding technique',mk:()=>({T:pick([3,4,5,8,9,12,15,16,18,20,27,32,36,45,48,64])}),
  say:(p,x,nm)=>'spread seeding has chosen its first centre; one point stands '+nm+' from it, and the other points’ squared distances from it add to '+p.T+': give the chance that point is drawn as the next centre',
  f:(x,p)=>{ if(!(x.p>0)) return null; const d=qm(x,x); return G_r31comp6(qd(d,qa(d,Q(p.T)))); },
  w:(x,p)=>{ const d=qm(x,x); return W_r31comp6(qd(d,qa(d,Q(p.T))),[['the distances are used without squaring',qd(x,qa(x,Q(p.T)))],['the point’s own square is left out of the total',qd(d,Q(p.T))],['the chance of drawing some other point is given',qd(Q(p.T),qa(d,Q(p.T)))]]); },
  ln:(x,p,r)=>qs(x)+'² ÷ ('+qs(x)+'² + '+p.T+') = '+r});
/* link-axes: a linked pair adds w(xᵢ − xⱼ)² to the strain */
nl('31·comp6.strain',{cite:'the link-axes technique',mk:()=>({w:pick([Q(1),Q(1,2),Q(2),Q(3),Q(1,4)])}),
  say:(p,x,nm)=>'two linked points of weight '+qs(p.w)+' are given numbers that differ by '+nm+'; give what the pair adds to the link strain',
  f:(x,p)=>x.p>0&&x.q<=4?G_r31comp6(qm(p.w,qm(x,x))):null,
  w:(x,p)=>W_r31comp6(qm(p.w,qm(x,x)),[['the difference is not squared',qm(p.w,x)],['the weight is left out',qm(x,x)],['the weight is squared too',qm(qm(p.w,p.w),qm(x,x))]]),
  ln:(x,p,r)=>qs(p.w)+' × '+qs(x)+'² = '+r});
/* window-average: a point moves to the average of the readings in its window, itself included */
nl('31·comp6.climb',{cite:'the window-average technique',mk:()=>pick([{a:1,b:2},{a:Q(1,2),b:1},{a:Q(1,2),b:2},{a:Q(3,2),b:2},{a:1,b:3}]),
  say:(p,x,nm)=>'a reading at '+nm+' has a window holding itself and two more readings, one '+qs(Q(p.a))+' above it and one '+qs(Q(p.b))+' above it; give where one step of window averaging moves it',
  f:(x,p)=>x.p>0?G_r31comp6(qa(x,qd(qa(Q(p.a),Q(p.b)),Q(3)))):null,
  w:(x,p)=>{ const s=qa(Q(p.a),Q(p.b)); return W_r31comp6(qa(x,qd(s,Q(3))),[['the reading itself is left out of the average',qa(x,qd(s,Q(2)))],['the gaps are averaged with the reading',qd(qa(x,s),Q(3))],['the reading moves to the farthest one in its window',qa(x,Q(p.b))]]); },
  ln:(x,p,r)=>qs(x)+' + ('+qs(Q(p.a))+' + '+qs(Q(p.b))+') ÷ 3 = '+r});
/* round-making: along an axis of the spread grid with stretch s, a reading is divided by the root of s */
nl('31·comp6.round',{cite:'the round-making technique',mk:()=>({s:pick([4,9,16,25])}),
  say:(p,x,nm)=>'a reading stands '+nm+' from the average along an axis of the spread grid whose stretch is '+p.s+'; give how far out it stands once the cloud is made round',
  f:(x,p)=>x.p>0?G_r31comp6(qd(x,Q(Math.sqrt(p.s)))):null,
  w:(x,p)=>W_r31comp6(qd(x,Q(Math.sqrt(p.s))),[['the reading is divided by the stretch, not its root',qd(x,Q(p.s))],['the reading is multiplied by the root',qm(x,Q(Math.sqrt(p.s)))],['plain distance is kept',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+p.s+' = '+r});
/* hidden-kind: J yes-or-no ticks give 2ᴶ − 1 free shares in the table of answers */
nl('31·comp6.free',{cite:'the hidden-kind technique',mk:()=>({}),
  say:(p,x,nm)=>'each record ticks yes or no for '+nm+' things; give how many free shares the table of answers has',
  f:x=>{ const J=wh(x); return J&&J>=1&&J<=9?Q(Math.pow(2,J)-1):null; },
  w:x=>{ const J=wh(x); return W_r31comp6(Q(Math.pow(2,J)-1),[['the shares are not made to add to 1',Math.pow(2,J)],['each tick is taken as two shares',2*J-1],['the ticks are counted, not the answers',J]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* hidden-kind: K kinds with J ticks use K − 1 shares and K·J chances */
nl('31·comp6.kinds',{cite:'the hidden-kind technique',mk:()=>({J:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a model explains '+p.J+' yes-or-no ticks by '+nm+' hidden kinds, each with its own share and its own chance of each tick; give how many numbers it uses',
  f:(x,p)=>{ const K=wh(x); return K&&K>=2&&K<=30?Q(K-1+K*p.J):null; },
  w:(x,p)=>{ const K=wh(x); return W_r31comp6(Q(K-1+K*p.J),[['the shares of the kinds are forgotten',K*p.J],['the shares are not made to add to 1',K+K*p.J],['the kinds are taken to share their chances',K-1+p.J]]); },
  ln:(x,p,r)=>qs(x)+' − 1 + '+qs(x)+' × '+p.J+' = '+r});
/* few-cuts: the first random cut between least and greatest isolates the top reading with chance gap over range */
nl('31·comp6.cut',{cite:'the few-cuts technique',mk:()=>({g:pick([1,2,3,4,5,6,8,10,12,16])}),
  say:(p,x,nm)=>'readings span '+nm+' from the least to the greatest, and the greatest stands '+p.g+' above the next; give the chance the first random cut isolates it',
  f:(x,p)=>x.p>0&&qlt(Q(p.g),x)?G_r31comp6(qd(Q(p.g),x)):null,
  w:(x,p)=>W_r31comp6(qd(Q(p.g),x),[['the rest of the span is used, not the gap',qd(qa(x,qn(Q(p.g))),x)],['the gap is set against the rest, not the whole span',qd(Q(p.g),qa(x,qn(Q(p.g))))],['every cut is taken as even odds',Q(1,2)]]),
  ln:(x,p,r)=>p.g+' ÷ '+qs(x)+' = '+r});
/* thinness-ratio: a point's average distance to its nearest over its neighbours' own */
nl('31·comp6.thin',{cite:'the thinness-ratio technique',mk:()=>({n:pick([1,2,3,4,5,10])}),
  say:(p,x,nm)=>'a point’s average distance to its nearest neighbours is '+nm+' metres, and theirs to their own nearest is '+p.n+' metres on average; give its thinness ratio',
  f:(x,p)=>x.p>0?G_r31comp6(qd(x,Q(p.n))):null,
  w:(x,p)=>W_r31comp6(qd(x,Q(p.n)),[['the ratio is turned upside down',qd(Q(p.n),x)],['the distances are taken one from the other',qa(x,qn(Q(p.n)))],['the point’s own distance is taken as the score',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
sd('31·comp6.counts','31·comp6','distances, ticks and spans',()=>pick([pick([1,2,3,4,5,6]),pick([2,3,4,5]),pick([10,12,16,20,24,30])]));
