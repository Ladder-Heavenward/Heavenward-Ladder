/* 21·eng5 How Does a Foot Drive a Machine? (engineering, rung 21). Techniques: return-spring, treadle-crank, stitch-rate, hook-timing,
   foot-budget, hands-pace. Numbers only from the page: cord run 0.3 m, pole pull 40 N rising to 100 N, chisel drag 60 N (21 J + 18 J
   = 39 J); a half-radius wrap needs twice the pull; push 250 N on a crank of 75 mm, work a turn 2Fr = 37.5 J, 120 turns a minute 75 W;
   wheel 280 mm to pulley 56 mm, 100 turns a minute to 500, stitches of 2.5 mm; needle crank 16 mm, rise 2.4 mm; drive passing 0.8,
   units a minute 60 P share over the work a unit; drive wheel 500 mm to a 40 mm flyer pulley, 3 twists a cm, 750 flyer turns to
   250 cm a minute. Other reaches, rim speeds, pole pulls and wheel sizes are made-up cases.
   No link: the cord's turns, run over 2πr, and the rim speed of a wheel carry π; the wheel's swing of about 1.10 Fr and the hook's
   angle and time come from a found angle (θ₁ ≈ 0.324, φ ≈ 32°) that is not exact; the hook-timing link stops at cos φ. */
//@nl
const W3_r21eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* return-spring: pull times wrap radius matches drag times cutting radius, so a wrap 1/k the radius needs k times the pull */
nl('21·eng5.wrap',{cite:'the return-spring technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a cord pulls with '+nm+' newtons on a wrap round the work; the wrap is moved to a part 1/'+p.k+' the radius, the cutting drag unchanged; give the pull now needed, in newtons',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qm(x,Q(p.k)):null,
  w:(x,p)=>W3_r21eng5(qm(x,Q(p.k)),[['the pull is taken as unchanged by the wrap',x],['a thinner wrap is taken to need less pull',qd(x,Q(p.k))],['the radius is squared',qm(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>'pull × wrap radius = drag × cutting radius: '+qs(x)+' × '+p.k+' = '+r});
/* hook-timing: the loop's rise is r(1 − cos φ), so cos φ = 1 − rise ÷ r */
nl('21·eng5.cos',{cite:'the hook-timing technique',mk:()=>({r:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a needle crank of reach '+p.r+' mm must have the needle risen '+nm+' mm from its lowest when the hook meets the loop; give cos φ, φ the crank’s angle past the lowest, from r(1 − cos φ) = the rise',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.r))?qsub(Q(1),qd(x,Q(p.r))):null,
  w:(x,p)=>W3_r21eng5(qsub(Q(1),qd(x,Q(p.r))),[['the rise over the reach is given as cos φ itself',qd(x,Q(p.r))],['the reach is doubled, as if the whole stroke were used',qsub(Q(1),qd(x,Q(2*p.r)))],['the fraction is turned over',qd(Q(p.r),qsub(Q(p.r),x))]]),
  ln:(x,p,r)=>'cos φ = 1 − '+qs(x)+' ÷ '+p.r+' = '+r});
/* foot-budget: units a minute = 60 × power × share ÷ work a unit, the drive passing 4/5 */
nl('21·eng5.units',{cite:'the foot-budget technique',mk:()=>({w:pick([2,3,4,6,8,12,24])}),
  say:(p,x,nm)=>'a foot keeps up '+nm+' watts and the drive passes 0.8 of it to the job; each unit of work takes '+p.w+' joules; give the units it does a minute',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(qm(x,Q(48)),Q(p.w)):null,
  w:(x,p)=>W3_r21eng5(qd(qm(x,Q(48)),Q(p.w)),[['the units a second are given, not a minute',qd(qm(x,Q(4,5)),Q(p.w))],['the drive’s share is left out',qd(qm(x,Q(60)),Q(p.w))],['the share divides instead of multiplies',qd(qm(x,Q(75)),Q(p.w))]]),
  ln:(x,p,r)=>'60 × '+qs(x)+' × 0.8 ÷ '+p.w+' = '+r});
sd('21·eng5.counts','21·eng5','pulls, rises and watts',()=>pick([pick([20,30,40,60,100]),pick([1,2,3,Q(12,5)]),pick([50,60,75,100])]));
//@st
const OK_r21eng5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), w0=m?m[1]:'', T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21eng5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* return-spring: each press pays the cut (drag × run) and the pole's store (the area under its straight-line pull) */
T('21·eng5.press','21·eng5','newtons','joules','the return-spring technique',
  (q,c)=>{ if(qf(q.v)>300) return null; const C=pk([[Q(3,10),'0.3',40,100],[Q(1,5),'0.2',30,90],[Q(1,4),'0.25',40,80],[Q(2,5),'0.4',20,60]].filter(([s,t,a,b])=>OK_r21eng5(qa(qm(q.v,s),qm(Q(a+b,2),s)),'joules'))); return C?{s:C[0],t:C[1],a:C[2],b:C[3]}:null; },
  p=>'that is the drag of a chisel on a pole lathe; each press runs the cord '+p.t+' m, the surface running as far, while the pole’s pull rises in a straight line from '+p.a+' N to '+p.b+' N, and the foot pays the pole’s store as well as the cut: find the work of one press, in joules',
  (p,x)=>qa(qm(x,p.s),qm(Q(p.a+p.b,2),p.s)),
  (p,x)=>V_r21eng5(qa(qm(x,p.s),qm(Q(p.a+p.b,2),p.s)),'joules',[[qm(x,p.s),'the pole’s store is left out'],[qa(qm(x,p.s),qm(Q(p.b),p.s)),'the pole is taken at its full pull all the way'],[qm(Q(p.a+p.b,2),p.s),'only the pole’s store is counted'],[qa(qm(x,p.s),qm(Q(p.a),p.s)),'the pole is taken at its starting pull all the way']]),{par:1});
/* treadle-crank: the turning effect F r sin θ on the down half only, its area 2 F r */
T('21·eng5.crank','21·eng5','newtons','joules','the treadle-crank technique',
  q=>{ if(qf(q.v)>600) return null; const C=pk([[Q(3,40),75],[Q(1,20),50],[Q(1,10),100],[Q(3,50),60]].filter(([r])=>OK_r21eng5(qm(q.v,qm(Q(2),r)),'joules'))); return C?{r:C[0],mm:C[1]}:null; },
  p=>'that is the push of a foot on a treadle whose drop rod turns a crank of reach '+p.mm+' mm, on the down half of each turn only, so its turning effect is the push times the reach times sin θ from θ = 0 to π: find the work it gives each turn, the area under that curve, in joules',
  (p,x)=>qm(x,qm(Q(2),p.r)),
  (p,x)=>V_r21eng5(qm(x,qm(Q(2),p.r)),'joules',[[qm(x,p.r),'the reach is taken as the stroke'],[qm(x,qm(Q(4),p.r)),'the push is counted on both halves of the turn'],[qm(x,Q(2*p.mm)),'the reach is left in millimetres']]));
/* treadle-crank: work a turn times turns a second */
T('21·eng5.rate','21·eng5','joules','watts','the treadle-crank technique',
  q=>{ if(qf(q.v)>500) return null; const n=pk([60,90,120].filter(n=>OK_r21eng5(qm(q.v,Q(n,60)),'watts'))); return n?{n}:null; },
  p=>'that is the work a foot gives each turn of a treadle crank, turning at '+p.n+' turns a minute: find the power it gives, in watts',
  (p,x)=>qm(x,Q(p.n,60)),
  (p,x)=>V_r21eng5(qm(x,Q(p.n,60)),'watts',[[qm(x,Q(p.n)),'the turns a minute are used as turns a second'],[qm(x,Q(60,p.n)),'the time of one turn multiplies instead of divides'],[qd(x,Q(60)),'the turns are left out, only the minute counted']]));
/* foot-budget: drag times rim speed, divided by the share the drive passes on */
T('21·eng5.foot','21·eng5','newtons','watts','the foot-budget technique',
  q=>{ if(qf(q.v)>200) return null; const v=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5']].filter(([v])=>{ const r=qm(q.v,qm(v,Q(5,4))); return OK_r21eng5(r,'watts')&&qf(r)<=400; })); return v?{v:v[0],s:v[1]}:null; },
  p=>'that is the drag along the rim of a treadle grindstone whose rim runs at '+p.s+(p.s==='1'?' metre':' metres')+' a second, and the belt and bearings pass on 0.8 of the foot’s work: find the power the foot must give, in watts',
  (p,x)=>qm(x,qm(p.v,Q(5,4))),
  (p,x)=>V_r21eng5(qm(x,qm(p.v,Q(5,4))),'watts',[[qm(x,p.v),'the drive’s share is left out'],[qm(x,qm(p.v,Q(4,5))),'the share multiplies instead of divides'],[qd(qm(x,Q(5,4)),p.v),'the drag is divided by the speed']]));
/* stitch-rate: equal belt speeds, so the pulley turns faster by the ratio of the diameters */
T('21·eng5.belt','21·eng5','turns a minute','turns a minute','the stitch-rate technique',
  q=>{ if(qf(q.v)>200) return null; const C=pk([[280,56],[500,40],[300,60],[240,40]].filter(([D,d])=>{ const r=qm(q.v,Q(D,d)); return OK_r21eng5(r,'turns a minute')&&qf(r)<=3000; })); return C?{D:C[0],d:C[1]}:null; },
  p=>'that is the turning rate of a treadle wheel '+p.D+' mm across, belted to a pulley '+p.d+' mm across, the belt running at one speed on both: find the pulley’s rate, in turns a minute',
  (p,x)=>qm(x,Q(p.D,p.d)),
  (p,x)=>V_r21eng5(qm(x,Q(p.D,p.d)),'turns a minute',[[qm(x,Q(p.d,p.D)),'the ratio of the diameters is turned upside down'],[qm(x,qm(Q(p.D,p.d),Q(p.D,p.d))),'the diameters are squared as if they were areas'],[qa(x,Q(p.D-p.d)),'the difference of the diameters is added']]));
/* stitch-rate: one stitch a turn of the main shaft, so seam speed is turns times stitch length */
T('21·eng5.seam','21·eng5','turns a minute','metres a minute','the stitch-rate technique',
  q=>{ if(qf(q.v)>3000) return null; const L=pk([[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(4),'4']].filter(([L])=>OK_r21eng5(qm(q.v,qd(L,Q(1000))),'metres a minute'))); return L?{L:L[0],s:L[1]}:null; },
  p=>'that is the turning rate of a sewing machine’s main shaft, one stitch each turn, each stitch '+p.s+' mm long: find the seam it sews, in metres a minute',
  (p,x)=>qm(x,qd(p.L,Q(1000))),
  (p,x)=>V_r21eng5(qm(x,qd(p.L,Q(1000))),'metres a minute',[[qm(x,qd(p.L,Q(100))),'a hundred millimetres are taken to make a metre'],[qd(x,qm(p.L,Q(1000))),'the turns are divided by the stitch length'],[qm(x,qd(p.L,Q(2000))),'two turns are taken for each stitch']]));
/* hands-pace: one twist a flyer turn, t twists a centimetre, so the yarn drawn in is turns ÷ t centimetres a minute */
T('21·eng5.draft','21·eng5','turns a minute','metres a minute','the hands-pace technique',
  q=>{ if(qf(q.v)>3000) return null; const t=pk([2,3,4,5].filter(t=>OK_r21eng5(qd(q.v,Q(100*t)),'metres a minute'))); return t?{t}:null; },
  p=>'that is the turning rate of a spinning wheel’s flyer, which puts one twist in the yarn each turn, and the yarn is to have '+p.t+' twists in every centimetre: find how fast the hands must draft it in, in metres a minute',
  (p,x)=>qd(x,Q(100*p.t)),
  (p,x)=>V_r21eng5(qd(x,Q(100*p.t)),'metres a minute',[[qm(x,Q(p.t,100)),'the twists a centimetre multiply instead of divide'],[qd(x,Q(p.t)),'the centimetres are taken as metres'],[qd(x,Q(10*p.t)),'ten centimetres are taken to make a metre']]));
//@src
S('21·eng5.s_push','21·eng5','newtons','a foot on a treadle',()=>{ const n=pk([150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' stands on the treadle of an old lathe at '+AT()+' and pushes down with '+n+' newtons.'}; });
S('21·eng5.s_wheel','21·eng5','turns a minute','a treadle wheel',()=>{ const n=pk([50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' treadles an old machine at '+AT()+', turning its wheel at '+n+' turns a minute.'}; });
