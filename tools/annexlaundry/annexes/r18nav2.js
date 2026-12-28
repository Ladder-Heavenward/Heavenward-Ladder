/* 18·nav2 How Do You Steer by Lines Drawn on a Chart? (navigation, rung 18). Techniques: points, wind-web, chart-tool,
   line-of-sight, index-line, depth-string, aiming-off, back-bearing. Numbers only from the page: one point is 11.25° (NE by E,
   5 points, 56.25°; 200° is nearest 18 points); 16 points make 16 × 15 ÷ 2 = 120 chords; a wheel reading 18.4 cm at 1:50,000 is
   9.2 km; 6 knots, a sounding every 10 minutes, 1 nautical mile apart; a light to pass 1.5 nautical miles off, a set of 0.3 moving
   the echo to 1.2; 62 double paces a measured 100 m; a sideways error of 1 m for every 10 m walked (80 m in 800 m); back bearings
   ±180°, and peaks at bearings 045° and 315° on one east-west line fixing you half their gap south of it ((6, 8), (2, 8): (4, 6)).
   Other scales, pace counts, speeds and sets are made-up cases.
   No new units. No link: the line-of-sight technique (which side to steer: a judgement), and the depth-string fit (a match of
   patterns, not an amount). */
//@nl
const W3_r18nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18nav2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* points: n points clockwise from north is n × 11.25 = 45n/4 degrees */
nl('18·nav2.pts',{cite:'the points technique',mk:()=>({}),
  say:(p,x,nm)=>'a course is named '+nm+' point'+(qe(x,Q(1))?'':'s')+' round from north, clockwise, the points made by halving the quarter turn three times: give the course in degrees',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=31?Q(45*n,4):null; },
  w:x=>{ const n=wh(x); return W3_r18nav2(Q(45*n,4),[['a point is taken as 10°',10*n],['the quarter turn is halved only twice',Q(45*n,2)],['the quarter turn is halved four times',Q(45*n,8)]]); },
  ln:(x,p,r)=>qs(x)+' × 11.25° = '+r+'°'});
/* points: a bearing in whole degrees to the nearest whole point, ÷ 11.25 and rounded */
nl('18·nav2.near',{cite:'the points technique',mk:()=>({}),
  say:(p,x,nm)=>'a course is '+nm+' degrees, clockwise from north: give the nearest whole point, counted from north at 11.25° a point',
  f:x=>{ const n=wh(x); if(!n||n<6||n>354) return null; return Q(Math.round(n*4/45)); },
  w:x=>{ const n=wh(x), r=Math.round(n*4/45); return W3_r18nav2(Q(r),[['the point below is taken, not the nearest',Math.floor(n*4/45)<r?Math.floor(n*4/45):r-1],['a point is taken as 10°',Math.round(n/10)],['the quarter turn is halved only twice, so a point is taken as 22.5°',Math.round(n/22.5)],['the point above is taken, not the nearest',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 11.25 = '+(Math.round(wh(x)*400/45)/100)+', nearest '+r});
/* wind-web: every pair of n points joined: n(n − 1)/2 chords */
nl('18·nav2.web',{cite:'the wind-web technique',mk:()=>({}),
  say:(p,x,nm)=>'a wind web joins every pair of points spaced evenly round a hidden circle, with '+nm+' points: give how many chords are drawn',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r18nav2(Q(n*(n-1)/2),[['each chord is counted from both its ends',n*(n-1)],['each point is joined to itself too',Q(n*n,2)],['each point is taken to give one chord',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* back-bearing: add 180° below 180°, take 180° away above it */
nl('18·nav2.back',{cite:'the back-bearing technique',mk:()=>({}),
  say:(p,x,nm)=>'a peak bears '+nm+' degrees from where you stand: give the back bearing, the direction from the peak to you, in degrees',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=359&&n!==180?Q(n<180?n+180:n-180):null; },
  w:x=>{ const n=wh(x); return W3_r18nav2(Q(n<180?n+180:n-180),[['the bearing is taken from 360°',360-n],['a quarter turn is added, not a half',(n+90)%360],['the bearing itself is drawn from the peak',n],['a quarter turn is taken away',(n+270)%360]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)<180?' + 180':' − 180')+' = '+r});
/* aiming-off: metres to double paces, at c double paces a measured 100 m */
nl('18·nav2.pace',{cite:'the aiming-off technique',mk:()=>({c:pick([62,60,64,65,58])}),
  say:(p,x,nm)=>'a walker takes '+p.c+' double paces on a measured 100 m of flat ground: give how many double paces cover '+nm+' m',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(qm(x,Q(p.c)),Q(100)); return OKN_r18nav2(r)?r:null; },
  w:(x,p)=>W3_r18nav2(qd(qm(x,Q(p.c)),Q(100)),[['single paces are counted, two to each double pace',qd(qm(x,Q(p.c)),Q(50))],['the distance is taken in tens of metres, not hundreds',qd(qm(x,Q(p.c)),Q(10))],['the count is shared, not multiplied, by the paces',qd(qm(x,Q(100)),Q(p.c))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 100 × '+p.c+' = '+r});
sd('18·nav2.counts','18·nav2','points, bearings and distances',()=>pick([5,12,16,21,32,45,100,200,236,300,400,800]));
//@st
const B_r18nav2=BigInt, PR_r18nav2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18nav2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18nav2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18nav2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18nav2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18nav2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18nav2(Math.round(v.p)), d=B_r18nav2(v.q); if(k>=0) n*=B_r18nav2(10)**B_r18nav2(k); else d*=B_r18nav2(10)**B_r18nav2(-k); if(n%d!==B_r18nav2(0)) continue; const t=n/d; if(t>=B_r18nav2(10)&&t<B_r18nav2(10000)) return true; } return false; };
const V_r18nav2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18nav2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18nav2=v=>v.p/v.q;
/* chart-tool: centimetres rolled on a map to kilometres on the ground, by the scale */
T('18·nav2.wheel','18·nav2','centimetres','kilometres','the chart-tool technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav2(q.v)>200) return null; const s=pk([50000,25000].filter(s=>OK_r18nav2(qd(qm(q.v,Q(s)),Q(100000)),'kilometres'))); return s?{s}:null; },
  p=>'that is what a map wheel reads, rolled along a winding river on a map of scale 1:'+p.s.toLocaleString('en-US')+', its dial summing tiny chords of the curve; a kilometre is a hundred thousand centimetres: find the river’s length on the ground, in kilometres',
  (p,x)=>qd(qm(x,Q(p.s)),Q(100000)),
  (p,x)=>V_r18nav2(qd(qm(x,Q(p.s)),Q(100000)),[[qd(qm(x,Q(p.s)),Q(10000)),'a kilometre is taken as 10,000 cm'],[qd(qm(x,Q(p.s)),Q(1000000)),'a kilometre is taken as a million cm'],[qd(qm(x,Q(p.s)),Q(200000)),'the scale is halved, as if read for the other map']],'kilometres'));
/* aiming-off: metres walked to the worst sideways error, 1 m for every n m */
T('18·nav2.aim','18·nav2','metres','metres','the aiming-off technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav2(q.v)>20000) return null; const n=pk([10,20].filter(n=>OK_r18nav2(qd(q.v,Q(n)),'metres'))); return n?{n}:null; },
  p=>'that is how far a walker goes on a compass bearing to a long stream; compass and legs together put the walker off sideways by up to 1 m for every '+p.n+' m walked: find the worst sideways error at the stream, in metres, the least amount to aim off by',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r18nav2(qd(x,Q(p.n)),[[qd(x,Q(p.n*2)),'the error is halved, as if shared between the two sides'],[qd(qm(x,Q(2)),Q(p.n)),'the spread to both sides is taken as the error'],[qd(x,Q(p.n*10)),'the rate is read as 1 in '+p.n*10]],'metres'));
/* depth-string: a boat's speed in knots to the run between soundings taken every m minutes */
T('18·nav2.run','18·nav2','knots','nautical miles','the depth-string technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav2(q.v)>60) return null; const m=pk([10,6,15,20,30,5].filter(m=>{ const r=qd(qm(q.v,Q(m)),Q(60)); return r.q<=12&&r.p<=60000; })); return m?{m}:null; },
  p=>'that is the speed a boat holds east on a steady course in fog, noting the depth every '+p.m+' minutes for the tracing paper: find the run between soundings, in nautical miles',
  (p,x)=>qd(qm(x,Q(p.m)),Q(60)),
  (p,x)=>{ const r=qd(qm(x,Q(p.m)),Q(60)), o=[]; [[qm(x,Q(p.m)),'the minutes are taken as hours'],[qd(qm(x,Q(60)),Q(p.m)),'the hour is shared by the minutes the wrong way'],[qd(x,Q(p.m)),'the speed is shared by the minutes']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* depth-string: the minutes between soundings to the run between them, at a steady speed in knots */
T('18·nav2.space','18·nav2','minutes','nautical miles','the depth-string technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav2(q.v)>600) return null; const v=pk([6,8,10,12,5,4].filter(v=>{ const r=qd(qm(q.v,Q(v)),Q(60)); return r.q<=12&&r.p<=60000&&r.p>0; })); return v?{v}:null; },
  p=>'that is the time between two depth soundings, noted along a steady course in fog at '+p.v+' knots, a knot being a nautical mile an hour: find how far apart the soundings are marked on the tracing paper, in nautical miles',
  (p,x)=>qd(qm(x,Q(p.v)),Q(60)),
  (p,x)=>{ const r=qd(qm(x,Q(p.v)),Q(60)), o=[]; [[qm(x,Q(p.v)),'the minutes are taken as hours'],[qd(x,Q(p.v)),'the minutes are shared by the speed'],[qd(qm(x,Q(p.v)),Q(100)),'an hour is taken as 100 minutes']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* index-line: a planned passing distance to where the echo slides when a current sets the boat s toward the mark */
T('18·nav2.index','18·nav2','nautical miles','nautical miles','the index-line technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav2(q.v)>500) return null; const s=pk([Q(1,4),Q(1,2),Q(3,4),Q(1),Q(3,10)].filter(s=>{ const r=qa(q.v,qm(s,Q(-1))); return r.p>0&&r.q<=12; })); return s?{s}:null; },
  p=>'that is how far a light should pass abeam, and an index line is drawn that far from the track on the radar screen; a current sets the boat '+qs(p.s)+' nautical mile'+(qe(p.s,Q(1))?'':'s')+' toward the light: find how far from the track line the light’s echo now slides, in nautical miles',
  (p,x)=>qa(x,qm(p.s,Q(-1))),
  (p,x)=>{ const r=qa(x,qm(p.s,Q(-1))), o=[]; [[qa(x,p.s),'the set is read the wrong way, moving the echo out'],[x,'the echo is taken to stay on its index line'],[p.s,'the set alone is given'],[qa(x,qm(p.s,Q(-2))),'the set is counted twice, once for the boat and once for the echo']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); },{par:1});
/* back-bearing: two peaks on one east-west line, d apart, seen at 045° and 315°: the fix is d/2 south of their line */
T('18·nav2.fix','18·nav2','kilometres','kilometres','the back-bearing technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav2(q.v)>200) return null; return OK_r18nav2(qd(q.v,Q(2)),'kilometres')?{}:null; },
  ()=>'that is how far apart two summits stand on one east-west grid line; from where you stand the eastern one bears 045° and the western one 315°, so you lie on their back bearings, 225° from the first and 135° from the second, which meet square: find how far south of the summits’ line you stand, in kilometres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r18nav2(qd(x,Q(2)),[[x,'the gap between the summits is taken as the distance'],[qd(x,Q(4)),'the half gap is halved again'],[qm(x,Q(2)),'the gap is counted once from each summit, as if each line ran the full gap south']],'kilometres'));
//@src
S('18·nav2.s_map','18·nav2','centimetres','a river on a map',()=>{ const n=pk([4,8,12,16,20,24,36]), w=pk(WHO); return {v:Q(n),story:w+' rolls a map wheel along a winding river at '+AT()+': it reads '+n+' cm.'}; });
S('18·nav2.s_walk','18·nav2','metres','a walk to a bridge',()=>{ const n=pk([400,500,600,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' sets off across the hills from '+AT()+' toward a footbridge '+n.toLocaleString('en-US')+' m away.'}; });
S('18·nav2.s_light','18·nav2','nautical miles','a light to pass in fog',()=>{ const n=pk([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)]), w=pk(WHO); return {v:n,story:w+' plans a passage past a light on a point at '+AT()+', to pass '+qs(n)+' nautical mile'+(qe(n,Q(1))?'':'s')+' off.'}; });
