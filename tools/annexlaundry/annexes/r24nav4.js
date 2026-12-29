/* 24·nav4 How Does a Slow Rate Add Up Over Time? (navigation, rung 24). Techniques: lag, ice-growth, two-box, drift-stepping, spiral,
   runaway, burn-back. Numbers only from the page: h about 3.5 cm times the root of the freezing degree-days; resting places of the
   two-box model where E = |1 − x| x; a patch steps on the current plus 3% of the wind times the step; a random shove of √(2Kh) with
   K = 10 m² a second (other K are cases); under a gentle push the speed falls at the push, so the time is the speed difference over the push; the fold of
   the debris count at L = 1/(4cτ²) with c one in a million a year (larger c are cases). Days of cold, winds, currents, steps and pushes are made-up cases.
   No link: the lag technique needs tan φ = ω/k with ω = 2π over the period and the cosine of φ, neither exact; the burn-back port
   grows as a root holding π and its fuel flow as a power of R. */
//@nl
const W_r24nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-box: the scaled freshening that holds the salt gap x at rest, E = |1 − x| x */
nl('24·nav4.rest',{cite:'the two-box technique',mk:()=>({}),
  say:(p,x,nm)=>'in the two-box model of an ocean’s turning the scaled salt gap x rests at '+nm+', where the freshening E equals the mixing |1 − x| x; give the scaled freshening E that holds it there',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))||x.p>40) return null; const d=qlt(x,Q(1))?qsub(Q(1),x):qsub(x,Q(1)), r=qm(d,x); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const d=qlt(x,Q(1))?qsub(Q(1),x):qsub(x,Q(1)); return W_r24nav4(qm(d,x),[['the gap to 1 is given, not times x',d],['x is squared, the gap to 1 left out',qm(x,x)],['1 + x is used for the gap',qm(qa(Q(1),x),x)],['the fold’s top value, a quarter, is given for every gap',Q(1,4)]]); },
  ln:(x,p,r)=>'|1 − '+qs(x)+'| × '+qs(x)+' = '+r});
/* drift-stepping: the random shove for one step of h seconds, √(2Kh) with K = 10 */
nl('24·nav4.shove',{cite:'the drift-stepping technique',mk:()=>({K:pick([2,8,18,10])}),
  say:(p,x,nm)=>'a drifting patch is stepped forward '+nm+' seconds at a time, and each step adds a random shove of size √(2Kh) for eddies too small for the chart, with K = '+p.K+' square metres a second: give the size of one shove in metres',
  f:(x,p)=>{ const h=wh(x); if(!h||h>50000) return null; const s=Math.round(Math.sqrt(2*p.K*h)); return s*s===2*p.K*h&&s<=999?Q(s):null; },
  w:(x,p)=>{ const h=wh(x), s=Math.round(Math.sqrt(2*p.K*h)), rt=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }; return W_r24nav4(Q(s),[['the root is not taken',2*p.K*h],['the 2 is left out',rt(p.K*h)],['the shove is taken to grow as the step, not its root',h],['the shove is doubled outside the root',2*s],['the K is left out',rt(2*h)]]); },
  ln:(x,p,r)=>'√(2 × '+p.K+' × '+qs(x)+') = √'+(2*p.K*wh(x))+' = '+r});
/* runaway: the feed at which both resting places vanish, 1/(4cτ²), with c one in a million a year */
nl('24·nav4.fold',{cite:'the runaway technique',mk:()=>{ const c=pick([[6,250000],[5,25000],[4,2500],[3,250]]); return {e:c[0],k:c[1]}; },
  say:(p,x,nm)=>'pieces in a band of orbits are cleared by the thin air at a share 1/τ a year with τ = '+nm+' years, and breed by collisions at c N² with c = 10⁻'+['³','⁴','⁵','⁶'][p.e-3]+' a year; give the feed of new pieces a year past which both resting places vanish, 1/(4cτ²)',
  f:(x,p)=>{ const t=wh(x); if(!t||t<2||t>500) return null; const r=Q(p.k,t*t); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const t=wh(x); return W_r24nav4(Q(p.k,t*t),[['the 4 is left out',Q(4*p.k,t*t)],['the 4 is squared with τ',Q(p.k,4*t*t)],['the 4 is taken as 2',Q(2*p.k,t*t)],['τ is not squared',Q(p.k,t)]]); },
  ln:(x,p,r)=>'1 ÷ (4 × 10⁻'+['³','⁴','⁵','⁶'][p.e-3]+' × '+qs(x)+'²) = '+p.k+' ÷ '+(wh(x)*wh(x))+' = '+r});
sd('24·nav4.counts','24·nav4','salt gaps, step lengths and clearing times',()=>pick([pick([Q(1,3),Q(2,3),Q(1,2),Q(3,2),Q(4,3),2,Q(5,4),Q(1,4)]),pick([5,20,45,80,125,180,320,500,720]),pick([20,25,50,100,40])]));
//@st
const SI_r24nav4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24nav4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24nav4(v);
const V_r24nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24nav4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const R_r24nav4=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
SING['freezing degree-days']='freezing degree-day';
/* ice-growth: days of steady cold to freezing degree-days, the degrees below the sea's freezing point added day by day */
T('24·nav4.fdd','24·nav4','days','freezing degree-days','the ice-growth technique',
  q=>{ if(q.v.q!==1||q.v.p>200) return null; const D=pk([4,9,16,10,20,5,18,25,36,8,12,15].filter(D=>R_r24nav4(q.v.p*D)!==null&&OK_r24nav4(qm(q.v,Q(D))))); return D?{D}:null; },
  p=>'that is how long new sea ice lies under still air '+p.D+' degrees below the sea’s freezing point, and the freezing degree-days are those degrees added up day by day: find the freezing degree-days',
  (p,x)=>qm(x,Q(p.D)),
  (p,x)=>V_r24nav4(qm(x,Q(p.D)),[[qa(x,Q(p.D)),'the degrees are added to the days, not added up day by day'],[qd(x,Q(p.D)),'the days are divided by the degrees'],[qm(x,Q(5*p.D+9,5)),'the air’s own temperature below 0 °C is used, not its depth below the sea’s freezing point of −1.8 °C']]));
/* ice-growth: freezing degree-days to the ice's thickness, 3.5 cm times their root */
T('24·nav4.ice','24·nav4','freezing degree-days','centimetres','the ice-growth technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=10000&&R_r24nav4(q.v.p)!==null?{}:null,
  ()=>'those are the freezing degree-days over new sea ice under still air, and ice that grows by passing its heat up through itself thickens as about 3.5 cm times the root of the freezing degree-days: find its thickness in centimetres',
  (p,x)=>Q(7*R_r24nav4(x.p),2),
  (p,x)=>{ const s=R_r24nav4(x.p), r=Q(7*s,2); return V_r24nav4(r,[[Q(7*x.p,2),'the degree-days are not rooted'],[Q(7*s),'the 3.5 cm is doubled'],[Q(s),'the 3.5 cm is left out'],[Q(7*s,4),'the root is halved again']]); });
/* drift-stepping: the wind to one step's drift, the current plus 3% of the wind, times the step */
T('24·nav4.drift','24·nav4','metres a second','metres','the drift-stepping technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>30) return null; const k=pk([[Q(1,10),3600],[Q(1,5),3600],[Q(3,20),3600],[Q(1,5),1800],[Q(1,10),600],[Q(1,4),1200]].filter(([u,h])=>OK_r24nav4(qm(qa(u,qm(q.v,Q(3,100))),Q(h))))); return k?{u:k[0],h:k[1]}:null; },
  p=>'that is the wind over a patch of spilled oil, which is pushed along at 3% of the wind besides a current of '+qs(qm(p.u,Q(100)))+' centimetres a second running the same way; one step of '+p.h+' seconds moves it the current plus the wind’s push, times the step: find that step’s drift in metres',
  (p,x)=>qm(qa(p.u,qm(x,Q(3,100))),Q(p.h)),
  (p,x)=>V_r24nav4(qm(qa(p.u,qm(x,Q(3,100))),Q(p.h)),[[qm(p.u,Q(p.h)),'the wind’s push is left out'],[qm(qm(x,Q(3,100)),Q(p.h)),'the current is left out'],[qm(qa(p.u,x),Q(p.h)),'the whole wind is added, not 3% of it'],[qm(qa(p.u,qm(x,Q(3,100))),Q(p.h/60)),'the step is counted in minutes']]),{par:1});
/* spiral: the difference of two circle speeds to the days a gentle push takes, Δv over the push */
T('24·nav4.spiral','24·nav4','kilometres a second','days','the spiral technique',
  q=>{ if(qf(q.v)>10) return null; const a=pk([5,8,10,20,4].filter(a=>OK_r24nav4(qm(q.v,Q(1000,a))))); return a?{a}:null; },
  p=>'that is the difference between the speeds of two circles round the earth, and a craft spirals between them under a gentle push along its path that changes its speed by '+p.a+' metres a second each day; on a near circle its speed falls at exactly the push: find the days the spiral takes',
  (p,x)=>qm(x,Q(1000,p.a)),
  (p,x)=>V_r24nav4(qm(x,Q(1000,p.a)),[[qd(x,Q(p.a)),'the kilometres a second are not turned into metres a second'],[qm(x,Q(1000*p.a)),'the push multiplies instead of divides'],[qm(x,Q(500,p.a)),'the speed change is halved, as if the craft sped up on the way out and slowed on the way in']]));
//@src
S('24·nav4.s_ice','24·nav4','freezing degree-days','a winter on new sea ice',()=>{ const n=pk([100,144,400,900,1600,2500]), w=pk(WHO); return {v:Q(n),story:w+' adds up a winter’s cold over new sea ice near '+AT()+': '+n.toLocaleString('en-US')+' freezing degree-days.'}; });
S('24·nav4.s_camp','24·nav4','days','a camp on new sea ice',()=>{ const n=pk([4,9,16,25]), w=pk(WHO); return {v:Q(n),story:w+' camps on new sea ice near '+AT()+' for '+n+' days of steady cold.'}; });
S('24·nav4.s_orbit','24·nav4','kilometres a second','a spiral between two circles',()=>{ const n=pk([Q(23,5),Q(4),Q(3),Q(5,2),Q(6)]), w=pk(WHO); return {v:n,story:w+' plans a spiral at '+AT()+' between two circles whose speeds differ by '+(n.q===1?n.p:n.p/n.q)+' kilometres a second.'}; });
