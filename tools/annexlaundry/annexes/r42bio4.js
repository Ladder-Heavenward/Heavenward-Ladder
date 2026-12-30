/* 42·bio4 Who Passes What to Whom? (ecology on graphs, rung 42). Techniques: two-camp, shortcut, neighbour-tipping, straightness,
   fewest-reversal, weighted-link. Numbers from the page: a hundred roosts in a ring, each meeting two either side, 200 links;
   3 of 6 pairs of neighbours joined; one learner tips a bird with 4 links when θ is at most 1/4, two are needed at θ = 1/2;
   five hens, C(5, 3) = 10 threes, c = 2 circles, h = 1 − 24c/(n³ − n) = 1 − 48/120; correlations raised to the power 6.
   Other group sizes, camp sizes, thresholds and powers are cases, said as cases. No amount with a unit: number links only.
   No link: the fewest-reversal technique finds an order by moving members, and its floor (one reversal a circle) is the circle
   count itself unless circles share a pair, which the count alone cannot tell. */
//@nl
const W_r42bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42bio4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const C2_r42bio4=n=>n*(n-1)/2, C3_r42bio4=n=>n*(n-1)*(n-2)/6;
/* two-camp: every pair linked and every triangle settled, camps of a and n − a: the − links are the pairs across, a(n − a) */
nl('42·bio4.across',{cite:'the two-camp technique',mk:()=>({a:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a group of '+nm+' members has every pair linked + or − and every triangle settled, and it splits into two camps, one of '+p.a+' member'+(p.a===1?'':'s')+' and the other of the rest; give how many links are −',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=40?G_r42bio4(Q(p.a*(n-p.a))):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r42bio4(Q(p.a*(n-p.a)),[['the + links inside the camps are counted instead',C2_r42bio4(p.a)+C2_r42bio4(n-p.a)],['every pair is counted',C2_r42bio4(n)],['the small camp is taken as linked − to every member, its own too',p.a*n],['the links across are counted from both ends',2*p.a*(n-p.a)]]):[]; },
  ln:(x,p,r)=>'− links run across the camps: '+p.a+' · ('+qs(x)+' − '+p.a+') = '+r});
/* shortcut: closeness of neighbours, the joined pairs over all pairs of a dot's neighbours */
nl('42·bio4.close',{cite:'the shortcut technique',mk:()=>({d:pick([3,4,4,5])}),
  say:(p,x,nm)=>'a dot of a network has '+p.d+' neighbours, and '+nm+' of the pairs of them are joined; give its closeness of neighbours, the share of the pairs of its neighbours that are joined',
  f:(x,p)=>{ const j=wh(x); return j&&j<=C2_r42bio4(p.d)?G_r42bio4(Q(j,C2_r42bio4(p.d))):null; },
  w:(x,p)=>{ const j=wh(x), d=p.d; return j?W_r42bio4(Q(j,C2_r42bio4(d)),[['the joined pairs are shared over the neighbours, not over their pairs',Q(j,d)],['the pairs are counted in both orders',Q(j,d*(d-1))],['the pairs that are not joined are counted',Q(C2_r42bio4(d)-j,C2_r42bio4(d))],['the dot itself is counted among its neighbours',Q(j,C2_r42bio4(d+1))]]):[]; },
  ln:(x,p,r)=>'pairs of neighbours = '+p.d+' · '+(p.d-1)+' ÷ 2 = '+C2_r42bio4(p.d)+'; closeness = '+qs(x)+' ÷ '+C2_r42bio4(p.d)+' = '+r});
/* shortcut: a ring of n dots, each joined to the k nearest on either side, has kn links */
nl('42·bio4.ring',{cite:'the shortcut technique',mk:()=>({k:pick([1,2,2,3])}),
  say:(p,x,nm)=>'a ring of '+nm+' dots joins each dot to the '+(p.k===1?'nearest dot':p.k+' nearest dots')+' on either side; give how many links the ring has',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.k+1&&p.k*n<=999?Q(p.k*n):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r42bio4(Q(p.k*n),[['each link is counted from both its ends',2*p.k*n],['the ring is taken as an open line, its ends short of links',p.k*n-p.k*(p.k+1)/2],['one link is taken for each dot',n],['the dot’s own place is counted as a link',(p.k+1)*n]]):[]; },
  ln:(x,p,r)=>'each dot has '+2*p.k+' links, each shared by two dots: '+qs(x)+' · '+2*p.k+' ÷ 2 = '+r});
/* neighbour-tipping: one acting neighbour tips a member with k links only when θ ≤ 1/k */
nl('42·bio4.theta',{cite:'the neighbour-tipping technique',mk:()=>({}),
  say:(p,x,nm)=>'a member of a network has '+nm+' links and acts once at least a share θ of its neighbours act; give the largest θ at which one acting neighbour is enough to tip it',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=12?Q(1,k):null; },
  w:x=>{ const k=wh(x); return k?W_r42bio4(Q(1,k),[['the count of links is not turned over',k],['the member itself is counted among its neighbours',Q(1,k+1)],['a half is taken as the threshold for any member',Q(1,2)],['the share that does not act is used',Q(k-1,k)],['two acting neighbours are taken as needed',Q(2,k)]]):[]; },
  ln:(x,p,r)=>'one of '+qs(x)+' neighbours is a share 1/'+qs(x)+', so θ ≤ '+r});
/* neighbour-tipping: the fewest acting neighbours that tip a member with k links at threshold θ, θk rounded up */
nl('42·bio4.need',{cite:'the neighbour-tipping technique',mk:()=>({t:pick([Q(1,4),Q(1,3),Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a member with '+nm+' links acts once at least '+qs(p.t)+' of its neighbours act; give the fewest acting neighbours that tip it',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k<=60?Q(Math.ceil(p.t.p*k/p.t.q-1e-9)):null; },
  w:(x,p)=>{ const k=wh(x); if(!k) return []; const r=Math.ceil(p.t.p*k/p.t.q-1e-9); return W_r42bio4(Q(r),[['the share of the links is rounded down',Math.floor(p.t.p*k/p.t.q+1e-9)],['one more than the share is taken as needed',r+1],['the neighbours that need not act are counted',k-r],['one acting neighbour is taken as always enough',1],['every neighbour is taken as needed',k]]); },
  ln:(x,p,r)=>qs(p.t)+' · '+qs(x)+' = '+qs(qm(p.t,x))+', rounded up to '+r});
/* straightness: h = 1 − 24c/(n³ − n) for n members with c circles of three */
nl('42·bio4.h',{cite:'the straightness technique',mk:()=>({n:pick([4,5,5])}),
  say:(p,x,nm)=>'a group of '+p.n+' members, every pair seen to meet, has '+nm+' circles of three; give its straightness h = 1 − 24c/(n³ − n)',
  f:(x,p)=>{ const c=wh(x), M=p.n*p.n*p.n-p.n; return c&&c<=(p.n===4?2:4)?G_r42bio4(qa(Q(1),qn(Q(24*c,M)))):null; },
  w:(x,p)=>{ const c=wh(x), M=p.n*p.n*p.n-p.n; return c?W_r42bio4(qa(Q(1),qn(Q(24*c,M))),[['the 24 is taken as 12',qa(Q(1),qn(Q(12*c,M)))],['the fall is given, not what is left',Q(24*c,M)],['the circles are taken as a share of all threes',qa(Q(1),qn(Q(c,C3_r42bio4(p.n))))],['each circle is counted twice, once each way round',qa(Q(1),qn(Q(48*c,M)))]]):[]; },
  ln:(x,p,r)=>'h = 1 − 24 · '+qs(x)+' ÷ ('+p.n+'³ − '+p.n+') = 1 − '+qs(Q(24*wh(x),p.n*p.n*p.n-p.n))+' = '+r});
/* straightness: the threes a group holds, C(n, 3), from which the circles are counted */
nl('42·bio4.threes',{cite:'the straightness technique',mk:()=>({}),
  say:(p,x,nm)=>'a group has '+nm+' members; give how many groups of three it holds, the count the circles of three are taken from',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=18?Q(C3_r42bio4(n)):null; },
  w:x=>{ const n=wh(x); return n?W_r42bio4(Q(C3_r42bio4(n)),[['the orders of the three are counted, not the groups',n*(n-1)*(n-2)],['the orders are halved, not divided by 6',n*(n-1)*(n-2)/2],['the pairs are counted, not the threes',C2_r42bio4(n)],['the members are cubed',n*n*n]]):[]; },
  ln:(x,p,r)=>'C('+qs(x)+', 3) = '+qs(x)+' · '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 6 = '+r});
/* weighted-link: correlations in ratio ρ, raised to the power β, give weights in ratio ρ^β */
nl('42·bio4.power',{cite:'the weighted-link technique',mk:()=>({b:pick([2,3,4,6])}),
  say:(p,x,nm)=>'one correlation is '+nm+' times another in size, and each is raised to the power '+p.b+' to give a link’s weight; give the first link’s weight over the second’s',
  f:(x,p)=>x&&x.p>x.q&&x.q>0?G_r42bio4(qpow(x,p.b)):null,
  w:(x,p)=>W_r42bio4(qpow(x,p.b),[['the ratio is multiplied by the power',qm(x,Q(p.b))],['the power is taken one too small',qpow(x,p.b-1)],['the power is taken one too large',qpow(x,p.b+1)],['the power is added to the ratio',qa(x,Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' to the power '+p.b+' = '+r});
sd('42·bio4.counts','42·bio4','group sizes, links and circles',()=>pick([pick([4,5,6,8,10,12,20,100]),pick([1,2,3,4]),pick([Q(3,2),Q(2),Q(3),Q(5,4)]),pick([3,4,5])]));
