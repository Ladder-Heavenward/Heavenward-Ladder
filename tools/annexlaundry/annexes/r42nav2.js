/* 42·nav2 How Does a Robot Find a Way Through? (navigation). Techniques: any-angle, rehanging, watchman, map-matching, shortcut,
   front-stepping, steering, step-cost. Numbers only from the page: a goal 5 cells east and 2 north is 3 straight and 2 diagonal moves;
   A 10 + 3, B 8 + 4, C 15 against 12 + 2; the L gallery's nearest cut point 6 m from the door, tour 12 m there and back; fixes 140 m
   apart, drives 145 and 400 m, step cost |drive − straight| ÷ 10; u − v 3, v − w 4 gives a shortcut of 7; a forecast every 6 hours,
   speeds 6, 8, 9, 7 km/h give legs 36, 48, 54, 42 km; cells 0.2 m, open to a slope of about 30° (rise 0.08 m open, 0.15 m closed),
   cost 0.2 × (1 + 3 × slope), unseen cells × 4.
   No link: the steering technique gives headings through cosines that come out negative or not exact, and the closeness cost
   d²/(2σ²) of map matching has fiftieths; the two-ended search halves an area of π r², which is no count. */
//@nl
const W_r42nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* any-angle: an eight-direction grid search to a goal n cells east and b north (b below n) makes b diagonal moves and n − b straight */
nl('42·nav2.grid',{cite:'the any-angle technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a grid search that moves only straight or diagonally between neighbouring cells heads for a goal '+nm+' cells east and '+p.b+' north across open floor; give how many of its moves are straight',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.b&&n<=999?Q(n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42nav2(Q(n-p.b),[['the diagonal moves are counted instead',p.b],['every move is counted as straight',n],['the path is taken to go east and then north without diagonals',n+p.b],['each diagonal is counted as two straight moves',n+p.b]]); },
  ln:(x,p,r)=>p.b+' diagonal moves cover the north, so straight moves = '+qs(x)+' − '+p.b+' = '+r});
/* rehanging: a near node C is rehung from the new node q if going through q is shorter: its distance becomes min(c, g(q) + d) */
nl('42·nav2.rehang',{cite:'the rehanging technique',mk:()=>({d:pick([1,2,3,4]),c:pick([12,15,18,20,25,30])}),
  say:(p,x,nm)=>'a new node of a random tree is '+nm+' from the start along the tree; a near node, a free move of '+p.d+' from it, is now '+p.c+' from the start; give that near node’s distance from the start after the rehanging step',
  f:(x,p)=>{ if(!(x.p>0)) return null; const t=qa(x,Q(p.d)); return t.q<=12&&t.p<=999?(qlt(t,Q(p.c))?t:Q(p.c)):null; },
  w:(x,p)=>{ const t=qa(x,Q(p.d)), r=qlt(t,Q(p.c))?t:Q(p.c); return W_r42nav2(r,[[qlt(t,Q(p.c))?'the node keeps the parent it was first hung from':'the node is rehung though the new way is longer',qlt(t,Q(p.c))?Q(p.c):t],['the move from the new node is left out',x],['the two distances are added',qa(Q(p.c),Q(p.d))],['the move is counted twice',qa(x,Q(2*p.d))]]); },
  ln:(x,p,r)=>'through the new node: '+qs(x)+' + '+p.d+' = '+qs(qa(x,Q(p.d)))+', against '+p.c+'; keep the less: '+r});
/* map-matching: a step between candidates costs |drive − straight| ÷ 10 */
nl('42·nav2.step',{cite:'the map-matching technique',mk:()=>({s:pick([100,120,140,150,200])}),
  say:(p,x,nm)=>'two fixes of a track are '+p.s+' metres apart in a straight line, and the drive along the roads between two of their road candidates is '+nm+' metres; a step costs how far the drive differs from the straight distance, over 10: give the step cost',
  f:(x,p)=>{ if(!(x.p>0)) return null; const v=qa(x,Q(-p.s)), a=v.p<0?Q(-v.p,v.q):v, r=qd(a,Q(10)); return r.p>0&&r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const v=qa(x,Q(-p.s)), a=v.p<0?Q(-v.p,v.q):v; return W_r42nav2(qd(a,Q(10)),[['the straight distance is left out',qd(x,Q(10))],['the two are added, not compared',qd(qa(x,Q(p.s)),Q(10))],['the difference is not divided by 10',a],['the drive is divided by the straight distance',qd(x,Q(p.s))]]); },
  ln:(x,p,r)=>'|'+qs(x)+' − '+p.s+'| ÷ 10 = '+r});
/* step-cost: a cell's slope is its steepest rise over the 0.2 m cell, that is rise in centimetres over 20 */
nl('42·nav2.slope',{cite:'the step-cost technique',mk:()=>({}),
  say:(p,x,nm)=>'in a grid of heights with cells 0.2 m across, a cell’s steepest rise to a neighbour is '+nm+' centimetres; give its slope, the rise over the cell size',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,Q(20)); return r.q<=12&&qlt(r,Q(3))?r:null; },
  w:x=>W_r42nav2(qd(x,Q(20)),[['the rise in centimetres is put over 2, as if the cell were 2 cm',qd(x,Q(2))],['the cell size is put over the rise',qd(Q(20),x)],['the rise is multiplied by the cell size, 0.2',qd(x,Q(5))],['the rise is put over 10 centimetres',qd(x,Q(10))]]),
  ln:(x,p,r)=>qs(x)+' cm ÷ 20 cm = '+r});
/* step-cost: an open cell costs 20 × (1 + 3 × slope) centimetres of flat walking, four times that if unseen */
nl('42·nav2.cost',{cite:'the step-cost technique',mk:()=>({u:pick([0,0,1])}),
  say:(p,x,nm)=>'a cell 0.2 m across has slope '+nm+', gentle enough to be open'+(p.u?', but no laser points fell on it':'')+'; an open cell costs 20 × (1 + 3 × slope) centimetres of flat walking'+(p.u?', and an unseen cell four times that':'')+': give its cost',
  f:(x,p)=>{ if(!(x.p>0)||!(x.p/x.q<=0.57)) return null; const r=qm(qa(Q(1),qm(Q(3),x)),Q(p.u?80:20)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const k=p.u?80:20, r=qm(qa(Q(1),qm(Q(3),x)),Q(k)); return W_r42nav2(r,[['the 3 on the slope is left out',qm(qa(Q(1),x),Q(k))],['the 1 for the distance is left out',qm(qm(Q(3),x),Q(k))],p.u?['the unseen cell is priced as a seen one',qd(r,Q(4))]:['the cell is priced as unseen',qm(r,Q(4))],['the slope is added after the multiplying',qa(Q(k),qm(Q(3),x))]]); },
  ln:(x,p,r)=>'20 × (1 + 3 × '+qs(x)+')'+(p.u?' × 4':'')+' = '+r});
/* shortcut: bypassing v adds a link u to w as long as u − v − w when no other route is as short */
nl('42·nav2.bypass',{cite:'the shortcut technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a junction v is bypassed; the link from u to v is '+nm+' long and from v to w '+p.b+', and no route from u to w that avoids v is as short as the way through it; give the length of the shortcut link added from u to w',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,Q(p.b)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r42nav2(qa(x,Q(p.b)),[['only the first link is kept',x],['the longer of the two links is taken',qlt(x,Q(p.b))?Q(p.b):qa(x,Q(1))],['the two links are multiplied',qm(x,Q(p.b))],['the shortcut is taken as the gap between the links',qlt(Q(p.b),x)?qa(x,Q(-p.b)):qa(Q(p.b),qm(x,Q(-1)))],['one more is added for the junction bypassed',qa(x,Q(p.b+1))]]),
  ln:(x,p,r)=>'u − v − w: '+qs(x)+' + '+p.b+' = '+r});
sd('42·nav2.counts','42·nav2','cells, rises, drives and links',()=>pick([pick([3,4,5,6,8,10]),pick([8,10,12,15]),pick([145,400,180,250,90]),pick([Q(1,4),Q(2,5),Q(1,2),Q(1,5)])]));
//@st
const D_r42nav2=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r42nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r42nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* front-stepping: a speed off the table, sailed for one 6-hour step of the forecast, gives one leg of the next front */
T('42·nav2.leg','42·nav2','kilometres an hour','kilometres','the front-stepping technique',
  q=>{ const r=qm(q.v,Q(6)); if(!nice(r)||!D_r42nav2(r)||qf(r)>600) return null; const s=[[qd(q.v,Q(6))],[qm(q.v,Q(12))],[qa(q.v,Q(6))],[qm(q.v,Q(360))]].filter(a=>D_r42nav2(a[0])&&!qe(a[0],r)); return s.length>=3?{}:null; },
  p=>'that is a boat’s speed from its speed table at one heading to the wind; the forecast comes every 6 hours, and from each point of the front every heading is sailed for one 6-hour step: find the length of that leg in kilometres',
  (p,x)=>qm(x,Q(6)),
  (p,x)=>N_r42nav2(qm(x,Q(6)),[[qd(x,Q(6)),'the speed is divided by the 6 hours'],[qm(x,Q(12)),'two steps of the forecast are sailed, to the 12-hour front'],[qa(x,Q(6)),'the 6 hours are added to the speed'],[qm(x,Q(360)),'the step is taken in minutes']]));
/* watchman: the door to the nearest point of the one sight cut, and back: the tour is twice the distance */
T('42·nav2.tour','42·nav2','metres','metres','the watchman technique',
  q=>{ const r=qm(q.v,Q(2)); return nice(r)&&D_r42nav2(r)&&qf(r)<=900&&D_r42nav2(qd(q.v,Q(2)))?{}:null; },
  p=>'that is the distance from the door of a room without pillars to the nearest point of the one sight cut a seeing tour must reach; from there the hidden wall is seen whole, and the tour comes back to the door: find the length of the shortest seeing tour in metres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>N_r42nav2(qm(x,Q(2)),[[x,'the way back to the door is left out'],[qd(x,Q(2)),'the tour is taken to turn halfway to the cut'],[qm(x,Q(4)),'the way to the cut is counted twice each way'],[qa(x,Q(2)),'2 metres are added, not the distance doubled']]));
//@src
S('42·nav2.s_boat','42·nav2','kilometres an hour','a boat’s speed table',()=>{ const n=pk([5,6,7,8,9,10]), w=pk(WHO); return {v:Q(n),story:w+' reads a sailing boat’s speed table at '+AT()+': in the forecast wind, at its best heading, it makes '+n+' kilometres an hour.'}; });
S('42·nav2.s_door','42·nav2','metres','a gallery’s sight cut',()=>{ const n=pk([3,4,5,6,8,9]), w=pk(WHO); return {v:Q(n),story:w+' paces out a gallery at '+AT()+': the nearest point of a sight cut is '+n+' metres from the door.'}; });
