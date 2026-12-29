/* 28·math How Can Straight Lines and Circles Sweep a Surface? (geometry, rung 28). Techniques: line-sweep, screw-surface, ball-swept,
   ring-cut. Numbers from the page: the shade x² + y² − z² = 1, so a ring at height t has radius squared 1 + t²; a ramp climbing 3 m a turn,
   slid along by hv as it turns; a ball of radius ρ whose plane sits ρ|ρ′|/|c′| from its centre and whose circle has radius √(ρ² − d²);
   a ring cake of tube radius 3 cm on a circle of 5 cm, c = 4, tilt 3 in 4. Growth rates 3 or 4 in 5, other rings and climbs are made-up
   cases chosen so the roots come out whole.
   No link: the screw surface’s area brings in π and a root under the total; the line-sweep check (putting a patch into an equation) gives
   yes or no, not an amount. */
//@nl
const W_r28math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r28math=n=>{ const a=Math.round(Math.sqrt(n)); return n>0&&a*a===n?a:null; };
/* line-sweep: on the shade x² + y² − z² = 1 the ring at height t has radius squared 1 + t² */
nl('28·math.waist',{cite:'the line-sweep technique',mk:()=>({}),
  say:(p,x,nm)=>'a shade swept by straight rods lies on x² + y² − z² = 1, with its waist of radius 1 at height 0; give the square of the radius of its ring at height '+nm,
  f:x=>x.p>0&&x.q<=3?qa(Q(1),qm(x,x)):null,
  w:x=>W_r28math(qa(Q(1),qm(x,x)),[['the height is taken off, not added, as on a ball',qa(Q(1),qn(qm(x,x)))],['the waist is left out',qm(x,x)],['the height is not squared',qa(Q(1),x)],['the sum is squared, not its parts',qm(qa(Q(1),x),qa(Q(1),x))]]),
  ln:(x,p,r)=>'x² + y² = 1 + z² = 1 + '+qs(x)+'² = '+r});
/* ball-swept: a ball growing a for every b its centre moves meets its plane a/b of its radius from its centre */
nl('28·math.offset',{cite:'the ball-swept technique',mk:()=>pick([{a:3,b:5},{a:4,b:5},{a:1,b:2},{a:2,b:3}]),
  say:(p,x,nm)=>'a ball of radius '+nm+' belongs to a family whose centres run along a straight line, the radius growing '+p.a+' for every '+p.b+' the centre moves; give how far from its centre the plane of its touching circle lies, ρ|ρ′|/|c′|',
  f:(x,p)=>x.p>0?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>W_r28math(qm(x,Q(p.a,p.b)),[['the rates are turned over',qm(x,Q(p.b,p.a))],['the plane is taken through the centre, as for a fixed radius',null],['the radius of the touching circle is given instead',p.a===3&&p.b===5?qm(x,Q(4,5)):p.a===4&&p.b===5?qm(x,Q(3,5)):null],['the growth rate is given without the radius',Q(p.a,p.b)],['the radius is left as it is',x]]),
  ln:(x,p,r)=>'d = ρ · |ρ′|/|c′| = '+qs(x)+' · '+p.a+'/'+p.b+' = '+r});
/* ring-cut: a ring of tube radius r on a circle of radius R is cut in two circles by a plane tilted r/c, c² = R² − r² */
nl('28·math.tilt',{cite:'the ring-cut technique',mk:()=>({r:pick([3,4,5,6,8,9,12])}),
  say:(p,x,nm)=>'a ring’s tube has radius '+p.r+' and its centre runs round a circle of radius '+nm+'; a plane through the ring’s centre cuts it in two circles when tilted by r/c, where c² = R² − r²: give that tilt',
  f:(x,p)=>{ const R=wh(x); if(!R||R<=p.r||R>200) return null; const c=R_r28math(R*R-p.r*p.r); return c?Q(p.r,c):null; },
  w:(x,p)=>{ const R=wh(x), c=R_r28math(R*R-p.r*p.r); return W_r28math(Q(p.r,c),[['the tilt is turned over',Q(c,p.r)],['the slope is taken against the large radius, not c',Q(p.r,R)],['c is put over the large radius',Q(c,R)],['the two radii are set one over the other',Q(R,p.r)]]); },
  ln:(x,p,r)=>{ const R=wh(x), c=R_r28math(R*R-p.r*p.r); return 'c = √('+R+'² − '+p.r+'²) = '+c+', tilt = '+p.r+'/'+c+' = '+r; }});
sd('28·math.sizes','28·math','heights, radii and rings',()=>pick([pick([Q(1,2),Q(3,4),Q(2,3),1,2,3,Q(4,3)]),pick([5,10,13,15,20,25]),pick([5,10,15,20,30])]));
//@st
const V_r28math=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ball-swept: the radius of a ball to the radius of the circle it leaves on the skin, ρ√(1 − (ρ′/c′)²) */
T('28·math.groove','28·math','millimetres','millimetres','the ball-swept technique',
  q=>{ const c=pk([[3,5,Q(4,5)],[4,5,Q(3,5)],[5,13,Q(12,13)]].filter(c=>nice(qm(q.v,c[2]))&&qf(q.v)<=500)); return c?{a:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the radius of one ball in a family whose centres run along a straight line, the radius growing '+p.a+' mm for every '+p.b+' mm the centre moves; the ball meets the skin of the family in a circle of radius √(ρ² − d²), its plane lying d = ρ|ρ′|/|c′| from the centre: find that circle’s radius in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r28math(qm(x,p.k),[[x,'the ball’s own radius is given, as for a cutter of fixed size'],[qm(x,Q(p.a,p.b)),'the distance d to the plane is given, not the circle’s radius'],[qm(x,Q(p.b-p.a,p.b)),'d is taken off the radius without squaring']]));
/* screw-surface: the climb of one turn to the climb over part of a turn or several, the slide hv in step with the turn v */
T('28·math.climb','28·math','metres','metres','the screw-surface technique',
  q=>{ const c=pk([[Q(1,4),'a quarter of a turn'],[Q(1,2),'half a turn'],[Q(3,4),'three quarters of a turn'],[Q(2),'two turns'],[Q(3),'three turns']].filter(c=>nice(qm(q.v,c[0]))&&qf(q.v)<=50)); return c?{k:c[0],w:c[1]}:null; },
  p=>'that is how far a spiral ramp climbs in one whole turn about its post; the ramp is a screw surface, its beam turned by v and slid along by hv, so the climb goes in step with the turn: find the climb over '+p.w+', in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r28math(qm(x,p.k),[[qd(x,p.k),'the climb of a turn is divided by the turns, not multiplied'],[x,'the climb of one whole turn is given'],[qa(x,p.k),'the turns are added to the climb']]));
//@src
S('28·math.s_cutter','28·math','millimetres','a ball-ended cutter',()=>{ const n=pk([5,10,13,15,20,25,26,30]), w=pk(WHO); return {v:Q(n),story:w+' sets a ball-ended cutter in a mill at '+AT()+': its ball has a radius of '+n+' millimetres.'}; });
S('28·math.s_ramp','28·math','metres','a spiral ramp',()=>{ const n=pk([3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' walks a spiral ramp in a car park at '+AT()+': it climbs '+n+' metres in each turn about its post.'}; });
