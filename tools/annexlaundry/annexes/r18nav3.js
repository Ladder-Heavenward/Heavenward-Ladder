/* 18·nav3 How Does a Computer Draw and Cut a Map? (navigation, rung 18). Techniques: address, height-line, thinning, cutting,
   band, site-score, trade-area. Numbers only from the page: an address range 100 to 198 on a piece of street, houses spread evenly;
   heights 112, 128, 135 m with lines at 120 and 130 m; chords tested by a point's distance off a line (3x + 4y = 30); a region cut by a
   side keeps its inner corners and adds the two crossings; a band of width d is a strip 2d wide closed by half discs (2 × 0.2 × 3 =
   1.2 km²); site scores weighted 0.5, 0.3, 0.2 or 0.3, 0.5, 0.2 on scores 1 to 5; towns of 160,000 and 40,000 people 30 km apart,
   pull equal where distances are in the ratio 2 (the root of the people's ratio), a circle of radius 20 km about the smaller town's side.
   Other ranges, heights, lines, road lengths and town gaps are made-up cases. The band's strip is asked alone: the half discs need pi.
   No new units. No link: none left out (the thinning link is its distance test; keep or drop is then a comparison). */
//@nl
const W3_r18nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18nav3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* address: a house number's share of the way through its side's address range */
nl('18·nav3.share',{cite:'the address technique',mk:()=>({D:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'on one piece of street, a house number is '+nm+' past the first number of its side’s address range, and the range spans '+p.D+' from first number to last; the houses are taken as spread evenly: give the share t of the way along the piece where the house is placed',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<p.D?Q(n,p.D):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18nav3(Q(n,p.D),[['the range is counted as numbers, one more than its span',Q(n,p.D+1)],['the share is measured back from the last number',Q(p.D-n,p.D)],['the house is set at the middle of the piece',Q(1,2)],['the even side is taken to hold only every other number, so the span is halved',Q(2*n,p.D)]]); },
  ln:(x,p,r)=>'t = '+qs(x)+' ÷ '+p.D+' = '+r});
/* thinning: a point's distance off the chord Ax + By = 0, the test for keeping it */
nl('18·nav3.off',{cite:'the thinning technique',mk:()=>pick([{A:3,B:4,L:5},{A:4,B:3,L:5},{A:5,B:12,L:13},{A:12,B:5,L:13},{A:6,B:8,L:10}]),
  say:(p,x,nm)=>'on a grid in km, the chord joining the ends of a stretch of coastline lies on the line '+p.A+'x + '+p.B+'y = 0, and a point between the ends sits at ('+nm+', 0): give the point’s distance off the chord in km, the figure tested against the tolerance',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(qm(x,Q(p.A)),Q(p.L)); return OKN_r18nav3(r)?r:null; },
  w:(x,p)=>W3_r18nav3(qd(qm(x,Q(p.A)),Q(p.L)),[['the line’s left side is not divided by the length of ('+p.A+', '+p.B+')',qm(x,Q(p.A))],['the length of ('+p.A+', '+p.B+') is taken as '+p.A+' + '+p.B,qd(qm(x,Q(p.A)),Q(p.A+p.B))],['the point’s distance from the chord’s end is used, not from its line',x]]),
  ln:(x,p,r)=>'|'+p.A+' · '+qs(x)+' + '+p.B+' · 0| ÷ √('+p.A+'² + '+p.B+'²) = '+p.A+' · '+qs(x)+' ÷ '+p.L+' = '+r});
/* cutting: one pass of the walk keeps the inner corners and adds the two crossings */
nl('18·nav3.corners',{cite:'the cutting technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a region with '+nm+' corners is cut by one side of a region that bulges everywhere; that side’s line crosses two of its edges, and '+p.k+' of its corners '+(p.k===1?'lies':'lie')+' on the inner side: give how many corners the piece kept has',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=60&&p.k<n?Q(p.k+2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18nav3(Q(p.k+2),[['the crossings are not added as corners',p.k],['only one crossing is added',p.k+1],['the cut is taken to keep every corner',n],['the crossings are added to all the corners',n+2]]); },
  ln:(x,p,r)=>p.k+' inner corner'+(p.k===1?'':'s')+' + 2 crossings = '+r});
/* site-score: the weighted sum of a square's three scores */
nl('18·nav3.score',{cite:'the site-score technique',mk:()=>{ const W=pick([[Q(1,2),Q(3,10),Q(1,5),'0.5, 0.3 and 0.2'],[Q(3,10),Q(1,2),Q(1,5),'0.3, 0.5 and 0.2']]); return {W,r:pick([1,2,3,4,5]),s:pick([1,2,3,4,5])}; },
  say:(p,x,nm)=>'a square of land scores '+nm+' for slope, '+p.r+' for distance from a road and '+p.s+' for soil, each on a scale of 1 to 5, and the weights are '+p.W[3]+', adding to 1: give its site score',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=5?qa(qa(qm(x,p.W[0]),qm(Q(p.r),p.W[1])),qm(Q(p.s),p.W[2])):null; },
  w:(x,p)=>{ const n=wh(x), r=qa(qa(qm(x,p.W[0]),qm(Q(p.r),p.W[1])),qm(Q(p.s),p.W[2])); return W3_r18nav3(r,[['the plain mean of the three scores is taken',Q(n+p.r+p.s,3)],['the weights are left off and the scores added',n+p.r+p.s],['the first two weights are given to the wrong layers',qa(qa(qm(x,p.W[1]),qm(Q(p.r),p.W[0])),qm(Q(p.s),p.W[2]))],['the soil weight is given to the slope',qa(qa(qm(x,p.W[2]),qm(Q(p.r),p.W[1])),qm(Q(p.s),p.W[0]))]]); },
  ln:(x,p,r)=>qs(p.W[0])+' · '+qs(x)+' + '+qs(p.W[1])+' · '+p.r+' + '+qs(p.W[2])+' · '+p.s+' = '+r});
sd('18·nav3.counts','18·nav3','house numbers past a range’s start, corners and scores',()=>pick([1,2,3,4,5,6,7,8,9,10,12,15,20]));
//@st
const B_r18nav3=BigInt, PR_r18nav3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18nav3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18nav3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18nav3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18nav3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18nav3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18nav3(Math.round(v.p)), d=B_r18nav3(v.q); if(k>=0) n*=B_r18nav3(10)**B_r18nav3(k); else d*=B_r18nav3(10)**B_r18nav3(-k); if(n%d!==B_r18nav3(0)) continue; const t=n/d; if(t>=B_r18nav3(10)&&t<B_r18nav3(10000)) return true; } return false; };
const V_r18nav3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18nav3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18nav3=v=>v.p/v.q;
/* address: a street piece's length to how far along it a house number is placed */
T('18·nav3.street','18·nav3','metres','metres','the address technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav3(q.v)>2000) return null; const m=pk([[100,120,110],[2,26,8],[1,49,37],[10,40,20],[200,212,208],[100,198,149]].filter(([a,b,n])=>OK_r18nav3(qd(qm(q.v,Q(n-a)),Q(b-a)),'metres'))); return m?{a:m[0],b:m[1],n:m[2]}:null; },
  p=>'that is the length of one piece of street, and the address range on one side of it runs from '+p.a+' at its start to '+p.b+' at its end; with the houses taken as spread evenly, number '+p.n+' lies the same share of the way along the piece as along the range: find how far from the start it is placed, in metres',
  (p,x)=>qd(qm(x,Q(p.n-p.a)),Q(p.b-p.a)),
  (p,x)=>V_r18nav3(qd(qm(x,Q(p.n-p.a)),Q(p.b-p.a)),[[qd(qm(x,Q(p.n)),Q(p.b)),'the share is taken from 0, not from the range’s first number'],[qd(qm(x,Q(p.b-p.n)),Q(p.b-p.a)),'the share is measured back from the end'],[qd(qm(x,Q(p.n-p.a)),Q(p.b)),'the house’s place in the range is shared by the last number, not the span']],'metres'));
/* height-line: an edge's length to where a height line crosses it, by the height's place between the ends */
T('18·nav3.edge','18·nav3','metres','metres','the height-line technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav3(q.v)>2000) return null; const m=pk([[112,128,120],[110,130,115],[100,140,130],[112,124,120],[125,140,130],[104,124,120]].filter(([a,b,h])=>OK_r18nav3(qd(qm(q.v,Q(h-a)),Q(b-a)),'metres'))); return m?{a:m[0],b:m[1],h:m[2]}:null; },
  p=>'that is the length of one edge of a triangle joining surveyed heights, its lower end at '+p.a+' m and its upper end at '+p.b+' m; the ground is taken to rise evenly along it, so the '+p.h+' m height line crosses it the share of the way that '+p.h+' lies between the two heights: find how far from the lower end, in metres',
  (p,x)=>qd(qm(x,Q(p.h-p.a)),Q(p.b-p.a)),
  (p,x)=>V_r18nav3(qd(qm(x,Q(p.h-p.a)),Q(p.b-p.a)),[[qd(qm(x,Q(p.b-p.h)),Q(p.b-p.a)),'the share is measured from the higher end'],[qd(x,Q(2)),'the crossing is set at the middle of the edge'],[qd(qm(x,Q(p.b-p.a)),Q(p.h-p.a)),'the share is turned upside down']],'metres'));
/* band: a straight road piece's length to the area of the strip of its band, 2d wide (the end half discs left aside) */
T('18·nav3.band','18·nav3','metres','square metres','the band technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav3(q.v)>3000) return null; const d=pk([20,25,50,100,200].filter(d=>{ const r=qm(q.v,Q(2*d)); return r.q<=12&&r.p<=60000; })); return d?{d}:null; },
  p=>'that is the length of a straight piece of road, and the band of width '+p.d+' m around it is the strip between the two parallels '+p.d+' m off on each side, closed by a half disc at each end: find the area of the strip alone, leaving the two end half discs aside, in square metres',
  (p,x)=>qm(x,Q(2*p.d)),
  (p,x)=>{ const r=qm(x,Q(2*p.d)), o=[]; [[qm(x,Q(p.d)),'the band is taken on one side of the road only'],[qm(qa(x,Q(2*p.d)),Q(2*p.d)),'the band is drawn as a rectangle, running on past each end'],[qm(x,Q(4*p.d)),'the width is taken as '+p.d+' m twice on each side']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* trade-area: the gap between two towns to the radius of the circle of equal pull round the smaller */
T('18·nav3.trade','18·nav3','kilometres','kilometres','the trade-area technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav3(q.v)>300) return null; const k=pk([2,3].filter(k=>OK_r18nav3(qd(qm(q.v,Q(k)),Q(k*k-1)),'kilometres'))); return k?{k}:null; },
  p=>'that is the distance between two towns, the larger with '+(p.k*p.k)+' times the people of the smaller; with pull taken as people over distance squared, the pulls are equal where the distance to the larger is '+p.k+' times the distance to the smaller, the root of the people’s ratio, and those places make a circle round the smaller town of radius '+p.k+' times the gap over '+p.k+'² − 1: find the radius in kilometres',
  (p,x)=>qd(qm(x,Q(p.k)),Q(p.k*p.k-1)),
  (p,x)=>V_r18nav3(qd(qm(x,Q(p.k)),Q(p.k*p.k-1)),[[qd(x,Q(p.k+1)),'the crossing on the road between the towns is taken as the radius'],[qd(x,Q(p.k-1)),'the crossing on the road behind the smaller town is taken as the radius'],[qd(qm(x,Q(p.k*p.k)),Q(Math.pow(p.k,4)-1)),'the people’s ratio is used, not its root']],'kilometres'));
//@src
S('18·nav3.s_street','18·nav3','metres','a piece of street on a map',()=>{ const n=pk([120,180,200,240,250,300,360]), w=pk(WHO); return {v:Q(n),story:w+' looks up one straight piece of street in a map program at '+AT()+': it is '+n+' m long.'}; });
S('18·nav3.s_towns','18·nav3','kilometres','two market towns',()=>{ const n=pk([15,24,30,45,48,60]), w=pk(WHO); return {v:Q(n),story:w+' marks two market towns on a map at '+AT()+': they are '+n+' km apart.'}; });
