/* 14·phys2 What Else Does Kept Momentum Explain? (mechanics, rung 14). Techniques: zero-total, stacked-drop, two-laws, two-stage,
   moving-chain, jet-and-draw, boundary, closed-box. Numbers only from the page: gliders of 3 and 1 kg, each leaving at twice the frame's
   velocity less its own; a light ball on a heavy one leaving at v(3 − r) ÷ (1 + r), 3v, 7v up a stack; clay 0.1 kg into a bag of 1.9 kg,
   a swing of 5 cm, g = 9.8; a chain's extra pull λv², a share β from the heap lifting the arch β ÷ (1 − β) of the drop below (a sixth,
   1.5 m and 0.3 m); a fixed push c for each watt breaking even above 1 ÷ c. Other masses, speeds and shares are made-up cases.
   No link: the two-laws technique sorts answers, not amounts (its one sum is the zero-total link's); jet-and-draw and boundary say
   which way momentum is carried and give no amount the page computes. */
//@nl
const W_r14phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stacked-drop: the top ball of a stack of n, each much lighter than the one below, leaves at 2ⁿ − 1 times the fall speed */
nl('14·phys2.stack',{cite:'the stacked-drop technique',mk:()=>({}),
  say:(p,x,nm)=>'a stack of '+nm+' balls, each much lighter than the one below, is dropped onto a hard floor; give how many times the speed they fell at the top ball leaves with',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r14phys2(Q(Math.pow(2,n)-1),[['each ball is taken to treble the speed below',Q(Math.pow(3,n-1))],['each ball is taken only to double the speed below',Q(Math.pow(2,n-1))],['the speed each ball fell at is counted once too often',Q(Math.pow(2,n))],['each ball is taken to add two speeds',Q(2*n-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); let v=1; const t=[]; for(let i=2;i<n;i++){ v=2*v+1; t.push(v); } return 'twice the speed below plus the speed it fell at: 1'+t.map(a=>' → '+a).join('')+' → '+r; }});
/* closed-box: a claimed push of x newtons for each kilowatt would make energy from nothing above 1 ÷ c */
nl('14·phys2.box',{cite:'the closed-box technique',mk:()=>({}),
  say:(p,x,nm)=>'a claimed engine promises '+nm+' newtons of push for each kilowatt fed in, throwing nothing out; give the speed, in m/s, above which an observer would see its kinetic energy grow faster than its power goes in',
  f:x=>qpos(x)&&qlt(Q(1),x)?qd(Q(1000),x):null,
  w:x=>W_r14phys2(qd(Q(1000),x),[['the push for each kilowatt is taken for each watt',qd(Q(1),x)],['the push itself is given as the speed',x],['the half of the kinetic energy is put in, so twice the speed',qd(Q(2000),x)]]),
  ln:(x,p,r)=>'c = '+qs(x)+' ÷ 1000 N a watt; v > 1/c = 1000 ÷ '+qs(x)+' = '+r});
sd('14·phys2.counts','14·phys2','balls in a stack and pushes claimed',()=>pick([2,3,4,5,2,3,4,5,8,10,20,25,40,50]));
//@st
const V_r14phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* zero-total: metres a second of a striking glider to the speed of the still glider it strikes, twice the frame's velocity */
T('14·phys2.struck','14·phys2','metres a second','metres a second','the zero-total technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const c=pk([[3,1],[1,3],[2,1],[3,2],[1,2],[4,1]].filter(([a,b])=>nice(qm(q.v,Q(2*a,a+b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the speed of a '+p.a+' kg glider on an air track striking a still '+p.b+' kg glider, the bumpers springy enough that kinetic energy is kept: find the struck glider’s speed after, in m/s',
  (p,x)=>qm(x,Q(2*p.a,p.a+p.b)),
  (p,x)=>V_r14phys2(qm(x,Q(2*p.a,p.a+p.b)),[[qm(x,Q(p.a,p.a+p.b)),'the zero-total frame’s velocity is given, not twice it'],[x,'the gliders are taken to trade velocities, as equal ones do'],[qm(x,Q(p.a,p.b)),'the striker is taken to stop and hand on all its momentum']]));
/* stacked-drop: metres a second both balls fall at to the speed the light ball leaves, v(3 − r) ÷ (1 + r) */
T('14·phys2.bounce','14·phys2','metres a second','metres a second','the stacked-drop technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const r=pk([Q(1,10),Q(1,5),Q(1,3),Q(1,2),Q(1,4)].filter(r=>nice(qm(q.v,qd(qa(Q(3),qn(r)),qa(Q(1),r)))))); return r?{r}:null; },
  p=>'that is the speed at which a ball of '+qs(p.r)+' the mass of the heavier ball it rests on reaches a hard floor as the pair is dropped; the bounces are elastic and the lower ball rebounds first: find the speed the light ball leaves with, in m/s',
  (p,x)=>qm(x,qd(qa(Q(3),qn(p.r)),qa(Q(1),p.r))),
  (p,x)=>V_r14phys2(qm(x,qd(qa(Q(3),qn(p.r)),qa(Q(1),p.r))),[[qm(x,Q(3)),'the lower ball is taken as far heavier, its frame moving up at the full speed'],[qm(x,Q(2)),'the speed it fell at is not added back'],[qm(x,qd(qa(Q(1),qn(p.r)),qa(Q(1),p.r))),'the zero-total frame’s velocity is given'],[x,'the light ball is taken to bounce as off the floor']]));
/* two-stage: metres a second of bag and clay after the strike to the throw, (m + M) ÷ m times it */
T('14·phys2.strike','14·phys2','metres a second','metres a second','the two-stage technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const c=pk([[Q(1,10),Q(19,10)],[Q(1,5),Q(9,5)],[Q(1,20),Q(39,20)],[Q(1,2),Q(2)],[Q(1,4),Q(7,4)]].filter(([m,M])=>nice(qm(q.v,qd(qa(m,M),m))))); return c?{m:c[0],M:c[1]}:null; },
  p=>'that is the speed of a hanging bag of '+qs(p.M)+' kg just after a lump of clay of '+qs(p.m)+' kg is thrown into it and sticks: find the speed of the throw, in m/s',
  (p,x)=>qm(x,qd(qa(p.m,p.M),p.m)),
  (p,x)=>V_r14phys2(qm(x,qd(qa(p.m,p.M),p.m)),[[qm(x,qd(p.M,p.m)),'the bag’s mass alone is counted after the strike'],[qd(qm(x,p.m),qa(p.m,p.M)),'the masses are turned over'],[x,'the clay is taken to move with the bag’s speed']]));
/* two-stage: kilograms of clay to metres a second of throw; the swing's rise gives U, kept energy, then the strike keeps momentum */
T('14·phys2.throw','14·phys2','kilograms','metres a second','the two-stage technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>5) return null; const c2=pk([[Q(5,2),Q(7,10)],[Q(10),Q(7,5)],[Q(45,2),Q(21,10)]].map(h=>[h,pk([2,4,5,10,19,20])]).filter(([h,M])=>M>=4*qf(q.v)&&nice(qm(h[1],qd(qa(q.v,Q(M)),q.v))))); return c2?{h:c2[0][0],U:c2[0][1],M:c2[1]}:null; },
  p=>'that is the mass of a lump of clay thrown into a sandbag of '+p.M+' kg hanging on long cords; it sticks, and the bag swings up '+qs(p.h).replace('5/2','2.5').replace('45/2','22.5')+' cm, so just after the strike bag and clay moved at '+qs(p.U).replace('7/10','0.7').replace('7/5','1.4').replace('21/10','2.1')+' m/s, the speed whose square over twice g, 9.8, is that rise: find the speed of the throw, in m/s',
  (p,x)=>qm(p.U,qd(qa(x,Q(p.M)),x)),
  (p,x)=>{ const r=qm(p.U,qd(qa(x,Q(p.M)),x)); return V_r14phys2(r,[[p.U,'the speed of bag and clay after the strike is given'],[qm(p.U,qd(Q(p.M),x)),'only the bag’s mass is counted after the strike'],[qm(qd(p.h,Q(100)),qd(qa(x,Q(p.M)),x)),'the rise in metres is used as the speed after the strike'],[qm(p.U,qd(x,qa(x,Q(p.M)))),'the masses are turned over']]); });
/* moving-chain: metres a second to newtons of extra pull, λv² */
T('14·phys2.chain','14·phys2','metres a second','newtons','the moving-chain technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const l=pk([Q(1,20),Q(1,10),Q(1,5),Q(1,2),Q(1),Q(2)].filter(l=>nice(qm(l,qm(q.v,q.v))))); return l?{l}:null; },
  p=>'that is the speed at which a chain of '+qs(p.l)+' kg a metre is pulled straight up out of a heap; each bead starts from rest: find the extra pull beyond the weight of the chain in the air, in newtons',
  (p,x)=>qm(p.l,qm(x,x)),
  (p,x)=>V_r14phys2(qm(p.l,qm(x,x)),[[qm(p.l,x),'only the mass started each second is taken, not the momentum'],[qm(qm(p.l,Q(1,2)),qm(x,x)),'the energy of motion, ½λv², is used'],[qm(p.l,Q(49,5)),'the weight of a metre of chain is given']]));
/* moving-chain: metres of drop below the jar to the arch's height above it, β ÷ (1 − β) times the drop */
T('14·phys2.arch','14·phys2','metres','metres','the moving-chain technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const b=pk([Q(1,6),Q(1,5),Q(1,4),Q(1,3)].filter(b=>nice(qd(qm(q.v,b),qa(Q(1),qn(b)))))); return b?{b}:null; },
  p=>'that is the drop from a jar on a shelf to the floor as a chain pours out of it; the heap in the jar supplies '+qs(p.b)+' of the extra pull λv²: find how high the chain’s arch rises above the jar, in metres',
  (p,x)=>qd(qm(x,p.b),qa(Q(1),qn(p.b))),
  (p,x)=>V_r14phys2(qd(qm(x,p.b),qa(Q(1),qn(p.b))),[[qm(x,p.b),'the share is taken of the drop below the jar, not of the whole drop'],[qd(qm(x,qa(Q(1),qn(p.b))),p.b),'the share is turned over'],[qd(qm(x,p.b),qa(Q(1),p.b)),'the share is added below, not taken away']]));
//@src
S('14·phys2.s_bag','14·phys2','metres a second','a struck sandbag',()=>{ const n=pk([[Q(7,10),'0.7'],[Q(7,5),'1.4'],[Q(21,10),'2.1']]), w=pk(WHO); return {v:n[0],story:w+' films a sandbag on long cords at '+AT()+': just after a lump of clay sticks in it, it moves at '+n[1]+' metres a second.'}; });
S('14·phys2.s_glider','14·phys2','metres a second','a glider on an air track',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' times a glider on an air track at '+AT()+': it runs at '+n+' metre'+(n===1?'':'s')+' a second.'}; });
S('14·phys2.s_jar','14·phys2','metres','a chain poured from a jar',()=>{ const n=pk([[Q(3,2),'1.5'],[Q(1),'1'],[Q(2),'2'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:n[0],story:w+' sets a jar of bead chain on a shelf at '+AT()+', '+n[1]+' metre'+(n[1]==='1'?'':'s')+' above the floor.'}; });
