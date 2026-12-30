/* 42·stat What Do the Links in a Network Say? (statistics). Techniques: mixing, count-keeping, wiring-pattern, group-chance,
   count-weight, neighbour-law, breaking-share, shared-reference, main-route, rumour. No amount with a unit on the page (towns, pupils,
   pages and papers are counts), so no stations and no sources: number links on the counts the page works with. Numbers only from the
   page: a star scores −1, its ends listed both ways; swaps about ten times the links; the pair-chance formula fails past √(2m) links;
   seen 40, copies 12, spread 4 gives 7 spreads; pairs inside a group of 3 are 3, 435 pairs in a class of 30 with chance 0.2 gives 87;
   κ = ⟨d²⟩/⟨d⟩, f_c = 1 − 1/(κ − 1) (κ 4 gives 2/3, 160 over 4 gives 40); shared references 2 of 2 and 3 scaled as a cosine;
   a link’s route count is routes in times routes out (2 × 2 = 4).
   No link: the neighbour-law field uses η = ½ ln 9 and the count-weight θ = ln(0.2/0.8), neither exact; the rumour’s left-out share
   solves x = e^(−2(1 − x)), about 0.203, not exact. */
//@nl
const W_r42stat=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r42stat=v=>v&&v.p>0&&v.q>0&&v.q<=12&&v.p<=999;
/* mixing: in a star of n spokes, listing each link both ways, the average count at an end is (n + 1)/2 */
nl('42·stat.star',{cite:'the mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'a star network is one hub with '+nm+' spokes; listing each link both ways as the pair of link counts at its ends, give the average count at an end',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=900?Q(n+1,2):null; },
  w:x=>{ const n=wh(x); return W_r42stat(Q(n+1,2),[['the hub’s count is taken for every end',n],['each link is listed one way only, hub first',n],['the counts are averaged over the dots, not the ends',Q(2*n,n+1)],['the spokes’ count of 1 is left out of the average',Q(n,2)],['the two ends are added, not averaged',n+1]]); },
  ln:(x,p,r)=>'ends: '+qs(x)+' at the hub with count '+qs(x)+', '+qs(x)+' at spokes with count 1: ('+qs(x)+' × '+qs(x)+' + '+qs(x)+') ÷ (2 × '+qs(x)+') = '+r});
/* count-keeping: about ten times the number of links in swaps makes a fair copy */
nl('42·stat.swaps',{cite:'the count-keeping technique',mk:()=>({}),
  say:(p,x,nm)=>'a network has '+nm+' links, and a copy that keeps every dot’s count is made by swapping the ends of two random links again and again; give about how many swaps make a fair copy',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&10*n<=999?Q(10*n):null; },
  w:x=>{ const n=wh(x); return W_r42stat(Q(10*n),[['one swap a link is taken as enough',n],['the ends are counted, not the links',20*n],['ten swaps in all are taken as enough',10],['the number of links is divided by ten',Q(n,10)]]); },
  ln:(x,p,r)=>'about 10 × '+qs(x)+' = '+r});
/* count-keeping: the pair-chance formula d₁d₂/2m breaks for a dot with more than √(2m) links */
nl('42·stat.hub',{cite:'the count-keeping technique',mk:()=>({}),
  say:(p,x,nm)=>'a network has '+nm+' links, and the formula that joins two dots of d₁ and d₂ links with chance d₁d₂/2m is to be used; give the count of links past which a dot breaks the formula',
  f:x=>{ const n=wh(x); if(n===null||n<2) return null; const s=Math.round(Math.sqrt(2*n)); return s*s===2*n&&s<=999?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(2*n)); return W_r42stat(Q(s),[['the root of the links is taken, not of twice the links',Number.isInteger(Math.sqrt(n))?Math.sqrt(n):null],['twice the links is taken without the root',2*n],['the links are taken as the limit',n],['half the links is taken',n%2===0?n/2:null],['the root is doubled',2*s]]); },
  ln:(x,p,r)=>'√(2 × '+qs(x)+') = '+r});
/* wiring-pattern: how many spreads a seen count lies above the copies' average */
nl('42·stat.motif',{cite:'the wiring-pattern technique',mk:()=>pick([{a:12,s:4},{a:20,s:5},{a:10,s:2},{a:30,s:6},{a:8,s:3}]),
  say:(p,x,nm)=>'a small wiring pattern is seen '+nm+' times in a network, and count-keeping copies hold it '+p.a+' times on average, with spread '+p.s+'; give how many spreads the seen count lies above the copies',
  f:(x,p)=>{ if(!(x.p>0)||!(x.p/x.q>p.a)) return null; const r=qd(qa(x,Q(-p.a)),Q(p.s)); return ok_r42stat(r)?r:null; },
  w:(x,p)=>W_r42stat(qd(qa(x,Q(-p.a)),Q(p.s)),[['the copies’ average is not taken away',qd(x,Q(p.s))],['the gap is not divided by the spread',qa(x,Q(-p.a))],['the seen count is divided by the average',qd(x,Q(p.a))],['the gap is divided by the average, not the spread',qd(qa(x,Q(-p.a)),Q(p.a))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ '+p.s+' = '+r});
/* group-chance: a group of n dots has n(n − 1)/2 pairs inside */
nl('42·stat.pairs',{cite:'the group-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'in a group-chance model a group holds '+nm+' dots, and its chance of a link inside is the links inside over the pairs inside; give how many pairs inside the chance is shared over',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n*(n-1)/2<=999?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r42stat(Q(n*(n-1)/2),[['each pair is counted twice, once each way',n*(n-1)],['a dot is paired with itself too',n*n],['each dot is taken as one pair',n],['the pairs are taken as n(n + 1)/2',n*(n+1)/2]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* count-weight: with θ_T = 0 each pair links on its own, so the expected links are the chance times n(n − 1)/2 */
nl('42·stat.links',{cite:'the count-weight technique',mk:()=>pick([{c:Q(1,5)},{c:Q(1,4)},{c:Q(1,10)},{c:Q(1,3)}]),
  say:(p,x,nm)=>'a count-weight model on a class of '+nm+' pupils counts only links, so each pair is friends on its own with chance '+qs(p.c)+'; give the expected number of friend pairs',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3) return null; const r=qm(Q(n*(n-1)/2),p.c); return ok_r42stat(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r42stat(qm(Q(n*(n-1)/2),p.c),[['each pair is counted both ways',qm(Q(n*(n-1)),p.c)],['the chance is taken for each pupil, not each pair',qm(Q(n),p.c)],['a pupil is paired with itself too',qm(Q(n*n),p.c)],['the pairs are divided by the chance',qd(Q(n*(n-1)/2),p.c)]]); },
  ln:(x,p,r)=>qs(p.c)+' × '+qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* breaking-share: κ = ⟨d²⟩/⟨d⟩ */
nl('42·stat.kappa',{cite:'the breaking-share technique',mk:()=>({d:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a network’s dots have on average '+p.d+' links, and the average of the squared counts is '+nm+'; give κ, the links at a dot reached by following a link',
  f:(x,p)=>{ if(!(x.p>0)||!(x.p/x.q>=p.d*p.d)) return null; const r=qd(x,Q(p.d)); return ok_r42stat(r)?r:null; },
  w:(x,p)=>W_r42stat(qd(x,Q(p.d)),[['the squared counts are divided by the average squared',qd(x,Q(p.d*p.d))],['the average count is taken as κ',p.d],['the average count is taken off, not divided out',qa(x,Q(-p.d))],['one is taken off for the link used to arrive',qa(qd(x,Q(p.d)),Q(-1))]]),
  ln:(x,p,r)=>'κ = '+qs(x)+' ÷ '+p.d+' = '+r});
/* breaking-share: f_c = 1 − 1/(κ − 1) */
nl('42·stat.break',{cite:'the breaking-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a network whose links are otherwise random has κ = '+nm+' links at a dot reached by a link; give the share of dots that may close at random before the large joined piece breaks',
  f:x=>{ if(!(x.p>0)||!(x.p/x.q>2)) return null; const r=qa(Q(1),qd(Q(-1),qa(x,Q(-1)))); return ok_r42stat(r)?r:null; },
  w:x=>W_r42stat(qa(Q(1),qd(Q(-1),qa(x,Q(-1)))),[['the link used to arrive is not taken off',qa(Q(1),qd(Q(-1),x))],['the share left open is given, not the share closed',qd(Q(1),qa(x,Q(-1)))],['κ − 2 is taken instead of κ − 1',x.p/x.q>3?qa(Q(1),qd(Q(-1),qa(x,Q(-2)))):null],['the share is taken as 1 over κ',qd(Q(1),x)]]),
  ln:(x,p,r)=>'f_c = 1 − 1 ÷ ('+qs(x)+' − 1) = '+r});
/* shared-reference: two papers citing a and b works and sharing s score s/√(ab) */
nl('42·stat.cos',{cite:'the shared-reference technique',mk:()=>pick([{b:2,s:2},{b:4,s:2},{b:4,s:1},{b:9,s:3},{b:9,s:2},{b:1,s:1},{b:8,s:2}]),
  say:(p,x,nm)=>'one paper cites '+nm+' works and another cites '+p.b+(p.b===1?' work':' works')+', and they share '+p.s+(p.s===1?' reference':' references')+'; scaled as a cosine, give their closeness score',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.s) return null; const t=Math.round(Math.sqrt(n*p.b)); if(t*t!==n*p.b) return null; const r=Q(p.s,t); return ok_r42stat(r)&&(qlt(r,Q(1))||qe(r,Q(1)))?r:null; },
  w:(x,p)=>{ const n=wh(x), t=Math.round(Math.sqrt(n*p.b)); return W_r42stat(Q(p.s,t),[['the shared count is put over the product, with no root',Q(p.s,n*p.b)],['the shared count is put over the sum',Q(p.s,n+p.b)],['the shared count is left unscaled',p.s],['the root of the product is put over the shared count',Q(t,p.s)]]); },
  ln:(x,p,r)=>p.s+' ÷ √('+qs(x)+' × '+p.b+') = '+r});
/* main-route: a link's route count is (routes from a start into u) × (routes from v out to an end) */
nl('42·stat.route',{cite:'the main-route technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'in a one-way network of citations with no cycle, '+nm+' routes run from the starting papers into u, and '+p.k+(p.k===1?' route runs':' routes run')+' from v out to the latest; give the route count of the link u to v',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42stat(Q(n*p.k),[['the routes in and out are added',n+p.k],['only the routes in are counted',n],['the routes are counted in to v and out from u, one too many each',(n+1)*(p.k+1)],['the routes out are left as one',n+1]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
sd('42·stat.counts','42·stat','counts of spokes, links, dots and routes',()=>pick([pick([2,3,4,5,6,8,10]),pick([8,18,32,50,72]),pick([30,40,48,60]),pick([3,5,6,7,9,10,12,16,20])]));
