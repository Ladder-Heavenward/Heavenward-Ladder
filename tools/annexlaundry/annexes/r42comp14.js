/* 42·comp14 How Does a Robot Find a Way Round Obstacles? (computing, rung 42). Techniques: wave-numbering, shrink-to-a-point,
   downhill, random-roadmap, grown-tree, clash-cone, reach-window.
   Numbers from the page: a cell numbered k has neighbours k − 1, k, k + 1, so a remainder by 3 or a mark for blocked or empty, two
   bits a cell, is enough; a disc robot of radius r grows every block by r; the pull ½k|x − g|²; a grid of 100 steps on each of six
   angles has 100⁶ cells; N placings all miss a passage filling a share p with chance (1 − p)ᴺ; two carts grow to a disc of radius
   a + b and A moves, seen from B, at its velocity less B's; each takes half the change; an arc of radius v/ω; room to stop v²/(2a).
   Robot radii, speeds, turn rates, braking and shares are cases, said as cases.
   Stations: shrink-to-a-point (centimetres of a block's radius to centimetres grown), clash-cone (metres a second to metres a second
   seen from the other cart), reach-window (metres a second to metres of stopping room, and to metres of arc radius). No new units.
   No link: the grown-tree technique picks random points and nearest nodes, and names no count or amount. */
//@nl
const W_r42comp14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42comp14=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* wave-numbering: each cell keeps a remainder by 3 or a mark for blocked or empty, four marks in all, two bits */
nl('42·comp14.bits',{cite:'the wave-numbering technique',mk:()=>({}),
  say:(p,x,nm)=>'a circuit board grid has '+nm+' cells, and each keeps only its wave number’s remainder by 3 or a mark for blocked or for empty; give how many bits the whole grid needs',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp14(Q(2*n),[['one bit a cell is taken to hold the three remainders',n],['the four marks are taken as four bits',4*n],['the blocked and empty marks are forgotten, but the three remainders are given a bit each',3*n]]); },
  ln:(x,p,r)=>'3 remainders + 2 marks fit in 2 bits: 2 · '+qs(x)+' = '+r});
/* wave-numbering: the target numbered k is k steps from the source, so the track walked back covers k + 1 cells */
nl('42·comp14.track',{cite:'the wave-numbering technique',mk:()=>({}),
  say:(p,x,nm)=>'the target pin is first numbered '+nm+' in the waves from the source, numbered 0; give how many cells the shortest track covers, both pins’ cells included',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=900?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp14(Q(n+1),[['the steps are counted, not the cells',n],['the pins’ cells are left out',n-1],['every cell numbered up to the target is counted twice, there and back',2*n]]); },
  ln:(x,p,r)=>qs(x)+' steps join '+qs(x)+' + 1 cells: '+r});
/* downhill: the pull of the bowl is ½k d², d the distance to the goal */
nl('42·comp14.pull',{cite:'the downhill technique',mk:()=>({k:pick([Q(1),Q(2),Q(1,2),Q(4)])}),
  say:(p,x,nm)=>'a lawn robot stands '+nm+' metres from the goal, far from every bed, and the bowl’s pull is ½k times the distance squared with k = '+qs(p.k)+'; give the field’s value there',
  f:(x,p)=>x.p>0&&x.q<=3&&x.p<=40?G_r42comp14(qm(qm(Q(1,2),p.k),qm(x,x))):null,
  w:(x,p)=>W_r42comp14(qm(qm(Q(1,2),p.k),qm(x,x)),[['the half is left off',qm(p.k,qm(x,x))],['the distance is not squared',qm(qm(Q(1,2),p.k),x)],['k is left out',qm(Q(1,2),qm(x,x))],['the distance is doubled, not squared',qm(p.k,x)]]),
  ln:(x,p,r)=>'½ · '+qs(p.k)+' · '+qs(x)+'² = '+r});
/* random-roadmap: a grid of s steps on each of j angles has sʲ cells */
nl('42·comp14.grid',{cite:'the random-roadmap technique',mk:()=>({j:pick([2,3])}),
  say:(p,x,nm)=>'an arm with '+p.j+' joints is placed by '+p.j+' angles, and a grid takes '+nm+' steps on each angle; give how many cells the grid of placings has',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=2&&Math.pow(s,p.j)<=999?Q(Math.pow(s,p.j)):null; },
  w:(x,p)=>{ const s=wh(x); return s===null?[]:W_r42comp14(Q(Math.pow(s,p.j)),[['the steps are multiplied by the joints, not raised to them',s*p.j],['the joints are raised to the steps',Math.pow(p.j,s)],['one angle too many is counted',Math.pow(s,p.j+1)]]); },
  ln:(x,p,r)=>qs(x)+(p.j===2?'²':'³')+' = '+r});
/* random-roadmap: N independent placings all miss a passage filling a share p with chance (1 − p)ᴺ */
nl('42·comp14.miss',{cite:'the random-roadmap technique',mk:()=>({p:pick([Q(1,2),Q(1,3),Q(1,2),Q(2,3)])}),
  say:(p,x,nm)=>'a narrow passage fills a share '+qs(p.p)+' of the placing space, and '+nm+' placings are drawn at random, each on its own; give the chance that every one of them misses it',
  f:(x,p)=>{ const N=wh(x); if(N===null||N<1||N>3) return null; let r=Q(1); for(let i=0;i<N;i++) r=qm(r,qa(Q(1),qn(p.p))); return G_r42comp14(r); },
  w:(x,p)=>{ const N=wh(x); if(N===null) return []; let r=Q(1), h=Q(1); for(let i=0;i<N;i++){ r=qm(r,qa(Q(1),qn(p.p))); h=qm(h,p.p); } return W_r42comp14(r,[['the chance that every one hits it is given',h],['the chance that some placing finds it is given',qa(Q(1),qn(r))],['one placing’s miss is taken for all',qa(Q(1),qn(p.p))],['the misses are added, not multiplied',qm(Q(N),qa(Q(1),qn(p.p)))]]); },
  ln:(x,p,r)=>'(1 − '+qs(p.p)+')^'+qs(x)+' = '+r});
/* clash-cone: when both carts steer by the cone, each takes half the change that would clear it */
nl('42·comp14.half',{cite:'the clash-cone technique',mk:()=>({}),
  say:(p,x,nm)=>'two carts both steer by the clash cone, and the change of velocity that clears the cone is '+nm+' metres a second; give the change one cart makes',
  f:x=>x.p>0&&x.q<=6&&x.p<=900?qd(x,Q(2)):null,
  w:x=>W_r42comp14(qd(x,Q(2)),[['each cart makes the whole change, so they swing out and back',x],['the change is made twice over',qm(x,Q(2))],['the change is shared four ways',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('42·comp14.counts','42·comp14','cells, steps and placings',()=>pick([pick([1,2,3]),pick([4,5,6,8,9,10]),pick([12,16,20,25,40,60,100])]));
//@st
const OK_r42comp14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r42comp14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42comp14(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r42comp14=(a,b)=>qa(a,qn(b));
const dec_r42comp14=v=>String(v.p/v.q);
/* shrink-to-a-point: a round block of radius x grows by the robot's radius r, x + r */
T('42·comp14.grow','42·comp14','centimetres','centimetres','the shrink-to-a-point technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p/q.v.q>200) return null; const r=pk([10,12,15,16,18,20].filter(r=>{ const v=qa(q.v,Q(r)); return OK_r42comp14(v)&&V_r42comp14(v,[[q.v,''],[qa(q.v,Q(2*r)),''],[Q(r),''],[qa(qm(q.v,Q(2)),Q(r)),'']]).length===3; })); return r?{r}:null; },
  p=>'that is the radius of a round table leg, and a floor cleaner shaped as a disc of radius '+p.r+' cm touches it exactly when its centre comes within its own radius of the leg: find the radius of the grown leg its centre must keep out of, in centimetres',
  (p,x)=>qa(x,Q(p.r)),
  (p,x)=>V_r42comp14(qa(x,Q(p.r)),[[x,'the leg is not grown, as if the cleaner were a point'],[qa(x,Q(2*p.r)),'the leg is grown by the cleaner’s width, not its radius'],[Q(p.r),'the leg is taken as a point'],[qa(qm(x,Q(2)),Q(p.r)),'the leg’s width is used for its radius']]),{par:1});
/* clash-cone: cart A's velocity seen from cart B is A's less B's */
T('42·comp14.seen','42·comp14','metres a second','metres a second','the clash-cone technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p/q.v.q>30) return null; const u=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(1,4)].filter(u=>{ const v=sub_r42comp14(q.v,u); return v.p>0&&OK_r42comp14(v)&&V_r42comp14(v,[[qa(q.v,u),''],[q.v,''],[u,''],[qd(q.v,u),'']]).length===3; })); return u?{u}:null; },
  p=>'that is the speed of a warehouse cart A along an aisle, and cart B ahead of it rolls the same way at '+dec_r42comp14(p.u)+' metre'+(qe(p.u,Q(1))?'':'s')+' a second; seen from B, A moves at its own velocity less B’s: find A’s speed seen from B, in metres a second',
  (p,x)=>sub_r42comp14(x,p.u),
  (p,x)=>V_r42comp14(sub_r42comp14(x,p.u),[[qa(x,p.u),'B’s velocity is added, not taken away'],[x,'B is taken to stand still, judged by its place alone'],[p.u,'B’s own speed is given'],[qd(x,p.u),'the speeds are divided']]),{par:1});
/* reach-window: a robot at speed v braking at a has room to stop v²/(2a) */
T('42·comp14.stop','42·comp14','metres a second','metres','the reach-window technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p/q.v.q>10) return null; const a=pk([Q(1,2),Q(1),Q(2),Q(5,2),Q(4)].filter(a=>{ const v=qd(qm(q.v,q.v),qm(Q(2),a)); return OK_r42comp14(v)&&V_r42comp14(v,[[qd(q.v,qm(Q(2),a)),''],[qd(qm(q.v,q.v),a),''],[qd(qm(q.v,q.v),Q(2)),''],[qm(qm(q.v,q.v),qm(Q(2),a)),'']]).length===3; })); return a?{a}:null; },
  p=>'that is the speed of a delivery robot on one of its arcs, and its motors can slow it by at most '+dec_r42comp14(p.a)+' metre'+(qe(p.a,Q(1))?'':'s')+' a second each second; the arc is kept only if its clear length is at least the room to stop, v²/(2a): find that room in metres',
  (p,x)=>qd(qm(x,x),qm(Q(2),p.a)),
  (p,x)=>V_r42comp14(qd(qm(x,x),qm(Q(2),p.a)),[[qd(x,qm(Q(2),p.a)),'the speed is not squared'],[qd(qm(x,x),p.a),'the 2 is left out'],[qd(qm(x,x),Q(2)),'the braking is left out'],[qm(qm(x,x),qm(Q(2),p.a)),'the speed squared is multiplied by 2a, not divided']]));
/* reach-window: a pair (v, ω) held drives an arc of radius v/ω */
T('42·comp14.arc','42·comp14','metres a second','metres','the reach-window technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>20) return null; const w=pk([Q(1,2),Q(1),Q(2),Q(1,4),Q(4)].filter(w=>{ const v=qd(q.v,w); return OK_r42comp14(v)&&V_r42comp14(v,[[qm(q.v,w),''],[qd(w,q.v),''],[qd(q.v,qm(Q(2),w)),''],[qm(q.v,Q(2)),'']]).length===3; })); return w?{w}:null; },
  p=>'that is the speed of a delivery robot, held with its turn rate at '+dec_r42comp14(p.w)+' radian'+(qe(p.w,Q(1))?'':'s')+' a second, so it drives an arc of a circle of radius speed over turn rate: find that radius in metres',
  (p,x)=>qd(x,p.w),
  (p,x)=>V_r42comp14(qd(x,p.w),[[qm(x,p.w),'the speed is multiplied by the turn rate'],[qd(p.w,x),'the turn rate is divided by the speed'],[qd(x,qm(Q(2),p.w)),'speed over turn rate is taken as the diameter and halved'],[qm(x,Q(2)),'the diameter is given, not the radius']]));
//@src
S('42·comp14.s_speed','42·comp14','metres a second','a robot’s speed in a hall',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' times a delivery robot along a hall at '+AT()+': it runs at '+n+' metre'+(n===1?'':'s')+' a second.'}; });
S('42·comp14.s_leg','42·comp14','centimetres','a table leg',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' measures a round table leg at '+AT()+': its radius is '+n+' centimetres.'}; });
