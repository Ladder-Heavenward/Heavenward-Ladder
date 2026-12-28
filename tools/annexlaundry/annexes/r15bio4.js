/* 15·bio4 What Can a Rate Read Off a Trace Tell You? (lab and field methods, rung 15). Techniques: heat-dose, recoil, hollow-organ,
   stride, pressing-point, toughness. Numbers only from the page: a first slope of 0.001 °C a second times 3500 J a kg a degree, 3.5 W/kg;
   limits near 1.6 and 2 W/kg; a throw of 0.062 N·s at 0.9 m/s; 400 mL filled for a rise of 6 or of 40 cmH₂O; 264 mL passed in 20 s, an
   average of 13.2 mL/s; a 600 N walker, one stride of 1.0 s, 600 N·s; readings of 400 and 200 N on sensors 0.6 m apart, 240 N·m about the
   back, 0.4 m; a strip broken by 0.041 J across 20 mm², about 2000 J a square metre. Other slopes, heat holds, speeds, volumes, weights,
   times, forces and sections are made-up cases.
   No link left out: every technique has a station or a number link. */
//@nl
const W_r15bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* heat-dose: the first slope of the temperature, in thousandths of a degree a second, times the heat held per kg per degree */
nl('15·bio4.slope',{cite:'the heat-dose technique',mk:()=>({c:pick([3500,4000,3600,3000,3800])}),
  say:(p,x,nm)=>'a tissue holds '+p.c.toLocaleString('en-US')+' J a kilogram for each degree, and the first slope of its temperature rise is '+nm+' thousandths of a degree a second; give the heat dose, in watts a kilogram',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(qm(x,Q(p.c)),Q(1000)):null,
  w:(x,p)=>W_r15bio4(qd(qm(x,Q(p.c)),Q(1000)),[['the thousandths are read as hundredths',qd(qm(x,Q(p.c)),Q(100))],['the heat held is divided by the slope',qd(Q(p.c),qm(x,Q(1000)))],['a later, bent slope of half as much is used',qd(qm(x,Q(p.c)),Q(2000))],['the slope is taken as the dose',x]]),
  ln:(x,p,r)=>p.c+' × '+qs(x)+' ÷ 1000 = '+r});
/* hollow-organ: the give, the volume added over the pressure rise it caused */
nl('15·bio4.give',{cite:'the hollow-organ technique',mk:()=>({r:pick([6,40,10,20,8,5,25,12])}),
  say:(p,x,nm)=>'a bladder filled with '+nm+' mL shows a pressure rise of '+p.r+' cmH₂O; give its give, in mL for each cmH₂O',
  f:(x,p)=>qpos(x)&&qlt(Q(p.r),x)?qd(x,Q(p.r)):null,
  w:(x,p)=>W_r15bio4(qd(x,Q(p.r)),[['the pressure rise is divided by the volume',qd(Q(p.r),x)],['the volume is multiplied by the rise',qm(x,Q(p.r))],['the volume is taken as the give',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+' = '+r});
/* hollow-organ: the average flow of an emptying, the area under the flow (the volume) over the time (15f3) */
nl('15·bio4.flow',{cite:'the hollow-organ technique',mk:()=>({T:pick([20,30,25,40,15,24])}),
  say:(p,x,nm)=>'an emptying record has an area of '+nm+' mL under its flow, over '+p.T+' seconds; give the average flow, in mL a second',
  f:(x,p)=>qpos(x)&&qlt(Q(p.T),x)?qd(x,Q(p.T)):null,
  w:(x,p)=>W_r15bio4(qd(x,Q(p.T)),[['the volume is multiplied by the time',qm(x,Q(p.T))],['the flow is taken as half the volume over the time, as for a triangle',qd(x,Q(2*p.T))],['the time is divided by the volume',qd(Q(p.T),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' = '+r});
sd('15·bio4.counts','15·bio4','slopes, volumes and areas',()=>pick([pick([1,2,Q(1,2),3]),pick([400,300,500,240,120]),pick([264,300,360,480])]));
//@st
const SI_r15bio4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15bio4=v=>nice(v)&&SI_r15bio4(v);
const V_r15bio4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15bio4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['newton seconds']='newton second';
SING['joules a square metre']='joule a square metre';
/* heat-dose: a time under a steady dose to the energy each kilogram takes up, the area under the dose against time */
T('15·bio4.dose','15·bio4','seconds','joules a kilogram','the heat-dose technique',
  q=>{ const D=pk([Q(8,5),Q(2),Q(7,2),Q(1),Q(4),Q(1,2)].filter(D=>OK_r15bio4(qm(q.v,D))&&qf(q.v)<=3600)); return D?{D}:null; },
  p=>'that is how long a tissue absorbs a steady heat dose of '+qs(p.D)+(qf(p.D)>1?' watts':' watt')+' a kilogram: find the energy each kilogram takes up, the area under the dose against time, in joules a kilogram',
  (p,x)=>qm(x,p.D),
  (p,x)=>V_r15bio4(qm(x,p.D),[[qd(x,p.D),'the time is divided by the dose'],[qm(x,qm(p.D,Q(60))),'the seconds are taken as minutes'],[qm(x,qm(p.D,Q(1,1000))),'the dose is taken as milliwatts a kilogram']]));
/* stride: a walker's weight to the area under both feet's upward force over one stride, weight times stride time */
T('15·bio4.stride','15·bio4','newtons','newton seconds','the stride technique',
  q=>{ const t=pk([Q(1),Q(11,10),Q(9,10),Q(6,5),Q(4,5)].filter(t=>OK_r15bio4(qm(q.v,t))&&qf(q.v)>=100&&qf(q.v)<=1500)); return t?{t}:null; },
  p=>'that is a walker’s weight, and one stride takes '+qs(p.t)+' s; over a whole stride the body’s upward momentum returns to its start: find the area under the upward force of both feet over the stride, in newton seconds',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r15bio4(qm(x,p.t),[[qd(qm(x,p.t),Q(2)),'one foot is counted, not both'],[qm(x,qm(p.t,Q(2))),'each foot is taken to carry the whole weight'],[qd(x,p.t),'the weight is divided by the stride time']]));
/* recoil: the momentum of the throw wave to the mass of blood thrown, over the blood's speed */
T('15·bio4.throw','15·bio4','newton seconds','kilograms','the recoil technique',
  q=>{ const v=pk([Q(9,10),Q(1),Q(4,5),Q(1,2),Q(6,5),Q(3,4),Q(3,5)].filter(v=>OK_r15bio4(qd(q.v,v))&&qf(q.v)<=2)); return v?{v}:null; },
  p=>'that is the area under the first wave of a body’s recoil trace, the momentum the heart gave the blood it threw, and the blood left at '+qs(p.v)+' m/s: find the mass of blood thrown, in kilograms',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r15bio4(qd(x,p.v),[[qm(x,p.v),'the momentum is multiplied by the speed'],[qd(x,qm(p.v,p.v)),'the speed is squared'],[qd(qm(x,Q(2)),p.v),'the later waves are added in too, doubling the area']]));
/* pressing-point: the turning effect about the back sensor over the total force */
T('15·bio4.press','15·bio4','newton metres of turning push','metres','the pressing-point technique',
  q=>{ const F=pk([600,500,800,700,400,1000,750].filter(F=>OK_r15bio4(qd(q.v,Q(F)))&&qf(q.v)<F)); return F?{F}:null; },
  p=>'that is the turning effect, about the back sensor of a force plate, of the readings under a foot, and the readings add to '+p.F+' newtons: find the pressing point, its distance from the back sensor, in metres',
  (p,x)=>qd(x,Q(p.F)),
  (p,x)=>V_r15bio4(qd(x,Q(p.F)),[[qd(Q(p.F),x),'the total force is divided by the turning effect'],[qd(x,Q(p.F/2)),'only the front reading, half the total, is used'],[qa(Q(3,5),qn(qd(x,Q(p.F)))),'on a plate with sensors 0.6 m apart, the distance is read from the front sensor, not the back']]));
/* toughness: the work of breaking over the area of crack made, the section in mm² */
T('15·bio4.tough','15·bio4','joules','joules a square metre','the toughness technique',
  q=>{ const A=pk([20,10,25,40,50,16,8].filter(A=>OK_r15bio4(qd(q.v,Q(A,1000000)))&&qf(q.v)<=20)); return A?{A}:null; },
  p=>'that is the work done to break a notched strip, the area under its force against movement, and the crack it made runs across a section of '+p.A+' mm²: find its toughness, the work over the crack area, in joules a square metre',
  (p,x)=>qd(x,Q(p.A,1000000)),
  (p,x)=>V_r15bio4(qd(x,Q(p.A,1000000)),[[qd(x,Q(p.A,1000)),'a square millimetre is taken as a thousandth of a square metre'],[qd(x,Q(2*p.A,1000000)),'both faces of the crack are counted as its area'],[qd(x,Q(p.A,10000)),'a square millimetre is taken as a square centimetre']]));
//@src
S('15·bio4.s_walker','15·bio4','newtons','a walker on a force plate',()=>{ const n=pk([600,500,700,800,750]), w=pk(WHO); return {v:Q(n),story:w+' steps on a force plate in a gait laboratory at '+AT()+': it reads '+n+' newtons standing still.'}; });
S('15·bio4.s_recoil','15·bio4','newton seconds','a recoil table',()=>{ const n=pk([[6,'0.06'],[5,'0.05'],[8,'0.08'],[9,'0.09']]), w=pk(WHO); return {v:Q(n[0],100),story:w+' lies on a recoil table at '+AT()+', and the area under the first wave of the trace is '+n[1]+' newton seconds.'}; });
S('15·bio4.s_break','15·bio4','joules','a notched strip of bone',()=>{ const n=pk([[4,'0.04'],[2,'0.02'],[5,'0.05'],[6,'0.06'],[10,'0.1']]), w=pk(WHO); return {v:Q(n[0],100),story:w+' bends a notched strip of bone until it breaks at '+AT()+': the area under force against movement is '+n[1]+' joules.'}; });
