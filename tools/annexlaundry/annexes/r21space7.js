/* 21·space7 Why Does a Station Have to Be Pushed Back Up? (spacecraft, rung 21). Techniques: station-drag, sink, lifetime, reboost,
   station-keeping. Numbers only from the page: a station of 420 000 kg, 400 km up, sinking about 71 m a day (70.6), 2.1 km a month; a busy
   sun about 7 times the density, the sink rate in step with the density; lifetime about the e-fold height, 50 km, over the sink rate;
   reboost propellant the station's mass times the pushes' sum over the exhaust speed, 3000 m/s, burns of 2950 N. Other masses, rates,
   exhaust speeds and pushes are made-up cases.
   New unit: metres a day (a sink rate; the live web has metres a year and metres a minute, not a day); ways out by the lifetime link to
   days and by the busy-sun link's walk back.
   No link: the station-drag technique needs a density of a few million millionths and the circle speed √(GM/r), never exact; the
   station-keeping table goes by e for each e-fold height. */
//@st
const B_r21space7=BigInt, PR_r21space7=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21space7={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r21space7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21space7){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21space7[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r21space7[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21space7(Math.round(v.p)), d=B_r21space7(v.q); if(k>=0) n*=B_r21space7(10)**B_r21space7(k); else d*=B_r21space7(10)**B_r21space7(-k); if(n%d!==B_r21space7(0)) continue; const t=n/d; if(t>=B_r21space7(10)&&t<B_r21space7(10000)) return true; } return false; };
const V_r21space7=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space7(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r21space7=v=>String(+(v.p/v.q).toFixed(4));
SING['metres a day']='metre a day';
/* sink: the sink rate is in step with the density, which a busy sun multiplies */
T('21·space7.sun','21·space7','metres a day','metres a day','the sink technique',
  q=>{ const k=pk([2,3,4,5,7].filter(k=>OK_r21space7(qm(q.v,Q(k)),'metres a day')&&qf(q.v)*k<=2000)); return k?{k}:null; },
  p=>'that is how fast a station sinks in a quiet sun; when the sun heats the high air, the density at its height grows '+p.k+' times, and the sink rate is in step with the density: find the new sink rate, in metres a day',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21space7(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'a busy sun is taken to slow the sinking'],[qa(x,Q(p.k)),'the factor is added, not multiplied'],[qm(x,Q(p.k*p.k)),'the factor is squared, as if the speed rose with it']],'metres a day'));
/* lifetime: a craft left alone lasts about the e-fold height over its present sink rate */
T('21·space7.life','21·space7','metres a day','days','the lifetime technique',
  (q,c)=>{ const m=pk([[40,350],[50,400],[60,450]].filter(([H,h])=>OK_r21space7(qd(Q(H*1000),q.v),'days')&&qf(qd(Q(h*1000),q.v))<=99999)); return m?{H:m[0],h:m[1]}:null; },
  p=>'that is how fast a station '+p.h+' km up sinks now, where the air thickens by e every '+p.H+' km, and the sink rate grows by e for each e-fold height lost: find how long it would last left alone, the e-fold height over the sink rate, in days',
  (p,x)=>qd(Q(p.H*1000),x),
  (p,x)=>V_r21space7(qd(Q(p.H*1000),x),[[qd(Q(p.h*1000),x),'the whole height is divided by the rate, as if it sank steadily all the way'],[qd(Q(p.H),x),'the e-fold height is left in kilometres'],[qd(Q(p.H*1000),qm(x,Q(30))),'the rate is taken as a month’s']],'days'));
/* sink: height lost over some days at a steady sink rate */
T('21·space7.sunk','21·space7','days','kilometres','the sink technique',
  q=>{ if(qf(q.v)>400) return null; const r=pk([50,60,70,75,80,100,120].filter(r=>OK_r21space7(qd(qm(q.v,Q(r)),Q(1000)),'kilometres'))); return r?{r}:null; },
  p=>'that is how long a station is left between pushes, sinking at '+p.r+' metres a day at a quiet sun: find the height it loses, in kilometres',
  (p,x)=>qd(qm(x,Q(p.r)),Q(1000)),
  (p,x)=>V_r21space7(qd(qm(x,Q(p.r)),Q(1000)),[[qd(qm(x,Q(p.r)),Q(100)),'the metres are divided by 100'],[qd(x,Q(p.r)),'the days are divided by the rate'],[qd(qm(x,Q(2*p.r)),Q(1000)),'the rate is doubled, as if it sped up evenly']],'kilometres'));
/* reboost: propellant about the station's mass times the pushes' sum over the exhaust speed */
T('21·space7.prop','21·space7','metres a second','kilograms','the reboost technique',
  q=>{ const m=pk([[420000,3000],[360000,3000],[450000,3000],[300000,2500],[400000,2500]].filter(([M,v])=>OK_r21space7(qd(qm(q.v,Q(M)),Q(v)),'kilograms'))); return m?{M:m[0],v:m[1]}:null; },
  p=>'that is the sum of the two pushes of a reboost given to a station of '+(p.M/1000)+' tonnes by engines whose exhaust leaves at '+p.v.toLocaleString('en-US')+' m/s: find the propellant, the mass times the sum over the exhaust speed, in kilograms',
  (p,x)=>qd(qm(x,Q(p.M)),Q(p.v)),
  (p,x)=>V_r21space7(qd(qm(x,Q(p.M)),Q(p.v)),[[qd(qm(x,Q(p.M)),Q(2*p.v)),'only one of the two pushes is counted'],[qd(qm(x,Q(2*p.M)),Q(p.v)),'each push is taken as the whole sum'],[qd(qm(x,Q(p.M/1000)),Q(p.v)),'the mass is left in tonnes']],'kilograms'));
/* reboost: one push's burn time, the station's mass times the push over the engines' force */
T('21·space7.burn','21·space7','metres a second','seconds','the reboost technique',
  q=>{ const m=pk([[420000,3000],[420000,2100],[300000,2500],[360000,3600],[400000,2000]].filter(([M,F])=>OK_r21space7(qd(qm(q.v,Q(M)),Q(F)),'seconds'))); return m?{M:m[0],F:m[1]}:null; },
  p=>'that is one forward push of a reboost for a station of '+(p.M/1000)+' tonnes, fired through its mass centre by engines of '+p.F.toLocaleString('en-US')+' newtons: find how long the burn lasts, in seconds',
  (p,x)=>qd(qm(x,Q(p.M)),Q(p.F)),
  (p,x)=>V_r21space7(qd(qm(x,Q(p.M)),Q(p.F)),[[qd(qm(x,Q(2*p.M)),Q(p.F)),'both pushes are put into one burn'],[qd(qm(x,Q(p.M/1000)),Q(p.F)),'the mass is left in tonnes'],[qd(qm(x,Q(p.M)),Q(60*p.F)),'the time is worked out in minutes']],'seconds'));
//@src
S('21·space7.s_sink','21·space7','metres a day','a station’s sink rate',()=>{ const n=pk([50,60,70,75,80,100,125]), w=pk(WHO); return {v:Q(n),story:w+' tracks a station’s height over a week at '+AT()+': it falls about '+n+' metres a day.'}; });
S('21·space7.s_boost','21·space7','metres a second','a planned reboost',()=>{ const n=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3),'3'],[Q(4),'4']]), w=pk(WHO); return {v:n[0],story:w+' plans a reboost at '+AT()+': the two pushes add to '+n[1]+' m/s.'}; });
