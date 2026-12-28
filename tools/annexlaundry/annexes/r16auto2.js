/* 16·auto2 How Do Cams Open the Valves? (road vehicles, rung 16). Techniques: cam, ramp, float, lift-area, timing, cam-turning,
   lift-change. Numbers only from the page: the cam turns at half the crank's speed (115° of cam = 230° of crank); 3000 cam turns a minute
   = 18,000° a second, so the cam turns 3N degrees a second at N engine turns a minute; ramp 0.01 mm a degree, flank 0.15; second slope
   0.004 mm a degree squared, moving mass 0.1 kg; float speed = speed × √(spring force ÷ force needed); lift area h/2 for the even rise
   and 5h/9 for the lopsided one; intake 10° before top to 40° after bottom, 230°; overlap 20°, and a turn of 10° of cam widens it by 20°;
   lift area as lift times duration (10 mm over 260° against 6 mm over 200°). Other slopes, masses and ratios are made-up cases; spring
   ratios that are perfect squares keep the roots exact. */
//@nl
const W_r16auto2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* lift-area: the area under a lopsided rise of lift h against u from 0 to 1, h/27 + 14h/27 = 5h/9 */
nl('16·auto2.area',{cite:'the lift-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a cam rise lifts its valve '+nm+' mm, with s = 3hu² for the first third of the rise and s = h − (3h/2)(1 − u)² for the rest, u running from 0 to 1; give the area under the lift against u, by antiderivatives',
  f:x=>{ if(!qpos(x)) return null; const r=qm(x,Q(5,9)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r16auto2(qm(x,Q(5,9)),[['the even rise’s area, h/2, is used',qm(x,Q(1,2))],['only the first third is counted',qm(x,Q(1,27))],['the first third is left out',qm(x,Q(14,27))],['the full lift is taken over the whole rise',x]]),
  ln:(x,p,r)=>'h/27 + 14h/27 = 5h/9 = 5 × '+qs(x)+' ÷ 9 = '+r});
/* lift-change: a lobe of the same shape with a times the lift and b times the duration has ab times the lift area */
nl('16·auto2.tall',{cite:'the lift-change technique',mk:()=>pick([{a:Q(5,3),b:Q(13,10)},{a:Q(2),b:Q(3,2)},{a:Q(3,2),b:Q(5,4)},{a:Q(4,3),b:Q(3,2)},{a:Q(3,2),b:Q(4,3)}]),
  say:(p,x,nm)=>'a mild cam lobe has a lift area of '+nm+'; a tall lobe of the same shape lifts '+qs(p.a)+' times as high over '+qs(p.b)+' times the angle; give the tall lobe’s lift area',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qm(p.a,p.b)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r16auto2(qm(x,qm(p.a,p.b)),[['only the lift is scaled',qm(x,p.a)],['only the angle is scaled',qm(x,p.b)],['the two factors are added',qm(x,qa(p.a,p.b))],['the lift ratio is squared',qm(x,qm(p.a,p.a))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+' × '+qs(p.b)+' = '+r});
sd('16·auto2.lifts','16·auto2','valve lifts in mm and lift areas',()=>pick([6,8,9,10,12,18,27,3,4,5]));
//@st
const SI_r16auto2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const NP_r16auto2=['degrees of angle','turns a minute'];
const OK_r16auto2=(v,u)=>nice(v)&&(NP_r16auto2.includes(u)||SI_r16auto2(v));
const V_r16auto2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16auto2(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16auto2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r16auto2=a=>a.p/a.q;
/* cam: degrees of cam to degrees of crank, twice */
T('16·auto2.crank','16·auto2','degrees of angle','degrees of angle','the cam technique',
  q=>F_r16auto2(q.v)<=360&&OK_r16auto2(qm(q.v,Q(2)),'degrees of angle')?{}:null,
  ()=>'that is the angle of cam over which a four-stroke engine’s valve is open; the camshaft turns at half the crank’s speed, by a belt with twice the teeth on the cam, and makers quote the angle on the crank: find it in degrees of crank',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r16auto2(qm(x,Q(2)),[[qm(x,Q(1,2)),'the cam’s degrees are halved, as if the cam turned faster'],[x,'cam and crank degrees are taken as the same'],[qm(x,Q(4)),'the doubling is done twice, once for each turn of the crank']],'degrees of angle'));
/* ramp: turns a minute to the speed at which the ramp takes up the gap, slope × 3N degrees a second */
T('16·auto2.ramp','16·auto2','turns a minute','metres a second','the ramp technique',
  q=>{ if(F_r16auto2(q.v)>12000||F_r16auto2(q.v)<500) return null; const k=pk([[Q(1,100),'a meeting ramp'],[Q(1,200),'a meeting ramp'],[Q(1,50),'a meeting ramp'],[Q(1,40),'a meeting ramp'],[Q(1,80),'a meeting ramp'],[Q(3,20),'the steep flank, with no ramp'],[Q(1,10),'the steep flank, with no ramp']].filter(k=>OK_r16auto2(qm(q.v,qm(k[0],Q(3,1000))),'metres a second'))); return k?{s:k[0],n:k[1]}:null; },
  p=>'that is an engine’s speed, and its camshaft turns at half of it, 3 times that many degrees of cam each second; the valve’s gap is taken up on '+p.n+' rising '+D_r16auto2(p.s)+' mm for each degree of cam: find the speed at which the cam meets the valve, in metres a second',
  (p,x)=>qm(x,qm(p.s,Q(3,1000))),
  (p,x)=>V_r16auto2(qm(x,qm(p.s,Q(3,1000))),[[qm(x,qm(p.s,Q(6,1000))),'the crank’s degrees a second are used, not the cam’s'],[qm(x,qm(p.s,Q(1,1000))),'the turns a minute are taken as cam degrees a second'],[qm(x,qm(p.s,Q(3))),'the millimetres are taken as metres']],'metres a second'));
/* float: turns a minute to the slowing over the nose, second slope × (3N)² */
T('16·auto2.slow','16·auto2','turns a minute','metres a second each second','the float technique',
  q=>{ if(F_r16auto2(q.v)>15000||F_r16auto2(q.v)<300) return null; const k=pk([Q(1,250),Q(1,500),Q(1,200),Q(3,1000),Q(1,1000),Q(1,400),Q(1,125)].filter(k=>OK_r16auto2(qm(qm(q.v,q.v),qm(k,Q(9,1000))),'metres a second each second'))); return k?{k}:null; },
  p=>'that is an engine’s speed, and its cam turns 3 times that many degrees each second; over the nose the lift’s second slope against cam angle is minus '+D_r16auto2(p.k)+' mm a degree squared, and the slowing in time is that times the turning rate squared: find the slowing in metres a second each second',
  (p,x)=>qm(qm(x,x),qm(p.k,Q(9,1000))),
  (p,x)=>V_r16auto2(qm(qm(x,x),qm(p.k,Q(9,1000))),[[qm(qm(x,x),qm(p.k,Q(36,1000))),'the crank’s turning rate is used, not the cam’s'],[qm(x,qm(p.k,Q(3,1000))),'the turning rate is not squared'],[qm(qm(x,x),qm(p.k,Q(9,1000000))),'the millimetres are turned into metres twice']],'metres a second each second'));
/* float: metres a second each second over the nose to the least spring force, the moving mass times the slowing */
T('16·auto2.spring','16·auto2','metres a second each second','newtons','the float technique',
  q=>{ if(F_r16auto2(q.v)>20000) return null; const m=pk([Q(1,10),Q(2,25),Q(3,25),Q(3,20),Q(1,5)].filter(m=>OK_r16auto2(qm(q.v,m),'newtons'))); return m?{m}:null; },
  p=>'that is the slowing a valve needs over the cam’s nose, where only its spring holds it to the cam, and the moving mass, valve, bucket, spring cap and a third of the spring, is '+D_r16auto2(p.m)+' kg: find the least force the spring must give there, in newtons',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r16auto2(qm(x,p.m),[[qd(x,p.m),'the slowing is divided by the mass'],[x,'the mass is left out'],[qm(x,qm(p.m,Q(3))),'the whole spring is counted three times over'],[qm(x,qm(p.m,Q(49,5))),'the mass is turned into a weight first']],'newtons'));
/* float: turns a minute now to the speed at which the valve floats, times √(spring force ÷ force needed now) */
T('16·auto2.float','16·auto2','turns a minute','turns a minute','the float technique',
  q=>{ if(F_r16auto2(q.v)>15000||F_r16auto2(q.v)<100) return null; const k=pk([[Q(4),Q(2)],[Q(9,4),Q(3,2)],[Q(25,16),Q(5,4)],[Q(16,9),Q(4,3)],[Q(49,36),Q(7,6)],[Q(36,25),Q(6,5)]].filter(k=>OK_r16auto2(qm(q.v,k[1]),'turns a minute'))); return k?{k:k[0],r:k[1]}:null; },
  p=>'that is the speed an engine turns at now, and its valve spring gives '+qs(p.k)+' times the force needed over the nose at that speed; the force needed grows as the square of the speed: find the speed at which the valve floats, in turns a minute',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r16auto2(qm(x,p.r),[[qm(x,p.k),'the force is taken to grow in step with the speed'],[qd(x,p.r),'the ratio of forces is put upside down'],[qm(x,qm(p.k,p.k)),'the force is taken to grow as the square root of the speed']],'turns a minute'));
/* timing: degrees an intake opens before the top to its duration, x + 180 + the closing after the bottom */
T('16·auto2.dur','16·auto2','degrees of angle','degrees of angle','the timing technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>60) return null; return {c:pk([40,30,50,20,60])}; },
  p=>'that is how many degrees of crank before the top a valve opens; it closes '+p.c+' degrees after the bottom: find its duration in degrees of crank',
  (p,x)=>qa(x,Q(180+p.c)),
  (p,x)=>V_r16auto2(qa(x,Q(180+p.c)),[[qa(x,Q(p.c)),'the 180 degrees from top to bottom are left out'],[qa(Q(180+p.c),qm(x,Q(-1))),'the opening before the top is taken off'],[qd(qa(x,Q(180+p.c)),Q(2)),'the duration is given in degrees of cam']],'degrees of angle'),{par:1});
/* cam-turning: degrees of cam the intake cam is turned earlier to the overlap, the base overlap plus twice the turn */
T('16·auto2.overlap','16·auto2','degrees of angle','degrees of angle','the cam-turning technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>25) return null; return {o:pk([20,10,30,16])}; },
  p=>'that is how many degrees of cam an intake camshaft is turned ahead of its sprocket, sliding all its events earlier; with the cam set straight the overlap is '+p.o+' degrees of crank: find the overlap now, in degrees of crank',
  (p,x)=>qa(Q(p.o),qm(x,Q(2))),
  (p,x)=>V_r16auto2(qa(Q(p.o),qm(x,Q(2))),[[qa(Q(p.o),x),'the turn is counted in cam degrees, not crank'],[qm(x,Q(2)),'the overlap with the cam set straight is left out'],[qa(Q(p.o),qm(x,Q(4))),'the turn is counted on both valves']],'degrees of angle'),{par:1});
//@src
S('16·auto2.s_speed','16·auto2','turns a minute','an engine’s speed',()=>{ const n=pk([2500,3000,4000,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' runs a car engine on a test stand at '+AT()+' at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('16·auto2.s_turn','16·auto2','degrees of angle','a cam turner’s setting',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads an engine computer’s map at '+AT()+': at this speed and load it turns the intake cam '+n+' degrees of cam ahead of its sprocket.'}; });
S('16·auto2.s_lobe','16·auto2','degrees of angle','a cam lobe',()=>{ const n=pk([100,110,115,120,130]), w=pk(WHO); return {v:Q(n),story:w+' measures an intake cam at '+AT()+': its lobe holds the valve open over '+n+' degrees of cam.'}; });
