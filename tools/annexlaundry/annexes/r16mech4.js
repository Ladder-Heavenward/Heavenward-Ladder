/* 16·mech4 How Hard a Jolt Can a Body or a Parcel Take? (vibration and balance, rung 16). Techniques: braking-length, head-score,
   cushion, lashing, stroke, fall-share. Numbers only from the page: braking length h/n, the seat pushing n + 1 weights (30 m, 3 g, 10 m);
   cords' store ½kx² (1000 N a metre, 25 m) and height E/(mg); head score (stretch) × (average g)^2.5 (100 g over 10 ms is 1000), with the
   speed taken away fixed the score going as one over T^1.5; least squeeze h/G (0.9 m, 40 g), foam crushing only a share s; bearing area
   weight over the best pressure (3.5 kPa); straps: shortfall m(a − μg), each strap adding 2μS (0.8 g, 0.3, 4000 N); a leg's stroke as
   one over its fullness (0.8 oil and air, ½ a steel spring); the fall share, height fallen over rope out, twice the height above the clip.
   Other heights, jolts, masses, foams and ropes are made-up cases.
   No link: the fall-share's peak pull mg + √((mg)² + 2mgcf) is a non-square root for the page's figures; the stroke itself, v²/(2gηN),
   keeps 9.8 below and so leaves 49ths. */
//@nl
const W_r16mech4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* braking-length: a seat braking at a steady n g pushes with n + 1 weights */
nl('16·mech4.seat',{cite:'the braking-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a ride’s seat brakes a falling rider at a steady '+nm+' g; give how many of the rider’s weights the seat pushes with',
  f:x=>qpos(x)&&x.p<=99&&x.q<=4?qa(x,Q(1)):null,
  w:x=>W_r16mech4(qa(x,Q(1)),[['the rider’s own weight is left out',x],['the weight is taken off instead of added',qsub(x,Q(1))],['the jolt is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' + 1 = '+r});
/* head-score: a steady jolt of a g for T ms scores T/1000 × a^2.5 (a = 25 or 100, perfect squares, so the power is exact) */
nl('16·mech4.score',{cite:'the head-score technique',mk:()=>({a:pick([25,25,100])}),
  say:(p,x,nm)=>'a head is stopped by a steady jolt of '+p.a+' g lasting '+nm+' ms, the whole jolt being the worst stretch; give its head score, the average in g to the power 2.5 times the stretch in seconds',
  f:(x,p)=>{ const T=wh(x); if(!T||T<1||T>300) return null; const r=Q(Math.pow(Math.sqrt(p.a),5)*T,1000); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const T=wh(x), s5=Math.pow(Math.sqrt(p.a),5); return W_r16mech4(Q(s5*T,1000),[['the average is squared, not raised to 2.5',Q(p.a*p.a*T,1000)],['the average is taken to the power 1.5',Q(p.a*Math.sqrt(p.a)*T,1000)],['the milliseconds are not turned to seconds',Q(s5*T)],['the stretch is left out',Q(s5)],['the power 2.5 is taken as times 2.5',Q(5*p.a*T,2000)]]); },
  ln:(x,p,r)=>p.a+'^2.5 × '+qs(x)+'/1000 = '+Math.sqrt(p.a)+'⁵ × '+qs(x)+'/1000 = '+r});
/* head-score: for the same speed taken away, the score goes as one over the stopping time to the power 1.5 */
nl('16·mech4.longer',{cite:'the head-score technique',mk:()=>pick([{k:Q(4),f:Q(1,8),s:'four times as long'},{k:Q(9),f:Q(1,27),s:'nine times as long'},{k:Q(1,4),f:Q(8),s:'a quarter as long'}]),
  say:(p,x,nm)=>'a steady jolt scores '+nm+' on the head score; a softer liner takes the same speed away in '+p.s+' a time: give the new score',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.f); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r16mech4(qm(x,p.f),[['the score is taken to go as one over the time',qd(x,p.k)],['the score is taken to go as one over the time squared',qd(x,qm(p.k,p.k))],['the score is taken to grow with the time',qm(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.k)+')^1.5 = '+qs(x)+' × '+qs(p.f)+' = '+r});
/* lashing: straps over the top, each adding 2μS of grip, to make up the shortfall: rounded up */
nl('16·mech4.straps',{cite:'the lashing technique',mk:()=>pick([{m:Q(3,10),S:4000},{m:Q(3,10),S:2500},{m:Q(1,2),S:2000},{m:Q(2,5),S:5000},{m:Q(1,4),S:4000}]),
  say:(p,x,nm)=>'a crate on a lorry is short of '+nm+' hundred newtons of grip against braking; straps over the top tensioned to '+p.S.toLocaleString('en-US')+' N each add twice '+qs(p.m)+' times the tension: give how many straps it needs',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>600) return null; const g=qm(Q(2*p.S),p.m); return Q(Math.ceil(100*n/(g.p/g.q))); },
  w:(x,p)=>{ const n=wh(x), g=2*p.S*p.m.p/p.m.q, r=Math.ceil(100*n/g); return W_r16mech4(Q(r),[['the count is rounded down, leaving the crate short',Math.floor(100*n/g)],['the strap is taken to press on one side only',Math.ceil(100*n/(g/2))],['the grip share is left out, the tension taken as grip',Math.ceil(100*n/p.S)],['one strap more is added for luck',r+1]]); },
  ln:(x,p,r)=>qs(x)+' × 100 ÷ (2 × '+qs(p.m)+' × '+p.S+') rounded up = '+r});
sd('16·mech4.counts','16·mech4','jolts in g, stretches in ms, head scores and shortfalls',()=>pick([pick([2,3,4,5,6]),pick([8,10,12,16,20,24,36]),pick([1000,700,800,250,500]),pick([29,30,15,40,60])]));
//@st
const F_r16mech4=a=>a.p/a.q;
const SI_r16mech4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16mech4=v=>nice(v)&&SI_r16mech4(v);
const ON_r16mech4=v=>nice(v)&&F_r16mech4(v)<=99999;
const V_r16mech4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16mech4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16mech4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16mech4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r16mech4=(a,b)=>qa(a,qn(b));
/* braking-length: a free fall's height to the braking length at a steady n g, h ÷ n */
T('16·mech4.brake','16·mech4','metres','metres','the braking-length technique',
  q=>{ if(F_r16mech4(q.v)<1||F_r16mech4(q.v)>200) return null; const n=pk([2,3,4,5,6].filter(n=>OK_r16mech4(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is how far a ride’s seat falls freely before its brakes take hold, and the brakes stop it at a steady '+p.n+' g; the speed gained over the fall is taken away over the braking length: find that length in metres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r16mech4(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the height is multiplied by the jolt'],[qd(x,Q(p.n+1)),'the seat’s n + 1 weights are used for the braking'],[p.n>2?qd(x,Q(p.n-1)):qd(x,Q(4)),p.n>2?'the rider’s weight is taken off the braking':'the jolt is doubled']]));
/* braking-length: launch cords' stretch to their stored energy, ½kx² */
T('16·mech4.cords','16·mech4','metres','joules','the braking-length technique',
  (q,c)=>{ const x=F_r16mech4(q.v); if(x<1||x>60) return null; const k=pk([1000,500,200,800,400,2000].filter(k=>OK_r16mech4(qm(qm(q.v,q.v),Q(k,2))))); return k?{k}:null; },
  p=>'that is how far a launch ride’s elastic cords are stretched, their rate '+p.k.toLocaleString('en-US')+' newtons a metre in all; they store half the rate times the stretch squared: find the energy stored, in joules',
  (p,x)=>qm(qm(x,x),Q(p.k,2)),
  (p,x)=>V_r16mech4(qm(qm(x,x),Q(p.k,2)),[[qm(qm(x,x),Q(p.k)),'the half is left out'],[qm(x,Q(p.k,2)),'the stretch is not squared'],[qm(x,Q(p.k)),'the pull at full stretch is given, not the energy']]));
/* braking-length: stored energy to the most height a capsule could reach, the energy over its weight */
T('16·mech4.height','16·mech4','joules','metres','the braking-length technique',
  q=>{ const W=pk([5000,2500,1000,4000,500,2000,10000,4900].filter(W=>{ const v=qd(q.v,Q(W)); return OK_r16mech4(v)&&F_r16mech4(v)>=1&&F_r16mech4(v)<=500; })); return W?{W}:null; },
  p=>'that is the energy stored in a launch ride’s cords, all of it going to lift a capsule weighing '+p.W.toLocaleString('en-US')+' newtons: find the most height it could reach, the energy over the weight, in metres',
  (p,x)=>qd(x,Q(p.W)),
  (p,x)=>V_r16mech4(qd(x,Q(p.W)),[[qd(x,Q(p.W*10)),'the weight is multiplied by g again, as if it were a mass'],[qd(qm(x,Q(2)),Q(p.W)),'the energy is doubled, as if it were ½mv²'],[qd(x,Q(p.W/2)),'half the weight is used']]));
/* cushion: a drop height to the least squeeze of a cushion, h ÷ G, in mm */
T('16·mech4.squeeze','16·mech4','metres','millimetres','the cushion technique',
  q=>{ const h=F_r16mech4(q.v); if(h<=0||h>3) return null; const G=pk([40,20,25,50,30,60,80,100].filter(G=>OK_r16mech4(qd(qm(q.v,Q(1000)),Q(G))))); return G?{G}:null; },
  p=>'that is the height a parcel may be dropped in handling, and the item inside survives a jolt of '+p.G+' g and no more; stopped at a steady '+p.G+' g it needs the drop height over the jolt: find the least squeeze of its cushion, in millimetres',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.G)),
  (p,x)=>V_r16mech4(qd(qm(x,Q(1000)),Q(p.G)),[[qm(qm(x,Q(1000)),Q(p.G)),'the height is multiplied by the jolt'],[qd(qm(x,Q(1000)),Q(p.G+1)),'one weight is added to the jolt, as for the seat’s push'],[qd(qm(x,Q(100)),Q(p.G)),'the metres are turned to centimetres, not millimetres']]));
/* cushion: the least squeeze to the foam's thickness, when foam crushes only a share s of it */
T('16·mech4.foam','16·mech4','millimetres','millimetres','the cushion technique',
  q=>{ if(F_r16mech4(q.v)>200) return null; const s=pk([Q(1,2),Q(3,5),Q(2,3),Q(3,4),Q(4,5)].filter(s=>OK_r16mech4(qd(q.v,s)))); return s?{s}:null; },
  p=>'that is the least squeeze a cushion needs to stop a dropped item gently, and the foam crushes only '+qs(p.s)+' of its thickness before it bottoms out: find the foam’s least thickness in millimetres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r16mech4(qd(x,p.s),[[qm(x,p.s),'the squeeze is multiplied by the share'],[x,'the whole thickness is taken to crush'],[qa(x,qm(x,p.s)),'the share is added on top of the squeeze']]));
/* cushion: an item's weight to its bearing area on foam, weight over the best pressure on the cushion curve, in cm² */
T('16·mech4.area','16·mech4','newtons','square centimetres','the cushion technique',
  q=>{ if(F_r16mech4(q.v)>2000) return null; const P=pk([Q(7,2),Q(2),Q(4),Q(5),Q(5,2),Q(3)].filter(P=>ON_r16mech4(qd(qm(q.v,Q(10)),P))&&F_r16mech4(qd(qm(q.v,Q(10)),P))>=10)); return P?{P}:null; },
  p=>'that is the weight of an item to be packed on foam whose cushion curve has its lowest point at '+qs(p.P)+' kilopascals; the bearing area puts the weight on each square metre at that point: find the area in square centimetres',
  (p,x)=>qd(qm(x,Q(10)),p.P),
  (p,x)=>VN_r16mech4(qd(qm(x,Q(10)),p.P),[[qd(x,qm(p.P,Q(10))),'the square metres are turned to square centimetres with 100, not 10 000'],[qm(qm(x,Q(10)),p.P),'the weight is multiplied by the pressure'],[qd(qm(x,Q(20)),p.P),'the area is doubled to be safe, past the curve’s lowest point']]));
/* lashing: a crate's mass to its shortfall in grip, m(a − μ)g, a and μ in g */
T('16·mech4.short','16·mech4','kilograms','newtons','the lashing technique',
  (q,c)=>{ if(F_r16mech4(q.v)>5000) return null; const o=pk([[Q(4,5),Q(3,10),'0.8 g forward'],[Q(1,2),Q(3,10),'0.5 g sideways'],[Q(4,5),Q(1,2),'0.8 g forward'],[Q(1,2),Q(1,5),'0.5 g sideways']].filter(([a,m])=>OK_r16mech4(qm(qm(q.v,SB_r16mech4(a,m)),Q(49,5))))); return o?{a:o[0],m:o[1],s:o[2]}:null; },
  p=>'that is the mass of a crate on a lorry’s bed that must be held against '+p.s+' when braking, while friction gives a share '+qs(p.m)+' of its weight: find the grip it is short of, the mass times the jolt less the share, times 9.8, in newtons',
  (p,x)=>qm(qm(x,SB_r16mech4(p.a,p.m)),Q(49,5)),
  (p,x)=>V_r16mech4(qm(qm(x,SB_r16mech4(p.a,p.m)),Q(49,5)),[[qm(qm(x,p.a),Q(49,5)),'friction is left out'],[qm(x,SB_r16mech4(p.a,p.m)),'g is left out'],[qm(qm(x,qa(p.a,p.m)),Q(49,5)),'friction is added to the jolt instead of taken off']]));
/* stroke: an oil and air leg's stroke to a plain steel spring leg's, as one over the fullness (0.8 to 0.5) */
T('16·mech4.leg','16·mech4','metres','metres','the stroke technique',
  q=>{ const v=qm(q.v,Q(8,5)); return F_r16mech4(q.v)<=3&&OK_r16mech4(v)?{}:null; },
  ()=>'that is the stroke an oil and air landing leg needs, its push nearly level, a fullness of 0.8; a plain steel spring, whose push rises as a straight line, has a fullness of ½, and for the same sinking speed and greatest push the stroke goes as one over the fullness: find the steel leg’s stroke in metres',
  (p,x)=>qm(x,Q(8,5)),
  (p,x)=>V_r16mech4(qm(x,Q(8,5)),[[qm(x,Q(5,8)),'the fullness ratio is turned over, so the fuller push needs the longer stroke'],[qm(x,Q(64,25)),'the ratio is squared'],[qm(x,Q(2)),'the steel leg is taken to need twice the stroke, as ½ against 1']]));
/* fall-share: the height above the last clip to the fall share, twice it over the rope out */
T('16·mech4.share','16·mech4','metres','plain numbers','the fall-share technique',
  (q,c)=>{ const h=F_r16mech4(q.v); if(h<=0||h>20) return null; const R=pk([2,4,5,8,10,12,20,25,30].filter(R=>{ const v=qd(qm(q.v,Q(2)),Q(R)); return nice(v)&&F_r16mech4(v)<=2&&F_r16mech4(v)>=0.1; })); return R?{R}:null; },
  p=>'that is how far a climber is above the last clip, with '+p.R+' m of rope out, so a fall drops twice that before the rope comes tight: find the fall share, the height fallen over the rope out',
  (p,x)=>qd(qm(x,Q(2)),Q(p.R)),
  (p,x)=>{ const r=qd(qm(x,Q(2)),Q(p.R)), o=[]; for(const [v,why] of [[qd(x,Q(p.R)),'the fall is taken as the height above the clip, not twice it'],[qd(Q(p.R),qm(x,Q(2))),'the share is turned over, rope out over height'],[qm(x,Q(2)),'the rope out is left out, the height alone judged']]){ if(nice(v)&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o; });
//@src
S('16·mech4.s_tower','16·mech4','metres','a drop tower',()=>{ const n=pk([30,24,36,45,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the sign on a drop tower ride at '+AT()+': the seat falls freely for '+n+' metres.'}; });
S('16·mech4.s_leg','16·mech4','metres','a landing leg’s stroke',()=>{ const n=pk([[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(2,5),'0.4'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:n[0],story:w+' reads an oil and air landing leg’s stroke from a light aircraft’s drawings at '+AT()+': '+n[1]+' metres.'}; });
S('16·mech4.s_crate','16·mech4','kilograms','a crate to lash',()=>{ const n=pk([400,500,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' loads a crate onto a flatbed lorry at '+AT()+': '+n+' kilograms.'}; });
