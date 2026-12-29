/* 21·space9 How Did the Space Shuttle Come Home? (spacecraft, rung 21). Techniques: nose-high, bank, side-reach, budget, steep-approach.
   Numbers only from the page: an orbiter of about 90 tonnes; lift need per kilogram g − v²/r, 9.57 − 8.72 = 0.85 early and 9.6 − 5.6 = 4.0
   later; lift 12 m/s² a kilogram, cos φ = 4/12; the upward part L cos φ, the sideways part L sin φ; energy height needed = path over glide
   ratio plus what the final approach starts with (110/2.5 + 4.75), spare times glide ratio = extra path (5.6 × 2.5 = 14 km); a dive at
   150 m/s, sink = speed × sin of the path angle. Banks and dives as right triangles (3-4-5, 7-24-25, 5-12-13, 8-15-17) and the other
   masses, glides and paths are made-up cases.
   No link: the side-reach technique turns through (L/D) sin φ ln(v₀/v), and a log of a speed ratio is never exact; energy height from
   speed needs v²/(2 × 9.81), which does not come out. */
//@nl
const W_r21space9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bank: cos φ = upward need per kilogram over lift per kilogram */
nl('21·space9.bank',{cite:'the bank technique',mk:()=>({n:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a winged craft held at its angle of attack has a lift of '+nm+' m/s² a kilogram, and the upward part must make up g less v²/r, here '+p.n+' m/s²; give cos φ for the bank it must fly',
  f:(x,p)=>{ if(!qpos(x)||!(p.n*x.q<x.p)) return null; const r=qd(Q(p.n),x); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r21space9(qd(Q(p.n),x),[['the fraction is turned upside down',qd(x,Q(p.n))],['the part left over is taken, 1 − need over lift',qsub(Q(1),qd(Q(p.n),x))],['the need is taken as g, so the circling is forgotten',qd(Q(10),x)],['the need is halved, as if lift and drag shared it',qd(Q(p.n),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'cos φ = '+p.n+' ÷ '+qs(x)+' = '+r});
/* bank: the sideways part of the lift, L sin φ, for a bank with cos φ = 3/5 or 4/5 */
nl('21·space9.side',{cite:'the bank technique',mk:()=>pick([{c:Q(3,5),s:Q(4,5),t:'4/3'},{c:Q(4,5),s:Q(3,5),t:'3/4'}]),
  say:(p,x,nm)=>'a winged craft has a lift of '+nm+' m/s² a kilogram and is banked by an angle whose tangent is '+p.t+'; give the sideways part of the lift that turns its path, in m/s² a kilogram',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.s); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r21space9(qm(x,p.s),[['the upward part, L cos φ, is given',qm(x,p.c)],['the whole lift is taken as sideways',x],['the tangent is used for the sine',qm(x,qd(p.s,p.c))]]),
  ln:(x,p,r)=>'L sin φ = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* budget: a glide goes forward by the glide ratio times the height lost */
nl('21·space9.glide',{cite:'the budget technique',mk:()=>({h:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a craft with no engine glides with a glide ratio of '+nm+' and loses '+p.h+' km of energy height; give how far forward it goes, in kilometres',
  f:(x,p)=>{ if(!qpos(x)||x.p<x.q||x.p>30*x.q) return null; const r=qm(x,Q(p.h)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r21space9(qm(x,Q(p.h)),[['the height is divided by the glide ratio',qd(Q(p.h),x)],['the glide ratio is divided by the height',qd(x,Q(p.h))],['the height is added to the glide ratio',qa(x,Q(p.h))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.h+' = '+r});
sd('21·space9.counts','21·space9','lifts a kilogram and glide ratios',()=>pick([pick([5,6,8,10,12,15]),pick([Q(5,2),Q(3),Q(9,2),Q(4),Q(2)])]));
//@st
const B_r21space9=BigInt, PR_r21space9=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21space9={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r21space9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21space9){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21space9[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r21space9[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21space9(Math.round(v.p)), d=B_r21space9(v.q); if(k>=0) n*=B_r21space9(10)**B_r21space9(k); else d*=B_r21space9(10)**B_r21space9(-k); if(n%d!==B_r21space9(0)) continue; const t=n/d; if(t>=B_r21space9(10)&&t<B_r21space9(10000)) return true; } return false; };
const V_r21space9=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space9(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r21space9=v=>String(+(v.p/v.q).toFixed(4));
const qsub_r21space9=(a,b)=>qa(a,qm(Q(-1),b));
/* nose-high: lift needed = mass × (g − v²/r) */
T('21·space9.lift','21·space9','kilograms','newtons','the nose-high technique',
  q=>{ const m=pk([[Q(957,100),Q(872,100),'9.57','8.72'],[Q(48,5),Q(28,5),'9.6','5.6'],[Q(48,5),Q(36,5),'9.6','7.2'],[Q(19,2),Q(9),'9.5','9.0']].filter(m=>OK_r21space9(qm(q.v,qsub_r21space9(m[0],m[1])),'newtons'))); return m?{g:m[0],c:m[1],gs:m[2],cs:m[3]}:null; },
  p=>'that is the mass of a winged craft near orbit speed, where gravity pulls '+p.gs+' m/s² and the circling carries '+p.cs+' m/s² of it; the lift need only make up the rest: find the lift needed, in newtons',
  (p,x)=>qm(x,qsub_r21space9(p.g,p.c)),
  (p,x)=>V_r21space9(qm(x,qsub_r21space9(p.g,p.c)),[[qm(x,p.g),'the whole weight is held up by lift'],[qm(x,p.c),'the circling’s share is taken as the lift'],[qm(x,qa(p.g,p.c)),'the circling is added to gravity']],'newtons'));
/* budget: spare energy height is spent as extra path, spare times glide ratio */
T('21·space9.spare','21·space9','kilometres','kilometres','the budget technique',
  q=>{ if(qf(q.v)>20) return null; const g=pk([Q(2),Q(5,2),Q(3),Q(4)].filter(g=>OK_r21space9(qm(q.v,g),'kilometres'))); return g?{g}:null; },
  p=>'that is the energy height a gliding craft carries beyond what its path to the runway needs, and its mean glide ratio is '+DC_r21space9(p.g)+'; each kilometre of path costs a kilometre over the glide ratio: find the extra path it can fly, in kilometres',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r21space9(qm(x,p.g),[[qd(x,p.g),'the spare is divided by the glide ratio'],[qa(x,p.g),'the glide ratio is added'],[x,'the spare is taken as the extra path']],'kilometres'));
/* budget: energy height the path still needs, its length over the glide ratio plus the final approach's start */
T('21·space9.need','21·space9','kilometres','kilometres','the budget technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=300)) return null; const m=pk([[Q(2),4],[Q(5,2),4],[Q(5,2),5],[Q(3),5],[Q(4),6],[Q(2),5]].filter(([g,s])=>OK_r21space9(qa(qd(q.v,g),Q(s)),'kilometres'))); return m?{g:m[0],s:m[1]}:null; },
  p=>'that is the path a gliding craft still has to fly to the runway, at a mean glide ratio of '+DC_r21space9(p.g)+', and the final approach must start with '+p.s+' km of energy height: find the energy height the path still needs, in kilometres',
  (p,x)=>qa(qd(x,p.g),Q(p.s)),
  (p,x)=>V_r21space9(qa(qd(x,p.g),Q(p.s)),[[qd(x,p.g),'the final approach is left out'],[qa(qm(x,p.g),Q(p.s)),'the path is multiplied by the glide ratio'],[qd(qa(x,Q(p.s)),p.g),'the final approach is divided by the glide ratio too']],'kilometres'));
/* steep-approach: a dive's sink is the speed times the sine of the path angle */
T('21·space9.sink','21·space9','metres a second','metres a second','the steep-approach technique',
  q=>{ if(qf(q.v)>300) return null; const m=pk([[Q(7,25),Q(24,25),'7/24'],[Q(5,13),Q(12,13),'5/12'],[Q(8,17),Q(15,17),'8/15'],[Q(3,5),Q(4,5),'3/4']].filter(m=>OK_r21space9(qm(q.v,m[0]),'metres a second'))); return m?{s:m[0],c:m[1],t:m[2]}:null; },
  p=>'that is the steady speed of a winged craft in its dive, on a path down at an angle whose tangent is '+p.t+': find how fast it sinks, the speed times the sine of that angle, in metres a second',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21space9(qm(x,p.s),[[qm(x,qd(p.s,p.c)),'the tangent is used for the sine'],[qm(x,p.c),'the cosine is used, giving the speed along the ground'],[x,'the whole speed is taken as the sink']],'metres a second'));
//@src
S('21·space9.s_orb','21·space9','kilograms','a winged craft’s mass',()=>{ const n=pk([60000,80000,90000,100000]), w=pk(WHO); return {v:Q(n),story:w+' reads a winged craft’s landing mass from a flight plan at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('21·space9.s_path','21·space9','kilometres','the path left to a runway',()=>{ const n=pk([80,90,100,110,120]), w=pk(WHO); return {v:Q(n),story:w+' measures the path a gliding craft still has to fly to the runway at '+AT()+': '+n+' kilometres.'}; });
