/* 8·nav How Do You Carry a Height Across the Land? (navigation, rung 8). Techniques: signed-rise, closing-share, turn-round, sight-line,
   two-face. Numbers only from the page: a 5 mm misclosure shared by distance over 400 m (120, 200, 300); an allowance of 12 mm times
   the square root of the run in kilometres; marks 508 and 500 mm, tilt half their difference; a bubble's run is its radius times the
   slope (20 m and one in ten thousand: 2 mm); a sight line 16 mm high in 60 m; an angle laid six times, the total divided by six.
   Runs of 600 and 1,000 m, slopes of one in 1,000 to 5,000, sights of 20 to 120 m and laying counts of 4 to 12 are made-up cases.
   No link: the signed-rise technique adds back-sight less fore-sight readings to the millimetre (1.825 − 0.940), which are not small
   rationals, and a fall is a negative amount the walk cannot carry. */
//@st
const V3_r08nav=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r08nav=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return v.p>0&&a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* closing-share: a run's misclosure to the correction at a point, by distance run */
T('8·nav.share','8·nav','millimetres','millimetres','the closing-share technique',
  q=>{ const c=pk([[120,400],[200,400],[300,400],[100,400],[150,600],[200,600],[400,600],[250,1000],[500,1000],[750,1000]].filter(([d,D])=>q.v.p>0&&qf(q.v)<=20&&nice(qm(q.v,Q(d,D))))); return c?{d:c[0],D:c[1]}:null; },
  p=>'that is the misclosure of a levelling run of '+p.D.toLocaleString('en-US')+' m that ends on a known mark; each height is corrected by the misclosure times the distance run so far over the whole distance: find the correction at the point '+p.d+' m along, in millimetres',
  (p,x)=>qm(x,Q(p.d,p.D)),
  (p,x)=>V3_r08nav(qm(x,Q(p.d,p.D)),[[x,'the whole misclosure is put on this point'],[qm(x,Q(p.D,p.d)),'the share is put upside down'],[qm(x,Q(p.D-p.d,p.D)),'the distance still to run is used'],[qd(x,Q(p.D)),'the misclosure is shared out per metre and left so']]));
/* closing-share: a run's length to its allowance, 12 mm times the square root of the kilometres */
T('8·nav.allow','8·nav','kilometres','millimetres','the closing-share technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100||(q.v.p===1&&q.v.q===1)) return null; const r=RT_r08nav(q.v); return r&&nice(qm(r,Q(12)))?{r}:null; },
  ()=>'that is the length of a levelling run; small errors from separate set-ups partly cancel, so the gap a careful run may leave grows with the square root of its length, and for ordinary work the allowance is 12 mm times the square root of the length in kilometres: find the allowance, in millimetres',
  (p,x)=>qm(RT_r08nav(x),Q(12)),
  (p,x)=>{ const r=RT_r08nav(x); return V3_r08nav(qm(r,Q(12)),[[qm(x,Q(12)),'the allowance is taken to grow with the length'],[r,'the 12 mm is left off'],[qm(qm(x,x),Q(12)),'the length is squared, not rooted'],[qd(Q(12),r),'the 12 is divided by the root']]); });
/* turn-round: the gap between the two marks of an A-frame, read and turned, to the pegs' tilt */
T('8·nav.tilt','8·nav','millimetres','millimetres','the turn-round technique',
  q=>q.v.p>0&&qf(q.v)<=100&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is how far apart the two marks are where the hanging line of an A-frame crosses its bar, read once and again with the frame turned end for end on the same two pegs; the mean of the marks is the frame’s true mark and half their difference the pegs’ tilt: find the tilt read on the bar, in millimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r08nav(qd(x,Q(2)),[[x,'the whole difference is taken as the tilt'],[qm(x,Q(2)),'the difference is doubled, not halved'],[qd(x,Q(4)),'the difference is halved twice']]));
/* turn-round: a bubble tube's radius to its run for a slope of one part in s */
T('8·nav.bubble','8·nav','metres','millimetres','the turn-round technique',
  q=>{ const s=pk([1000,2000,5000,10000].filter(s=>q.v.p>0&&qf(q.v)<=100&&nice(qm(q.v,Q(1000,s))))); return s?{s}:null; },
  p=>'that is the radius of the circle a level’s bubble tube is curved along; tipped by a slope of one part in '+p.s.toLocaleString('en-US')+', the bubble runs along the tube by about the radius times that slope: find the run, in millimetres',
  (p,x)=>qm(x,Q(1000,p.s)),
  (p,x)=>V3_r08nav(qm(x,Q(1000,p.s)),[[qm(x,Q(100,p.s)),'the metres are turned into centimetres, not millimetres'],[qm(x,Q(10000,p.s)),'a power of ten too many in the change of unit'],[qd(Q(p.s),x),'the slope’s number is divided by the radius'],[qm(x,Q(1000*p.s)),'the radius is multiplied by the slope’s number, not divided']]));
/* sight-line: the climb found over the test length to the error on a sight of another length */
T('8·nav.sight','8·nav','millimetres','millimetres','the sight-line technique',
  q=>{ const L=pk([20,30,45,90,120].filter(L=>q.v.p>0&&qf(q.v)<=50&&nice(qm(q.v,Q(L,60))))); return L?{L}:null; },
  p=>'that is how far a level’s sight line was found to climb over 60 m in a two-peg test, the error growing in step with the length of sight: find the error on a sight of '+p.L+' m, in millimetres',
  (p,x)=>qm(x,Q(p.L,60)),
  (p,x)=>V3_r08nav(qm(x,Q(p.L,60)),[[x,'the error is taken to be the same at every length'],[qm(x,Q(60,p.L)),'the lengths are put the wrong way up'],[qm(x,Q(p.L)),'the climb found is taken as a climb for each metre'],[qd(x,Q(2)),'the error is halved, as for a set-up halfway']]));
/* two-face: the total of an angle laid n times on the circle to the angle */
T('8·nav.laid','8·nav','degrees of angle','degrees of angle','the two-face technique',
  q=>{ const n=pk([4,6,8,10,12].filter(n=>{ const v=qd(q.v,Q(n)); return q.v.p>0&&qf(q.v)<=1500&&nice(v)&&qf(v)<=180; })); return n?{n}:null; },
  p=>'that is the total a circle shows after an angle is laid on it '+p.n+' times over, with 360 added for each full turn counted; dividing by the count shares the two readings’ error '+p.n+' ways: find the angle, in degrees',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r08nav(qd(x,Q(p.n)),[[x,'the total is taken as the angle'],[qd(x,Q(p.n-1)),'the count is taken one short'],[qm(x,Q(p.n)),'the total is multiplied by the count'],[qd(x,Q(2)),'the total is halved, as for a mean of two faces']]));
//@src
S('8·nav.s_mis','8·nav','millimetres','a run that misses its mark',()=>{ const n=pk([3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' ends a levelling run from '+AT()+' on a known mark and finds it '+n+' mm low.'}; });
S('8·nav.s_run','8·nav','kilometres','a levelling run',()=>{ const n=pk([4,9,16,25,36]), w=pk(WHO); return {v:Q(n),story:w+' levels from a town mark at '+AT()+' to a second mark '+n+' km away.'}; });
