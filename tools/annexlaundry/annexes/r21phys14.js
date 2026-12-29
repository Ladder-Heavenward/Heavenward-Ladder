/* 21·phys14 How Do You Get From One Orbit to Another? (astronomy and space, rung 21). Techniques: wing-ceiling, place-on-ellipse,
   deep-push, reach, lock, stream-tower, beam-sail. Numbers only from the page: the speed a wing needs goes as one over the root of the
   density, which halves every H (about 5.5 km), so the ceiling is 2H log₂(v_o/v₀); a push Δv at speed v adds vΔv + ½Δv², and the
   leftover speed far away is √((v + Δv)² − v²); the reach a(m/M)^{2/5}; a lock at a = a_large (p/q)^{2/3}; a stream turned round at the
   top at v_t holds up 2ṁv_t (100 t top, 950 kN, at 1000 m/s: 475 kg a second); a mirror sail is pushed with 2P/c, c = 3 × 10⁸ m/s.
   Speed ratios that are powers of two, mass ratios that are fifth powers, period ratios that are cubes, and escape and push speeds in
   whole-number right triangles are cases chosen so the logs and roots come out exact.
   No link: place-on-ellipse needs M = E − e sin E solved by tangent steps, with π in M, never exact; the sail's spot width 2.44λL/D
   carries a given factor that gives no clean card. */
//@nl
const W3_r21phys14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys14=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999, ps_r21phys14=x=>!!x&&x.p>0&&x.q>=1;
/* wing-ceiling: each H of climb halves the density, so the speed a wing needs grows by √2; after 2H it doubles */
nl('21·phys14.thin',{cite:'the wing-ceiling technique',mk:()=>pick([{j:1,f:Q(2)},{j:2,f:Q(4)},{j:3,f:Q(8)}]),
  say:(p,x,nm)=>'a wing needs '+nm+' metres a second to hold its weight at sea level, and the air’s density halves with each 5.5 km of height; give the speed it needs '+(11*p.j)+' km up, in metres a second',
  f:(x,p)=>{ if(!ps_r21phys14(x)||qlt(x,Q(5))) return null; const r=qm(x,p.f); return ok_r21phys14(r)?r:null; },
  w:(x,p)=>W3_r21phys14(qm(x,p.f),[['the speed is taken to grow as one over the density, not its root',qm(x,qm(p.f,p.f))],['the speed is taken to fall as the air thins',qd(x,p.f)],['the halvings are counted as doublings of the speed',qm(x,Q(Math.pow(2,2*p.j-1)))]]),
  ln:(x,p,r)=>(11*p.j)+' km is '+(2*p.j)+' halvings, density × 1/'+Math.pow(2,2*p.j)+', speed × '+qs(p.f)+': '+qs(x)+' × '+qs(p.f)+' = '+r});
/* deep-push: the energy a push Δv adds at speed v, vΔv + ½Δv², in megajoules a kilogram with speeds in km/s */
nl('21·phys14.gain',{cite:'the deep-push technique',mk:()=>pick([{d:Q(1)},{d:Q(2)},{d:Q(1,2)}]),
  say:(p,x,nm)=>'a craft moving at '+nm+' kilometres a second is given a push of '+qs(p.d)+' km/s along its path; give the energy the push adds, in megajoules for each kilogram',
  f:(x,p)=>{ if(!ps_r21phys14(x)) return null; const r=qa(qm(x,p.d),qm(qm(p.d,p.d),Q(1,2))); return ok_r21phys14(r)?r:null; },
  w:(x,p)=>W3_r21phys14(qa(qm(x,p.d),qm(qm(p.d,p.d),Q(1,2))),[['the push is taken to add the same anywhere, ½Δv²',qm(qm(p.d,p.d),Q(1,2))],['the ½Δv² is left off',qm(x,p.d)],['the half is put on vΔv too',qm(qa(qm(x,p.d),qm(p.d,p.d)),Q(1,2))]]),
  ln:(x,p,r)=>'vΔv + ½Δv² = '+qs(x)+' × '+qs(p.d)+' + ½ × '+qs(p.d)+'² = '+r});
/* lock: a large planet's half-long-axis to where a small body's year is p/q of its year, a (p/q)^{2/3}; period ratios that are cubes */
nl('21·phys14.lock',{cite:'the lock technique',mk:()=>pick([{r:Q(1,8),c:Q(1,2),rs:'1/8'},{r:Q(8),c:Q(2),rs:'8 times'},{r:Q(1,27),c:Q(1,3),rs:'1/27'},{r:Q(27,8),c:Q(3,2),rs:'27/8 of'}]),
  say:(p,x,nm)=>'a large planet goes round the sun at '+nm+' astronomical units; a small body whose year is '+p.rs+' the planet’s sits where a goes as T^{2/3}: give its half-long-axis in astronomical units',
  f:(x,p)=>{ if(!ps_r21phys14(x)) return null; const r=qm(x,qm(p.c,p.c)); return ok_r21phys14(r)?r:null; },
  w:(x,p)=>W3_r21phys14(qm(x,qm(p.c,p.c)),[['the period ratio is used for the distance ratio',qm(x,p.r)],['the power 2/3 is doubled to 4/3',qm(x,qm(p.r,p.c))],['the square is left off the cube root',qm(x,p.c)]]),
  ln:(x,p,r)=>'a = '+qs(x)+' × ('+qs(p.r)+')^{2/3} = '+qs(x)+' × '+qs(qm(p.c,p.c))+' = '+r});
sd('21·phys14.counts','21·phys14','speeds and distances',()=>pick([pick([11,12,20,30,50]),pick([3,4,5,8]),pick([4,8,9,16,27])]));
//@st
const OK_r21phys14=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys14=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r21phys14(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys14=a=>a.p/a.q, isq_r21phys14=n=>{ if(!Number.isInteger(n)||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const rt_r21phys14=v=>{ if(!v||!(v.p>=0)) return null; const a=isq_r21phys14(v.p), b=isq_r21phys14(v.q); return a!=null&&b!=null?Q(a,b):null; };
/* every station checks its answer shows cleanly and that three distinct slips survive */
const T_r21phys14=(id,i,o,cite,mk,say,f,w,ex)=>T(id,'21·phys14',i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r21phys14(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r21phys14(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
const qsub_r21phys14=(a,b)=>qa(a,qn(b));
/* wing-ceiling: the halving height to the wing's ceiling, 2H log₂(v_o/v₀) */
T_r21phys14('21·phys14.ceil','kilometres','kilometres','the wing-ceiling technique',
  q=>{ const c=pk([[8,256],[9,512],[10,1024]].filter(([L])=>OK_r21phys14(qm(q.v,Q(2*L)),'kilometres')&&F_r21phys14(q.v)<=8)); return c?{L:c[0],r:c[1]}:null; },
  p=>'that is the height over which the air’s density halves; a light wing needs, at sea level, 1/'+p.r+' of orbit speed to hold itself up, and the speed it needs grows as one over the root of the density: find the height, 2H log₂(v_o/v₀), at which it would need orbit speed, in kilometres',
  (p,x)=>qm(x,Q(2*p.L)),
  (p,x)=>V_r21phys14(qm(x,Q(2*p.L)),'kilometres',[[qm(x,Q(p.L)),'the root is forgotten, so each halving is taken to double the speed'],[qm(x,Q(4*p.L)),'the speed is taken to grow as one over the density squared'],[qm(x,Q(2*(p.L-1))),'the halvings are counted from 2, one too few']]));
/* deep-push: arriving at escape speed v, a push Δv at the lowest point leaves √((v + Δv)² − v²) far away */
T_r21phys14('21·phys14.deep','kilometres a second','kilometres a second','the deep-push technique',
  (q,c)=>{ if(q.v.q!==1) return null; const v=q.v.p, d=pk([1,2,8,9].filter(d=>isq_r21phys14((v+d)*(v+d)-v*v)!=null)); return d?{d,r:Q(isq_r21phys14((v+d)*(v+d)-v*v))}:null; },
  p=>'that is the escape speed at a planet’s surface, the speed a probe falling in from far away has at its lowest pass; there it fires a push of '+p.d+' km/s, which adds vΔv + ½Δv² of energy for each kilogram: find the speed it keeps far away, √((v + Δv)² − v²), in kilometres a second',
  (p,x)=>p.r,
  (p,x)=>V_r21phys14(p.r,'kilometres a second',[[Q(p.d),'the push is taken to be worth the same as one fired far away'],[qa(x,Q(p.d)),'the escape speed is not taken off'],[qsub_r21phys14(qm(qa(x,Q(p.d)),qa(x,Q(p.d))),qm(x,x)),'the root is left off']]));
/* reach: the distance from the larger body to the reach, a (m/M)^{2/5} */
T_r21phys14('21·phys14.reach','kilometres','kilometres','the reach technique',
  q=>{ const c=pk([[32,Q(1,4),Q(1,2),Q(1,16)],[243,Q(1,9),Q(1,3),Q(1,81)],[1024,Q(1,16),Q(1,4),Q(1,256)],[3125,Q(1,25),Q(1,5),Q(1,625)]].filter(([n,k])=>OK_r21phys14(qm(q.v,k),'kilometres'))); return c?{n:c[0],k:c[1],k5:c[2],k4:c[3]}:null; },
  p=>'that is how far a body goes round a larger one '+p.n.toLocaleString('en-US')+' times its mass; its own pull counts alone within its reach, a (m/M)^{2/5}, where the two one-body pictures are spoiled by equal shares: find the reach in kilometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21phys14(qm(x,p.k),'kilometres',[[qm(x,p.k5),'the square is left off, the fifth root alone taken'],[qm(x,p.k4),'the power is doubled, (m/M)^{4/5}'],[qd(x,Q(p.n)),'the mass ratio is used with no power at all']]));
/* lock: the period-and-size law it rests on, for a body round the sun, T = a^{3/2} years with a in astronomical units */
T_r21phys14('21·phys14.year','astronomical units','years','the lock technique',
  (q,c)=>{ const r=rt_r21phys14(q.v); if(!r) return null; const t=qm(r,q.v); return F_r21phys14(q.v)<=36?{t}:null; },
  ()=>'that is the half-long-axis of a body’s orbit round the sun; by the period-and-size law T² goes as a³, and the earth, at 1 astronomical unit, takes 1 year: find the body’s year in years',
  (p,x)=>p.t,
  (p,x)=>V_r21phys14(p.t,'years',[[qm(x,x),'the law is read as T going as a²'],[qm(x,qm(x,x)),'the root is left off a³'],[x,'the year is taken to grow as the distance'],[rt_r21phys14(x),'the cube is left off, T taken as √a']]));
/* stream-tower: the top's weight to the stream it needs, ṁ = F/(2v_t) */
T_r21phys14('21·phys14.stream','kilonewtons','kilograms a second','the stream-tower technique',
  q=>{ const v=pk([250,500,1000,2000].filter(v=>OK_r21phys14(qm(q.v,Q(1000,2*v)),'kilograms a second'))); return v?{v}:null; },
  p=>'that is the weight of the top station of a tower held up by a stream of pellets, each turned round at the top from '+p.v.toLocaleString('en-US')+' m/s up to '+p.v.toLocaleString('en-US')+' m/s down, so the stream pushes up with 2ṁv_t: find the stream ṁ in kilograms a second',
  (p,x)=>qm(x,Q(1000,2*p.v)),
  (p,x)=>V_r21phys14(qm(x,Q(1000,2*p.v)),'kilograms a second',[[qm(x,Q(1000,p.v)),'each pellet is taken to stop at the top, not to turn round'],[qm(x,Q(1,2*p.v)),'the kilonewtons are not turned into newtons'],[qm(x,Q(2000,p.v)),'the 2 is put on top']]));
SING['kilograms a second']='kilogram a second';
/* beam-sail: a laser's power to the push on a mirror sail, 2P/c */
T_r21phys14('21·phys14.sail','watts','newtons','the beam-sail technique',
  q=>OK_r21phys14(qd(q.v,Q(150000000)),'newtons')?{}:null,
  ()=>'that is the power of a laser beam falling wholly on a light sail that reflects it straight back; the push is twice the power over the speed of light, 3 × 10⁸ m/s: find the push in newtons',
  (p,x)=>qd(x,Q(150000000)),
  (p,x)=>V_r21phys14(qd(x,Q(150000000)),'newtons',[[qd(x,Q(300000000)),'the sail is taken to soak the light up, P/c'],[qd(x,Q(75000000)),'the push is counted four times, coming and going twice'],[qd(x,Q(1500000000)),'the speed of light is taken as 3 × 10⁹']]));
//@src
S('21·phys14.s_orbit','21·phys14','astronomical units','a planet’s orbit',()=>{ const n=pk([1,2,4,8,9,16]), w=pk(WHO); return {v:Q(n),story:w+' reads from a table at '+AT()+' that a planet’s orbit has a half-long-axis of '+n+' astronomical unit'+(n===1?'':'s')+'.'}; });
S('21·phys14.s_esc','21·phys14','kilometres a second','a planet’s escape speed',()=>{ const n=pk([4,12,24,3,5,8]), w=pk(WHO); return {v:Q(n),story:w+' looks up a small world’s escape speed at its surface at '+AT()+': '+n+' kilometres a second.'}; });
S('21·phys14.s_beam','21·phys14','watts','a laser for a sail',()=>{ const n=pk([3,6,15,30,60,150]), w=pk(WHO); return {v:Q(n*1000000000),story:w+' plans a laser bank for a light sail at '+AT()+': '+n+' gigawatts.'}; });
