/* 29·nav7 Where Do Great Circles Meet the Map? (navigation). Techniques: arrow-middle, off-track, halfway-line, farthest-point,
   equal-bearing, polar-grid, launch-heading. Numbers only from the page: grid = true + west longitude (or − east): 100° W, true
   040°, grid 140°; the turn of true heading Δλ sin φ; a cell's bound f + r (640 + 150 = 790 < 812), split into four of half
   the reach; cos i = cos φ sin A; the spin's gain 465 cos φ sin A m/s.
   Made-up teaching cases: latitudes and headings whose sine is 1/2 (30°), 3/5, 4/5 or 9/10.
   No link: the arrow-middle, off-track, halfway-line and equal-bearing steps need arcsines and cosines that are not exact; the
   off-track degrees to nautical miles step is already 29·nav.amiles. */
//@nl
/* farthest-point: a cell whose centre lies f from the sea and whose corners are within r holds nothing beyond f + r */
nl('29·nav7.bound',{cite:'the farthest-point technique',mk:()=>({r:pick([25,50,75,100,150])}),
  say:(p,x,nm)=>'in a search for the place farthest from the sea, a cell’s centre lies '+nm+' km from the nearest coast and its corners are within '+p.r+' km of the centre; give the bound in km, the most sea distance any place in the cell can have',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n+p.r<=999?Q(n+p.r):null; },
  w:(x,p)=>{ const n=wh(x); return [['the reach is taken off, not added',Q(n-p.r)],['the centre’s own distance is taken as the bound',Q(n)],['the reach is counted twice, corner to corner',Q(n+2*p.r)]]; },
  ln:(x,p,r)=>'bound = f + r = '+qs(x)+' + '+p.r+' = '+r});
/* launch-heading: cos i = cos φ sin A */
nl('29·nav7.tilt',{cite:'the launch-heading technique',mk:()=>({s:pick([Q(1,2),Q(3,5),Q(4,5)])}),
  say:(p,x,nm)=>'a craft is launched from a site whose latitude has cosine '+nm+', on a heading whose sine is '+qs(p.s)+'; give cos i, i the tilt of its orbit',
  f:(x,p)=>x.p>0&&x.p<x.q?qm(x,p.s):null,
  w:(x,p)=>{ const r=qm(x,p.s), o=[]; [['the latitude’s cosine is divided by the sine',qd(x,p.s)],['the heading is left out, as for a launch due east',x],['the heading’s sine alone is taken',p.s],['cos φ is squared',qm(qm(x,x),p.s)]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'cos i = cos φ sin A = '+qs(x)+' × '+qs(p.s)+' = '+r});
sd('29·nav7.vals','29·nav7','sea distances and cosines of latitude',()=>pick([Q(1,2),Q(3,5),Q(4,5),Q(3,4),Q(2,3),300,400,640,700,812]));
//@st
const qsub_r29nav7=(a,b)=>qa(a,qn(b));
const D1_r29nav7=v=>{ if(!v||!(v.p>0)||v.q<1) return false; const f=v.p/v.q; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-9; };
const V_r29nav7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D1_r29nav7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* polar-grid: true heading to grid heading, plus west longitude or less east longitude */
T('29·nav7.grid','29·nav7','degrees of angle','degrees of angle','the polar-grid technique',
  (q,c)=>{ const o=pk([[100,'W'],[60,'W'],[30,'W'],[30,'E'],[45,'E'],[90,'E']].filter(([l,s])=>{ const v=qa(q.v,Q(s==='W'?l:-l)); return qf(q.v)<360&&qf(v)<360&&D1_r29nav7(v); })); return o?{l:o[0],s:o[1]}:null; },
  p=>'that is an aircraft’s true heading near the north pole, at longitude '+p.l+'° '+p.s+'; its chart’s grid runs parallel to the meridian of 0°, and grid heading is true heading plus west longitude, or less east longitude: find the grid heading in degrees of angle',
  (p,x)=>qa(x,Q(p.s==='W'?p.l:-p.l)),
  (p,x)=>V_r29nav7(qa(x,Q(p.s==='W'?p.l:-p.l)),[[qa(x,Q(p.s==='W'?-p.l:p.l)),'the longitude is added the wrong way'],[x,'the true heading is steered as the grid heading'],[qa(x,Q(p.s==='W'?p.l+180:180-p.l)),'the grid is laid on the meridian of 180°']]),{par:1});
/* polar-grid: the longitude a great circle crosses to the turn of its true heading, Δλ sin φ */
T('29·nav7.conv','29·nav7','degrees of angle','degrees of angle','the polar-grid technique',
  q=>{ const s=pk([[Q(1,2),'30°, whose sine is 1/2'],[Q(4,5),'a latitude whose sine is 4/5'],[Q(9,10),'a latitude whose sine is 9/10']].filter(([s])=>{ const v=qm(q.v,s); return qf(q.v)<=180&&D1_r29nav7(v); })); return s?{s:s[0],at:s[1]}:null; },
  p=>'that is the longitude a great circle crosses near '+p.at+'; the meridians converge, and the path turns its true heading by the sine of the latitude for each degree of longitude: find the turn in degrees of angle',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r29nav7(qm(x,p.s),[[x,'the turn is taken as the whole longitude, as at the pole'],[qd(x,p.s),'the longitude is divided by the sine'],[qm(x,qsub_r29nav7(Q(1),p.s)),'one less the sine is used']]));
/* launch-heading: the ground's east speed at the site to the part the craft keeps along its heading, × sin A */
T('29·nav7.spin','29·nav7','metres a second','metres a second','the launch-heading technique',
  q=>{ const s=pk([[Q(1,2),'30° east of north, whose sine is 1/2'],[Q(3,5),'whose sine is 3/5'],[Q(4,5),'whose sine is 4/5']].filter(([s])=>{ const v=qm(q.v,s); return qf(q.v)<=470&&D1_r29nav7(v); })); return s?{s:s[0],h:s[1]}:null; },
  p=>'that is how fast the ground moves east at a launch site, the earth’s spin; a craft launched on a heading '+p.h+' keeps the part of it along its heading, the ground speed times sin A: find that part in metres a second',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r29nav7(qm(x,p.s),[[x,'the whole east speed is kept, as for a launch due east'],[qd(x,p.s),'the speed is divided by sin A'],[qm(x,qsub_r29nav7(Q(1),p.s)),'one less the sine is used']]));
//@src
S('29·nav7.s_true','29·nav7','degrees of angle','a true heading near the pole',()=>{ const n=pk([20,40,60,75,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' flies across the Arctic from '+AT()+' and reads the true heading off the chart: '+n+' degrees.'}; });
S('29·nav7.s_ground','29·nav7','metres a second','the ground’s speed at a launch site',()=>{ const n=pk([400,410,420,440,450]), w=pk(WHO); return {v:Q(n),story:w+' works out how fast the ground at a launch site near '+AT()+' moves east with the earth’s spin, rounded: '+n+' metres a second.'}; });
