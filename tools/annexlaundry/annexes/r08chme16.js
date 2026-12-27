/* 8·chme16 How Are Dust Clouds and Sparks Kept From Igniting? (plant safety, rung 8). Techniques: dust-keeping, spark-keeping,
   weak-panel, flow-charge, bond-and-earth, zone, detector-map. Numbers only from the page: the fill rule speed × width below
   0.5 m²/s, the slow start at 1 m/s, half a minute in pipe after a fine filter; surface classes T1 450 °C, T3 200 °C, T6 85 °C
   (a vapour lighting at 220 °C takes T3); detectors warn at 20% and act at 40% of the lower burning limit.
   No link: dust-keeping, weak-panel and bond-and-earth give no figures (set depth, panel pressure and earth resistance are left to
   standards); spark-keeping names two limits and a margin but gives no figures to take the lower of. */
//@nl
const W3_r08chme16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* zone: the hottest surface class allowed lies below the temperature at which the vapour lights by itself */
nl('8·chme16.tclass',{cite:'the zone technique',mk:()=>({}),
  say:(p,x,nm)=>'a vapour lights by itself at '+nm+' °C, and the surface classes allow at most T1 450 °C, T3 200 °C and T6 85 °C; give the hottest surface, in °C, of the loosest class whose hottest surface lies below it',
  f:x=>{ const n=wh(x); return n&&n>85&&n<=900?Q(n>450?450:n>200?200:85):null; },
  w:x=>{ const n=wh(x), r=n>450?450:n>200?200:85; return W3_r08chme16(Q(r),[['the vapour’s own lighting temperature is taken as the surface allowed',n],['the class just hotter than the lighting temperature is chosen',r===85?200:450],['the strictest class is taken as the only one allowed',85],['the loosest class is taken whatever the vapour',450]]); },
  ln:(x,p,r)=>'the hottest class below '+qs(x)+' °C: '+r+' °C'});
/* detector-map: warning at 20% and action at 40% of the lower burning limit, read as a share of gas in air */
nl('8·chme16.detect',{cite:'the detector-map technique',mk:()=>pick([{k:Q(1,5),lv:'warns',pc:20},{k:Q(2,5),lv:'acts',pc:40}]),
  say:(p,x,nm)=>'a gas burns in air from '+nm+' percent of the mix upward, its lower burning limit, and a fixed detector '+p.lv+' at '+p.pc+'% of that limit; give the percent of gas in air at which it '+p.lv,
  f:(x,p)=>qpos(x)&&qlt(x,Q(21))?qm(x,p.k):null,
  w:(x,p)=>W3_r08chme16(qm(x,p.k),[['the other alarm level is used',qm(x,p.pc===20?Q(2,5):Q(1,5))],['the share below the limit is taken, not the share of it',qm(x,qsub(Q(1),p.k))],['the level is added to the limit as percent points',qa(x,Q(p.pc))],['the limit itself is taken as the alarm level',x]]),
  ln:(x,p,r)=>p.pc+'% of '+qs(x)+' = '+qs(x)+' × '+qs(p.k)+' = '+r});
sd('8·chme16.limits','8·chme16','lighting temperatures and lower burning limits',()=>pick([pick([220,250,300,480,500,150,100]),pick([Q(2),Q(4),Q(5),Q(10),Q(3),Q(15)])]));
//@st
const V3_r08chme16=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flow-charge: a fill pipe's width in millimetres to the highest speed the rule speed × width < 0.5 m²/s allows */
T('8·chme16.vd','8·chme16','millimetres','metres a second','the flow-charge technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<25||f>500) return null; const v=qd(Q(500),q.v); return nice(v)?{}:null; },
  p=>'that is the width of a pipe filling a tank with a liquid that carries current poorly, and once the inlet is covered a common rule keeps the speed times the pipe’s width below 0.5 square metres a second: find the highest speed allowed in metres a second',
  (p,x)=>qd(Q(500),x),
  (p,x)=>V3_r08chme16(qd(Q(500),x),[[qd(Q(1,2),x),'the width is left in millimetres, not turned to metres'],[qm(x,Q(1,2000)),'the set number is multiplied by the width instead of divided'],[Q(1),'the slow start of 1 m/s is kept for the whole fill'],[qd(Q(50),x),'the width is turned to metres by a hundred, not a thousand']]));
/* flow-charge: speed leaving a fine filter to the pipe that gives it half a minute for its charge to leak */
T('8·chme16.relax','8·chme16','metres a second','metres','the flow-charge technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=12&&nice(qm(q.v,Q(30)))?{}:null; },
  p=>'that is the speed of a poorly conducting liquid leaving a fine filter, and it is given half a minute in a length of pipe for its charge to leak away before it reaches the tank: find the least length of that pipe in metres',
  (p,x)=>qm(x,Q(30)),
  (p,x)=>V3_r08chme16(qm(x,Q(30)),[[qm(x,Q(1,2)),'half a minute is taken as half a second'],[qd(Q(30),x),'the time is divided by the speed'],[qm(x,Q(60)),'a whole minute is given instead of half']]));
//@src
S('8·chme16.s_pipe','8·chme16','millimetres','a fill line at a depot',()=>{ const n=pk([50,100,125,200,250]), w=pk(WHO); return {v:Q(n),story:w+' checks the line that fills road tankers with diesel at '+AT()+': the pipe is '+n+' mm wide.'}; });
