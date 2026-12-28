/* 16·strc4 How Much Load Brings a Frame Down? (beams and frames, rung 16). Techniques: fold, fold-line, truss, settling, missing-column,
   half-built, felling. Numbers only from the page: a rectangle's folding moment σ_y bh²/4, half again the first yield bh²/6; a beam built
   in at both ends folds at 16M_p/L², its first hinges at 12M_p/L², and on two simple supports at 8M_p/L²; a square slab on four walls at
   24m/L²; a strut-and-tie truss with the tie the support's push times run over rise; steel held between walls squeezed 2.4 MPa a kelvin,
   settling while the swing is at most twice the yield (240 MPa on the page), the locked-in stress the springy stress less the yield;
   a lost column doubles the span, bending w(2s)²/8, and hanging action T = M/δ; a free-hanging deck wa²/2; a falling stack bends most a
   third of its height above the hinge. Spans, sizes, sags and yield stresses other than 240 are made-up cases.
   All techniques linked. */
//@nl
const W_r16strc4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fold: a beam built in at both ends forms its wall hinges at 12M_p/L² and folds at 16M_p/L², a third more */
nl('16·strc4.more',{cite:'the fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a steel beam built into walls at both ends forms hinges at the walls under an even load of '+nm+' kN a metre; the middle then takes more until it too folds: give the load at which the beam folds',
  f:x=>qpos(x)&&x.q<=3&&x.p<=600?qm(x,Q(4,3)):null,
  w:x=>W_r16strc4(qm(x,Q(4,3)),[['the first hinges are taken as the collapse',x],['the middle hinge is taken to need as much again',qm(x,Q(2))],['the shape factor of a rectangle, 1.5, is used',qm(x,Q(3,2))],['the hinges are counted as one less, a quarter more',qm(x,Q(5,4))]]),
  ln:(x,p,r)=>'16M_p/L² ÷ 12M_p/L² = 4/3: '+qs(x)+' · 4/3 = '+r});
sd('16·strc4.loads','16·strc4','loads at the first hinges',()=>pick([3,6,9,12,15,30,45,60,Q(3,2),Q(9,2)]));
//@st
const PX_r16strc4=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BX_r16strc4={joules:[-9,9],newtons:[-6,9],pascals:[-3,9],metres:[-9,3],grams:[-6,3]};
const OK_r16strc4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of PX_r16strc4){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BX_r16strc4[b]) continue; const [lo,hi]=BX_r16strc4[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=T&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16strc4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16strc4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r16strc4=(r,u,c)=>OK_r16strc4(r,u)&&V_r16strc4(r,u,c).length>=2;
const F_r16strc4=a=>a.p/a.q, D_r16strc4=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const M_r16strc4=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
if(!SING['kilonewtons a metre']) SING['kilonewtons a metre']='kilonewton a metre';
if(!SING['megapascals']) SING['megapascals']='megapascal';
SING['kilonewton metres a metre of fold line']='kilonewton metre a metre of fold line';
/* fold: a rectangular section's yield stress to its folding moment, σ_y bh²/4, b and h in mm */
const BH_r16strc4=[[100,200],[50,200],[100,300],[60,200],[100,100],[50,400],[80,300]];
const WP_r16strc4=(p,x)=>{ const s=p.b*p.h*p.h; return [[qm(x,Q(s,6000000)),'the first-yield moment, bh²/6, is given'],[qm(x,Q(s,2000000)),'each half’s force is put at the face, not halfway to it'],[qm(x,Q(s,12000000)),'the 12 of the bending sum is used']]; };
T('16·strc4.hinge','16·strc4','megapascals','kilonewton metres of bending','the fold technique',
  q=>{ if(F_r16strc4(q.v)>600) return null; const c=pk(BH_r16strc4.filter(([b,h])=>G_r16strc4(qm(q.v,Q(b*h*h,4000000)),'kilonewton metres of bending',WP_r16strc4({b,h},q.v)))); return c?{b:c[0],h:c[1]}:null; },
  p=>'that is the yield stress of a steel beam of solid section '+p.b+' mm wide and '+p.h+' mm deep; yielded right through, half pulled and half squeezed, it holds its folding moment σ_y bh²/4, and a kilonewton metre is a million newton millimetres: find that moment in kilonewton metres',
  (p,x)=>qm(x,Q(p.b*p.h*p.h,4000000)),
  (p,x)=>V_r16strc4(qm(x,Q(p.b*p.h*p.h,4000000)),'kilonewton metres of bending',WP_r16strc4(p,x)));
/* fold: a folding moment to the even load that folds the beam, 16M_p/L² built in at both ends, 8M_p/L² on simple supports */
const LK_r16strc4=[[4,16],[6,16],[8,16],[2,16],[3,16],[4,8],[6,8],[2,8],[5,8],[10,16]];
const WL_r16strc4=(p,x)=>p.k===16?[[qm(x,Q(12,p.L*p.L)),'the first hinges, at the walls, are taken as the collapse'],[qm(x,Q(8,p.L*p.L)),'only the middle hinge is counted'],[qm(x,Q(16,p.L)),'the span is not squared']]
  :[[qm(x,Q(16,p.L*p.L)),'hinges are counted at the supports too, though they turn freely'],[qm(x,Q(4,p.L*p.L)),'the middle hinge is taken to turn one way only'],[qm(x,Q(8,p.L)),'the span is not squared']];
T('16·strc4.fold','16·strc4','kilonewton metres of bending','kilonewtons a metre','the fold technique',
  q=>{ if(F_r16strc4(q.v)>3000) return null; const c=pk(LK_r16strc4.filter(([L,k])=>G_r16strc4(qm(q.v,Q(k,L*L)),'kilonewtons a metre',WL_r16strc4({L,k},q.v)))); return c?{L:c[0],k:c[1]}:null; },
  p=>'that is the folding moment of a steel beam '+p.L+' m long '+(p.k===16?'built into walls at both ends, which folds with hinges at each wall and at the middle':'resting on two simple supports, which folds with one hinge at the middle')+'; setting the load’s work equal to the hinges’ work gives '+p.k+'M_p/L²: find the even load that folds it, in kilonewtons a metre',
  (p,x)=>qm(x,Q(p.k,p.L*p.L)),
  (p,x)=>V_r16strc4(qm(x,Q(p.k,p.L*p.L)),'kilonewtons a metre',WL_r16strc4(p,x)));
/* fold-line: a square slab's folding moment a metre of fold line to the load that folds it, 24m/L² */
const WY_r16strc4=(p,x)=>[[qm(x,Q(8,p.L*p.L)),'the load’s work is taken over the whole prism, not the pyramid’s third'],[qm(x,Q(24,p.L)),'the side is not squared'],[qm(x,Q(48,p.L*p.L)),'each triangle’s turn is taken over a quarter of the side, not half']];
T('16·strc4.slab','16·strc4','kilonewton metres a metre of fold line','kilopascals','the fold-line technique',
  q=>{ if(F_r16strc4(q.v)>500) return null; const L=pk([4,3,5,6,8,10,2].filter(L=>G_r16strc4(qm(q.v,Q(24,L*L)),'kilopascals',WY_r16strc4({L},q.v)))); return L?{L}:null; },
  p=>'that is the folding moment for each metre of fold line in a square concrete slab '+p.L+' m on a side, resting on walls on all four sides; it folds along its diagonals into four triangles, and setting the load’s work, q times the swept pyramid, equal to the fold lines’ work gives 24m/L²: find the even load that folds it, in kilopascals',
  (p,x)=>qm(x,Q(24,p.L*p.L)),
  (p,x)=>V_r16strc4(qm(x,Q(24,p.L*p.L)),'kilopascals',WY_r16strc4(p,x)));
/* truss: a load at the middle of a deep beam to the pull in the tie, each support's push × run ÷ rise */
const RR_r16strc4=[[Q(3,2),Q(1)],[Q(2),Q(3,2)],[Q(1),Q(3,2)],[Q(2),Q(1)],[Q(3,2),Q(3,2)],[Q(3),Q(2)]];
const WT_r16strc4=(p,x)=>{ const r=qd(p.run,p.rise); return [[qm(x,r),'the whole load is put on one support'],[qm(qd(x,Q(2)),qd(p.rise,p.run)),'run over rise is turned over'],[qd(x,Q(2)),'the tie is given the support’s push']]; };
T('16·strc4.tie','16·strc4','kilonewtons','kilonewtons','the truss technique',
  q=>{ if(F_r16strc4(q.v)>20000) return null; const c=pk(RR_r16strc4.filter(([a,b])=>G_r16strc4(qm(qd(q.v,Q(2)),qd(a,b)),'kilonewtons',WT_r16strc4({run:a,rise:b},q.v)))); return c?{run:c[0],rise:c[1]}:null; },
  p=>'that is a load at the middle of a deep concrete beam on two supports, carried by an imagined truss: two struts slanting down to the supports, each running '+D_r16strc4(p.run)+' m across as it drops '+D_r16strc4(p.rise)+' m, and a steel tie along the bottom; forces that balance at a support lie in proportion to a like triangle’s sides: find the pull in the tie, in kilonewtons',
  (p,x)=>qm(qd(x,Q(2)),qd(p.run,p.rise)),
  (p,x)=>V_r16strc4(qm(qd(x,Q(2)),qd(p.run,p.rise)),'kilonewtons',WT_r16strc4(p,x)));
/* settling: warming of a steel bar held between rigid walls to its springy squeeze, 2.4 MPa a kelvin */
const WQ_r16strc4=x=>[[qd(x,Q(12,5)),'the warming is divided by 2.4'],[qm(x,Q(24)),'the point of 2.4 is lost'],[qm(x,Q(6,5)),'the squeeze is halved, as if the bar grew half its free growth']];
T('16·strc4.squeeze','16·strc4','kelvin','megapascals','the settling technique',
  q=>F_r16strc4(q.v)<=400&&G_r16strc4(qm(q.v,Q(12,5)),'megapascals',WQ_r16strc4(q.v))?{}:null,
  ()=>'that is how far a steel bar held between two rigid walls is warmed; kept from growing, it is squeezed by 2.4 megapascals for each kelvin while it springs back: find the springy squeeze in megapascals',
  (p,x)=>qm(x,Q(12,5)),
  (p,x)=>V_r16strc4(qm(x,Q(12,5)),'megapascals',WQ_r16strc4(x)));
/* settling: a steel's yield stress to the largest daily warming that still settles, twice the yield over 2.4 */
const WS_r16strc4=x=>[[qm(x,Q(5,12)),'the warming at first yield is taken as the limit'],[qm(x,Q(5,3)),'twice the yield is doubled again'],[qm(x,Q(24,5)),'twice the yield is multiplied by 2.4, not divided']];
T('16·strc4.settle','16·strc4','megapascals','kelvin','the settling technique',
  q=>F_r16strc4(q.v)<=500&&G_r16strc4(qm(q.v,Q(5,6)),'kelvin',WS_r16strc4(q.v))?{}:null,
  ()=>'that is the yield stress of a steel bar held between rigid walls and warmed and cooled every day; it is squeezed 2.4 megapascals for each kelvin while it springs back, and it settles while the springy swing is at most twice its yield stress: find the largest daily warming that still settles, in kelvin',
  (p,x)=>qm(x,Q(5,6)),
  (p,x)=>V_r16strc4(qm(x,Q(5,6)),'kelvin',WS_r16strc4(x)));
/* settling: a springy swing between the yield stress and twice it to the locked-in pull it leaves, the swing less the yield */
const WK_r16strc4=(p,x)=>[[x,'the whole springy swing is taken as locked in'],[M_r16strc4(Q(2*p.y),x),'the room left before it yields both ways is given'],[Q(p.y),'the yield stress itself is taken as locked in']];
T('16·strc4.locked','16·strc4','megapascals','megapascals','the settling technique',
  (q,c)=>{ const v=F_r16strc4(q.v); const y=pk([240,200,250,300,275,355,180,150].filter(y=>v>y&&v<2*y&&G_r16strc4(M_r16strc4(q.v,Q(y)),'megapascals',WK_r16strc4({y},q.v)))); return y?{y}:null; },
  p=>'that is the springy squeeze a day’s warming would put in a steel bar held between rigid walls, more than its yield stress of '+p.y+' megapascals but less than twice it; the bar stops at its yield and shortens for good, and cooled back by the full springy swing it ends pulled: find that locked-in pull in megapascals',
  (p,x)=>M_r16strc4(x,Q(p.y)),
  (p,x)=>V_r16strc4(M_r16strc4(x,Q(p.y)),'megapascals',WK_r16strc4(p,x)),{par:1});
/* missing-column: a floor beam's load a metre to its bending across the gap of a lost column, w(2s)²/8 */
const WG_r16strc4=(p,x)=>[[qm(x,Q(p.s*p.s,8)),'the old span between columns is used'],[qm(x,Q(p.s,4)),'the doubled span is not squared'],[qm(x,Q(p.s*p.s)),'the quarter for a load at one point is used on the doubled span']];
T('16·strc4.gap','16·strc4','kilonewtons a metre','kilonewton metres of bending','the missing-column technique',
  q=>{ if(F_r16strc4(q.v)>200) return null; const s=pk([6,4,5,8,3,7].filter(s=>G_r16strc4(qm(q.v,Q(s*s,2)),'kilonewton metres of bending',WG_r16strc4({s},q.v)))); return s?{s}:null; },
  p=>'that is the ordinary load a metre on a floor beam over columns '+p.s+' m apart; one column below is removed on paper, and the beam must bridge twice the span, its bending at mid-gap the load a metre times the span squared over 8: find that bending in kilonewton metres',
  (p,x)=>qm(x,Q(p.s*p.s,2)),
  (p,x)=>V_r16strc4(qm(x,Q(p.s*p.s,2)),'kilonewton metres of bending',WG_r16strc4(p,x)));
/* missing-column: the simple-beam moment across the gap to the pull in the hanging ties, T = M ÷ δ */
const DL_r16strc4=[Q(1),Q(1,2),Q(3,2),Q(2),Q(3,4),Q(5,4)];
const WH_r16strc4=(p,x)=>[[qm(x,p.d),'the moment is multiplied by the sag'],[qd(x,qm(Q(2),p.d)),'the pull is shared between the ties on the two sides of the gap'],[qm(x,Q(2)),'the sag is left out and the pull doubled for a sudden drop, though the load here is the ordinary one']];
T('16·strc4.hang','16·strc4','kilonewton metres of bending','kilonewtons','the missing-column technique',
  q=>{ if(F_r16strc4(q.v)>20000) return null; const d=pk(DL_r16strc4.filter(d=>G_r16strc4(qd(q.v,d),'kilonewtons',WH_r16strc4({d},q.v)))); return d?{d}:null; },
  p=>'that is the simple-beam bending across the gap left by a lost column, under the ordinary load; the floor sags '+D_r16strc4(p.d)+' m and hangs like a rope, whose pull times its sag carries that bending: find the pull in the ties, in kilonewtons',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r16strc4(qd(x,p.d),'kilonewtons',WH_r16strc4(p,x)));
/* half-built: a deck's weight a metre to the bending at the pier while its front hangs free a metres out, wa²/2 */
const WR_r16strc4=(p,x)=>[[qm(x,Q(p.a*p.a,8)),'the 8 of a beam on two supports is used'],[qm(x,Q(p.a*p.a)),'the weight is put at the front end, not halfway out'],[qm(x,Q(p.a,2)),'the reach is not squared']];
T('16·strc4.reach','16·strc4','kilonewtons a metre','kilonewton metres of bending','the half-built technique',
  q=>{ if(F_r16strc4(q.v)>300) return null; const a=pk([16,10,12,20,24,30,40,8].filter(a=>G_r16strc4(qm(q.v,Q(a*a,2)),'kilonewton metres of bending',WR_r16strc4({a},q.v)))); return a?{a}:null; },
  p=>'that is the weight a metre of a bridge deck being pushed out over its piers, its front hanging free '+p.a+' m past the last pier like a plank fixed at one end: find the bending at that pier, in kilonewton metres',
  (p,x)=>qm(x,Q(p.a*p.a,2)),
  (p,x)=>V_r16strc4(qm(x,Q(p.a*p.a,2)),'kilonewton metres of bending',WR_r16strc4(p,x)));
/* felling: a chimney's height to the height above the hinge where a falling stack bends most, a third */
const WF_r16strc4=x=>[[qm(x,Q(1,2)),'the bending is taken to be greatest halfway up'],[qm(x,Q(2,3)),'the third is measured down from the top'],[qm(x,Q(1,4)),'a quarter is taken, as if the stack were a plank with a load at its tip']];
T('16·strc4.third','16·strc4','metres','metres','the felling technique',
  q=>F_r16strc4(q.v)<=300&&F_r16strc4(q.v)>=6&&G_r16strc4(qm(q.v,Q(1,3)),'metres',WF_r16strc4(q.v))?{}:null,
  ()=>'that is the height of a brick chimney cut at its base to fall along a chosen line; while it turns about the brick left as a hinge, the bending in it is greatest a third of its height above the hinge: find how high above the hinge it is most likely to break in mid-fall, in metres',
  (p,x)=>qm(x,Q(1,3)),
  (p,x)=>V_r16strc4(qm(x,Q(1,3)),'metres',WF_r16strc4(x)));
//@src
S('16·strc4.s_stack','16·strc4','metres','a chimney to fell',()=>{ const n=pk([30,45,60,75,90]), w=pk(WHO); return {v:Q(n),story:w+' surveys an old brick factory chimney to be felled at '+AT()+': it stands '+n+' m tall.'}; });
S('16·strc4.s_steel','16·strc4','megapascals','the yield stress of a steel',()=>{ const n=pk([240,250,275,300,355]), w=pk(WHO); return {v:Q(n),story:w+' reads from a maker’s sheet at '+AT()+' that a structural steel yields at '+n+' megapascals.'}; });
S('16·strc4.s_slab','16·strc4','kilonewton metres a metre of fold line','a slab’s folding moment',()=>{ const n=pk([6,8,9,10,12,15,16,20]), w=pk(WHO); return {v:Q(n),story:w+' reads from the drawings of a concrete floor at '+AT()+' that its slab folds at '+n+' kilonewton metres for each metre of fold line.'}; });
S('16·strc4.s_deck','16·strc4','kilonewtons a metre','a bridge deck’s weight a metre',()=>{ const n=pk([100,120,150,200,250]), w=pk(WHO); return {v:Q(n),story:w+' works out the weight of a concrete bridge deck at '+AT()+': '+n+' kilonewtons on each metre of its length.'}; });
