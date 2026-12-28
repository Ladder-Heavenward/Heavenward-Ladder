/* 10·bio2 How Many Receptors Does a Drug Need to Fill? (biology, rung 10). Techniques: partial-top, pocket-to-spare, shared-site,
   drug-pair, clump, double-check, two-substrate, handling-time. Numbers only from the page: tops 1 and 0.4; τ = 9 gives top 0.9 and
   half at K/10, τ = 1/2 gives top 1/3; calcium 100 or 2,000 against a holding constant of 200 (factors 1.5 and 11); drug A alone 8,
   drug B alone 2 milligrams a litre; chances 30% and 40% give 0.58; one arm off 0.1 of the time, two 0.01; one wrong piece in 100
   tries per check; search 2 square metres a minute, half a minute to handle each, catch 20N/(1 + N) in ten minutes.
   The page gives no unit for copper and calcium, so the shared-site station states its milligrams a litre as a case; the predator is
   a heron after fish (a stated case with the page's search and handling numbers), since fish is the web's count of a catch.
   No link: the two-substrate technique reads whether reciprocal lines are parallel or meet, a judgement on a drawing, not an amount. */
//@nl
const W_r10bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* partial-top: effect = α · c/(K + c), with c counted in holding constants */
nl('10·bio2.top',{cite:'the partial-top technique',mk:()=>({a:pick([Q(2,5),Q(1,2),Q(3,4),Q(1)])}),
  say:(p,x,nm)=>'a drug whose effect with every receptor filled is '+(qe(p.a,Q(1))?'the tissue’s whole effect':qs(p.a)+' of the tissue’s full effect')+' is given at '+nm+' times its holding constant; give its effect as a share of the full effect',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(p.a,qd(x,qa(Q(1),x))):null,
  w:(x,p)=>W_r10bio2(qm(p.a,qd(x,qa(Q(1),x))),[['the drug’s top is forgotten, so the share filled is given',qd(x,qa(Q(1),x))],['every receptor is taken as filled at this dose',p.a],['the concentration is read as the share filled',qlt(x,Q(1))?qm(p.a,x):null],['the half-way point is taken whatever the dose',qm(p.a,Q(1,2))],['the share left empty is used',qm(p.a,qd(Q(1),qa(Q(1),x)))],['the top is put in the bottom of the share',qd(x,qa(p.a,x))]]),
  ln:(x,p,r)=>qs(p.a)+' × '+qs(x)+'/(1 + '+qs(x)+') = '+r});
/* pocket-to-spare: a tissue with pass-on number τ gives a top of τ/(1 + τ) */
nl('10·bio2.spare',{cite:'the pocket-to-spare technique',mk:()=>({}),
  say:(p,x,nm)=>'a tissue turns the share of receptors filled p into effect as τp/(1 + τp), with pass-on number τ = '+nm+'; give the top of a drug that fills every receptor, as a share of the full effect',
  f:x=>qpos(x)&&qlt(x,Q(100))?qd(x,qa(Q(1),x)):null,
  w:x=>W_r10bio2(qd(x,qa(Q(1),x)),[['the pass-on number is read as the top',x],['the share left short of the full effect is given',qd(Q(1),qa(Q(1),x))],['a drug that fills every receptor is taken to give the full effect in any tissue',Q(1)],['the one is left off the bottom and added on top',qd(qa(Q(1),x),qa(Q(2),x))],['half the top is given, the effect at the half-way point',qd(x,qm(Q(2),qa(Q(1),x)))]]),
  ln:(x,p,r)=>'top = τ/(1 + τ) = '+qs(x)+'/(1 + '+qs(x)+') = '+r});
/* shared-site: a harmless ion at a against its holding constant raises the metal needed by 1 + a/Ka */
nl('10·bio2.guard',{cite:'the shared-site technique',mk:()=>({k:pick([50,100,200])}),
  say:(p,x,nm)=>'water carries a harmless ion at '+nm+', and its holding constant on a fish’s gill is '+p.k+' in the same units; give the factor by which it raises the metal needed to do a set harm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(5000))?qa(Q(1),qd(x,Q(p.k))):null,
  w:(x,p)=>W_r10bio2(qa(Q(1),qd(x,Q(p.k))),[['the one is forgotten',qd(x,Q(p.k))],['the holding constant is put over the ion',qa(Q(1),qd(Q(p.k),x))],['the ion is taken to protect in proportion to itself alone',x],['the one is added to the ion before dividing',qd(qa(Q(1),x),Q(p.k))],['the ion’s own share of the sites is given',qd(x,qa(x,Q(p.k)))],['the one is taken off, not added',qlt(Q(p.k),x)?qsub(qd(x,Q(p.k)),Q(1)):null]]),
  ln:(x,p,r)=>'1 + '+qs(x)+'/'+p.k+' = '+r});
/* drug-pair: independent chances: shares p and q stop 1 − (1 − p)(1 − q) together */
nl('10·bio2.both',{cite:'the drug-pair technique',mk:()=>({q:pick([Q(2,5),Q(3,10),Q(1,2),Q(1,4),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'one drug alone stops a share '+nm+' of a culture’s growth and another alone a share '+qs(p.q)+'; if each acts as if the other were not there, give the share they are expected to stop together',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qsub(Q(1),qm(qsub(Q(1),x),qsub(Q(1),p.q))):null,
  w:(x,p)=>W_r10bio2(qsub(Q(1),qm(qsub(Q(1),x),qsub(Q(1),p.q))),[['the two shares are added',qa(x,p.q)],['the two shares are multiplied, which is what both stop',qm(x,p.q)],['the share that escapes both is given',qm(qsub(Q(1),x),qsub(Q(1),p.q))],['the larger share alone is taken',qlt(x,p.q)?p.q:x],['the two shares are averaged',qd(qa(x,p.q),Q(2))],['one less the share both stop is given',qsub(Q(1),qm(x,p.q))]]),
  ln:(x,p,r)=>'1 − (1 − '+qs(x)+')(1 − '+qs(p.q)+') = '+r});
/* double-check: one look lets a wrong piece through once in n tries; two looks split by a one-way step, once in n² */
nl('10·bio2.twice',{cite:'the double-check technique',mk:()=>({}),
  say:(p,x,nm)=>'one look at a slot lets a wrong piece through once in '+nm+' tries; give the tries for one wrong piece when two looks are split by a one-way step that spends energy',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r10bio2(Q(n*n),[['the two looks are added, not multiplied',2*n],['the second look is taken to catch nothing new',n],['three looks are counted',n*n*n],['the one-way step is taken to let one wrong piece back',n*n-1]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' = '+r});
/* clump: a target held by k arms is lost only when all let go at once: off once in n moments each, all off once in nᵏ */
nl('10·bio2.arms',{cite:'the clump technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'each arm holding a target is off it once in '+nm+' moments, and the '+(p.k===2?'two':'three')+' arms let go independently; give once in how many moments '+(p.k===2?'both arms are':'all three arms are')+' off together',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&Math.pow(n,p.k)<=999?Q(Math.pow(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r10bio2(Q(Math.pow(n,p.k)),[['the arms are added, not multiplied',p.k*n],['one arm is taken to hold as well as all of them',n],['one arm too many is counted',Math.pow(n,p.k+1)],['the power is turned round',Math.pow(p.k,n)]]); },
  ln:(x,p,r)=>qs(x)+' to the power '+p.k+' = '+r});
sd('10·bio2.cases','10·bio2','doses, shares and tries',()=>pick([pick([1,2,3,4,9,Q(1,2)]),pick([Q(1,10),Q(1,2),Q(1,3),Q(3,10),Q(2,5)]),pick([10,20,25,100]),pick([100,200,400,2000])]));
//@st
const V_r10bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r10bio2=a=>a.p/a.q;
/* pocket-to-spare: a drug's holding constant to the concentration that gives half its own top, K/(1 + τ) */
T('10·bio2.halfc','10·bio2','milligrams a litre','milligrams a litre','the pocket-to-spare technique',
  q=>{ if(!(q.v.p>0)||!(q.v.q>=1)) return null; const t=pk([9,1,3,4,Q(1,2)].map(t=>typeof t==='number'?Q(t):t).filter(t=>nice(qd(q.v,qa(Q(1),t))))); return t?{t}:null; },
  p=>'that is a drug’s holding constant, the concentration at which it fills half its receptors; the tissue passes the share filled on with pass-on number '+qs(p.t)+', which moves the drug’s half-effect concentration down to the holding constant over one plus that number: find it in milligrams a litre',
  (p,x)=>qd(x,qa(Q(1),p.t)),
  (p,x)=>V_r10bio2(qd(x,qa(Q(1),p.t)),[[x,'the half-effect concentration is taken as the holding constant, half the pockets for half the effect'],[qm(x,qa(Q(1),p.t)),'the holding constant is multiplied, not divided, by one plus the number'],[qd(x,p.t),'the one is left out']]));
/* shared-site: metal that does a set harm in water with none of the competing ion, to the metal needed with it, × (1 + a/Ka) */
T('10·bio2.gill','10·bio2','milligrams a litre','milligrams a litre','the shared-site technique',
  q=>{ if(!(q.v.p>0)||!(q.v.q>=1)) return null; const m=pk([[100,200],[2000,200],[400,200],[200,100]].filter(([a,k])=>nice(qm(q.v,Q(a+k,k)))&&F_r10bio2(q.v)*(a+k)/k<=50000)); return m?{a:m[0],k:m[1]}:null; },
  p=>'that is the metal in water with none of a harmless ion that does a set harm to a fish’s gill; in a pond whose water carries that ion at '+p.a.toLocaleString('en-US')+' milligrams a litre, with holding constant '+p.k+' on the same sites, the metal needed rises by one plus the ion over its holding constant: find the metal needed there, in milligrams a litre',
  (p,x)=>qm(x,Q(p.a+p.k,p.k)),
  (p,x)=>V_r10bio2(qm(x,Q(p.a+p.k,p.k)),[[qm(x,Q(p.a,p.k)),'the one is forgotten'],[qa(x,Q(p.a)),'the ion is taken to add to the metal needed'],[qd(x,Q(p.a+p.k,p.k)),'the ion is taken to make the metal more harmful']]));
/* drug-pair: a dose of drug B to the dose of A that with it would give half the effect if the two merely add, A(1 − b/B) */
T('10·bio2.pair','10·bio2','milligrams a litre','milligrams a litre','the drug-pair technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)) return null; const m=pk([[8,2],[10,5],[12,3],[6,4],[40,20],[100,50],[60,30]].filter(([A,B])=>F_r10bio2(q.v)<B&&nice(qm(Q(A),qa(Q(1),qn(qd(q.v,Q(B)))))))); return m?{A:m[0],B:m[1]}:null; },
  p=>'that is a dose of drug B in a mix; alone, drug A stops half a culture’s growth at '+p.A+' milligrams a litre and drug B at '+p.B+'; if the two merely add, every mix that stops half lies on the straight line a/'+p.A+' + b/'+p.B+' = 1: find the dose of A that goes with it, in milligrams a litre',
  (p,x)=>qm(Q(p.A),qa(Q(1),qn(qd(x,Q(p.B))))),
  (p,x)=>V_r10bio2(qm(Q(p.A),qa(Q(1),qn(qd(x,Q(p.B))))),[[qa(Q(p.A),qn(x)),'the dose of B is taken off A’s dose as if the two drugs were equally strong'],[qm(Q(p.A),qd(x,Q(p.B))),'the share B supplies is given to A, not the share left over'],[Q(p.A),'drug A is taken to need its full dose whatever B gives'],[qm(Q(p.A),qa(Q(1),qd(x,Q(p.B)))),'the share B supplies is added to A’s dose, not taken off'],[qm(Q(p.B),qa(Q(1),qn(qd(x,Q(p.A))))),'the two drugs’ doses alone are swapped']]),{par:1});
/* handling-time: minutes of hunting to the catch, rNT/(1 + rhN), here r = 2 square metres a minute and h = 1/2 minute */
T('10·bio2.catch','10·bio2','minutes','fish','the handling-time technique',
  q=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10bio2(q.v)>600) return null; const N=pk([Q(1),Q(4),Q(2),Q(1,2)].filter(N=>{ const v=qm(q.v,qd(qm(Q(2),N),qa(Q(1),N))); return nice(v)&&v.q===1; })); return N?{N}:null; },
  p=>'that is how long a heron hunts in shallow water holding '+qs(p.N)+' fish a square metre; it searches 2 square metres a minute and spends half a minute handling each fish it catches, so with N fish a square metre it eats 2N/(1 + 2 × ½ × N) fish a minute: find its catch, in fish',
  (p,x)=>qm(x,qd(qm(Q(2),p.N),qa(Q(1),p.N))),
  (p,x)=>V_r10bio2(qm(x,qd(qm(Q(2),p.N),qa(Q(1),p.N))),[[qm(x,qm(Q(2),p.N)),'the handling time is forgotten, so every minute is spent searching'],[qm(x,Q(2)),'the heron is taken to eat at its ceiling, one over the handling time'],[qd(x,qm(Q(2),p.N)),'the minutes are divided by the fish found a minute'],[qm(x,qd(qm(Q(2),p.N),qa(Q(1),qm(Q(2),p.N)))),'the handling time is taken as a whole minute, not half']]));
//@src
S('10·bio2.s_hunt','10·bio2','minutes','a heron’s hunt',()=>{ const n=pk([10,15,20,30,60]), w=pk(WHO); return {v:Q(n),story:w+' watches a heron hunting in the shallows at '+AT()+' for '+n+' minutes.'}; });
S('10·bio2.s_dose','10·bio2','milligrams a litre','a drug’s holding constant',()=>{ const n=pk([4,8,10,20,40,100]), w=pk(WHO); return {v:Q(n),story:w+' reads off a lab sheet at '+AT()+' that a drug fills half its receptors at '+n+' milligrams a litre.'}; });
