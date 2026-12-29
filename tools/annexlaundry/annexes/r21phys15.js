/* 21·phys15 How Do You Weigh a Star You Cannot Visit? (astronomy and space, rung 21). Techniques: tracking, turning-listener, fly-by,
   pair-swing, size-and-mass, crossing-miss, spin-width, line-picture, galaxy-turn. Numbers only from the page: a returned tone of
   8.4 billion waves a second (wavelength 1/28 m) shifted 168,000 gives 3000 m/s, dD/dt = shift × λ/2; a beacon at 150 million waves a
   second (λ = 2 m) heard from a turning arm swings by the arm's speed over λ; a fly-by kink 2GM/(bv), GM = 3.0 × 10⁹ m³ a second²,
   b = 500 km, 6 km/s giving 2 m/s; swings of 60 and 90 km/s share the total mass in their inverse ratio; a 1% dip gives a planet a
   tenth of the star's radius; misses swinging with period P₁P₂/(P₂ − 2P₁), 10.0 and 20.5 days giving 410; a line near 500 nm spread
   by v sin i/c, c = 3.0 × 10⁵ km/s; a swing A cos(φ − φ₀) splits as u = A cos φ₀, w = A sin φ₀; near stars swing as A d sin 2l.
   Other tones (2.1 GHz, 100 and 300 MHz), angles with cosine 3/5 or 4/5 and dips of 4% and 0.25% are cases.
   No link: the pair's total mass P(K₁ + K₂)³/(2πG) and the spin radius PV/(2π) carry π; the size-and-mass density needs the ball's
   volume with π. */
//@nl
const W3_r21phys15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys15=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999, ps_r21phys15=x=>!!x&&x.p>0&&x.q>=1;
/* galaxy-turn: the local turning rate is A − B */
nl('21·phys15.omega',{cite:'the galaxy-turn technique',mk:()=>pick([{b:10},{b:11},{b:12}]),
  say:(p,x,nm)=>'near stars’ speeds give A = '+nm+' and B = −'+p.b+', both in km a second a kiloparsec; give the galaxy’s turning rate where the Sun is, A − B, in the same units',
  f:(x,p)=>{ if(!ps_r21phys15(x)||x.p>60*x.q) return null; const r=qa(x,Q(p.b)); return ok_r21phys15(r)?r:null; },
  w:(x,p)=>W3_r21phys15(qa(x,Q(p.b)),[['B’s sign is lost, so A + B is taken',qsub(x,Q(p.b))],['A alone is taken as the turning rate',x],['the two are taken as halves to be added and doubled',qm(Q(2),qsub(x,Q(p.b)))]]),
  ln:(x,p,r)=>'Ω₀ = A − B = '+qs(x)+' − (−'+p.b+') = '+r});
/* crossing-miss: the inner planet's period to the swing of its misses, P₁P₂/(P₂ − 2P₁), the outer period just over twice */
nl('21·phys15.miss',{cite:'the crossing-miss technique',mk:()=>pick([{d:Q(1,2)},{d:Q(1)},{d:Q(2)}]),
  say:(p,x,nm)=>'a planet crosses its star every '+nm+' days, and a second planet’s period is '+qs(p.d)+' day'+(qe(p.d,Q(1))?'':'s')+' longer than twice that; their line-ups drift round at 2/P₂ − 1/P₁ a day, which sets the swing of the crossing misses: give that swing’s period in days',
  f:(x,p)=>{ if(!ps_r21phys15(x)||x.q>2) return null; const r=qd(qm(x,qa(qm(x,Q(2)),p.d)),p.d); return ok_r21phys15(r)?r:null; },
  w:(x,p)=>W3_r21phys15(qd(qm(x,qa(qm(x,Q(2)),p.d)),p.d),[['the outer period is taken as exactly twice the inner on top of the line',qd(qm(Q(2),qm(x,x)),p.d)],['the product is not divided by the gap',qm(x,qa(qm(x,Q(2)),p.d))],['the line-ups are taken at 1/P₁ − 1/P₂, the plain meeting rate',qd(qm(x,qa(qm(x,Q(2)),p.d)),qa(x,p.d))],['the inner period is left off the top',qd(qa(qm(x,Q(2)),p.d),p.d)]]),
  ln:(x,p,r)=>'P₂ = 2 × '+qs(x)+' + '+qs(p.d)+'; swing = P₁P₂/(P₂ − 2P₁) = '+qs(x)+' × '+qs(qa(qm(x,Q(2)),p.d))+' ÷ '+qs(p.d)+' = '+r});
sd('21·phys15.counts','21·phys15','rates and periods',()=>pick([pick([10,12,14,15,16,18,20]),pick([2,3,4,5,6,10])]));
//@st
const OK_r21phys15=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys15=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r21phys15(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys15=a=>a.p/a.q, isq_r21phys15=n=>{ if(!Number.isInteger(n)||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const rt_r21phys15=v=>{ if(!v||!(v.p>=0)) return null; const a=isq_r21phys15(v.p), b=isq_r21phys15(v.q); return a!=null&&b!=null?Q(a,b):null; };
/* every station checks its answer shows cleanly and that three distinct slips survive */
const T_r21phys15=(id,i,o,cite,mk,say,f,w,ex)=>T(id,'21·phys15',i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r21phys15(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r21phys15(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* tracking: the shift of a returned tone to the speed along the line, dD/dt = shift × λ/2, λ = c/f */
T_r21phys15('21·phys15.track','hertz','metres a second','the tracking technique',
  q=>{ const c=pk([[28,'8.4 billion'],[7,'2.1 billion']].filter(([n])=>OK_r21phys15(qd(q.v,Q(2*n)),'metres a second')&&F_r21phys15(q.v)>=100)); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is how far a returned radio tone comes home below the '+p.s+' waves a second it was sent at, so its wavelength is light’s speed over that, 1/'+p.n+' m; the tone is shifted going out and coming back, so the speed along the line is the shift times the wavelength over 2: find it in metres a second',
  (p,x)=>qd(x,Q(2*p.n)),
  (p,x)=>V_r21phys15(qd(x,Q(2*p.n)),'metres a second',[[qd(x,Q(p.n)),'the shift is not halved for the path out and back'],[qd(x,Q(p.n/2)),'the shift times the wavelength is doubled, not halved'],[qd(x,Q(4*p.n)),'the shift is halved twice']]));
/* turning-listener: the arm's speed to the swing of the heard tone, speed over wavelength */
T_r21phys15('21·phys15.swing','metres a second','hertz','the turning-listener technique',
  q=>{ const c=pk([[Q(2),'150 million'],[Q(3),'100 million'],[Q(1),'300 million']].filter(([l])=>OK_r21phys15(qd(q.v,l),'hertz')&&F_r21phys15(q.v)<=200)); return c?{l:c[0],s:c[1]}:null; },
  p=>'that is the speed of a small antenna carried round on a turning arm; a beacon sends a steady tone of '+p.s+' waves a second, wavelength '+qs(p.l)+' m, and the heard tone swings each turn by the antenna’s speed over the wavelength, one way only: find the swing in hertz',
  (p,x)=>qd(x,p.l),
  (p,x)=>V_r21phys15(qd(x,p.l),'hertz',[[qd(qm(x,Q(2)),p.l),'the out-and-back rule of a returned tone is used'],[qm(x,p.l),'the speed is multiplied by the wavelength'],[qd(x,qm(p.l,Q(2))),'the shift is halved as if out and back']]));
/* fly-by: the pass speed to the sideways kink, 2GM/(bv), GM = 3.0 × 10⁹ m³ a second², b = 500 km */
T_r21phys15('21·phys15.flyby','kilometres a second','metres a second','the fly-by technique',
  (q,c)=>OK_r21phys15(qd(Q(12),q.v),'metres a second')&&F_r21phys15(q.v)>=2&&F_r21phys15(q.v)<=24?{}:null,
  ()=>'that is the speed of a craft passing a small moon fast, its straight path missing the centre by 500 km; the moon’s GM is 3.0 × 10⁹ cubic metres a second squared, and the sideways kink is 2GM/(bv): find the kink in metres a second',
  (p,x)=>qd(Q(12),x),
  (p,x)=>V_r21phys15(qd(Q(12),x),'metres a second',[[qd(Q(6),x),'the 2 is left out'],[qd(Q(12),qm(x,x)),'the speed is squared'],[qm(Q(12),x),'the speed is multiplied, not divided']]));
/* pair-swing: the pair's total mass to the heavier star's, shared in the inverse ratio of the swings */
T_r21phys15('21·phys15.pair','suns','suns','the pair-swing technique',
  q=>{ const c=pk([[60,90],[30,90],[40,60],[50,150]].filter(([a,b])=>OK_r21phys15(qm(q.v,Q(b,a+b)),'suns'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the total mass of a double star, edge on, whose two stars swing by '+p.a+' and '+p.b+' km a second; the swings are in the inverse ratio of the masses: find the mass of the star with the smaller swing, in Suns',
  (p,x)=>qm(x,Q(p.b,p.a+p.b)),
  (p,x)=>V_r21phys15(qm(x,Q(p.b,p.a+p.b)),'suns',[[qm(x,Q(p.a,p.a+p.b)),'the masses are taken in the ratio of the swings, not the inverse'],[qd(x,Q(2)),'the mass is split evenly'],[qm(x,Q(p.b,p.a)),'the ratio of the swings is taken as a share of the total']]));
/* size-and-mass: the star's radius to a crossing planet's, the root of the dip */
T_r21phys15('21·phys15.dip','kilometres','kilometres','the size-and-mass technique',
  q=>{ const c=pk([['1%',Q(1,10),Q(1,100)],['4%',Q(1,5),Q(1,25)],['0.25%',Q(1,20),Q(1,400)]].filter(([d,k])=>OK_r21phys15(qm(q.v,k),'kilometres'))); return c?{d:c[0],k:c[1],k2:c[2]}:null; },
  p=>'that is the radius of a star a planet crosses, dimming it by '+p.d+'; the dip is the planet’s disc over the star’s, the square of their radii’s ratio: find the planet’s radius in kilometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21phys15(qm(x,p.k),'kilometres',[[qm(x,p.k2),'the root is left off the dip'],[qm(x,qm(p.k,Q(2))),'the planet’s width is given for its radius'],[qd(x,p.k),'the ratio is turned over']]));
/* spin-width: a line's spread to each side to the equator speed v sin i, c Δλ/λ */
T_r21phys15('21·phys15.spin','nanometres','kilometres a second','the spin-width technique',
  q=>{ const c=pk([[500,600],[600,500],[750,400],[300,1000]].filter(([l,k])=>OK_r21phys15(qm(q.v,Q(k)),'kilometres a second')&&F_r21phys15(q.v)<=2)); return c?{l:c[0],k:c[1]}:null; },
  p=>'that is how far a spinning star’s dark line near '+p.l+' nm is spread to each side of its centre; the spread over the wavelength is v sin i over light’s speed, 3.0 × 10⁵ km a second: find v sin i in kilometres a second',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21phys15(qm(x,Q(p.k)),'kilometres a second',[[qm(x,Q(p.k/2)),'the spread to each side is halved as if it were the whole width'],[qm(x,Q(2*p.k)),'the spread is doubled, both sides counted'],[qm(x,Q(p.k,1000)),'light’s speed is taken as 3.0 × 10⁵ metres a second, not kilometres']]));
/* line-picture: a blob's swing in speed to its speed part u = A cos φ₀ */
T_r21phys15('21·phys15.blob','kilometres a second','kilometres a second','the line-picture technique',
  q=>{ const c=pk([[Q(3,5),Q(4,5),'4/3'],[Q(4,5),Q(3,5),'3/4'],[Q(5,13),Q(12,13),'12/5']].filter(([c])=>OK_r21phys15(qm(q.v,c),'kilometres a second'))); return c?{c:c[0],s:c[1],t:c[2]}:null; },
  p=>'that is the size of the wave a bright blob of gas traces down a pair’s stacked line shapes, its speed along the line A cos(φ − φ₀) with tan φ₀ = '+p.t+'; its place on the speed map is u = A cos φ₀, w = A sin φ₀: find u in kilometres a second',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r21phys15(qm(x,p.c),'kilometres a second',[[qm(x,p.s),'the sine is used for u'],[x,'the whole swing is taken as u'],[qm(x,qd(p.s,p.c)),'the tangent is used for u']]));
/* galaxy-turn: the swing of near stars' speeds to Oort's A, the swing over the distance */
T_r21phys15('21·phys15.oort','kilometres a second','kilometres a second a kiloparsec','the galaxy-turn technique',
  q=>{ const c=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(1,4),'0.25'],[Q(2),'2']].filter(([d])=>OK_r21phys15(qd(q.v,d),'kilometres a second a kiloparsec')&&F_r21phys15(qd(q.v,d))<=100)); return c?{d:c[0],s:c[1]}:null; },
  p=>'that is the swing of near stars’ speeds along the line, all '+p.s+' kiloparsec away, against their direction round the galaxy, largest at 45°; the speeds go as A d sin 2l: find A in kilometres a second a kiloparsec',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r21phys15(qd(x,p.d),'kilometres a second a kiloparsec',[[qm(x,p.d),'the swing is multiplied by the distance'],[qd(x,qm(p.d,Q(2))),'sin 2l is taken as 2 at 45°'],[x,'the distance is left out'],[qd(qm(x,Q(2)),p.d),'the swing is doubled, peak to trough taken for its height']]));
SING['kilometres a second a kiloparsec']='kilometre a second a kiloparsec';
//@src
S('21·phys15.s_line','21·phys15','nanometres','a spinning star’s wide line',()=>{ const n=pk([1,2,3,5]), w=pk(WHO); return {v:Q(n,10),story:w+' measures a dark line of a spinning star near 500 nm from '+AT()+': it is spread 0.'+n+' nanometres to each side of its centre.'}; });
S('21·phys15.s_tone','21·phys15','hertz','a returned radio tone',()=>{ const n=pk([56,84,112,168]), w=pk(WHO); return {v:Q(n*1000),story:w+'’s ground station at '+AT()+' hears a tone sent at 8.4 billion waves a second come back '+n+' thousand hertz lower.'}; });
S('21·phys15.s_pair','21·phys15','suns','a double star',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' reads in a catalogue at '+AT()+' that a double star seen edge on holds '+n+' Suns in all.'}; });
S('21·phys15.s_cross','21·phys15','days','a crossing planet',()=>{ const n=pk([3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' times a planet crossing its star from '+AT()+': it crosses every '+n+' days.'}; });
