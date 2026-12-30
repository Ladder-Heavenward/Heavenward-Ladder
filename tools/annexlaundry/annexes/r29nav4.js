/* 29·nav4 What Can the Sun’s Place in the Sky Tell You? (navigation). Techniques: astrocompass, light-logger, drift-alignment,
   shadow-sheet, eclipse-size. Numbers only from the page: true heading = sun’s true bearing + the angle from the nose round to the
   sun (212.3° + 40° = 252.3°); a logger’s noon 30 minutes late gives 7.5° W at 4 minutes a degree; the depth of an eclipse is
   (sun’s radius + moon’s radius − distance) over the sun’s width.
   No link: the drift-alignment creep and the shadow sheet’s ξ, η come from sines and cosines that are not exact, and the
   eclipse seasons’ 173.3 days is a measured period, not a step on a number. */
//@nl
/* eclipse-size: the depth, (r_sun + r_moon − d) / (2 r_sun), with the distance and moon's radius given in sun radii */
nl('29·nav4.depth',{cite:'the eclipse-size technique',mk:()=>({k:pick([Q(1),Q(1),Q(5,4),Q(3,4)])}),
  say:(p,x,nm)=>'at the middle of an eclipse the moon’s disc is '+(qe(p.k,Q(1))?'as wide as the sun’s':qs(p.k)+' times as wide as the sun’s')+' and the two centres are '+nm+' sun radii apart; give the depth, the share of the sun’s width the moon covers along the line of centres',
  f:(x,p)=>{ const r=qd(qa(qa(Q(1),p.k),qn(x)),Q(2)); return x.p>0&&r.p>0&&qlt(r,Q(1))?r:null; },
  w:(x,p)=>{ const r=qd(qa(qa(Q(1),p.k),qn(x)),Q(2)), o=[]; [['the sum is not halved, so it is put over the sun’s radius, not its width',qa(qa(Q(1),p.k),qn(x))],['the moon’s radius is left out',qd(qa(Q(1),qn(x)),Q(2))],['the distance is added, not taken off',qd(qa(qa(Q(1),p.k),x),Q(2))],['the distance itself is halved and taken as the depth',qd(x,Q(2))]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'(1 + '+qs(p.k)+' − '+qs(x)+') ÷ 2 = '+r});
sd('29·nav4.apart','29·nav4','distances between disc centres, in sun radii',()=>pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3),Q(1),Q(3,2),Q(1,5)]));
//@st
const D1_r29nav4=v=>{ if(!v||!(v.p>0)||v.q<1) return false; const f=v.p/v.q; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-9; };
const V_r29nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D1_r29nav4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* light-logger: the minutes a place's noon falls after Greenwich noon to its longitude west, 4 minutes a degree */
T('29·nav4.long','29·nav4','minutes','degrees of angle','the light-logger technique',
  q=>{ const v=qd(q.v,Q(4)); return qf(q.v)>=4&&qf(q.v)<=720&&D1_r29nav4(v)?{}:null; },
  ()=>'that is how long after noon at Greenwich, the day’s lag taken out, a logger’s place has its own noon, the middle of the two times the light crossed its level; the earth turns a degree in 4 minutes: find the place’s longitude west in degrees of angle',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V_r29nav4(qd(x,Q(4)),[[qd(x,Q(15)),'the 15° an hour is used as 15 minutes a degree'],[qm(x,Q(4)),'the minutes are multiplied by 4, not shared by it'],[qd(x,Q(8)),'the late time is halved again, as if it were the gap between the crossings']]));
/* astrocompass: the sun's true bearing to the true heading, adding the angle from the nose round to the sun */
T('29·nav4.heading','29·nav4','degrees of angle','degrees of angle','the astrocompass technique',
  (q,c)=>{ const k=pk([20,30,40,45,60].filter(k=>qf(q.v)>=90&&qf(q.v)+k<360&&D1_r29nav4(qa(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the sun’s true bearing from north, worked from the latitude, the overhead latitude and the hour turn; the sun stands '+p.k+'° to the left of the aircraft’s nose, so the nose points that much further round clockwise: find the true heading in degrees of angle',
  (p,x)=>qa(x,Q(p.k)),
  (p,x)=>V_r29nav4(qa(x,Q(p.k)),[[qa(x,Q(-p.k)),'the angle is taken off, as if the sun were to the right'],[x,'the sun’s bearing is taken as the heading'],[qa(x,Q(p.k-180)),'the heading is turned round to its back bearing']]),{par:1});
//@src
S('29·nav4.s_noon','29·nav4','minutes','a logger’s late noon',()=>{ const n=pk([12,20,24,30,36,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a bird’s light logger at '+AT()+': on one day the middle of its two light crossings fell '+n+' minutes after noon at Greenwich, the day’s lag taken out.'}; });
