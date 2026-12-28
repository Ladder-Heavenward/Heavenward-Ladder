/* 17·meas6 How Do Modern Flowmeters Work Without Moving Parts? (measuring instruments, rung 17). Techniques: magnet, transit-time,
   swinging-tube, eddy, proving. Numbers only from the page: E = B D v (0.004 T, 0.2 m, 2 m/s give 1.6 mV); half the difference of the
   readings with the field each way (26.6 and 23.4 mV); v = L²/(2X) × (1/t_down − 1/t_up); mass flow = 0.25 × (lag − 0.4 µs); the square
   of the swing time a straight line in the density through air and water; eddy number near 0.2 (bar 0.028 m); new constant = old ×
   tank ÷ meter, so a meter e% high shows the tank's mass times (100 + e)/100. Fields, widths, path lengths (3-4-5 triangles), densities and percents are cases.
   No link: the volume flow Q = πD²v/4 carries π, so the magnet and eddy links stop at the speed and the eddy rate; the transit-time
   rig factor and the proving log ruler (flows from a hundredth of full flow) give no amount of their own. */
//@nl
const W3_r17meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* magnet: the flow's voltage is half the difference of the readings with the field one way and reversed */
nl('17·meas6.reverse',{cite:'the magnet technique',mk:()=>({r:pick([20,22,23,24,25])}),
  say:(p,x,nm)=>'with the field one way the buttons of a magnet meter read '+nm+' mV, and with it reversed '+p.r+' mV; the buttons’ own voltage does not reverse but the flow’s does, so give the flow’s voltage, in mV',
  f:(x,p)=>qpos(x)&&qlt(Q(p.r),x)&&qlt(x,Q(p.r+40))?qm(qsub(x,Q(p.r)),Q(1,2)):null,
  w:(x,p)=>W3_r17meas6(qm(qsub(x,Q(p.r)),Q(1,2)),[['the difference is not halved',qsub(x,Q(p.r))],['half the sum is taken, which is the buttons’ own voltage',qm(qa(x,Q(p.r)),Q(1,2))],['one reading is taken with the field held steady',x],['the difference is halved twice',qm(qsub(x,Q(p.r)),Q(1,4))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.r+') ÷ 2 = '+r});
/* transit-time: the stream's speed, L²/(2X) times the difference of one over each time */
nl('17·meas6.transit',{cite:'the transit-time technique',mk:()=>pick([{L:'1',X:'0.8',k:Q(5,8),a:Q(5,4),b:Q(1,1)},{L:'0.5',X:'0.3',k:Q(5,12),a:Q(5,6),b:Q(5,6)},{L:'0.5',X:'0.4',k:Q(5,16),a:Q(5,8),b:Q(5,8)}]),
  say:(p,x,nm)=>'a slanted sound path '+p.L+' m long runs '+p.X+' m along a pipe; one over the downstream time less one over the upstream time is '+nm+' a second; give the stream’s speed along the path’s line, in metres a second',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W3_r17meas6(qm(x,p.k),[['the 2 is left out',qm(x,qm(p.k,Q(2)))],['the path’s length is not squared',qm(x,p.a)],['the fraction is turned over',qd(x,p.k)],['the difference is taken as the speed',x]]),
  ln:(x,p,r)=>p.L+'² ÷ (2 × '+p.X+') × '+qs(x)+' = '+r});
/* swinging-tube: the square of the swing time is a straight line in the density, air 0 at 100 ms², water 1000 kg/m³ at 125 ms² */
nl('17·meas6.dens',{cite:'the swinging-tube technique',mk:()=>({}),
  say:(p,x,nm)=>'a swinging tube’s swing time squared is 100 ms² filled with air and 125 ms² with water; taking air as 0 and water as 1000 kg a cubic metre, the square is a straight line in the density; with a liquid in it the square is '+nm+' ms²: give its density in kg a cubic metre',
  f:x=>qlt(Q(100),x)&&qlt(x,Q(125))?qm(qsub(x,Q(100)),Q(40)):null,
  w:x=>W3_r17meas6(qm(qsub(x,Q(100)),Q(40)),[['the line is taken through nought, as if air had a square of 0',qm(x,Q(8))],['the slope is left out',qsub(x,Q(100))],['the slope is turned over',qd(qsub(x,Q(100)),Q(40))],['the rise is divided by the air’s square, not by the water’s rise above it',qm(qsub(x,Q(100)),Q(10))]]),
  ln:(x,p,r)=>'1000 ÷ 25 × ('+qs(x)+' − 100) = '+r});
sd('17·meas6.counts','17·meas6','readings, squares and differences',()=>pick([pick([26,27,28,30,Q(133,5)]),pick([8,16,24,12,32,48]),pick([105,110,115,120,121,104])]));
//@st
const OK_r17meas6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-9,9],hertz:[0,9],'watt-hours':[0,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17meas6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17meas6=(a,b)=>qa(a,qn(b));
SING['kilograms a second']='kilogram a second';
/* magnet: the voltage between the buttons to the stream's mean speed, v = E ÷ (B D) */
T('17·meas6.volt','17·meas6','millivolts','metres a second','the magnet technique',
  (q,c)=>{ const C=pk([['0.004','0.2',Q(5,4),Q(1,250),Q(1,5)],['0.005','0.1',Q(2),Q(1,200),Q(1,10)],['0.002','0.5',Q(1),Q(1,500),Q(1,2)],['0.004','0.5',Q(1,2),Q(1,250),Q(1,2)]].filter(([B,D,k])=>qf(q.v)<=20&&OK_r17meas6(qm(q.v,k),'metres a second'))); return C?{B:C[0],D:C[1],k:C[2],b:C[3],d:C[4]}:null; },
  p=>'that is the flow’s own voltage between the buttons of a magnet meter, a field of '+p.B+' T across a pipe '+p.D+' m wide; a conducting liquid makes a voltage of the field times the width times its speed: find the speed, in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17meas6(qm(x,p.k),'metres a second',[[qm(x,Q(1000)),'the millivolts are read as volts'],[qm(x,qm(p.k,p.d)),'the width is left out'],[qm(x,qm(p.k,p.b)),'the field is left out'],[qd(x,p.k),'the voltage is multiplied by the field and the width, not divided']]));
/* swinging-tube: the lag between the tube's sides, less the lag at no flow, times a rig constant, is the mass flow */
T('17·meas6.lag','17·meas6','microseconds','kilograms a second','the swinging-tube technique',
  (q,c)=>{ const C=pk([[Q(1,4),Q(2,5)],[Q(1,2),Q(1,5)],[Q(1,5),Q(1,2)]].filter(([K,z])=>qf(q.v)>qf(z)+0.05&&qf(q.v)<=400&&OK_r17meas6(qm(sub_r17meas6(q.v,z),K),'kilograms a second'))); return C?{K:C[0],z:C[1]}:null; },
  p=>'that is the time lag between the inlet and outlet sides of a swinging-tube meter; the lag at no flow, the tube full and still, is '+qs(p.z)+' µs, and the rig constant is '+qs(p.K)+' kg a second for each microsecond: find the mass flow, in kilograms a second',
  (p,x)=>qm(sub_r17meas6(x,p.z),p.K),
  (p,x)=>V_r17meas6(qm(sub_r17meas6(x,p.z),p.K),'kilograms a second',[[qm(x,p.K),'the lag at no flow is not taken off'],[sub_r17meas6(x,p.z),'the rig constant is left out'],[qm(qa(x,p.z),p.K),'the lag at no flow is added, not taken off'],[qd(sub_r17meas6(x,p.z),p.K),'the lag is divided by the constant, not multiplied']]));
/* swinging-tube: mass flow over the density the swing time gives is the volume flow */
T('17·meas6.vol','17·meas6','kilograms a second','litres a second','the swinging-tube technique',
  (q,c)=>{ const r=pk([Q(1),Q(6,5),Q(5,4),Q(4,5),Q(9,10)].filter(r=>OK_r17meas6(qd(q.v,r),'litres a second'))); return r?{r}:null; },
  p=>'that is the mass flow through a swinging-tube meter whose swing time gives the liquid’s density as '+qs(p.r)+' kg a litre; mass flow over density is the volume flow: find it, in litres a second',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r17meas6(qd(x,p.r),'litres a second',[[qm(x,p.r),'the mass flow is multiplied by the density'],[qm(x,Q(1000)),'the density is taken a cubic metre, not a litre'],[x,'a kilogram is taken as a litre whatever the liquid'],[qd(x,qm(p.r,p.r)),'the density is divided in twice']]));
/* eddy: the stream's speed past a bar to the eddy rate, 0.2 times the speed over the bar's width */
T('17·meas6.eddy','17·meas6','metres a second','hertz','the eddy technique',
  (q,c)=>{ const C=pk([['0.02',10],['0.04',5],['0.025',8],['0.05',4]].filter(([d,k])=>qf(q.v)<=20&&OK_r17meas6(qm(q.v,Q(k)),'hertz'))); return C?{d:C[0],k:C[1]}:null; },
  p=>'that is the speed of a stream past a flat-faced bar '+p.d+' m wide set across a pipe; the eddy number, the eddy rate times the bar’s width over the speed, stays near 0.2: find the eddy rate, in hertz',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17meas6(qm(x,Q(p.k)),'hertz',[[qd(x,Q(p.k*25)),'the width is put over the speed and the 0.2 below'],[qd(x,Q(5*p.k)),'the 0.2 is divided by, not multiplied by'],[qm(x,Q(5*p.k)),'the 0.2 is left out'],[qm(x,Q(1,5*p.k)),'0.2 is multiplied by the width, not divided']]));
/* proving: the mass the weighing tank gets on a rig run to the total a meter shows when it reads e percent high */
T('17·meas6.prove','17·meas6','kilograms','kilograms','the proving technique',
  (q,c)=>{ const e=pk([Q(1),Q(2),Q(4),Q(5),Q(1,2)].filter(e=>qf(q.v)>=1&&qf(q.v)<=5000&&OK_r17meas6(qm(q.v,qd(qa(Q(100),e),Q(100))),'kilograms'))); return e?{e}:null; },
  p=>'that is the mass of a diverted stream weighed in the tank of a rig over a timed run; the meter under test has been found to read '+qs(p.e)+'% high against such weighings: find the total the meter shows for the run, in kilograms',
  (p,x)=>qm(x,qd(qa(Q(100),p.e),Q(100))),
  (p,x)=>V_r17meas6(qm(x,qd(qa(Q(100),p.e),Q(100))),'kilograms',[[qm(x,qd(sub_r17meas6(Q(100),p.e),Q(100))),'the percent is taken off, as if the meter read low'],[x,'the meter is taken to read true'],[qa(x,p.e),'the percent is added as kilograms'],[qm(x,qd(qa(Q(100),qm(p.e,Q(10))),Q(100))),'the percent is read ten times too big']]));
//@src
S('17·meas6.s_lag','17·meas6','microseconds','a swinging-tube meter',()=>{ const C=pk([['20.4',Q(102,5)],['10.4',Q(52,5)],['8.4',Q(42,5)],['40.4',Q(202,5)],['4.4',Q(22,5)]]), w=pk(WHO); return {v:C[1],story:w+' reads a swinging-tube meter on a syrup line at '+AT()+': the lag between its sides is '+C[0]+' microseconds.'}; });
S('17·meas6.s_volt','17·meas6','millivolts','a magnet meter on a water main',()=>{ const C=pk([['1.6',Q(8,5)],['0.8',Q(4,5)],['2',Q(2)],['3.2',Q(16,5)],['4',Q(4)]]), w=pk(WHO); return {v:C[1],story:w+' reads a magnet meter on a water main at '+AT()+': with the buttons’ own voltage taken out, the flow gives '+C[0]+' millivolts.'}; });
