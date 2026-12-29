/* 21·nav13 How Do You Lay a Curve on the Ground? (navigation, rung 21). Techniques: middle-offset, offset-string, round-peg,
   tilt-shortfall, crest-sight, canal, raised-girth, ring. Numbers only from the page: (c/2)² = s(2R − s), R = c²/(8s) + s/2 (20 m chord,
   0.40 m offset: 125.2 m); readings 100 mm, a shift e raises its own reading by e and its neighbours' falls by e/2; pegs at round twenties
   (bend from 1125.81 to 1335.25: ten pegs), turn off the straight = arc ÷ 2R; rise = 1500 v²/(gR), so it goes as v² (61 mm at 20 m/s,
   245 at 40), laid at 100 mm, shortfall 145; stopping distance vt + v²/(2a) (25 m/s, 2.5 s, 3.4 m/s²); crest L ≥ A S² ÷ 2(√h₁ + √h₂)²
   (A = 0.06); a ring on the 3-4-5 triangle: half circle 6, shoulders 3, top 8 = 5 + 3. Speeds, braking rates, chords, radii and the
   eye and object heights in the crest link (1 m and 0.25 m, so the roots are exact) are cases.
   No link: the canal's c²/(8R) on the earth's 6,371 km and the raised girth's L ÷ 2π are never exact; the ring's arc lengths need π and
   arctan 4/3. */
//@nl
const W3_r21nav13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* offset-string: one mark pushed out by e lowers each neighbour's reading by e/2 */
nl('21·nav13.shift',{cite:'the offset-string technique',mk:()=>({r:pick([60,80,100,120])}),
  say:(p,x,nm)=>'along a true curve every middle offset of equal cords reads '+p.r+' mm; one mark is pushed out by '+nm+' mm; give the reading at a neighbouring mark, in mm',
  f:(x,p)=>x&&x.p>0&&x.q>=1&&x.p<x.q*p.r?qa(Q(p.r),qn(qm(x,Q(1,2)))):null,
  w:(x,p)=>W3_r21nav13(qa(Q(p.r),qn(qm(x,Q(1,2)))),[['the neighbour is taken to fall by the whole shift',qa(Q(p.r),qn(x))],['the pushed mark’s own reading is given',qa(Q(p.r),x)],['the neighbour is taken to rise, not fall',qa(Q(p.r),qm(x,Q(1,2)))],['the true reading is taken as unchanged',Q(p.r)]]),
  ln:(x,p,r)=>'neighbour = '+p.r+' − '+qs(x)+'/2 = '+r});
/* round-peg: pegs at every round twenty on a bend that starts b past one */
nl('21·nav13.pegs',{cite:'the round-peg technique',mk:()=>({b:pick([2,5,6,8,12,15,18])}),
  say:(p,x,nm)=>'a circular bend '+nm+' m long begins '+p.b+' m past a round twenty of running distance, and a peg stands at every round twenty; give how many pegs stand on the bend',
  f:(x,p)=>{ const L=wh(x); return L&&L>=20&&L<=900&&(L+p.b)%20!==0?Q(Math.floor((L+p.b)/20)):null; },
  w:(x,p)=>{ const L=x.p, r=Math.floor((L+p.b)/20); return W3_r21nav13(Q(r),[['the short first chord is ignored, so the length is cut into twenties from the start',Math.floor(L/20)],['a peg is counted at the bend’s start as well',r+1],['the length is rounded up to the next twenty',Math.ceil(L/20)],['one peg too few: the last short chord is taken to swallow a peg',r-1]]); },
  ln:(x,p,r)=>'pegs = whole twenties in '+p.b+' + '+qs(x)+' = '+r});
/* tilt-shortfall: the balancing rise goes as the speed squared */
nl('21·nav13.rise',{cite:'the tilt-shortfall technique',mk:()=>pick([{k:Q(2),ks:'twice'},{k:Q(1,2),ks:'half'},{k:Q(3,2),ks:'one and a half times'},{k:Q(3),ks:'three times'}]),
  say:(p,x,nm)=>'the rise of the outer rail that balances one train on a curve is '+nm+' mm, the rail spacing times v²/(gR); give the balancing rise, in mm, for a train '+p.ks+' as fast on the same curve',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W3_r21nav13(qm(x,qm(p.k,p.k)),[['the rise is taken to go as the speed',qm(x,p.k)],['the square is divided by, not multiplied',qd(x,qm(p.k,p.k))],['the speed is cubed',qm(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>'rise goes as v²: '+qs(x)+' × '+qs(p.k)+'² = '+r});
/* ring: on a 3-4-5 triangle with short side a, shoulders of radius a and a flat top of the longest side plus a shoulder */
nl('21·nav13.ring',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a flattened ring of stones is pegged on a right triangle with sides in the ratio 3, 4, 5, its short side '+nm+' m: the half circle has twice that radius, each shoulder that radius less the short side, and the flat top the longest side plus a shoulder’s radius; give the top’s radius, in metres',
  f:x=>{ const a=wh(x); return a&&a>=1&&a<=120?qm(x,Q(8,3)):null; },
  w:x=>W3_r21nav13(qm(x,Q(8,3)),[['the shoulder’s radius is left off the longest side',qm(x,Q(5,3))],['the half circle’s radius is given',qm(x,Q(2))],['the middle side is used for the longest',qm(x,Q(7,3))],['the short side is added to the longest instead of the shoulder’s radius, counted twice',qm(x,Q(11,3))]]),
  ln:(x,p,r)=>'top = longest side + shoulder = '+qs(x)+' · 5/3 + '+qs(x)+' = '+r});
sd('21·nav13.counts','21·nav13','bend lengths, shifts, rises and triangle sides',()=>pick([pick([150,180,209,240,300]),pick([2,4,6,8,10]),pick([61,100,138,245]),pick([3,6,9,12])]));
//@st
const OK_r21nav13=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav13=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav13(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav13=a=>a.p/a.q, D_r21nav13=(a,b)=>qa(a,qn(b));
/* middle-offset: millimetres of middle offset on a chord c to metres of radius, c²/(8s) + s/2 */
T('21·nav13.radius','21·nav13','millimetres','metres','the middle-offset technique',
  (q,c)=>{ const s=qd(q.v,Q(1000)); if(F_r21nav13(q.v)<10||F_r21nav13(q.v)>2000) return null; const C=pk([10,12,16,20,24,30,40,50,60,80,100].filter(c=>F_r21nav13(s)<c/5&&OK_r21nav13(qa(qd(Q(c*c),qm(Q(8),s)),qd(s,Q(2))),'metres'))); return C?{c:C,s}:null; },
  p=>'that is the middle offset of a chord '+p.c+' m long stretched between two points on a curved kerb, how far the arc stands off the chord at its middle; half the chord squared is the offset times twice the radius less the offset, so the radius is the chord squared over eight times the offset, plus half the offset: find the radius in metres',
  (p,x)=>qa(qd(Q(p.c*p.c),qm(Q(8),p.s)),qd(p.s,Q(2))),
  (p,x)=>V_r21nav13(qa(qd(Q(p.c*p.c),qm(Q(8),p.s)),qd(p.s,Q(2))),'metres',[[qd(Q(p.c*p.c),qm(Q(8),p.s)),'the half offset is left off, as if c²/(8s) were exact'],[qa(qd(Q(p.c*p.c),qm(Q(2),p.s)),qd(p.s,Q(2))),'the whole chord is squared where half of it belongs'],[D_r21nav13(qd(Q(p.c*p.c),qm(Q(8),p.s)),qd(p.s,Q(2))),'the half offset is taken away instead of added'],[qa(qd(Q(p.c*p.c),qm(Q(4),p.s)),qd(p.s,Q(2))),'half the chord is squared but the offset is not doubled']]));
/* round-peg: metres of arc to radians turned off the straight, arc ÷ 2R */
T('21·nav13.turn','21·nav13','metres','radians','the round-peg technique',
  q=>{ if(F_r21nav13(q.v)<1||F_r21nav13(q.v)>600) return null; const R=pk([20,25,30,40,50,60,75,80,90,100,120,150,200,250,300,400,500,600].filter(R=>F_r21nav13(q.v)<=R&&OK_r21nav13(qd(q.v,Q(2*R)),'radians'))); return R?{R}:null; },
  p=>'that is the arc of a circular bend of radius '+p.R+' m from its start to a peg at a round running distance; the peg is set by its turn off the straight at the bend’s start, the arc over twice the radius: find that turn in radians',
  (p,x)=>qd(x,Q(2*p.R)),
  (p,x)=>V_r21nav13(qd(x,Q(2*p.R)),'radians',[[qd(x,Q(p.R)),'the whole angle at the centre is used, not half'],[qd(x,Q(4*p.R)),'the angle is halved twice'],[qd(Q(2*p.R),x),'the arc and twice the radius are swapped'],[qd(qm(x,Q(2)),Q(p.R)),'the arc over the radius is doubled, not halved']]));
/* tilt-shortfall: millimetres of rise called for to millimetres of shortfall, less the rise laid */
T('21·nav13.short','21·nav13','millimetres','millimetres','the tilt-shortfall technique',
  (q,c)=>{ if(F_r21nav13(q.v)>600) return null; const L=pk([50,75,100,125,150].filter(L=>F_r21nav13(q.v)>L+5&&OK_r21nav13(D_r21nav13(q.v,Q(L)),'millimetres'))); return L?{L}:null; },
  p=>'that is the rise of the outer rail that would balance a fast train on a railway curve; the track is laid with its outer rail only '+p.L+' mm up, a middle rise for slow and fast trains, and the fast train’s shortfall is the rise its speed calls for less the rise the track has: find the shortfall in millimetres',
  (p,x)=>D_r21nav13(x,Q(p.L)),
  (p,x)=>V_r21nav13(D_r21nav13(x,Q(p.L)),'millimetres',[[qa(x,Q(p.L)),'the rise laid is added to the rise called for'],[Q(p.L),'the rise laid is given as the shortfall'],[D_r21nav13(x,Q(2*p.L)),'the rise laid is taken off twice'],[x,'the rise laid is left out'],[qd(D_r21nav13(x,Q(p.L)),Q(2)),'the shortfall is shared between the two rails']]),{par:1});
/* crest-sight: metres a second to metres of stopping distance, vt + v²/(2a) */
T('21·nav13.stop','21·nav13','metres a second','metres','the crest-sight technique',
  (q,c)=>{ if(F_r21nav13(q.v)<5||F_r21nav13(q.v)>40) return null; const C=pk([[2,4],[2,5],[Q(5,2),4],[Q(5,2),5],[3,5],[2,Q(5,2)]].filter(([t,a])=>OK_r21nav13(qa(qm(q.v,Q(t)),qd(qm(q.v,q.v),qm(Q(2),Q(a)))),'metres'))); return C?{t:Q(C[0]),a:Q(C[1])}:null; },
  p=>'that is the speed of a car approaching a crest; its driver takes '+qs(p.t)+' s to react and then brakes at '+qs(p.a)+' m/s², so it runs the speed times the reaction time and then the speed squared over twice the braking: find the distance it needs to stop, in metres',
  (p,x)=>qa(qm(x,p.t),qd(qm(x,x),qm(Q(2),p.a))),
  (p,x)=>V_r21nav13(qa(qm(x,p.t),qd(qm(x,x),qm(Q(2),p.a))),'metres',[[qd(qm(x,x),qm(Q(2),p.a)),'the distance run while reacting is left out'],[qm(x,p.t),'only the distance run while reacting is counted'],[qa(qm(x,p.t),qd(qm(x,x),p.a)),'the 2 under the speed squared is forgotten']]));
/* crest-sight: metres of stopping distance to metres of crest, A S² ÷ 2(√h₁ + √h₂)², with heights whose roots are exact */
T('21·nav13.crest','21·nav13','metres','metres','the crest-sight technique',
  (q,c)=>{ const S=F_r21nav13(q.v); if(S<20||S>400) return null; const C=pk([[Q(3,50),'6 in 100'],[Q(1,25),'4 in 100'],[Q(1,10),'10 in 100'],[Q(1,20),'5 in 100']].flatMap(A=>[[1,'1 m','0.25 m',Q(9,4)],[2,'2.25 m','0.25 m',Q(4)],[3,'1 m','1 m',Q(4)]].map(h=>[A,h]))
      .filter(([A,h])=>{ const L=qd(qm(A[0],qm(q.v,q.v)),qm(Q(2),h[3])); return F_r21nav13(L)>S&&OK_r21nav13(L,'metres'); })); return C?{A:C[0][0],As:C[0][1],h1:C[1][1],h2:C[1][2],k:C[1][3]}:null; },
  p=>'that is the distance a driver needs to stop; over a crest whose grade changes by '+p.As+', an eye '+p.h1+' up sees an object '+p.h2+' high, a case chosen so the square roots are exact, and the crest must be at least the change of grade times the stopping distance squared, over twice the square of the sum of the roots of the two heights: find the least crest length in metres',
  (p,x)=>qd(qm(p.A,qm(x,x)),qm(Q(2),p.k)),
  (p,x)=>V_r21nav13(qd(qm(p.A,qm(x,x)),qm(Q(2),p.k)),'metres',[[qd(qm(p.A,qm(x,x)),p.k),'the 2 in the bottom is forgotten'],[qd(qm(p.A,x),qm(Q(2),p.k)),'the stopping distance is not squared'],[qd(qm(p.A,qm(x,x)),Q(2)),'the heights are left out'],[qd(qm(p.A,qm(x,x)),qm(Q(4),p.k)),'the 2 is squared with the roots']]));
//@src
S('21·nav13.s_kerb','21·nav13','millimetres','a kerb’s middle offset',()=>{ const n=pk([200,400,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' stretches a line between two points on a curved kerb at '+AT()+' and measures how far the kerb stands off its middle: '+n+' mm.'}; });
S('21·nav13.s_car','21·nav13','metres a second','a car’s speed',()=>{ const n=pk([15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' times a car coming over a hill at '+AT()+': '+n+' metres a second.'}; });
