/* 17·inde How Many Wafers an Hour Can a Chip-Making Tool Handle? (industrial engineering, rung 17). Techniques: hub, airlock,
   scanner, downflow, clean-front. Numbers only from the page: a stage of n chambers takes (process + 20 s swap) ÷ n a wafer, wafers
   an hour = 3600 ÷ the slowest stage; each tenfold fall of an airlock's pressure costs the same time, 4.6 s for the page's lock;
   scan speed = brightness × slit ÷ dose (2400 mW a square centimetre, 8 mm slit); about 100 fields a wafer plus 6 s (2 s with two
   tables); air changes = speed × 3600 ÷ height at 0.4 m/s; fan power = area × 0.4 m/s × 150 Pa ÷ 0.5.
   Logs only where exact: whole tenfold falls. No link: filters in a row multiply leak shares too small to show (9 × 10⁻⁸), and the
   recovery time ln 100 ÷ a is never rational. */
//@nl
const W3_r17inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hub: the slowest stage's seconds a wafer to wafers an hour, 3600 over it */
nl('17·inde.rate',{cite:'the hub technique',mk:()=>({}),
  say:(p,x,nm)=>'a robot hub’s slowest stage takes '+nm+' seconds a wafer, and the tool runs at that stage’s pace; give its wafers an hour',
  f:x=>qpos(x)&&qlt(Q(4),x)&&qlt(x,Q(721))?qd(Q(3600),x):null,
  w:x=>W3_r17inde(qd(Q(3600),x),[['the wafers a minute are given',qd(Q(60),x)],['the two-armed robot is taken to double the pace',qd(Q(7200),x)],['the hour is taken as 1,000 seconds',qd(Q(1000),x)],['the slowest stage is taken to run at half pace',qd(Q(1800),x)]]),
  ln:(x,p,r)=>'3600 ÷ '+qs(x)+' = '+r});
/* airlock: each tenfold fall costs the same time, so a pump-down from 10⁵ Pa to 10ʲ Pa shares its time over 5 − j tenfolds */
nl('17·inde.pump',{cite:'the airlock technique',mk:()=>({j:pick([0,1,2])}),
  say:(p,x,nm)=>'an airlock is pumped from a hundred thousand pascals down to '+Math.pow(10,p.j)+(p.j===0?' pascal':' pascals')+' in '+nm+' seconds, its pressure falling by equal factors in equal times; give the time for one tenfold fall, in seconds',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(301))?qd(x,Q(5-p.j)):null,
  w:(x,p)=>W3_r17inde(qd(x,Q(5-p.j)),[['the tenfolds are counted from 0, one too many',qd(x,Q(6-p.j))],['the time is multiplied by the tenfolds',qm(x,Q(5-p.j))],['the time is taken to grow with the pressure removed, so one tenfold is a tiny share of it',qd(x,Q(10))],['one tenfold too few is counted',qd(x,Q(4-p.j))]]),
  ln:(x,p,r)=>'log₁₀ (10⁵ ÷ '+Math.pow(10,p.j)+') = '+(5-p.j)+' tenfolds; '+qs(x)+' ÷ '+(5-p.j)+' = '+r});
/* scanner: scan speed = brightness × slit length ÷ dose, 2400 mW a square centimetre and an 8 mm slit */
nl('17·inde.speed',{cite:'the scanner technique',mk:()=>({}),
  say:(p,x,nm)=>'a scanner’s film needs a dose of '+nm+' mJ a square centimetre, its light is 2400 mW a square centimetre, and its slit is 8 mm long in the scan direction; give the scan speed, in mm/s',
  f:x=>qpos(x)&&qlt(Q(19),x)?qd(Q(19200),x):null,
  w:x=>W3_r17inde(qd(Q(19200),x),[['the slit’s length is left out',qd(Q(2400),x)],['half the slit is used',qd(Q(9600),x)],['the slit is counted twice',qd(Q(38400),x)],['the dose is taken off the brightness',null]]),
  ln:(x,p,r)=>'2400 × 8 ÷ '+qs(x)+' = '+r});
/* downflow: air at 0.4 m/s down from a ceiling h metres high changes 0.4 × 3600 ÷ h times an hour */
nl('17·inde.changes',{cite:'the downflow technique',mk:()=>({}),
  say:(p,x,nm)=>'air sweeps down at 0.4 m/s from a filtered ceiling '+nm+' m above the floor; give the air changes an hour',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(13))?qd(Q(1440),x):null,
  w:x=>W3_r17inde(qd(Q(1440),x),[['the changes a minute are given',qd(Q(24),x)],['the air is taken to go down and back up the height',qd(Q(720),x)],['the speed is taken as 0.8 m/s',qd(Q(2880),x)]]),
  ln:(x,p,r)=>'0.4 × 3600 ÷ '+qs(x)+' = '+r});
sd('17·inde.counts','17·inde','seconds, factors and heights',()=>pick([35,40,18,30,45,60,100,1000,10000,20,30,40,60,3,4,5,6]));
//@st
const OK_r17inde=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return qf(v)<=9999&&(v.q===1||qf(v)*v.q<=99999); };
const V_r17inde=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17inde(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r17inde=(r,u,c)=>OK_r17inde(r,u)&&V_r17inde(r,u,c).length>=3;
/* hub: seconds of one chamber's process to seconds a wafer for a stage of n chambers with a 20 s swap */
T('17·inde.hub','17·inde','seconds','seconds','the hub technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const n=pk([2,3,4,5].filter(n=>qf(q.v)<=600&&G_r17inde(qd(qa(q.v,Q(20)),Q(n)),'seconds',[[qd(q.v,Q(n)),''],[qa(q.v,Q(20)),''],[qa(qd(q.v,Q(n)),Q(20)),''],[qm(qa(q.v,Q(20)),Q(n)),'']]))); return n?{n}:null; },
  p=>'that is the process time of one step in a robot hub, done side by side in '+p.n+' chambers, each losing 20 s a wafer while its door opens, the robot swaps and the gas settles: find the stage’s time a wafer, in seconds',
  (p,x)=>qd(qa(x,Q(20)),Q(p.n)),
  (p,x)=>V_r17inde(qd(qa(x,Q(20)),Q(p.n)),'seconds',[[qd(x,Q(p.n)),'the swap time is left out'],[qa(x,Q(20)),'the chambers are taken one after another, not sharing the work'],[qa(qd(x,Q(p.n)),Q(20)),'the swap is not shared between the chambers'],[qm(qa(x,Q(20)),Q(p.n)),'the chambers’ times are added']]),{par:1});
/* airlock: seconds for one tenfold fall to the seconds to pump down by 10ᵏ */
T('17·inde.lock','17·inde','seconds','seconds','the airlock technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([2,3,4].filter(k=>qf(q.v)<=100&&G_r17inde(qm(q.v,Q(k)),'seconds',[[qm(q.v,Q(Math.pow(10,k-1))),''],[qm(q.v,Q(k+1)),''],[qm(q.v,Q(2*k)),''],[qd(q.v,Q(k)),'']]))); return k?{k}:null; },
  p=>'that is the time an airlock’s pump takes to bring its pressure down tenfold, and every tenfold costs the same time; the lock must fall by a factor of '+Math.pow(10,p.k).toLocaleString('en-US')+': find the pumping time, in seconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17inde(qm(x,Q(p.k)),'seconds',[[qm(x,Q(Math.pow(10,p.k-1))),'the time is taken to grow with the pressure removed, not its log'],[qm(x,Q(p.k+1)),'one tenfold too many is counted'],[qm(x,Q(2*p.k)),'the lock is taken as twice the size'],[qd(x,Q(p.k)),'the tenfolds are divided into the time']]));
/* scanner: seconds a field to seconds a wafer, fields × field time + a fixed time for the wafer */
T('17·inde.wafer','17·inde','seconds','seconds','the scanner technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const C=pk([[100,6],[100,2],[80,6],[120,2],[50,6]].filter(([N,t])=>qf(q.v)<=2&&G_r17inde(qa(qm(q.v,Q(N)),Q(t)),'seconds',[[qm(q.v,Q(N)),''],[qa(q.v,Q(t)),''],[qm(qa(q.v,Q(t)),Q(N)),''],[qa(qm(q.v,Q(N)),Q(t*N)),'']]))); return C?{N:C[0],t:C[1]}:null; },
  p=>'that is a scanner’s time for one field, sweep and jump; a wafer has '+p.N+' fields, and each wafer also takes '+p.t+' s to swap and line up'+(p.t===2?' with two tables':'')+': find its time a wafer, in seconds',
  (p,x)=>qa(qm(x,Q(p.N)),Q(p.t)),
  (p,x)=>V_r17inde(qa(qm(x,Q(p.N)),Q(p.t)),'seconds',[[qm(x,Q(p.N)),'the fixed time for the wafer is left out'],[qa(x,Q(p.t)),'one field is counted'],[qm(qa(x,Q(p.t)),Q(p.N)),'the fixed time is counted for every field']]),{par:1});
/* clean-front: square metres of fan-unit ceiling to kilowatts at the fans' wiring: area × 0.4 m/s × 150 Pa ÷ 0.5 */
T('17·inde.fans','17·inde','square metres','kilowatts','the clean-front technique',
  q=>q.v.p>0&&qf(q.v)<=5000&&G_r17inde(qm(q.v,Q(3,25)),'kilowatts',[[qm(q.v,Q(3,50)),''],[qm(q.v,Q(3,100)),''],[qm(q.v,Q(3,10)),''],[qm(q.v,Q(120)),'']])?{}:null,
  ()=>'that is a ceiling of fan units blowing air down at 0.4 m/s with 150 Pa of push through filters, floor and walls, and the fans turn half the power they draw into air power, flow times push: find the power at the fans’ wiring, in kilowatts',
  (p,x)=>qm(x,Q(3,25)),
  (p,x)=>V_r17inde(qm(x,Q(3,25)),'kilowatts',[[qm(x,Q(3,50)),'the air power is given, not the power drawn'],[qm(x,Q(3,100)),'the air power is multiplied by the half, not divided'],[qm(x,Q(3,10)),'the speed is left out'],[qm(x,Q(120)),'the watts are taken as kilowatts']]));
//@src
S('17·inde.s_etch','17·inde','seconds','an etch step',()=>{ const n=pk([60,90,120,150,180]), w=pk(WHO); return {v:Q(n),story:w+' times an etch step in a chip plant at '+AT()+': each wafer etches for '+n+' seconds.'}; });
S('17·inde.s_bay','17·inde','square metres','a clean bay’s ceiling',()=>{ const n=pk([250,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' measures the fan-unit ceiling of a clean bay at '+AT()+': '+n.toLocaleString('en-US')+' square metres.'}; });
