/* 12·rail How Do Rails Take Heat and Hills? (railways, rung 12). Techniques: free-temperature, stretching, moving-end, two-car,
   weight-balance, passing-loop. Numbers only from the page: steel 210,000 N/mm², α 12 millionths a degree (a main line rail of
   7,700 mm² gives about 19.4 kN a degree; other rail areas are made-up cases); 300 m freed, 15 degrees short, 54 mm, marks every 100 m;
   grip of the track 5 kN a metre, the end moving half of αΔT times the moving length; rise 0.45 m a metre, cars 12 t with 6 t of
   riders, g 9.8, friction 0.015 of both cars, 6 m/s, a drum of 2 m radius; cliff cars 10 t on a rise of 0.5 with friction 0.02;
   the least rise f(D + U) ÷ (D − U); cars on one rope meet halfway. Other masses, friction shares, rises, grips and drums are
   made-up cases.
   Every technique linked. */
//@nl
const W3_r12rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stretching: a mark k hundred metres from the anchor has moved its share of the whole stretch */
nl('12·rail.mark',{cite:'the stretching technique',mk:()=>{ const n=pick([3,4,5]); return {n,k:rint(1,n-1)}; },
  say:(p,x,nm)=>'a rail freed on rollers over '+(p.n*100)+' m from its anchor is stretched by '+nm+' mm in all; give how far a mark '+(p.k*100)+' m from the anchor should have moved, in mm',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,Q(p.k,p.n)); return v.p<=999&&v.q<=12?v:null; },
  w:(x,p)=>W3_r12rail(qm(x,Q(p.k,p.n)),[['the whole stretch is taken at every mark',x],['the distance is measured from the pulling end, not the anchor',qm(x,Q(p.n-p.k,p.n))],['each mark is given one share only',qd(x,Q(p.n))]]),
  ln:(x,p,r)=>qs(x)+' × '+(p.k*100)+' ÷ '+(p.n*100)+' = '+r});
/* weight-balance: the least rise, per 100 m of track, at which an incline runs by itself: 100f × (D + U) ÷ (D − U) */
nl('12·rail.incline',{cite:'the weight-balance technique',mk:()=>({U:pick([2,4,5,10]),c:pick([1,2,3])}),
  say:(p,x,nm)=>'on a self-acting incline, wagons of '+nm+' tonnes go down and pull up '+p.U+' tonnes on one rope, with a friction share of '+p.c+' in 100; give the least rise, in metres for every 100 m of track, at which it runs by itself',
  f:(x,p)=>{ const D=wh(x); if(!D||D<=p.U||D>200) return null; const v=Q(p.c*(D+p.U),D-p.U); return v.p<=999&&v.q<=12?v:null; },
  w:(x,p)=>{ const D=wh(x); return W3_r12rail(Q(p.c*(D+p.U),D-p.U),[['the sum and the difference are swapped',Q(p.c*(D-p.U),D+p.U)],['the wagons going up are left out',Q(p.c)],['friction is counted on the wagons going down only',Q(p.c*D,D-p.U)]]); },
  ln:(x,p,r)=>p.c+' × ('+qs(x)+' + '+p.U+') ÷ ('+qs(x)+' − '+p.U+') = '+r});
/* passing-loop: cars tied to one rope always meet halfway, where the one loop goes */
nl('12·rail.meet',{cite:'the passing-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a hillside line is '+nm+' m long, and its two cars are tied to the two ends of one rope; give how far up the track, in metres, its one passing loop must be',
  f:x=>{ const n=wh(x); return n&&n>=20&&n<=1998?Q(n,2):null; },
  w:x=>{ const n=wh(x); return W3_r12rail(Q(n,2),[['the loop is put at the top, where the cars change ends',Q(n)],['the line is cut in thirds, as if one car ran twice as fast',Q(n,3)],['the loop is put a quarter of the way up',Q(n,4)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('12·rail.counts','12·rail','stretches in mm, wagon tonnes and line lengths',()=>pick([pick([36,45,54,60,72,90]),pick([6,8,12,15,20,30]),pick([100,120,200,250,300,500])]));
//@st
const OK_r12rail=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12rail=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12rail(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r12rail=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* free-temperature: degrees from the free temperature to the force in a rail held at its length, E × A × α × ΔT */
T('12·rail.held','12·rail','degrees','kilonewtons','the free-temperature technique',
  q=>{ const A=pk([5000,7500,2500,10000].filter(A=>qf(q.v)<=200&&OK_r12rail(qm(q.v,Q(63*A,25000)),'kilonewtons'))); return A?{A}:null; },
  p=>'that is how far a welded rail stands from its free temperature; it is steel, 210,000 N/mm² stiff, growing 12 millionths a degree, with an area of '+p.A.toLocaleString('en-US')+' mm² (a made-up rail), and held at its length whatever its length: find the push or pull in it, in kilonewtons',
  (p,x)=>qm(x,Q(63*p.A,25000)),
  (p,x)=>V_r12rail(qm(x,Q(63*p.A,25000)),'kilonewtons',[[Q(63*p.A,25000),'the degrees are left out: the force for one degree is given'],[qm(x,Q(63*p.A,250000)),'the growth figure is read as 1.2 millionths'],[qm(x,Q(63*p.A,2500000)),'the area is taken in square centimetres']]));
/* stretching: the length freed on rollers to the stretch that gives it the free temperature's state, α × L × shortfall */
T('12·rail.stretch','12·rail','metres','millimetres','the stretching technique',
  q=>{ const d=pk([10,15,20,25].filter(d=>qf(q.v)>=50&&qf(q.v)<=1000&&OK_r12rail(qm(q.v,Q(12*d,1000)),'millimetres'))); return d?{d}:null; },
  p=>'that is the length of new rail unclipped and set on rollers, its far end anchored, on a day when it is '+p.d+' degrees below the line’s free temperature; steel grows 12 millionths of its length a degree: find how far the pulling frame must stretch it, in millimetres',
  (p,x)=>qm(x,Q(12*p.d,1000)),
  (p,x)=>V_r12rail(qm(x,Q(12*p.d,1000)),'millimetres',[[qm(x,Q(12,1000)),'the degrees short are left out'],[qm(x,Q(12*p.d,1000000)),'the metres are not turned into millimetres'],[qm(x,Q(6*p.d,1000)),'the stretch is halved, as for a moving end']]));
/* moving-end: the full force in a long rail to the length of its moving end, ÷ the track's grip a metre */
T('12·rail.end','12·rail','kilonewtons','metres','the moving-end technique',
  q=>{ const k=pk([5,4,8,10].filter(k=>qf(q.v)>=20&&qf(q.v)<=2000&&OK_r12rail(qd(q.v,Q(k)),'metres'))); return k?{k}:null; },
  p=>'that is the full push or pull held in a long welded rail; near its end only the sleepers’ grip on the ballast holds it, '+p.k+' kN for each metre of track, and the force builds from nothing at the end: find the length of the moving end, in metres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r12rail(qd(x,Q(p.k)),'metres',[[qm(x,Q(p.k)),'the force is multiplied by the grip'],[qd(x,Q(2*p.k)),'the force is halved, as the movement is'],[qd(x,Q(p.k*10)),'the grip is read a place out']]));
/* moving-end: the moving end's length to how far the rail's end moves, half of α × ΔT × that length */
T('12·rail.slide','12·rail','metres','millimetres','the moving-end technique',
  q=>{ const d=pk([20,23,25,40,42,15].filter(d=>qf(q.v)>=10&&qf(q.v)<=500&&OK_r12rail(qm(q.v,Q(6*d,1000)),'millimetres'))); return d?{d}:null; },
  p=>'that is the length of the moving end of a long welded rail, '+p.d+' degrees from its free temperature; at the end the rail grows its full 12 millionths a degree and at the inner point none, falling evenly between: find how far its end moves, in millimetres',
  (p,x)=>qm(x,Q(6*p.d,1000)),
  (p,x)=>V_r12rail(qm(x,Q(6*p.d,1000)),'millimetres',[[qm(x,Q(12*p.d,1000)),'the half is left out: the whole end is taken to grow fully'],[qm(x,Q(6*p.d,1000000)),'the metres are not turned into millimetres'],[qm(x,Q(3*p.d,1000)),'the half is taken twice']]));
/* two-car: the mass by which the car going up outweighs the one coming down to the pull at the rope, mass × g × rise */
T('12·rail.cars','12·rail','tonnes','kilonewtons','the two-car technique',
  q=>{ const r=pk([[Q(9,20),'0.45'],[Q(1,2),'0.5'],[Q(1,4),'0.25'],[Q(2,5),'0.4'],[Q(1,5),'0.2']].filter(([r])=>qf(q.v)<=200&&OK_r12rail(qm(q.v,qm(Q(49,5),r)),'kilonewtons'))); return r?{r:r[0],s:r[1]}:null; },
  p=>'that is how much heavier the car going up a hillside track is than the car coming down, the two tied to one rope over a drum; the track rises '+p.s+' m for each metre along it and g is 9.8: find the pull the difference puts on the rope, friction aside, in kilonewtons',
  (p,x)=>qm(x,qm(Q(49,5),p.r)),
  (p,x)=>V_r12rail(qm(x,qm(Q(49,5),p.r)),'kilonewtons',[[qm(x,Q(49,5)),'the whole weight is taken, not weight times the rise per metre'],[qm(x,p.r),'the tonnes are taken as kilonewtons, g left out'],[qd(qm(x,Q(49,5)),p.r),'the weight is divided by the rise']]));
/* two-car: the difference of pulls to the pull the drum pays, plus the friction of both cars (an addition: no walk back) */
T('12·rail.rub','12·rail','kilonewtons','kilonewtons','the two-car technique',
  q=>{ const c=pk([[50,Q(1,50),'0.02'],[25,Q(1,50),'0.02'],[40,Q(1,40),'0.025'],[30,Q(3,200),'0.015'],[20,Q(1,40),'0.025']].filter(([M,f])=>OK_r12rail(qa(q.v,qm(Q(M),qm(f,Q(49,5)))),'kilonewtons')&&qf(q.v)<=500)); return c?{M:c[0],f:c[1],s:c[2]}:null; },
  p=>'that is the difference of the pulls of two cars on one rope down a hillside track; the two cars weigh '+p.M+' tonnes together, g is 9.8, and friction takes '+p.s+' of both cars’ weight: find the pull the drum pays, in kilonewtons',
  (p,x)=>qa(x,qm(Q(p.M),qm(p.f,Q(49,5)))),
  (p,x)=>V_r12rail(qa(x,qm(Q(p.M),qm(p.f,Q(49,5)))),'kilonewtons',[[x,'the friction is left out: the counterweight is taken to make the drum pay only the difference'],[qa(x,qn(qm(Q(p.M),qm(p.f,Q(49,5))))),'the friction is taken off, as if it helped'],[qa(x,qm(Q(p.M),qm(p.f,Q(49,10)))),'the friction of one car only is counted']]),{par:1});
/* two-car: the pull at the rope to the drum's turning effect, × the drum's radius */
T('12·rail.drum','12·rail','kilonewtons','kilonewton metres of turning','the two-car technique',
  q=>{ const r=pk([Q(2),Q(3,2),Q(5,2),Q(3)].filter(r=>OK_r12rail(qm(q.v,r),'kilonewton metres of turning'))); return r?{r}:null; },
  p=>'that is the pull a drum must give the rope of a hillside railway; the drum has a radius of '+DS_r12rail(p.r)+' m: find the turning effect its motor must give, in kilonewton metres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r12rail(qm(x,p.r),'kilonewton metres of turning',[[qm(x,qm(Q(2),p.r)),'the drum’s width is used, not its radius'],[qd(x,p.r),'the pull is divided by the radius'],[x,'the radius is left out']]));
/* two-car: the pull at the rope to the drum's power, × the rope speed */
T('12·rail.power','12·rail','kilonewtons','kilowatts','the two-car technique',
  q=>{ const v=pk([6,5,4,8].filter(v=>qf(q.v)<=2000&&OK_r12rail(qm(q.v,Q(v)),'kilowatts'))); return v?{v}:null; },
  p=>'that is the pull at the rope of a hillside railway whose cars move at '+p.v+' metres a second; each second the pull does its force times the distance run: find the power at the drum, in kilowatts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r12rail(qm(x,Q(p.v)),'kilowatts',[[qd(x,Q(p.v)),'the pull is divided by the speed'],[qm(x,Q(2*p.v)),'both cars are charged the pull'],[x,'the pull itself is taken as the power']]));
//@src
S('12·rail.s_cold','12·rail','degrees','a rail laid on a cold morning',()=>{ const n=pk([10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' checks a new rail laid at '+AT()+' on a cold morning: it is '+n+' degrees below the line’s free temperature.'}; });
S('12·rail.s_freed','12·rail','metres','rail freed on rollers',()=>{ const n=pk([100,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+'’s gang unclips new rail and sets it on rollers at '+AT()+': '+n+' metres of it.'}; });
