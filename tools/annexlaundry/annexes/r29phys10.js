/* 29·phys10 What Can a Thought Experiment Prove About Space and Time? (physics, rung 29). Techniques: turning-test, glass-push,
   kick-bound, box-bound, answer-first, rubbing-beads, burn-time, missing-term, passed-mass.
   Numbers from the page: a liquid's surface z = ω²r² ÷ (2g), a string's pull mω²r; light keeps E ÷ (nc) of its push E ÷ c in glass, the
   block E(n − 1) ÷ (nc); an answer by instant signals comes back vD ÷ c² early (one light year at half of c: half a year); the bare young
   earth needs warming up to 273 K, about 0.8 K for each watt a square metre of push (7 ÷ 0.8 ≈ 9); a star's life goes as M to the −2.5.
   g = 9.8 and radii 0.14, 0.28 and 0.7 m are chosen so the bowl comes out whole in millimetres; masses, turning rates, bend numbers and
   speeds are made-up cases.
   No link: the kick-bound and box-bound carry h and the electron's mass, not exact; the rubbing beads give no amount (hL is 10⁻²¹ m);
   the burn-time's energy runs to 10⁴⁴ joules and 10¹⁷ seconds, past what a card shows; the log push 5.35 ln(C ÷ C₀) is not exact. */
//@nl
const W_r29phys10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* glass-push: the share of light's outside push E ÷ c it keeps inside glass of bend number n, 1 ÷ n */
nl('29·phys10.glass',{cite:'the glass-push technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulse of light crosses a free block of glass whose bend number is '+nm+'; keeping the centre of mass moving steadily, the block carries E(n − 1) ÷ (nc) of the push while the pulse is inside: give the share of its outside push E ÷ c that the light keeps in the glass',
  f:x=>x&&qlt(Q(1),x)&&x.q<=4&&qlt(x,Q(5))?qi(x):null,
  w:x=>W_r29phys10(qi(x),[['the block’s share is given, not the light’s',qd(qsub(x,Q(1)),x)],['the other count, nE ÷ c, is used',x],['the light is taken to keep all its push',Q(1)],['the bend number is squared',qi(qm(x,x))]]),
  ln:(x,p,r)=>'E ÷ (nc) over E ÷ c = 1 ÷ '+qs(x)+' = '+r});
/* answer-first: light years between the senders to the years the answer comes back early, vD ÷ c², so β times D */
nl('29·phys10.early',{cite:'the answer-first technique',mk:()=>pick([{b:Q(1,2),t:'half of c'},{b:Q(3,5),t:'0.6 of c'},{b:Q(4,5),t:'0.8 of c'},{b:Q(1,4),t:'a quarter of c'}]),
  say:(p,x,nm)=>'one signaller sits still and another flies away at '+p.t+', each with a signal instant in their own frame; the question reaches the flyer '+nm+' light years off and the answer comes back at t = −vD ÷ c²: give how many years before the question was sent it arrives',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(200))?qm(x,p.b):null,
  w:(x,p)=>W_r29phys10(qm(x,p.b),[['the distance is taken as the time early, as if the flyer moved at c',x],['the time is divided by the speed share',qd(x,p.b)],['the speed share is squared, as in γ',qm(x,qm(p.b,p.b))],['the γ of the flyer’s clock is put in again',qm(qm(x,p.b),qi(qsub(Q(1),qm(p.b,p.b))))]]),
  ln:(x,p,r)=>'vD ÷ c² = '+qs(p.b)+' × '+qs(x)+' = '+r});
/* passed-mass: how many times faster the heavier of a pair ages, the mass ratio to the power 2.5, exact for square ratios */
nl('29·phys10.pair',{cite:'the passed-mass technique',mk:()=>({}),
  say:(p,x,nm)=>'one star of a close pair has '+nm+' times the other’s mass; a star’s life goes as its mass over its brightness, and brightness grows as M to the power 3.5: give how many times faster the heavier one should age',
  f:x=>{ const n=wh(x); if(!n||n<2||n>16) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&n*n*s<=999?Q(n*n*s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r29phys10(Q(n*n*s),[['the power 3.5 of the brightness is used alone',Q(n*n*n*s)],['the life is taken to go as M to the −2',Q(n*n)],['the power is taken as 1.5, the mass divided only once',Q(n*s)],['the powers are added, M times M to the 3.5',Q(n*n*n*n*s)],['only the square root is taken, M to the 0.5',Q(s)],['the power 2.5 is read as dividing by 2.5',Q(2*n,5)]]); },
  ln:(x,p,r)=>qs(x)+' to the power 2.5 = '+qs(x)+'² × √'+qs(x)+' = '+r});
sd('29·phys10.counts','29·phys10','bend numbers, mass ratios and light years',()=>pick([Q(3,2),Q(4,3),Q(5,4),Q(2),4,9,4,9,pick([1,2,4,5,10,20])]));
//@st
const D1_r29phys10=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r29phys10=v=>!!v&&v.p>0&&nice(v)&&D1_r29phys10(v);
const V_r29phys10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29phys10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* turning-test: radians a second of a turning liquid to the rise of its surface at the wall, z = ω²r² ÷ (2g), with g = 9.8 */
const BC_r29phys10=[[Q(1),'0.14'],[Q(4),'0.28'],[Q(25),'0.7']];
const BW_r29phys10=(x,k)=>[[qm(x,k),'the turning rate is not squared'],[qd(qm(qm(x,x),k),Q(2)),'the 2 is put on top instead of below'],[qm(qm(qm(x,x),k),Q(2)),'the 2 of 2g is left off'],[qm(qm(x,k),Q(2)),'the 2 of 2g is left off and the rate not squared']];
T('29·phys10.bowl','29·phys10','radians a second','millimetres','the turning-test technique',
  (q,c)=>{ const w=q.v; if(!(w.p>0)||w.q>2||qf(w)>12) return null; const k=pk(BC_r29phys10.filter(([k])=>{ const r=qm(qm(w,w),k); return OK_r29phys10(r)&&qf(r)<=900&&V_r29phys10(r,BW_r29phys10(w,k)).length===3; })); return k?{k:k[0],r:k[1]}:null; },
  p=>'that is the turning rate of water in a round bucket of radius '+p.r+' m, turning with the bucket; its surface lies square to gravity and the outward push ω²r together, a bowl of height z = ω²r² ÷ (2g) with g = 9.8: find how far the water stands higher at the wall than at the middle, in millimetres',
  (p,x)=>qm(qm(x,x),p.k),
  (p,x)=>V_r29phys10(qm(qm(x,x),p.k),BW_r29phys10(x,p.k)));
/* turning-test: kilograms of two balls tied in empty space to the pull in the string, mω²r */
const PC_r29phys10=[[Q(2),Q(1,2),'2','0.5'],[Q(3),Q(1),'3','1'],[Q(1),Q(2),'1','2'],[Q(4),Q(1,4),'4','0.25'],[Q(5),Q(1,5),'5','0.2']];
const PW_r29phys10=(x,w,r)=>[[qm(qm(x,w),r),'the turning rate is not squared'],[qm(qm(x,qm(w,w)),qm(r,Q(2))),'the length of the string is used for r, not half of it'],[qm(x,qm(w,w)),'the radius is left out'],[qd(qm(x,qm(w,w)),r),'the radius divides, as in v²/r']];
T('29·phys10.pull','29·phys10','kilograms','newtons','the turning-test technique',
  q=>{ const c=pk(PC_r29phys10.filter(([w,r])=>{ const v=qm(qm(q.v,qm(w,w)),r); return OK_r29phys10(v)&&qf(q.v)<=500&&V_r29phys10(v,PW_r29phys10(q.v,w,r)).length===3; })); return c?{w:c[0],r:c[1],tw:c[2],tr:c[3]}:null; },
  p=>'that is the mass of each of two balls tied by a string in empty space, turning about their middle at '+p.tw+' radian'+(p.tw==='1'?'':'s')+' a second, each '+p.tr+' m from it; the string is taut with the pull mω²r, so turning is read from inside: find that pull in newtons',
  (p,x)=>qm(qm(x,qm(p.w,p.w)),p.r),
  (p,x)=>V_r29phys10(qm(qm(x,qm(p.w,p.w)),p.r),PW_r29phys10(x,p.w,p.r)));
/* missing-term: kelvin of warming still needed to the push of the warming gases, about 0.8 K for each watt a square metre */
const MW_r29phys10=x=>[[qm(x,Q(4,5)),'the kelvin are multiplied by 0.8, not divided'],[qm(x,Q(5,2)),'the push is taken to warm by 0.4 K a watt, half the rule'],[x,'one kelvin is taken for each watt a square metre']];
T('29·phys10.push','29·phys10','kelvin','watts a square metre','the missing-term technique',
  q=>{ const r=qm(q.v,Q(5,4)); return OK_r29phys10(r)&&qf(q.v)<=100&&V_r29phys10(r,MW_r29phys10(q.v)).length===3?{}:null; },
  ()=>'that is the warming a planet’s air must add beyond what it adds now to keep water liquid; each watt a square metre of extra push from warming gases warms the ground by about 0.8 K: find the extra push needed, in watts a square metre',
  (p,x)=>qm(x,Q(5,4)),
  (p,x)=>V_r29phys10(qm(x,Q(5,4)),MW_r29phys10(x)));
/* missing-term: the bare warmth of a young planet to the greenhouse warming it needs to reach 273 K */
T('29·phys10.gap','29·phys10','kelvin','kelvin','the missing-term technique',
  (q,c)=>q.v.q===1&&q.v.p>=200&&q.v.p<=250?{}:null,
  ()=>'that is the bare warmth of a young planet before any greenhouse, from the dimmer light of its young star; liquid water needs at least 273 K: find the greenhouse warming its air must have added, in kelvin',
  (p,x)=>qa(Q(273),qn(x)),
  (p,x)=>V_r29phys10(qa(Q(273),qn(x)),[[qa(Q(288),qn(x)),'today’s warmth, 288 K, is taken as the target'],[Q(33),'today’s greenhouse of 33 K is taken as enough'],[qa(Q(255),qn(x)),'today’s bare warmth, 255 K, is used as the target'],[qa(Q(306),qn(x)),'today’s 33 K of greenhouse is added on top of the 273 K']]),{par:1});
//@src
S('29·phys10.s_bucket','29·phys10','radians a second','a turning bucket of water',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' times a bucket of water spinning on a twisted cord at '+AT()+': it turns at '+n+' radians a second.'}; });
S('29·phys10.s_bare','29·phys10','kelvin','the bare warmth of a young planet',()=>{ const n=pk([230,233,240,245,250]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the bare warmth of the young earth under a dimmer young Sun: '+n+' K.'}; });
