/* 13·eng8 How Smooth Is Smooth? (engineering, rung 13). Techniques: degree-of-motion, steady-running, surface-band, even-beat.
   Numbers only from the page: acceleration 0 to 1 m/s² in half a second, j = 1 ÷ ½ = 2 m/s³; a line at a steady 0.5 m a second, a = 0;
   a flatness band of 5 µm over 500 mm, 0.01 µm a mm, a finish under 0.4 µm; ticks 2 ms late, 2 ms early, 1 ms late and on the beat,
   a jitter band of 4 ms. Other ramps, speeds, slope limits and offsets are cases.
   All techniques linked; jerk is carried as a plain number (no unit of the web means metres a second cubed). No new units. */
//@nl
const W3_r13eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* degree-of-motion: an acceleration ramped up over a time has a jerk of the rise over the time, the ramp's slope */
nl('13·eng8.jerk',{cite:'the degree-of-motion technique',mk:()=>({A:pick([Q(1),Q(2),Q(1,2),Q(3,2),Q(3)])}),
  say:(p,x,nm)=>'a lift’s acceleration climbs steadily from nothing to '+qs(p.A)+' m/s² over '+nm+' s, a ramp, not a step; give the jerk, the ramp’s slope, in m/s³',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(60))?qd(p.A,x):null,
  w:(x,p)=>W3_r13eng8(qd(p.A,x),[['the rise is multiplied by the time',qm(p.A,x)],['the time is divided by the rise',qd(x,p.A)],['the acceleration itself is taken as its slope',p.A],['the slope is halved, as for an average',qd(p.A,qm(x,Q(2)))]]),
  ln:(x,p,r)=>'j = '+qs(p.A)+' ÷ '+qs(x)+' = '+r});
/* even-beat: the jitter band runs from the earliest tick to the latest, so a late and an early offset add */
nl('13·eng8.jitter',{cite:'the even-beat technique',mk:()=>({e:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a clock’s ticks fall at most '+nm+' ms late and at most '+p.e+' ms early about an even beat; give its jitter band, from earliest to latest, in ms',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(n+p.e):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r13eng8(Q(n+p.e),[['the early offset is taken off the late one',Math.abs(n-p.e)],['only the late side is counted',n],['the larger offset is doubled',2*Math.max(n,p.e)],['the two offsets are multiplied',n*p.e]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.e+' = '+r});
sd('13·eng8.ramps','13·eng8','ramp times and tick offsets',()=>pick([Q(1,2),1,2,Q(1,4),3,4,5]));
//@st
const OK_r13eng8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],watts:[-6,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0];
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13eng8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r13eng8=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* steady-running: the time a tool works on the move to how far it rides beside the carton, the line's speed times the time */
T('13·eng8.ride','13·eng8','seconds','metres','the steady-running technique',
  q=>{ const v=pk([Q(1,2),Q(1,4),Q(1),Q(3,2),Q(2),Q(1,5)].filter(v=>qf(q.v)<=120&&OK_r13eng8(qm(q.v,v),'metres'))); return v?{v}:null; },
  p=>'that is how long a tool takes to fill a carton on a line that never stops, the cartons moving at a steady '+D_r13eng8(p.v)+' m a second and the tool riding beside one while it works: find how far the tool rides, in metres',
  (p,x)=>qm(x,p.v),
  (p,x)=>V_r13eng8(qm(x,p.v),'metres',[[qd(x,p.v),'the time is divided by the speed'],[qd(p.v,x),'the speed is divided by the time'],[qm(qm(x,p.v),Q(2)),'the spring back is counted as well as the ride'],[x,'the seconds are read as metres']]));
/* surface-band: a face's length to its flatness band, the slope limit on its height times the length */
T('13·eng8.flat','13·eng8','millimetres','micrometres','the surface-band technique',
  q=>{ const c=pk([[Q(1,100),'0.01'],[Q(1,50),'0.02'],[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,200),'0.005']].filter(([s])=>qf(q.v)<=5000&&OK_r13eng8(qm(q.v,s),'micrometres'))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the length of a flat plate’s face, and its height may change by no more than '+p.t+' µm for each mm along it: find the flatness band the whole face must fit, in micrometres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r13eng8(qm(x,p.s),'micrometres',[[qd(x,p.s),'the length is divided by the slope limit'],[qm(qm(x,Q(1000)),p.s),'the length is turned into micrometres before the slope limit a millimetre is used'],[qd(p.s,x),'the slope limit is divided by the length']]));
//@src
S('13·eng8.s_plate','13·eng8','millimetres','a flat plate to check parts on',()=>{ const n=pk([200,300,500,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' sets out a flat plate to check parts on at '+AT()+': its face is '+n.toLocaleString('en-US')+' mm long.'}; });
S('13·eng8.s_fill','13·eng8','seconds','a carton filled on the move',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' times a filling tool at '+AT()+': it takes '+n+' seconds to fill one carton.'}; });
