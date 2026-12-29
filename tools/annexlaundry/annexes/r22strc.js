/* 22·strc How Do Repeated Corrections Settle a Structure? (beams and frames, rung 22). Techniques: release, three-moment,
   turn-a-joint, lock-and-release, ponding. Numbers only from the page: middle post R = 5/4 wL (L one span), end posts 3/8 wL;
   three-moment line M_A L₁ + 2M_B(L₁ + L₂) + M_C L₂ = −w₁L₁³/4 − w₂L₂³/4; held-end moments wL²/12 (both held) and wL²/8 (far end
   pinned); half of a moment is carried to a held far end; the joint solve EIθ = wL₁L₂(L₂ − L₁)/48 (4 m and 6 m at 20 kN/m give 20);
   shares by cost of turning, 3/L toward a pin and 4/L to a held end; corrections settle at the first over 1 − r; the sag settles at
   s₀/(1 − r). Spans, loads and shares other than the page's are cases (the deck of 4, 5, 4 m gives 945/23, not a fraction a learner
   is dealt, so three equal spans are used, where the line gives wL²/10). All techniques linked. */
//@nl
const W3_r22strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* turn-a-joint: one free joint between two held ends; EIθ = wL₁L₂(L₂ − L₁)/48 */
nl('22·strc.joint',{cite:'the turn-a-joint technique',mk:()=>{ const [a,b]=pick([[4,6],[2,4],[3,6],[2,6],[4,8],[3,5]]); return {a,b}; },
  say:(p,x,nm)=>'a beam held level by walls at both ends runs over a column between them, with spans of '+p.a+' m and '+p.b+' m and an even load of '+nm+' kN on each metre; write each end’s moment at the column as its held-end moment plus 4EI/L times the turn, make the joint balance, and give EI times the turn there, in kN m²',
  f:(x,p)=>qpos(x)?qm(x,Q(p.a*p.b*(p.b-p.a),48)):null,
  w:(x,p)=>W3_r22strc(qm(x,Q(p.a*p.b*(p.b-p.a),48)),[['a turn is taken to cost EI/L, not 4EI/L',qm(x,Q(p.a*p.b*(p.b-p.a),12))],['a turn is taken to cost 2EI/L, the far end’s share',qm(x,Q(p.a*p.b*(p.b-p.a),24))],['the out-of-balance is given, not shared by the cost of turning',qm(x,Q(p.b*p.b-p.a*p.a,12))]]),
  ln:(x,p,r)=>'EIθ = '+qs(x)+'('+p.b+'² − '+p.a+'²)/12 ÷ (4/'+p.a+' + 4/'+p.b+') = '+r});
/* lock-and-release: the share of a left-over moment taken by a span held at its far end, beside an end span pinned at its far end */
nl('22·strc.dist',{cite:'the lock-and-release technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'at a released joint, an end span '+nm+' m long is pinned at its far end and a middle span '+p.b+' m long is held at its far end, one stiffness throughout; give the middle span’s share of the joint’s left-over moment',
  f:(x,p)=>qpos(x)&&x.q<=4?qd(Q(4,p.b),qa(qd(Q(3),x),Q(4,p.b))):null,
  w:(x,p)=>{ const r=qd(Q(4,p.b),qa(qd(Q(3),x),Q(4,p.b))); return W3_r22strc(r,[['the left-over is shared by lengths',qd(x,qa(x,Q(p.b)))],['the end span’s share is given',qsub(Q(1),r)],['the carry, half the share, is given',qm(r,Q(1,2))],['both spans are costed as held at the far end, 4EI/L',qd(Q(4,p.b),qa(qd(Q(4),x),Q(4,p.b)))]]); },
  ln:(x,p,r)=>'(4/'+p.b+') ÷ (3/'+qs(x)+' + 4/'+p.b+') = '+r});
/* lock-and-release: the corrections at a joint, a geometric sum of the first left-over with ratio k */
nl('22·strc.sum',{cite:'the lock-and-release technique',mk:()=>({k:pick([Q(1,4),Q(1,3),Q(1,2),Q(1,5),Q(2,5)])}),
  say:(p,x,nm)=>'locking and releasing joints leaves a first left-over of '+nm+' kN m at a joint, and each round carries back '+qs(p.k)+' of the last; give all the corrections at that joint added together, in kN m',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.k)):null,
  w:(x,p)=>W3_r22strc(qd(x,qsub(Q(1),p.k)),[['the rounds are stopped after the second',qm(x,qa(Q(1),p.k))],['the first left-over is left out of the sum',qd(qm(x,p.k),qsub(Q(1),p.k))],['the ratio is added below, not taken off',qd(x,qa(Q(1),p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.k)+') = '+r});
sd('22·strc.values','22·strc','loads, spans and left-over moments',()=>pick([pick([20,10,5,12,24,15]),pick([2,3,4,5,6]),pick([Q(5,3),Q(3,2),2,6,9,12])]));
//@st
const F4_r22strc=v=>{ if(!v||!(v.p>0)) return false; for(let E=-9;E<=9;E+=3){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r22strc=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||(si&&!F4_r22strc(v))||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* release: kilonewtons a metre on a joist over two equal spans to the middle post's push, 5/4 wL */
T('22·strc.post','22·strc','kilonewtons a metre','kilonewtons','the release technique',
  q=>{ if(qf(q.v)>200) return null; const L=pk([2,3,4,5,6].filter(L=>F4_r22strc(qm(q.v,Q(5*L,4))))); return L?{L}:null; },
  p=>'that is the even load on a joist over two equal spans of '+p.L+' m, on three posts, one at each end and one in the middle; take the middle post away, find the sag that opens there, and push it shut again: find the middle post’s push, in kilonewtons',
  (p,x)=>qm(x,Q(5*p.L,4)),
  (p,x)=>V3_r22strc(qm(x,Q(5*p.L,4)),[[qm(x,Q(p.L)),'the joist is cut into two separate spans, so the middle post takes one span’s load'],[qm(x,Q(2*p.L)),'the whole joist’s load is put on the middle post'],[qm(x,Q(3*p.L,8)),'an end post’s push is given'],[qm(x,Q(5*p.L,8)),'the push is halved, as if each half sagged alone']],1));
/* turn-a-joint: kilonewtons of even load on a span held level at both ends to its held-end moment, wL²/12 = WL/12 */
T('22·strc.held','22·strc','kilonewtons','kilonewton metres of bending','the turn-a-joint technique',
  q=>{ if(qf(q.v)>600) return null; const L=pk([2,3,4,6,8].filter(L=>nice(qm(q.v,Q(L,12)))&&qf(q.v)*L/12<=999)); return L?{L}:null; },
  p=>'that is the whole load on a span of '+p.L+' m, spread evenly along it, whose two ends are held level, as a floor beam cast solid into its walls: find the held-end moment at each end, in kilonewton metres',
  (p,x)=>qm(x,Q(p.L,12)),
  (p,x)=>V3_r22strc(qm(x,Q(p.L,12)),[[qm(x,Q(p.L,8)),'the moment for a span pinned at its far end, wL²/8, is used'],[qd(x,Q(12)),'the span’s length is left out'],[qm(x,Q(p.L,24)),'the bending at the middle of the span is given, not at its held ends']]));
/* turn-a-joint: a moment on the near end of a span with its far end held: half is carried over */
T('22·strc.carry','22·strc','kilonewton metres of bending','kilonewton metres of bending','the turn-a-joint technique',
  q=>qf(q.v)<=2000&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is a moment put on the near end of a span whose far end is held from turning; the far end must stay level, so it takes a moment of its own: find the moment carried over to the far end, in kilonewton metres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r22strc(qd(x,Q(2)),[[x,'the held far end is taken to take the whole moment'],[qd(x,Q(4)),'the carry is halved twice'],[qd(x,Q(3)),'the near end’s turn share, a third, is used as the carry']]));
/* three-moment: kilonewtons of even load on each of three equal spans of a deck to the moment over each inner support, WL/10 */
T('22·strc.three','22·strc','kilonewtons','kilonewton metres of bending','the three-moment technique',
  q=>{ if(qf(q.v)>600) return null; const L=pk([2,3,4,5,6,8,10].filter(L=>nice(qm(q.v,Q(L,10)))&&qf(q.v)*L/10<=999)); return L?{L}:null; },
  p=>'that is the load on each span of a deck over four supports with three equal spans of '+p.L+' m, spread evenly, one stiffness throughout; cut it over each inner support, put back the moment there as the unknown, and let the turns of the two spans agree there: find the size of the moment over each inner support, in kilonewton metres',
  (p,x)=>qm(x,Q(p.L,10)),
  (p,x)=>V3_r22strc(qm(x,Q(p.L,10)),[[qm(x,Q(p.L,8)),'the middle span is taken to bend alone, wL²/8'],[qm(x,Q(p.L,6)),'the 2 on the middle term is dropped'],[qm(x,Q(p.L,12)),'a held-end moment, wL²/12, is used'],[qm(x,Q(p.L,20)),'the moment is shared over both inner supports, as if halved']]));
/* ponding: a flat roof's first sag to where the sag settles, s₀/(1 − r) */
T('22·strc.pond','22·strc','millimetres','millimetres','the ponding technique',
  q=>{ if(qf(q.v)>100) return null; const r=pk([Q(3,10),Q(1,2),Q(1,4),Q(1,5),Q(2,5),Q(1,3)].filter(r=>F4_r22strc(qd(q.v,qa(Q(1),qn(r)))))); return r?{r}:null; },
  p=>'that is the first sag of a flat roof’s joist under water from a blocked drain; the hollow holds more water, and each sag adds a share '+qs(p.r)+' of itself: find where the sag settles, in millimetres',
  (p,x)=>qd(x,qa(Q(1),qn(p.r))),
  (p,x)=>V3_r22strc(qd(x,qa(Q(1),qn(p.r))),[[qm(x,qa(Q(1),p.r)),'only one round of extra water is counted'],[qd(qm(x,p.r),qa(Q(1),qn(p.r))),'only the extra sag is given'],[qd(x,p.r),'the sag is divided by the share, not by one less it'],[qd(x,qa(Q(1),p.r)),'the share is added below, not taken off']],1));
//@src
S('22·strc.s_joist','22·strc','kilonewtons a metre','a joist’s even load',()=>{ const n=pk([Q(3,2),Q(2),Q(3),Q(5),Q(10),Q(20)]), w=pk(WHO); return {v:n,story:w+' works out the even load on a floor joist at '+AT()+': '+(n.q===1?String(n.p):'1.5')+' kilonewtons on each metre.'}; });
S('22·strc.s_sag','22·strc','millimetres','a flat roof’s first sag',()=>{ const n=pk([6,7,8,10,12,14]), w=pk(WHO); return {v:Q(n),story:w+' works out how far a flat roof’s joist first sags under water from a blocked drain at '+AT()+': '+n+' millimetres.'}; });
