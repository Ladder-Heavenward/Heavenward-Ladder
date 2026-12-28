/* 12·auto4 What Holds a Car Together? (road vehicles, rung 12). Techniques: ladder, count-the-bars, shell, twist-stiffness, white-body,
   body-twist. Numbers only from the page: a bed load spread over the span between the axles, each rail half of it, bending w l² ÷ 8 at the
   middle (9,000 N over 3 m); bars needed 3 × joints − 6, a box 8 joints 12 edges, boxes end to end one diagonal on each outer face;
   rig forces 4,000 N, 1.5 m apart; twist stiffness 20,000 or 7,500 N m a degree; springs and bars 1,500 N m a degree, lean 1 + that over
   the shell's; strength-sized part 1.8 mm × 400 ÷ 600; seam welds every 30 mm; a bus 12 m long, track 2.1 m, door 1.2 m wide.
   Other spans, spacings and stiffnesses are made-up cases, said as such.
   No link: the shell technique says why closed boxes resist twist (worked on rung 16), not an amount; the body-twist door skew uses the
   page's "a fifty-seventh", which gives no exact case, so only its share-of-the-turn step is linked. */
//@nl
const W3_r12auto4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* count-the-bars: a cage of bars loaded along their lengths needs at least 3 × joints − 6 bars */
nl('12·auto4.bars',{cite:'the count-the-bars technique',mk:()=>({}),
  say:(p,x,nm)=>'a cage of tubes loaded only along their lengths has '+nm+' joints; give the fewest bars it needs to hold its shape',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=300?Q(3*n-6):null; },
  w:x=>{ const n=wh(x); return W3_r12auto4(Q(3*n-6),[['the six ways the whole cage can move as one stiff body are not taken off',Q(3*n)],['two ways a joint are counted, as for a flat frame',Q(2*n-3)],['the six are added, not taken off',Q(3*n+6)]]); },
  ln:(x,p,r)=>'bars needed = 3 × '+qs(x)+' − 6 = '+r});
/* count-the-bars: k boxes of tubes end to end need one diagonal on each outer face, 4k sides and 2 ends */
nl('12·auto4.boxes',{cite:'the count-the-bars technique',mk:()=>({}),
  say:(p,x,nm)=>'a cage is '+nm+' boxes of tubes set end to end, the faces they share left open; give how many diagonals it needs, one on each outer face',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(4*n+2):null; },
  w:x=>{ const n=wh(x); return W3_r12auto4(Q(4*n+2),[['each box is given a diagonal on all six of its faces',Q(6*n)],['the two end faces are forgotten',Q(4*n)],['the shared faces are braced too',Q(5*n+1)],['the whole bar count is given, not the diagonals',Q(12*n+6)]]); },
  ln:(x,p,r)=>'outer faces = 4 × '+qs(x)+' + 2 = '+r});
/* twist-stiffness: the front leans 1 + (springs ÷ shell) degrees for each degree the springs alone would lean */
nl('12·auto4.lean',{cite:'the twist-stiffness technique',mk:()=>({}),
  say:(p,x,nm)=>'a car’s shell is '+nm+' times as stiff in twist as its front springs and bars, and the shell’s twist adds to the springs’ lean; give the degrees the front leans under a turning effect that would lean the springs alone one degree',
  f:x=>qpos(x)&&qlt(Q(1),x)?qa(Q(1),qi(x)):null,
  w:x=>W3_r12auto4(qa(Q(1),qi(x)),[['only the shell’s twist is counted',qi(x)],['the shell is taken as rigid',Q(1)],['the ratio is turned over',qa(Q(1),x)],['the shell’s twist is taken off the lean',qsub(Q(1),qi(x))]]),
  ln:(x,p,r)=>'lean = 1 + 1 ÷ '+qs(x)+' = '+r});
/* white-body: welds along a seam, one every s mm */
nl('12·auto4.welds',{cite:'the white-body technique',mk:()=>({s:pick([20,25,30,40,50])}),
  say:(p,x,nm)=>'a seam of a white body is '+nm+' metres long, spot-welded every '+p.s+' mm; give how many welds it takes',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(1000,p.s)); return r.q===1&&r.p>=10&&r.p<=999?r:null; },
  w:(x,p)=>W3_r12auto4(qm(x,Q(1000,p.s)),[['the metres are taken as centimetres',qm(x,Q(100,p.s))],['the metres are not turned into millimetres',qd(x,Q(p.s))],['two sheets are counted as two welds a spot',qm(x,Q(2000,p.s))]]),
  ln:(x,p,r)=>'welds = '+qs(x)+' × 1000 ÷ '+p.s+' = '+r});
sd('12·auto4.counts','12·auto4','joints, boxes, stiffness ratios and seam lengths',()=>pick([pick([4,5,6,8,10,12,16,20]),pick([2,3,4,5,6]),pick([2,3,4,5,6,10,12]),pick([Q(3,2),Q(3),Q(9,2),Q(6),Q(9,10)])]));
//@st
const DS_r12auto4=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const V3_r12auto4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ladder: the load on a ladder frame's bed to the bending at the middle of each rail, W ÷ 2 spread over l, (W ÷ 2l) l² ÷ 8 = W l ÷ 16 */
T('12·auto4.rail','12·auto4','newtons','newton metres of bending','the ladder technique',
  q=>{ const L=pk([Q(2),Q(3),Q(4),Q(5,2)].filter(L=>nice(qm(q.v,qd(L,Q(16)))))); return L?{L}:null; },
  p=>'that is the load spread evenly over the bed of a ladder frame whose axles are '+DS_r12auto4(p.L)+' m apart; each of the two rails carries half of it spread along the span and bends hardest at its middle, by the load a metre times the span squared over 8: find that bending in newton metres',
  (p,x)=>qm(x,qd(p.L,Q(16))),
  (p,x)=>V3_r12auto4(qm(x,qd(p.L,Q(16))),[[qm(x,qd(p.L,Q(8))),'the load is not shared between the two rails'],[qm(x,qd(qm(p.L,p.L),Q(16))),'the rail’s share is used as the load a metre, not spread over the span'],[qm(x,qd(p.L,Q(4))),'the rail’s share is taken as one weight at the middle'],[qm(x,qd(p.L,Q(32))),'the rail’s share is halved again for the middle']]));
/* twist-stiffness: the two rig forces, F each, d apart, to the turning effect F × d */
T('12·auto4.rig','12·auto4','newtons','newton metres of turning push','the twist-stiffness technique',
  q=>{ const d=pk([Q(3,2),Q(1),Q(6,5),Q(2)].filter(d=>nice(qm(q.v,d)))); return d?{d}:null; },
  p=>'that is each of two forces on a twist rig, one pushing a shell’s front up on one side and one pulling it down on the other, '+DS_r12auto4(p.d)+' m apart; together they make a turning effect of one force times the distance between them: find it in newton metres',
  (p,x)=>qm(x,p.d),
  (p,x)=>V3_r12auto4(qm(x,p.d),[[qm(x,qm(p.d,Q(2))),'both forces are counted at the full distance'],[qm(x,qd(p.d,Q(2))),'the distance is halved, as if each force acted about the middle alone'],[qd(x,p.d),'the force is divided by the distance']]));
/* twist-stiffness: a turning effect across one axle to the twist it makes, over the shell's twist stiffness in N m a degree */
T('12·auto4.twist','12·auto4','newton metres of turning push','degrees of angle','the twist-stiffness technique',
  q=>{ const k=pk([20000,7500,10000,15000,30000,1500].filter(k=>{ const v=qd(q.v,Q(k)); return nice(v)&&qf(v)<=30; })); return k?{k}:null; },
  p=>p.k===1500?'that is the turning effect leaning a car’s body on its front springs and bars alone, which resist its lean with 1,500 newton metres a degree: find the lean it makes in degrees':'that is the turning effect put across one axle of a car’s shell, the other axle held; the shell’s twist stiffness is '+p.k.toLocaleString('en-US')+' newton metres a degree: find the twist it makes in degrees',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V3_r12auto4(qd(x,Q(p.k)),[[qd(x,Q(2*p.k)),'the turning effect is shared between the two ends'],[qd(qm(x,Q(2)),Q(p.k)),'the turning effect is counted twice, once for each force'],[qd(Q(p.k),x),'the stiffness is divided by the turning effect']]));
/* body-twist: a body's twist end to end to the turn across a door opening, its share of the length */
T('12·auto4.door','12·auto4','degrees of angle','degrees of angle','the body-twist technique',
  q=>{ const c=pk([[Q(6,5),12],[Q(1),10],[Q(3,2),12],[Q(1),12],[Q(6,5),10]].filter(([w,L])=>nice(qm(q.v,qd(w,Q(L)))))); return c?{w:c[0],L:c[1]}:null; },
  p=>'that is how far a bus body '+p.L+' m long twists from one end to the other; a door opening '+DS_r12auto4(p.w)+' m wide in its side takes its share of the twist by its width over the length: find the turn across the door in degrees',
  (p,x)=>qm(x,qd(p.w,Q(p.L))),
  (p,x)=>V3_r12auto4(qm(x,qd(p.w,Q(p.L))),[[qd(x,Q(p.L)),'the turn is shared out a metre at a time and the width left out'],[qm(x,qd(Q(p.L),p.w)),'the share is turned upside down'],[qm(x,qd(p.w,Q(2*p.L))),'the door is taken to twist only on one side of the middle']]));
/* white-body: a part sized by strength, thickness × old strength ÷ new strength (400 to 600 N/mm²) */
T('12·auto4.steel','12·auto4','millimetres','millimetres','the white-body technique',
  q=>qf(q.v)>=0.5&&qf(q.v)<=6&&nice(qm(q.v,Q(2,3)))?{}:null,
  ()=>'that is the thickness of a door-ring part of a white body made of steel of 400 newtons a square millimetre; it must not give way, so remade in steel of 600 it can be thinner by the strengths’ ratio: find the new thickness in millimetres',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>V3_r12auto4(qm(x,Q(2,3)),[[qm(x,Q(3,2)),'the strengths’ ratio is used upside down'],[x,'the part is sized as if its job were stiffness, which a stronger steel does not change'],[qm(x,Q(1,3)),'the third saved is given, not the thickness left']]));
//@src
S('12·auto4.s_bed','12·auto4','newtons','a load in a pickup’s bed',()=>{ const n=pk([3000,4800,6000,8000,9000]), w=pk(WHO); return {v:Q(n),story:w+' loads a pickup’s bed at '+AT()+': the load weighs '+n.toLocaleString('en-US')+' N.'}; });
S('12·auto4.s_rig','12·auto4','newtons','a twist rig',()=>{ const n=pk([2000,3000,4000,5000]), w=pk(WHO); return {v:Q(n),story:w+' sets up a twist rig at '+AT()+': each ram pushes on a car’s shell with '+n.toLocaleString('en-US')+' N.'}; });
