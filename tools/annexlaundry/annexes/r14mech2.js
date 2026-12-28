/* 14·mech2 How Can Water Be Lifted Without an Engine? (pumps and fluid machines, rung 14). Techniques: lift-price, paddle, surge,
   surge-pump, falling-air. Numbers only from the page: g = 9.8, a litre of water 1 kg; a treadle pump 60 W passing 0.6 over a 2 m lift;
   paddles best at half the stream's speed, giving a quarter of m V²; water 1000 kg a cubic metre, wave speed about 1200 m/s in a stiff
   pipe, Δp = ρcΔv, safe closing past 2L/c; a surge pump qh = ηQH with η about 0.6 (30 litres a minute falling 2 m, 20 m up);
   falling air held at ρgd above the open air's pressure. Other powers, shares, lifts, flows, pipe lengths and the 1000 m/s pipe are
   made-up cases, said as such. All techniques linked. */
//@nl
const W_r14mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* lift-price: doubling the lift halves the flow, whatever the machine */
nl('14·mech2.higher',{cite:'the lift-price technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a lifting machine delivers '+nm+' litres an hour up one lift; give the litres an hour the same source and machine deliver up a lift '+p.k+' times as high',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r14mech2(qd(x,Q(p.k)),[['the flow is taken to grow with the lift',qm(x,Q(p.k))],['the flow is divided by the lift squared',qd(x,Q(p.k*p.k))],['the flow is taken not to depend on the lift',x]]),
  ln:(x,p,r)=>'the work per litre goes as the lift: '+qs(x)+' ÷ '+p.k+' = '+r});
sd('14·mech2.flows','14·mech2','litres an hour lifted',()=>pick([60,120,180,240,360,600,720,900]));
//@st
const V_r14mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lift-price: watts a source keeps up to litres a minute lifted, P·η ÷ (g·h) each second, times 60 */
T('14·mech2.lift','14·mech2','watts','litres a minute','the lift-price technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(3,5),1],[Q(3,5),2],[Q(1,2),2],[Q(3,5),5],[Q(1,2),7],[Q(7,10),7],[Q(1,2),4],[Q(3,5),10],[Q(7,10),2]].filter(([e,h])=>nice(qd(qm(qm(q.v,e),Q(60)),Q(49*h,5))))); return c?{e:c[0],h:c[1]}:null; },
  p=>'that is the power a source can keep up on a lifting machine that passes on '+qs(p.e)+' of it to water lifted '+p.h+' m; a litre of water has a mass of 1 kg and g is 9.8: find the flow it delivers in litres a minute',
  (p,x)=>qd(qm(qm(x,p.e),Q(60)),Q(49*p.h,5)),
  (p,x)=>V_r14mech2(qd(qm(qm(x,p.e),Q(60)),Q(49*p.h,5)),[[qd(qm(x,Q(60)),Q(49*p.h,5)),'the share the machine passes on is left out'],[qd(qm(x,p.e),Q(49*p.h,5)),'the litres a second are given as litres a minute'],[qd(qm(qm(x,p.e),Q(60)),Q(p.h)),'g is left out, so a litre lifted a metre is taken to cost one joule'],[qd(qm(qm(x,p.e),Q(60*p.h)),Q(49,5)),'the flow is multiplied by the lift instead of divided']]));
/* paddle: metres a second of stream to the most power flat paddles take, a quarter of m V² at paddles moving at V/2 */
T('14·mech2.paddle','14·mech2','metres a second','watts','the paddle technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const m=pk([10,20,40,50,100,200].filter(m=>nice(qm(Q(m,4),qm(q.v,q.v))))); return m?{m}:null; },
  p=>'that is the speed of a stream rushing under flat paddles, '+p.m+' kg of water hitting them each second; the push is that mass times the speed lost and the power is the push times the paddles’ speed: find the most power the paddles can take, in watts',
  (p,x)=>qm(Q(p.m,4),qm(x,x)),
  (p,x)=>V_r14mech2(qm(Q(p.m,4),qm(x,x)),[[qm(Q(p.m,2),qm(x,x)),'the stream’s whole energy of motion is taken'],[qm(Q(p.m),qm(x,x)),'the push on stopped paddles is multiplied by the stream’s speed'],[qm(Q(p.m,4),x),'the speed is not squared']]));
/* surge: metres a second lost to kilopascals of surge, Δp = ρcΔv, water 1000 kg a cubic metre */
T('14·mech2.surge','14·mech2','metres a second','kilopascals','the surge technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const c=pk([1200,1200,1000,400].filter(c=>nice(qm(q.v,Q(c))))); return c?{c}:null; },
  p=>'that is the speed of water in a pipe whose valve is shut at once; water is 1000 kg a cubic metre and '+(p.c===1200?'the pipe is stiff, so its wave speed is about 1200 m/s':'this pipe’s wave speed is '+p.c+' m/s')+': find the surge in pressure, in kilopascals',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>V_r14mech2(qm(x,Q(p.c)),[[qm(x,Q(p.c,1000)),'the density of water is left out'],[qm(x,Q(2*p.c)),'the wave’s trip there and back is counted'],[qm(Q(1,2),qm(x,x)),'the energy of motion in a cubic metre, ½ρv², is used instead'],[qm(x,Q(p.c,2)),'the pressure is halved as if the water slowed evenly']]));
/* surge: metres of pipe to seconds, the wave's trip to the open end and back, 2L/c */
T('14·mech2.close','14·mech2','metres','seconds','the surge technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const c=pk([1200,1000].filter(c=>nice(qd(qm(q.v,Q(2)),Q(c))))); return c?{c}:null; },
  p=>'that is the length of a pipe from a tank down to a valve, and its wave speed is '+p.c+' m/s; a valve shut slower than the wave’s trip to the open end and back lets the relief return in time: find that trip, in seconds',
  (p,x)=>qd(qm(x,Q(2)),Q(p.c)),
  (p,x)=>V_r14mech2(qd(qm(x,Q(2)),Q(p.c)),[[qd(x,Q(p.c)),'only the trip one way is counted'],[qd(x,Q(2*p.c)),'the 2 is put below'],[qd(qm(x,Q(2)),Q(340)),'the speed of sound in air, 340 m/s, is used']]));
/* surge-pump: litres a minute of drive flow to litres a minute delivered, q = ηQH ÷ h */
T('14·mech2.ram','14·mech2','litres a minute','litres a minute','the surge-pump technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(3,5),2,20],[Q(3,5),2,12],[Q(3,5),3,20],[Q(1,2),2,10],[Q(1,2),3,15],[Q(3,5),1,10],[Q(1,2),2,25]].filter(([e,H,h])=>nice(qd(qm(qm(q.v,e),Q(H)),Q(h))))); return c?{e:c[0],H:c[1],h:c[2]}:null; },
  p=>'that is the drive flow of a surge pump, falling '+p.H+' m to its box, and it sends water up '+p.h+' m, passing on '+qs(p.e)+' of the power; flow up times lift is that share of drive flow times fall: find the flow delivered, in litres a minute',
  (p,x)=>qd(qm(qm(x,p.e),Q(p.H)),Q(p.h)),
  (p,x)=>V_r14mech2(qd(qm(qm(x,p.e),Q(p.H)),Q(p.h)),[[qd(qm(x,Q(p.H)),Q(p.h)),'the share the pump passes on is left out'],[qd(qm(qm(x,p.e),Q(p.h)),Q(p.H)),'the fall and the lift are swapped'],[qm(x,p.e),'all the drive water is taken to go up, less the share'],[x,'the pump is taken to send all its water up']]));
/* falling-air: metres of depth below the outlet's level to kilopascals above the open air, ρgd */
T('14·mech2.trompe','14·mech2','metres','kilopascals','the falling-air technique',
  q=>q.v.p>0&&qf(q.v)<=60&&nice(qm(q.v,Q(49,5)))?{}:null,
  ()=>'that is how far the water in a closed chamber at the foot of a falling-water pipe stands below the outlet’s level; water is 1000 kg a cubic metre and g is 9.8: find how far the trapped air’s pressure stands above the open air’s, in kilopascals',
  (p,x)=>qm(x,Q(49,5)),
  (p,x)=>V_r14mech2(qm(x,Q(49,5)),[[x,'g is left out'],[qd(x,Q(49,5)),'the depth is divided by g'],[qm(x,Q(49,10)),'half the depth is used, as for the middle of the chamber'],[qm(x,Q(98)),'the push is worked in tenths of a kilopascal']]));
//@src
S('14·mech2.s_spring','14·mech2','litres a minute','a spring’s overflow',()=>{ const n=pk([20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' times the overflow of a spring at '+AT()+': '+n+' litres a minute.'}; });
S('14·mech2.s_stream','14·mech2','metres a second','a stream’s speed',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' floats a stick down a mill stream at '+AT()+': the water runs at '+n+' metre'+(n===1?'':'s')+' a second.'}; });
S('14·mech2.s_pipe','14·mech2','metres','a long farm pipe',()=>{ const n=pk([300,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' paces out a farm pipe from its tank at '+AT()+': '+n.toLocaleString('en-US')+' metres.'}; });
