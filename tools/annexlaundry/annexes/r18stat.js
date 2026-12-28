/* 18·stat Where Is the Middle of a Map Full of Points? (statistics, rung 18). Techniques: centre, peeling, triangle-count, cut-off,
   reach, nest-score, search, layer-weight. Numbers only from the page: mean centre by the means of the coordinates (15 over 5);
   standard distance the root of the mean squared distance (6.4); on a list, peeling takes the least and greatest each time; n points
   make n choose 3 triangles; a spot's cut-off depth is the fewest points a line through it leaves on one side, itself included; seats
   shared over the people within reach (50 over 3,000, 30 over 2,500), then each home adds its shares; a nest score adds 1/d over the
   sites, city-block distance |Δx| + |Δy| (1/3 + 1/2 + 1/3); an hour's finding chance is p times q (0.3 × 0.8 = 0.24).
   Other counts, distances, chances and seats are made-up cases. The cut-off link takes the page's list form (a spot among values on a line).
   No new units. No link: the layer-weight technique (its weights are natural logs of ratios of counts, never exact). */
//@nl
const W3_r18stat=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18stat=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const ORD_r18stat=k=>k+(k===1?'st':k===2?'nd':k===3?'rd':'th');
/* centre: the east coordinates' sum over the count of points */
nl('18·stat.centre',{cite:'the centre technique',mk:()=>({n:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'the east coordinates of '+p.n+' points on a map add to '+nm+': give the east coordinate of their mean centre',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(x,Q(p.n)); return OKN_r18stat(r)?r:null; },
  w:(x,p)=>W3_r18stat(qd(x,Q(p.n)),[['the sum is shared by one less than the count',qd(x,Q(p.n-1))],['the sum is halved, as for the middle of two ends',qd(x,Q(2))],['the sum is shared by the count of coordinates, two for each point',qd(x,Q(2*p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* centre: the mean squared distance from the mean centre to the standard distance, its root */
nl('18·stat.spread',{cite:'the centre technique',mk:()=>({}),
  say:(p,x,nm)=>'the squared distances of a map’s points from their mean centre have a mean of '+nm+': give their standard distance',
  f:x=>{ if(!(x.p>0)||x.q<1) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); if(a*a!==x.p||b*b!==x.q||qe(x,Q(1))) return null; return Q(a,b); },
  w:x=>{ const r=Q(Math.round(Math.sqrt(x.p)),Math.round(Math.sqrt(x.q))); return W3_r18stat(r,[['the root is left off',x],['the mean is halved, not rooted',qd(x,Q(2))],['the root is doubled, as if one for each coordinate',qm(r,Q(2))]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* peeling: on a list, each layer takes off the least and the greatest; the layers counted */
nl('18·stat.peel',{cite:'the peeling technique',mk:()=>({}),
  say:(p,x,nm)=>'a list holds '+nm+' different numbers and is peeled, the least and the greatest taken off each time, a last single number making a layer of its own: give how many layers there are',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=400?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x); return W3_r18stat(Q(Math.ceil(n/2)),[['the last single number is not counted as a layer',Math.floor(n/2)],['each number is taken as a layer',n],['one number is taken off each time, the least and greatest in turn',n-1],['an extra layer is counted for the middle',Math.ceil(n/2)+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2, '+(wh(x)%2?'rounded up, ':'')+'= '+r});
/* triangle-count: n points make n choose 3 triangles */
nl('18·stat.tri',{cite:'the triangle-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a map holds '+nm+' data points: give how many triangles have three of them as corners',
  f:x=>{ const n=wh(x); if(!n||n<4||n>18) return null; return Q(n*(n-1)*(n-2)/6); },
  w:x=>{ const n=wh(x); return W3_r18stat(Q(n*(n-1)*(n-2)/6),[['pairs are counted, not triangles',n*(n-1)/2],['the ordered choices are shared by 2, not 6',n*(n-1)*(n-2)/2],['the points are taken as a third of a triangle each',Q(n,3)],['the three corners are taken as n, n and n',Q(n*n*n,6)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' × '+(n-1)+' × '+(n-2)+' ÷ 6 = '+r; }});
/* cut-off: on a list, the k-th smallest of n values has cut-off depth min(k, n − k + 1) */
nl('18·stat.cut',{cite:'the cut-off technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a spot sits at the '+(p.k===1?'':ORD_r18stat(p.k)+' ')+'smallest of '+nm+' different values on a line; a cut through it leaves the values on one side, the spot included: give its cut-off depth, the fewest any cut can leave',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k&&n>=3&&n<=400?Q(Math.min(p.k,n-p.k+1)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18stat(Q(Math.min(p.k,n-p.k+1)),[['only the side of smaller values is counted',p.k],['only the side of larger values is counted',n-p.k+1],['the spot itself is left out of the side',Math.min(p.k,n-p.k+1)-1],['the larger side is taken',Math.max(p.k,n-p.k+1)]]); },
  ln:(x,p,r)=>'least of '+p.k+' and '+qs(x)+' − '+p.k+' + 1 = '+r});
/* reach: a place's seats shared over the people within reach of it, in seats per thousand people */
nl('18·stat.seats',{cite:'the reach technique',mk:()=>{ const [a,b]=pick([[1,2],[2,Q(1,2)],[1,1],[3,1],[2,2],[Q(3,2),Q(1,2)]]); return {a:typeof a==='number'?Q(a):a,b:typeof b==='number'?Q(b):b}; },
  say:(p,x,nm)=>'a library with '+nm+' reading seats is within reach of two parts of town, one with '+qs(p.a)+' thousand people and one with '+qs(p.b)+' thousand: give its seats per thousand people within reach',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(x,qa(p.a,p.b)); return OKN_r18stat(r)?r:null; },
  w:(x,p)=>W3_r18stat(qd(x,qa(p.a,p.b)),[['the seats are shared over the first part only',qd(x,p.a)],['the seats are shared over the second part only',qd(x,p.b)],['the seats are shared over each part and the two added',qa(qd(x,p.a),qd(x,p.b))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.a)+' + '+qs(p.b)+') = '+r});
/* nest-score: one over the city-block distance, added over three sites, all beyond the buffer */
nl('18·stat.nest',{cite:'the nest-score technique',mk:()=>({a:pick([2,3,4,6]),b:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a square of a map is '+nm+', '+p.a+' and '+p.b+' city blocks from three flower patches where bees from one nest feed, all beyond the buffer, and each patch adds one over its distance: give the square’s nest score',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>12) return null; const r=qa(qa(Q(1,n),Q(1,p.a)),Q(1,p.b)); return OKN_r18stat(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18stat(qa(qa(Q(1,n),Q(1,p.a)),Q(1,p.b)),[['the distances are added before one over is taken',Q(1,n+p.a+p.b)],['three over the summed distances is taken, as for a mean',Q(3,n+p.a+p.b)],['the first patch is left out',qa(Q(1,p.a),Q(1,p.b))],['the distances themselves are added',n+p.a+p.b]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' + 1/'+p.a+' + 1/'+p.b+' = '+r});
/* nest-score: city-block distance, east part plus north part */
nl('18·stat.block',{cite:'the nest-score technique',mk:()=>({k:pick([1,2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a square lies '+nm+' squares east of a flower patch and '+p.k+' square'+(p.k===1?'':'s')+' north of it: give their city-block distance',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=300?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x), s=Math.sqrt(n*n+p.k*p.k); return W3_r18stat(Q(n+p.k),[['the straight-line distance is taken',Number.isInteger(s)?s:null],['the larger part alone is taken',Math.max(n,p.k)],['the parts are taken one from the other',Math.abs(n-p.k)],['the parts are multiplied',n*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* search: the chance (in percent) he is in a cell times the chance of finding him there if he is */
nl('18·stat.find',{cite:'the search technique',mk:()=>({q:pick([Q(1,2),Q(3,4),Q(2,3),Q(4,5),Q(1,3),Q(9,10)])}),
  say:(p,x,nm)=>'the chance a lost dog is in one field is '+nm+' percent, and an hour’s search there finds him, if he is there, with chance '+qs(p.q)+': give the chance an hour there finds him, in percent',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1||!qlt(x,Q(100))) return null; const r=qm(x,p.q); return OKN_r18stat(r)?r:null; },
  w:(x,p)=>W3_r18stat(qm(x,p.q),[['the chance he is there is taken alone',x],['the finding chance is taken alone',qm(p.q,Q(100))],['the missing chance is used',qm(x,qsub(Q(1),p.q))],['the two chances are added',qa(x,qm(p.q,Q(100)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.q)+' = '+r});
sd('18·stat.counts','18·stat','counts of points, sums, seats and chances',()=>pick([4,5,6,9,12,15,16,25,30,50,60,Q(2,5),Q(3,10),Q(1,2),Q(1,4),Q(16,25)]));
//@st
const B_r18stat=BigInt, PR_r18stat=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18stat={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18stat=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18stat){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18stat[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18stat[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18stat(Math.round(v.p)), d=B_r18stat(v.q); if(k>=0) n*=B_r18stat(10)**B_r18stat(k); else d*=B_r18stat(10)**B_r18stat(-k); if(n%d!==B_r18stat(0)) continue; const t=n/d; if(t>=B_r18stat(10)&&t<B_r18stat(10000)) return true; } return false; };
const V_r18stat=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18stat(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18stat=v=>v.p/v.q;
/* reach: the people of one part of town to the seats shared to them, at the seats per thousand its libraries give */
T('18·stat.share','18·stat','people','seats','the reach technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18stat(q.v)>60000) return null; const s=pk([10,12,15,20,25,30].filter(s=>{ const r=qd(qm(q.v,Q(s)),Q(1000)); return r.q<=12&&r.p<=60000&&F_r18stat(r)>=1; })); return s?{s}:null; },
  p=>'that is the head count of one part of town, and the libraries within its reach, their seats first shared over all the people who can reach them, add up to '+p.s+' seats per thousand people for it: find the seats its people are shared',
  (p,x)=>qd(qm(x,Q(p.s)),Q(1000)),
  (p,x)=>{ const r=qd(qm(x,Q(p.s)),Q(1000)), o=[]; [[qd(qm(x,Q(p.s)),Q(100)),'the rate is read as seats a hundred'],[qd(x,Q(p.s)),'the people are shared by the rate'],[qd(qm(x,Q(p.s)),Q(10000)),'the rate is read as seats per ten thousand']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('18·stat.s_part','18·stat','people','a part of town near two libraries',()=>{ const n=pk([500,1000,1500,2000,3000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' counts the people living in one part of town at '+AT()+': '+n.toLocaleString('en-US')+'.'}; });
