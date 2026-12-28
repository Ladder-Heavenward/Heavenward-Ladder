/* 12·rail4 How Is a Railway Track Built? (trains, rung 12). Techniques: rail, sleeper, fastening, stone-bed, gap, slab.
   Numbers only from the page: a rail’s area 7700 mm² times steel’s 7850 kg a cubic metre (about 60 kg a metre); wheel 110 kN; sleepers
   every 0.6 m, the worst bend PL/4 (16.5 kN m); about half a wheel’s weight to the sleeper beneath; two clips of 10 kN each, a rubbing
   share of 0.4 (8 kN); a patch 0.28 m by 0.85 m widening one unit each side for each unit of depth, blows ×1.5; the gap 4 ft 8½ in,
   25.4 mm to the inch (1435 mm). Other areas, spacings, patches, depths, rail lengths and rubbing shares are made-up cases of the rules.
   New unit: kilograms a metre (a rail is named by its mass a metre; nothing in the web means that), left again by the rail-length link.
   No link: the slab technique (a choice of stone or concrete, nothing reckoned). */
//@st
SING['kilograms a metre']='kilogram a metre';
const OK_r12rail4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,6],metres:[-9,3],newtons:[-6,9],joules:[-9,9],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12rail4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12rail4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12rail4=a=>a.p/a.q, DS_r12rail4=a=>String(+(a.p/a.q).toFixed(4));
/* rail: a section's area in square millimetres to its mass a metre, area in square metres times 7850 kg a cubic metre */
const M_r12rail4=x=>qm(x,Q(157,20000));
T('12·rail4.mass','12·rail4','square millimetres','kilograms a metre','the rail technique',
  q=>F_r12rail4(q.v)>=1000&&F_r12rail4(q.v)<=20000&&OK_r12rail4(M_r12rail4(q.v),'kilograms a metre')&&V_r12rail4(M_r12rail4(q.v),'kilograms a metre',[[qm(q.v,Q(157,20)),''],[qd(q.v,Q(1000)),''],[qm(q.v,Q(157,2000)),'']]).length>=2?{}:null,
  ()=>'that is the area of a steel rail’s section, seen end on; a rail is named by its mass for each metre, its area in square metres times the density of steel, 7850 kilograms a cubic metre: find its mass a metre',
  (p,x)=>M_r12rail4(x),
  (p,x)=>V_r12rail4(M_r12rail4(x),'kilograms a metre',[[qm(x,Q(157,20)),'the square millimetres are turned to square metres by dividing by a thousand, not a million'],[qd(x,Q(1000)),'the density of water, 1000 kilograms a cubic metre, is used for steel'],[qm(x,Q(157,2000)),'the square millimetres are divided by a hundred thousand, a place short']]));
/* rail: kilograms a metre to the mass of one rail of a given length */
T('12·rail4.length','12·rail4','kilograms a metre','kilograms','the rail technique',
  q=>{ const L=pk([12,18,20,25,30,36].filter(L=>OK_r12rail4(qm(q.v,Q(L)),'kilograms')&&V_r12rail4(qm(q.v,Q(L)),'kilograms',[[qd(q.v,Q(L)),''],[qm(q.v,Q(2*L)),''],[qm(q.v,Q(L,2)),'']]).length>=2)); return L?{L}:null; },
  p=>'that is the mass of a rail for each metre of its length, and one rail is cut '+p.L+' m long: find the mass of that one rail in kilograms',
  (p,x)=>qm(x,Q(p.L)),
  (p,x)=>V_r12rail4(qm(x,Q(p.L)),'kilograms',[[qd(x,Q(p.L)),'the mass a metre is divided by the length'],[qm(x,Q(2*p.L)),'both rails of the track are counted, though the ask is one rail'],[qm(x,Q(p.L,2)),'the length is halved, as if a rail rested on its middle']]));
/* rail: a wheel's press to the worst bend of the rail between two sleepers, a beam on two supports: PL/4 */
const B_r12rail4=(p,x)=>qm(x,qd(p.s,Q(4)));
T('12·rail4.bend','12·rail4','kilonewtons','kilonewton metres of turning','the rail technique',
  q=>{ const s=pk([Q(3,5),Q(13,20),Q(7,10),Q(1,2)].filter(s=>OK_r12rail4(B_r12rail4({s},q.v),'kilonewton metres of turning')&&F_r12rail4(q.v)<=400)); return s?{s}:null; },
  p=>'that is how hard one wheel presses a rail; sleepers sit one every '+DS_r12rail4(p.s)+' m, and the rail between two of them is taken as a beam on two supports with the wheel at its middle, where the turning effect is the press times the spacing over 4: find that upper figure in kilonewton metres',
  B_r12rail4,
  (p,x)=>V_r12rail4(B_r12rail4(p,x),'kilonewton metres of turning',[[qm(x,qd(p.s,Q(8))),'the spread-load eighth is used for a load at one place'],[qm(x,qd(p.s,Q(2))),'the 4 is taken as 2'],[qm(x,p.s),'the press is multiplied by the spacing and not divided at all']]));
/* sleeper: a wheel's weight to the share the sleeper beneath it takes, about half */
T('12·rail4.sleeper','12·rail4','kilonewtons','kilonewtons','the sleeper technique',
  q=>OK_r12rail4(qm(q.v,Q(1,2)),'kilonewtons')&&F_r12rail4(q.v)<=1000?{}:null,
  ()=>'that is the weight one wheel puts on a rail; the rail bends and shares it out, and by the rule of thumb about half goes to the sleeper beneath the wheel and the rest to its neighbours: find the sleeper’s share in kilonewtons',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r12rail4(qm(x,Q(1,2)),'kilonewtons',[[x,'the sleeper beneath is taken to carry the whole wheel'],[qm(x,Q(1,3)),'the weight is shared equally among the sleeper and its two neighbours'],[qm(x,Q(1,4)),'the half is halved again for the two rails, though one wheel stands on one rail']]));
/* fastening: one clip's press to the grip along the rail at one sleeper, two clips times the rubbing share */
T('12·rail4.grip','12·rail4','kilonewtons','kilonewtons','the fastening technique',
  q=>{ const m=pk([Q(2,5),Q(3,10),Q(1,2)].filter(m=>OK_r12rail4(qm(q.v,qm(Q(2),m)),'kilonewtons')&&F_r12rail4(q.v)<=500)); return m?{m}:null; },
  p=>'that is the press of one spring clip on a rail’s foot; a rail is held to each sleeper by two clips, one each side, and the grip along the rail is their press times a rubbing share of '+DS_r12rail4(p.m)+': find the grip at one sleeper in kilonewtons',
  (p,x)=>qm(x,qm(Q(2),p.m)),
  (p,x)=>V_r12rail4(qm(x,qm(Q(2),p.m)),'kilonewtons',[[qm(x,p.m),'only one clip is counted'],[qm(x,Q(2)),'the rubbing share is left out, as if the whole press gripped'],[qd(qm(x,Q(2)),p.m),'the press is divided by the rubbing share']]));
/* stone-bed: a sleeper end's load to the push on the formation, over a patch widened one unit each side for each unit of depth */
const P_r12rail4=[[Q(3,10),Q(4,5),Q(1,10)],[Q(1,5),Q(4,5),Q(1,10)],[Q(1,4),Q(3,4),Q(1,8)],[Q(3,10),Q(4,5),Q(7,20)],[Q(1,5),Q(3,5),Q(3,20)],[Q(3,10),Q(7,10),Q(1,10)]];
const A_r12rail4=([w,l,h])=>qm(qa(w,qm(Q(2),h)),qa(l,qm(Q(2),h)));
T('12·rail4.stone','12·rail4','kilonewtons','kilopascals','the stone-bed technique',
  q=>{ if(F_r12rail4(q.v)>500) return null; const c=pk(P_r12rail4.filter(c=>OK_r12rail4(qd(q.v,A_r12rail4(c)),'kilopascals')&&V_r12rail4(qd(q.v,A_r12rail4(c)),'kilopascals',[[qd(q.v,qm(c[0],c[1])),''],[qd(q.v,qm(qa(c[0],c[2]),qa(c[1],c[2]))),''],[qd(q.v,qm(qa(c[0],qm(Q(2),c[2])),c[1])),'']]).length>=2)); return c?{w:c[0],l:c[1],h:c[2]}:null; },
  p=>'that is the load one end of a packed sleeper puts on the stone, over a patch '+DS_r12rail4(p.w)+' m wide and '+DS_r12rail4(p.l)+' m long; the stone widens the patch by one unit on each side for each unit of depth, and the formation lies '+DS_r12rail4(p.h)+' m down: find the push on the formation in kilopascals',
  (p,x)=>qd(x,A_r12rail4([p.w,p.l,p.h])),
  (p,x)=>V_r12rail4(qd(x,A_r12rail4([p.w,p.l,p.h])),'kilopascals',[[qd(x,qm(p.w,p.l)),'the load is taken over the sleeper’s own patch, as if the stone did not spread it'],[qd(x,qm(qa(p.w,p.h),qa(p.l,p.h))),'the patch is widened by the depth once, not on each side'],[qd(x,qm(qa(p.w,qm(Q(2),p.h)),p.l)),'only the width is widened, not the length']]));
/* stone-bed: a patch's width to its width at a depth, one unit more on each side for each unit down */
T('12·rail4.widen','12·rail4','metres','metres','the stone-bed technique',
  q=>{ if(F_r12rail4(q.v)>3) return null; const h=pk([Q(3,20),Q(3,10),Q(1,5),Q(1,10),Q(1,4)].filter(h=>OK_r12rail4(qa(q.v,qm(Q(2),h)),'metres'))); return h?{h}:null; },
  p=>'that is the width of the patch on which a packed sleeper bears on its stone; the stone spreads it by one unit on each side for each unit of depth: find the patch’s width '+DS_r12rail4(p.h)+' m down, in metres',
  (p,x)=>qa(x,qm(Q(2),p.h)),
  (p,x)=>V_r12rail4(qa(x,qm(Q(2),p.h)),'metres',[[qa(x,p.h),'the patch is widened on one side only'],[qa(x,qm(Q(4),p.h)),'the widening is counted twice on each side'],[qm(x,qa(Q(1),qm(Q(2),p.h))),'the depth is taken as a share of the width and multiplied']]),{par:1});
/* stone-bed: the push from the wheels' weight to the push allowing for the blows of fast wheels, times 1.5 */
T('12·rail4.blow','12·rail4','kilopascals','kilopascals','the stone-bed technique',
  q=>OK_r12rail4(qm(q.v,Q(3,2)),'kilopascals')&&F_r12rail4(q.v)<=2000?{}:null,
  ()=>'that is the push a track’s stone puts on the formation from the wheels’ weight alone; fast wheels on rough rail hit harder than they weigh, so the push is multiplied by 1.5 before it is set against what the formation may take: find that push in kilopascals',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r12rail4(qm(x,Q(3,2)),'kilopascals',[[qd(x,Q(3,2)),'the push is divided by 1.5 instead of multiplied'],[qm(x,Q(1,2)),'only the extra half is kept'],[qm(x,Q(3)),'the 1.5 is doubled']]));
/* gap: a gap in inches to millimetres, 25.4 mm to the inch */
T('12·rail4.gauge','12·rail4','inches','millimetres','the gap technique',
  q=>F_r12rail4(q.v)<=100&&OK_r12rail4(qm(q.v,Q(127,5)),'millimetres')?{}:null,
  ()=>'that is the gap between a line’s rails as first set in inches, measured between the inner faces of the heads a set depth below their tops; an inch is 25.4 mm: find the gap in millimetres',
  (p,x)=>qm(x,Q(127,5)),
  (p,x)=>V_r12rail4(qm(x,Q(127,5)),'millimetres',[[qm(x,Q(127,50)),'the centimetres to the inch, 2.54, are taken as millimetres'],[qd(x,Q(127,5)),'the inches are divided by 25.4'],[qm(x,Q(1524,5)),'the inches are read as feet']]));
//@src
S('12·rail4.s_wheel','12·rail4','kilonewtons','a loaded wagon’s wheel',()=>{ const n=pk([80,90,100,110,120,125]), w=pk(WHO); return {v:Q(n),story:w+' reads a loaded wagon’s sheet at '+AT()+': each wheel presses the rail with '+n+' kilonewtons.'}; });
S('12·rail4.s_gauge','12·rail4','inches','an old line’s gap',()=>{ const n=pk([30,36,42,60]), w=pk(WHO); return {v:Q(n),story:w+' finds the plans of an old line at '+AT()+': its gap was set at '+n+' inches.'}; });
S('12·rail4.s_rail','12·rail4','square millimetres','a rail’s section',()=>{ const n=pk([4000,6000,8000,10000,12000]), w=pk(WHO); return {v:Q(n),story:w+' looks up a rail’s section at '+AT()+': its area is '+n.toLocaleString('en-US')+' square millimetres.'}; });
