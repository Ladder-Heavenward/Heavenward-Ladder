/* 12·mech2 How Strong Must a Bolt or Pin Be? (mechanical engineering, rung 12). Techniques: shear, hole, bolt-row, preload, tightening,
   screw, grip, lock, cone. Numbers only from the page: a key cut along its length, area width × length; crushing over bolt width ×
   thickness (12 × 6), tearing out over twice the clear distance to the end × thickness (2 × (20 − 6) × 6); four bolts at 150 and 50 mm,
   a load 300 mm out, even share plus turning share F·e·r/Σr² (1000 + 3600 = 4600 N); stiffnesses 500 and 1500 kN/mm, the bolt's share a
   quarter, the joint opening at preload × (sum ÷ clamp); torque about 0.2 × width × preload (0.25 dry, 0.15 oiled); a third of a turn
   on a 2.5 mm pitch, stretch plus squeeze 1/250 000 + 1/750 000 per newton; push with no rubbing over the efficiency (26.5 ÷ 0.3); grip
   share × preload × faces × bolts (0.3 × 150 000 × 2 × 4); levers in series dividing by the product of their ratios; the cone's
   footprint 3 depths square, cut by an edge or a neighbour (250 × 300 over 90 000; 450 × 300 over 2 × 90 000). Other widths, loads,
   stiffnesses, turns, efficiencies and ratios are made-up cases of the same rules.
   No link: the pin's area needs π; the screw's push with no rubbing needs 2π; the cone's own strength, 7√f·h^1.5, is exact only at a few
   square depths and goes past the walk's four figures; the twice-as-deep 2.8 is a root of a non-square. */
//@st
const OK_r12mech2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12mech2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12mech2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12mech2=a=>a.p/a.q, M_r12mech2=(a,b)=>qa(a,qm(b,Q(-1)));
/* shear: a key's shear strength to the force that cuts it, strength × width × length */
T('12·mech2.key','12·mech2','newtons a square millimetre','newtons','the shear technique',
  q=>{ const v=F_r12mech2(q.v); if(v<50||v>1000) return null; const c=pk([[6,25],[8,30],[5,20],[10,40],[8,50]].filter(([w,l])=>OK_r12mech2(qm(q.v,Q(w*l)),'newtons'))); return c?{w:c[0],l:c[1]}:null; },
  p=>'that is the shear strength of a key’s metal, and the key, a bar '+p.w+' mm wide and '+p.l+' mm long set in slots in a shaft and its hub, would be cut along its length at one face: find the force that cuts it, in newtons',
  (p,x)=>qm(x,Q(p.w*p.l)),
  (p,x)=>V_r12mech2(qm(x,Q(p.w*p.l)),'newtons',[[qm(x,Q(2*p.w*p.l)),'the key is taken to be cut at two faces, as a pin across a shaft is'],[qm(x,Q(p.w)),'the length is left out of the area'],[qm(x,Q(p.w+p.l)),'the width and length are added, not multiplied']]));
/* hole: the pull on a strap to the crushing behind its bolt, over bolt width × thickness */
T('12·mech2.crush','12·mech2','newtons','newtons a square millimetre','the hole technique',
  q=>{ const v=F_r12mech2(q.v); if(v<100||v>100000) return null; const c=pk([[12,6],[10,5],[16,8],[20,10],[12,8]].filter(([d,t])=>OK_r12mech2(qd(q.v,Q(d*t)),'newtons a square millimetre'))); return c?{d:c[0],t:c[1]}:null; },
  p=>'that is the pull on a steel strap '+p.t+' mm thick held by one bolt '+p.d+' mm across; the strap’s metal behind the bolt is crushed over the bolt’s width times the strap’s thickness: find the crushing, in newtons a square millimetre',
  (p,x)=>qd(x,Q(p.d*p.t)),
  (p,x)=>V_r12mech2(qd(x,Q(p.d*p.t)),'newtons a square millimetre',[[qd(x,Q(2*p.d*p.t)),'the area is doubled, as if two faces carried it'],[qd(x,Q(p.d)),'the thickness is left out'],[qd(x,Q(p.d+p.t)),'the width and thickness are added']]));
/* hole: the pull on a strap to the tearing out, over twice the clear distance to the end × thickness */
T('12·mech2.tear','12·mech2','newtons','newtons a square millimetre','the hole technique',
  q=>{ const v=F_r12mech2(q.v); if(v<100||v>100000) return null; const c=pk([[12,6,20],[10,5,25],[16,8,28],[12,8,31],[20,10,35]].filter(([d,t,e])=>OK_r12mech2(qd(q.v,Q(2*(e-d/2)*t)),'newtons a square millimetre'))); return c?{d:c[0],t:c[1],e:c[2],c:c[2]-c[0]/2}:null; },
  p=>'that is the pull on a steel strap '+p.t+' mm thick towards its end, held by one bolt '+p.d+' mm across whose hole’s centre is '+p.e+' mm from that end; the block between the hole and the end tears out along two lines, each from the hole’s edge to the end: find the tearing out, in newtons a square millimetre',
  (p,x)=>qd(x,Q(2*p.c*p.t)),
  (p,x)=>V_r12mech2(qd(x,Q(2*p.c*p.t)),'newtons a square millimetre',[[qd(x,Q(2*p.e*p.t)),'the distance is taken from the hole’s centre, not its edge'],[qd(x,Q(p.c*p.t)),'only one line is counted'],[qd(x,Q(p.d*p.t)),'the crushing area is used']]));
/* bolt-row: a load off to one side of a row to the force on the outer bolt on its side, even share plus F·e·r over Σr² */
T('12·mech2.row','12·mech2','newtons','newtons','the bolt-row technique',
  q=>{ const v=F_r12mech2(q.v); if(v<100||v>100000) return null; const c=pk([[4,'150 and 50',300,150,50000,50],[4,'75 and 25',150,75,12500,25],[2,'50',100,50,5000,0],[3,'100 and 0',200,100,20000,0]].filter(c=>OK_r12mech2(qm(q.v,qa(Q(1,c[0]),Q(c[2]*c[3],c[4]))),'newtons'))); return c?{n:c[0],t:c[1],e:c[2],r:c[3],S:c[4],ri:c[5]}:null; },
  p=>'that is the load hung '+p.e+' mm to one side of the centre of a level row of '+p.n+' bolts on a stiff plate, the bolts '+p.t+' mm either side of the centre'+(p.n===3?' (one at the centre)':'')+'; each bolt takes an even share plus a share of the turning effect in proportion to its distance, over the sum of the squared distances, '+p.S.toLocaleString('en-US')+' mm²: find the force on the outer bolt on the load’s side, in newtons',
  (p,x)=>qm(x,qa(Q(1,p.n),Q(p.e*p.r,p.S))),
  (p,x)=>V_r12mech2(qm(x,qa(Q(1,p.n),Q(p.e*p.r,p.S))),'newtons',[[qd(x,Q(p.n)),'each bolt is given the load over the count'],[qm(x,Q(p.e*p.r,p.S)),'the even share is left out'],[qm(x,qa(Q(1,p.n),Q(p.e*p.ri,p.S))),'the inner bolt’s share is given'],[qm(x,qa(Q(1,p.n),Q(p.e,p.n*p.r))),'the turning share is spread evenly over the bolts']]));
/* preload: an outside pull on a tightened joint to the force in its bolt, preload + the bolt's share of the pull */
T('12·mech2.share','12·mech2','newtons','newtons','the preload technique',
  (q,c)=>{ const v=F_r12mech2(q.v); const s=pk([[25000,Q(1,4),'500 and 1500'],[20000,Q(1,5),'500 and 2000'],[10000,Q(1,3),'500 and 1000']].filter(s=>v>0&&v<s[0]*(1/(1-F_r12mech2(s[1])))&&OK_r12mech2(qa(Q(s[0]),qm(q.v,s[1])),'newtons'))); return s?{P:s[0],s:s[1],t:s[2]}:null; },
  p=>'that is the pull a machine puts on a cap held by a bolt tightened to a preload of '+p.P.toLocaleString('en-US')+' N, the bolt and the clamped parts having stiffnesses of '+p.t+' kN a millimetre; the bolt gains its stiffness over the sum of the two, times the pull: find the force in the bolt, in newtons',
  (p,x)=>qa(Q(p.P),qm(x,p.s)),
  (p,x)=>V_r12mech2(qa(Q(p.P),qm(x,p.s)),'newtons',[[qa(Q(p.P),x),'the whole pull is added to the bolt'],[qa(Q(p.P),qm(x,M_r12mech2(Q(1),p.s))),'the clamp’s share is added instead of the bolt’s'],[qm(x,p.s),'the preload is left out'],[M_r12mech2(Q(p.P),qm(x,M_r12mech2(Q(1),p.s))),'the clamp left is given, not the bolt’s force']]),{par:1});
/* preload: a bolt's preload to the pull that opens the joint, preload × (bolt + clamp) over clamp */
T('12·mech2.open','12·mech2','newtons','newtons','the preload technique',
  q=>{ const c=pk([[Q(5,4),'500 and 2000',4],[Q(3,2),'500 and 1000',2],[Q(4,3),'500 and 1500',3]].filter(c=>OK_r12mech2(qm(q.v,c[0]),'newtons'))); return c?{k:c[0],t:c[1],m:c[2]}:null; },
  p=>'that is the preload of a bolt holding a cap, the bolt and the clamped parts having stiffnesses of '+p.t+' kN a millimetre; the joint opens when the clamp has fallen to nothing, so at the preload times the sum of the stiffnesses over the clamp’s: find that pull, in newtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r12mech2(qm(x,p.k),'newtons',[[x,'the joint is taken to open at the preload'],[qm(x,Q(p.m+1)),'the bolt’s stiffness is put below, not the clamp’s'],[qd(x,p.k),'the ratio is turned over']]));
/* tightening: a torque to the preload it sets, torque over (number × bolt width) */
T('12·mech2.torque','12·mech2','newton metres of turning push','newtons','the tightening technique',
  q=>{ const v=F_r12mech2(q.v); if(v>2000) return null; const c=pk([[Q(1,5),'0.2','a shop table’s'],[Q(1,4),'0.25','dry threads’'],[Q(3,20),'0.15','oiled threads’']]), d=c&&pk([[Q(1,100),'10'],[Q(3,250),'12'],[Q(2,125),'16'],[Q(1,50),'20']].filter(d=>OK_r12mech2(qd(q.v,qm(c[0],d[0])),'newtons'))); return d?{K:c[0],k:c[1],w:c[2],D:d[0],d:d[1]}:null; },
  p=>'that is the turning effect a torque wrench puts on the nut of a bolt '+p.d+' mm across, and the torque is about a number times the bolt’s width in metres times the preload, here '+p.w+' number '+p.k+': find the preload, in newtons',
  (p,x)=>qd(x,qm(p.K,p.D)),
  (p,x)=>V_r12mech2(qd(x,qm(p.K,p.D)),'newtons',[[qm(x,qm(p.K,p.D)),'the torque is multiplied by the number and the width'],[qd(x,qm(Q(1,5),p.D)),'the shop table’s 0.2 is used whatever the threads'],[qd(x,qm(p.K,qm(p.D,Q(1000)))),'the width is left in millimetres'],[qd(x,p.D),'the number is left out']]));
/* tightening: a thread's pitch to the preload from turning the nut a share of a turn past snug, travel over (1/kb + 1/kc) */
T('12·mech2.turn','12·mech2','millimetres','newtons','the tightening technique',
  q=>{ const v=F_r12mech2(q.v); if(v>6) return null; const c=pk([[Q(1,3),'a third of a turn',250000,750000,187500],[Q(1,2),'half a turn',250000,750000,187500],[Q(1,4),'a quarter of a turn',200000,800000,160000],[Q(1,2),'half a turn',300000,600000,200000]].filter(c=>OK_r12mech2(qm(qm(q.v,c[0]),Q(c[4])),'newtons'))); return c?{s:c[0],t:c[1],kb:c[2],kc:c[3],k:c[4]}:null; },
  p=>'that is the pitch of a frame bolt’s thread, and its nut, snugged up, is turned '+p.t+' further; the bolt’s stretch and the parts’ squeeze share the nut’s travel, the bolt at '+(p.kb/1000)+' kN a millimetre and the parts at '+(p.kc/1000)+' kN a millimetre, so each newton of preload takes 1/'+(p.kb/1000)+' + 1/'+(p.kc/1000)+' thousandths of a millimetre: find the preload, in newtons',
  (p,x)=>qm(qm(x,p.s),Q(p.k)),
  (p,x)=>V_r12mech2(qm(qm(x,p.s),Q(p.k)),'newtons',[[qm(x,Q(p.k)),'the whole pitch is taken as the travel'],[qm(qm(x,p.s),Q(p.kb)),'the bolt’s stretch alone takes the travel'],[qm(qm(x,p.s),Q(p.kb+p.kc)),'the stiffnesses are added as if side by side']]));
/* screw: a jack's push with no rubbing to the push at its efficiency, divided by the efficiency */
T('12·mech2.screw','12·mech2','newtons','newtons','the screw technique',
  q=>{ const v=F_r12mech2(q.v); if(v>2000) return null; const e=pk([[Q(3,10),'0.3'],[Q(1,4),'0.25'],[Q(2,5),'0.4'],[Q(1,5),'0.2']].filter(e=>OK_r12mech2(qd(q.v,e[0]),'newtons'))); return e?{e:e[0],t:e[1]}:null; },
  p=>'that is the push at a screw jack’s handle that would lift the load if nothing rubbed, the load times the pitch over the handle’s circle; the jack’s efficiency is '+p.t+', so it holds its load when let go: find the push needed, in newtons',
  (p,x)=>qd(x,p.e),
  (p,x)=>V_r12mech2(qd(x,p.e),'newtons',[[qm(x,p.e),'the push is multiplied by the efficiency'],[x,'the rubbing is left out'],[qd(x,M_r12mech2(Q(1),p.e)),'the push is divided by the share lost, not the share kept']]));
/* grip: a bolt's preload to the sliding load a joint holds by grip, share × preload × faces × bolts */
T('12·mech2.grip','12·mech2','newtons','newtons','the grip technique',
  q=>{ const v=F_r12mech2(q.v); if(v<1000) return null; const c=pk([[Q(3,10),'0.3',2,4],[Q(3,10),'0.3',1,6],[Q(1,2),'0.5',2,2],[Q(1,5),'0.2',2,8],[Q(1,2),'0.5',1,4]].filter(c=>OK_r12mech2(qm(q.v,qm(c[0],Q(c[2]*c[3]))),'newtons'))); return c?{m:c[0],t:c[1],f:c[2],n:c[3]}:null; },
  p=>'that is the preload of each of '+p.n+' strong bolts joining '+(p.f===2?'two beams through a plate on each side, so two':'a plate to a beam at one')+' painted face'+(p.f===2?'s':'')+' with a grip share of '+p.t+': find the sliding load the joint holds by grip, in newtons',
  (p,x)=>qm(x,qm(p.m,Q(p.f*p.n))),
  (p,x)=>V_r12mech2(qm(x,qm(p.m,Q(p.f*p.n))),'newtons',[[qm(x,qm(p.m,Q(p.n))),p.f===2?'one face is counted, not two':'two faces are counted, not one'],[qm(x,qm(p.m,Q(p.f))),'one bolt is counted'],[qm(x,Q(p.f*p.n)),'the grip share is left out'],[qm(x,qm(p.m,Q(2*p.f*p.n))),'the faces are counted twice']]));
/* lock: a pull on a chain of three ring levers to the force left at the end, divided by the product of the ratios */
T('12·mech2.rings','12·mech2','newtons','newtons','the lock technique',
  q=>{ const r=pk([2,4,5].filter(r=>OK_r12mech2(qd(q.v,Q(r*r*r)),'newtons'))); return r?{r}:null; },
  p=>'that is the pull on a harness hung from three rings, each a lever looped through the next that divides the pull by '+p.r+', the last held by a loop of cord; divisions in series multiply: find the force on the cord, in newtons',
  (p,x)=>qd(x,Q(p.r*p.r*p.r)),
  (p,x)=>V_r12mech2(qd(x,Q(p.r*p.r*p.r)),'newtons',[[qd(x,Q(3*p.r)),'the divisions are added, not multiplied'],[qd(x,Q(p.r)),'one ring is counted'],[qd(x,Q(p.r*p.r)),'one ring too few is counted']]));
/* cone: a lone anchor's pull-out strength to its strength near an edge, by the share of its square footprint left */
T('12·mech2.edge','12·mech2','newtons','newtons','the cone technique',
  q=>{ const c=pk([[100,100],[100,50],[60,30],[80,60],[100,0]].filter(([h,e])=>OK_r12mech2(qm(q.v,Q(2*e+3*h,6*h)),'newtons'))); return c?{h:c[0],e:c[1],W:3*c[0],L:c[1]+3*c[0]/2}:null; },
  p=>'that is what a lone anchor drilled '+p.h+' mm deep holds in plain concrete, its cone’s footprint taken as a square three depths wide, '+p.W+' mm; this one is '+(p.e===0?'right at':p.e+' mm from')+' the slab’s edge, which cuts the footprint to '+p.L+' by '+p.W+' mm: find what it holds, in newtons',
  (p,x)=>qm(x,Q(p.L,p.W)),
  (p,x)=>V_r12mech2(qm(x,Q(p.L,p.W)),'newtons',[[x,'the edge is left out'],[qm(x,qm(Q(p.L,p.W),Q(p.L,p.W))),'the share is taken on both sides of the square'],[qm(x,Q(p.e,p.W)),'only the distance to the edge is counted as footprint'],[qm(x,Q(p.L,2*p.W)),'the footprint is halved as for a pair']]));
//@src
S('12·mech2.s_strap','12·mech2','newtons','a strap pulled on its bolt',()=>{ const n=pk([4000,6000,9000,12000,15000]), w=pk(WHO); return {v:Q(n),story:w+' works out the pull on a strap bolted to a post at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('12·mech2.s_metal','12·mech2','newtons a square millimetre','a key steel’s sheet',()=>{ const n=pk([200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' reads a maker’s sheet at '+AT()+': the key steel’s shear strength is '+n+' newtons a square millimetre.'}; });
S('12·mech2.s_wrench','12·mech2','newton metres of turning push','a torque wrench setting',()=>{ const n=pk([40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' sets a torque wrench at '+AT()+' to '+n+' newton metres.'}; });
