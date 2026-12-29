/* 28·mech How Does a Robot Arm Find Its Way? (mechanical, rung 28). Techniques: joints-to-hand, arm-reach, joint-speed, stuck-pose,
   effort. The arm-reach technique already has the live link 28·mech.poses and the read 28·mech.target, so it gets nothing new here.
   Numbers from the page: x = a cos θ₁ + b cos(θ₁ + θ₂); at a = b = 1, θ₁ = 0, θ₂ = 90° the slope grid is (−1, −1; 1, 0), and the hand
   sliding right at 0.1 a second needs θ₂′ = −0.1 (in general −v/L for links of length L), θ₁′ = 0; det J = ab sin θ₂; τ = Jᵀ F, the
   weight (0, −10) held by the shoulder alone when the forearm stands up. Link lengths and the forearm at 0° or 60° are made-up cases. */
//@nl
const W_r28mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28mech=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* joints-to-hand: upper arm level, forearm turned a further θ₂: the hand's x is a + b cos θ₂ */
nl('28·mech.hand',{cite:'the joints-to-hand technique',mk:()=>pick([{b:pick([1,2,3]),t:60,c:Q(1,2),cs:'½'},{b:pick([1,2]),t:120,c:Q(-1,2),cs:'−½'},{b:pick([1,2,3]),t:0,c:Q(1),cs:'1'}]),
  say:(p,x,nm)=>'a two-joint arm has an upper arm '+nm+' long, turned to θ₁ = 0, and a forearm '+p.b+' long turned a further θ₂ = '+p.t+'°, so cos(θ₁ + θ₂) = '+p.cs+'; give the hand’s x, the sum of the cos parts of the two arrows',
  f:(x,p)=>{ const v=qa(x,qm(Q(p.b),p.c)); return x.p>0&&v.p>0?G_r28mech(v):null; },
  w:(x,p)=>W_r28mech(qa(x,qm(Q(p.b),p.c)),[['the lengths are just added, the turn left out',qa(x,Q(p.b))],['the forearm is turned by θ₂ alone and its sin part is taken',p.t===0?null:qa(x,Q(p.b,2))],['the forearm’s cos part is taken off, not added',qa(x,qn(qm(Q(p.b),p.c)))],['the upper arm is left out',qm(Q(p.b),p.c)],['the forearm’s cos part is counted twice',qa(x,qm(Q(2*p.b),p.c))],['the lengths are multiplied, not added',qm(x,Q(p.b))]]),
  ln:(x,p,r)=>'x = '+qs(x)+' cos 0 + '+p.b+' cos '+p.t+'° = '+qs(x)+' + '+p.b+' · '+p.cs+' = '+r});
/* stuck-pose: det J = ab sin θ₂, zero when the arm is straight or folded */
nl('28·mech.stuck',{cite:'the stuck-pose technique',mk:()=>pick([{b:pick([1,2,3]),t:30,s:Q(1,2),ss:'½'},{b:pick([1,2,3]),t:150,s:Q(1,2),ss:'½'},{b:pick([1,2,3]),t:90,s:Q(1),ss:'1'}]),
  say:(p,x,nm)=>'a two-joint arm has an upper arm '+nm+' long and a forearm '+p.b+' long, with the elbow turned to θ₂ = '+p.t+'°, where sin θ₂ = '+p.ss+'; give the determinant of its slope grid',
  f:(x,p)=>x.p>0?G_r28mech(qm(qm(x,Q(p.b)),p.s)):null,
  w:(x,p)=>W_r28mech(qm(qm(x,Q(p.b)),p.s),[['the sin is left out, as if the elbow were square',p.t===90?null:qm(x,Q(p.b))],['the lengths are added, not multiplied',qm(qa(x,Q(p.b)),p.s)],['the upper arm is left out',qm(Q(p.b),p.s)],['the sin is put below, not on top',qd(qm(x,Q(p.b)),p.s)],['the b² terms are not cancelled, so b² sin θ₂ is added',qm(qa(qm(x,Q(p.b)),Q(p.b*p.b)),p.s)],['sin θ₂ is taken as ½ whatever the angle',p.t===90?qm(qm(x,Q(p.b)),Q(1,2)):null]]),
  ln:(x,p,r)=>'det J = ab sin θ₂ = '+qs(x)+' · '+p.b+' · '+p.ss+' = '+r});
sd('28·mech.lengths','28·mech','arm lengths',()=>pick([1,2,3,Q(1,2),Q(3,2),4]));
//@st
const S4_r28mech=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const D_r28mech=v=>{ let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d===1?String(+(v.p/v.q).toFixed(6)):qs(v); };
const V_r28mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* effort: newtons of weight in the hand to the turning push a joint must give, from τ = Jᵀ F, upper arm level */
T('28·mech.hold','28·mech','newtons','newton metres of turning push','the effort technique',
  q=>{ const cs=[]; [[Q(1,2),Q(1,2)],[Q(1),Q(1)],[Q(3,10),Q(1,5)],[Q(2,5),Q(3,10)],[Q(1),Q(1,2)]].forEach(([a,b])=>[[0,Q(1),'1'],[60,Q(1,2),'½'],[90,Q(0),'0']].forEach(([t,c,cs0])=>['shoulder','elbow'].forEach(j=>{ if(j==='elbow'&&t===90) return; const arm=j==='shoulder'?qa(a,qm(b,c)):qm(b,c), v=qm(q.v,arm); if(nice(v)&&S4_r28mech(v)&&qf(v)<=900) cs.push({a,b,t,c,cs:cs0,j,arm}); })));
    return cs.length?pk(cs):null; },
  p=>'that is the weight a two-joint arm holds in its hand, pulling straight down; the upper arm, '+D_r28mech(p.a)+' m, is level and the forearm, '+D_r28mech(p.b)+' m, is '+(p.t===0?'held straight out in line with it':'turned a further '+p.t+'° up from it')+', and the efforts that hold a force F at the hand are Jᵀ F, so the '+p.j+' motor gives the weight times its level distance to the hand: find that effort in newton metres',
  (p,x)=>qm(x,p.arm),
  (p,x)=>V_r28mech(qm(x,p.arm),[[qm(x,qa(p.a,p.b)),'both links are taken at full length, the turn left out'],[qm(x,p.j==='shoulder'?p.a:qa(p.a,qm(p.b,p.c))),p.j==='shoulder'?'the forearm is left out':'the shoulder’s lever arm is used for the elbow'],[qm(x,p.b),'the forearm is taken as level'],[qm(x,qm(p.a,p.c)),'the upper arm is taken as turned too'],[qm(x,Q(10)),'the weight is taken as a mass and multiplied by 10'],[qd(x,qa(p.a,p.b)),'the weight is divided by the reach']]));
/* joint-speed: metres a second of hand speed to the elbow's turn rate, θ₂′ = v/L at θ₁ = 0, θ₂ = 90° with both links L */
T('28·mech.elbow','28·mech','metres a second','radians a second','the joint-speed technique',
  q=>{ const L=pk([Q(1,2),Q(2),Q(1,4),Q(3,2),Q(3,4)].filter(L=>{ const v=qd(q.v,L); return nice(v)&&S4_r28mech(v)&&qf(v)<=20&&qf(q.v)<=10; })); return L?{L}:null; },
  p=>'that is how fast the hand of a two-joint arm, both links '+D_r28mech(p.L)+' m long, is to slide straight to the right from the pose with the upper arm level and the forearm straight up; solving J θ′ = p′ with J = '+D_r28mech(p.L)+'(−1, −1; 1, 0) leaves the shoulder still and turns the elbow clockwise: find how fast the elbow turns, in radians a second',
  (p,x)=>qd(x,p.L),
  (p,x)=>[[qm(x,p.L),'the hand speed is multiplied by the length, not divided'],[qd(x,qm(p.L,Q(2))),'both joints are taken to share the turn equally'],[x,'the length is left out, as for links of 1 m']]);
//@src
S('28·mech.s_weight','28·mech','newtons','a weight held in a robot hand',()=>{ const n=pk([10,20,30,40,50,60,100]), w=pk(WHO); return {v:Q(n),story:w+' hangs a weight in a robot arm’s hand at '+AT()+': it pulls down with '+n+' newtons.'}; });
