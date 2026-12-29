/* 24·chem2 How Far Can a Reactant Get Before It Is Used Up? (chemistry, rung 24). Techniques: drift, porous-solid, two-film,
   depth-number, film-number. Numbers only from the page: in a narrow tube the depth squared grows in step with time (20 mm to 30 mm in
   30 hours); D_eff = D εδ/τ² (0.4 × 0.8/1.7² ≈ 0.11); 1/K = 1/k_gas + m/k_liq (ammonia 5 + 0.5, the gas film 91 per cent); the sphere chart
   kL/D = 2 + 0.6 Re^(1/2) Sc^(1/3); φ = L√(k/D_eff) (1.5 mm, 4 a second, 10⁻⁶ m²/s: φ = 3), the working share near 1/φ for a large φ;
   Ha = √(kD)/k_L, the speed-up about Ha above 3. Other depths, shares and constants are made-up cases.
   No link: the drift's log mean and the free constant kT/(6πμr) are not exact (π, logs); the working share and speed-up in full need
   e^φ, not exact (their large-number ends are linked). */
//@nl
const U_r24chem2=v=>typeof v==='number'?Q(v):v;
const W_r24chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.q>=1)||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r24chem2=x=>!!x&&x.p>0&&x.q>=1;
const SQ_r24chem2=a=>{ if(!a||a.p<0) return null; const s=Math.round(Math.sqrt(a.p)), t=Math.round(Math.sqrt(a.q)); return s*s===a.p&&t*t===a.q?Q(s,t):null; };
const CR_r24chem2=a=>{ if(!a||a.p<0) return null; const s=Math.round(Math.cbrt(a.p)), t=Math.round(Math.cbrt(a.q)); return s*s*s===a.p&&t*t*t===a.q?Q(s,t):null; };
/* porous-solid: free spreading constant to the slowed one, D εδ/τ² */
nl('24·chem2.eff',{cite:'the porous-solid technique',mk:()=>pick([{e:Q(2,5),d:Q(4,5),t:Q(2)},{e:Q(1,2),d:Q(4,5),t:Q(2)},{e:Q(2,5),d:Q(1,2),t:Q(2)},{e:Q(1,2),d:Q(1,2),t:Q(3,2)},{e:Q(3,5),d:Q(1,2),t:Q(3,2)}]),
  say:(p,x,nm)=>'a gas spreads freely with a constant of '+nm+' millionths of a square metre a second; in a grain with open share '+qs(p.e)+', pinch factor '+qs(p.d)+' and path stretch '+qs(p.t)+', give its slowed constant in millionths',
  f:(x,p)=>P_r24chem2(x)?qd(qm(x,qm(p.e,p.d)),qm(p.t,p.t)):null,
  w:(x,p)=>W_r24chem2(qd(qm(x,qm(p.e,p.d)),qm(p.t,p.t)),[['only the open share is taken',qm(x,p.e)],['the path stretch enters once, not squared',qd(qm(x,qm(p.e,p.d)),p.t)],['the pinch factor is left out',qd(qm(x,p.e),qm(p.t,p.t))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.e)+' × '+qs(p.d)+' ÷ '+qs(p.t)+'² = '+r});
/* two-film: the gas film's share of the whole resistance, g/(g + m r) */
nl('24·chem2.gasshare',{cite:'the two-film technique',mk:()=>pick([{g:5,r:Q(1,2)},{g:4,r:Q(1,2)},{g:2,r:Q(1)},{g:3,r:Q(1,3)}]),
  say:(p,x,nm)=>'a gas crosses into water with the gas film’s resistance '+p.g+', the liquid film’s '+qs(p.r)+', and a balance ratio m = '+nm+' between the gas and liquid shares at the surface; give the gas film’s share of the whole resistance',
  f:(x,p)=>P_r24chem2(x)&&x.p<=1000*x.q?qd(U_r24chem2(p.g),qa(U_r24chem2(p.g),qm(x,p.r))):null,
  w:(x,p)=>W_r24chem2(qd(U_r24chem2(p.g),qa(U_r24chem2(p.g),qm(x,p.r))),[['the balance ratio is left off the liquid side',qd(U_r24chem2(p.g),qa(U_r24chem2(p.g),p.r))],['the liquid film’s share is given',qd(qm(x,p.r),qa(U_r24chem2(p.g),qm(x,p.r)))],['the ratio is put on the gas side',qd(qm(x,U_r24chem2(p.g)),qa(qm(x,U_r24chem2(p.g)),p.r))]]),
  ln:(x,p,r)=>p.g+' ÷ ('+p.g+' + '+qs(x)+' × '+qs(p.r)+') = '+r});
/* two-film: the pass number from the sphere chart, 2 + 0.6 √Re ∛Sc */
nl('24·chem2.sphere',{cite:'the two-film technique',mk:()=>({sc:pick([Q(1),Q(8),Q(1,8),Q(27,8)])}),
  say:(p,x,nm)=>'a sphere sits in a stream at flow number '+nm+' in a fluid whose spread number is '+qs(p.sc)+'; give its pass number from the sphere chart, 2 + 0.6 × flow number^(1/2) × spread number^(1/3)',
  f:(x,p)=>{ if(!P_r24chem2(x)) return null; const s=SQ_r24chem2(x), c=CR_r24chem2(p.sc); return s&&c?qa(Q(2),qm(Q(3,5),qm(s,c))):null; },
  w:(x,p)=>{ const s=SQ_r24chem2(x), c=CR_r24chem2(p.sc); return W_r24chem2(qa(Q(2),qm(Q(3,5),qm(s,c))),[['the 2 of still fluid is left out',qm(Q(3,5),qm(s,c))],['the spread number is left out',qa(Q(2),qm(Q(3,5),s))],['the root of the flow number is not taken',qa(Q(2),qm(Q(3,5),qm(x,c)))],['the pass number of still fluid alone is given',Q(2)]]); },
  ln:(x,p,r)=>'2 + 0.6 × √'+qs(x)+' × ∛'+qs(p.sc)+' = '+r});
/* depth-number: φ = L√(k/D), half-thickness in mm with D_eff one square millimetre a second */
nl('24·chem2.phi',{cite:'the depth-number technique',mk:()=>({k:pick([4,9,16,Q(1,4)])}),
  say:(p,x,nm)=>'a slab of catalyst grain is '+nm+' mm thick each side of its middle, the reactant spreads in it at one square millimetre a second and is eaten at '+qs(U_r24chem2(p.k))+' a second times its concentration; give the depth number φ',
  f:(x,p)=>P_r24chem2(x)?qm(x,SQ_r24chem2(U_r24chem2(p.k))):null,
  w:(x,p)=>W_r24chem2(qm(x,SQ_r24chem2(U_r24chem2(p.k))),[['the root of the rate is not taken',qm(x,U_r24chem2(p.k))],['the half-thickness is divided by the root',qd(x,SQ_r24chem2(U_r24chem2(p.k)))],['the whole thickness is used, not half',qm(qm(x,Q(2)),SQ_r24chem2(U_r24chem2(p.k)))]]),
  ln:(x,p,r)=>'φ = L√(k/D) = '+qs(x)+' × √'+qs(U_r24chem2(p.k))+' = '+r});
/* depth-number: for a large depth number the working share is about 1/φ */
nl('24·chem2.skin',{cite:'the depth-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a grain has depth number '+nm+', large enough that only a skin works; give its working share, about one over the depth number',
  f:x=>P_r24chem2(x)&&x.p>=3*x.q&&x.p<=20*x.q?qi(x):null,
  w:x=>W_r24chem2(qi(x),[['the whole grain is taken to work',Q(1)],['the idle share is given',qsub(Q(1),qi(x))],['the share is taken as one over the square',qi(qm(x,x))],['the skin is counted at one face only',qi(qm(x,Q(2)))]]),
  ln:(x,p,r)=>'η ≈ 1/φ = 1/'+qs(x)+' = '+r});
/* film-number: the speed-up, about Ha above 3, when the rate constant is multiplied by m */
nl('24·chem2.ha',{cite:'the film-number technique',mk:()=>({m:pick([4,9,16])}),
  say:(p,x,nm)=>'a gas washed out by a reacting liquid has film number '+nm+'; the reaction’s rate constant is multiplied by '+p.m+', the film unchanged: give the new speed-up, about the film number above 3',
  f:(x,p)=>P_r24chem2(x)&&x.p>=3*x.q?qm(x,SQ_r24chem2(U_r24chem2(p.m))):null,
  w:(x,p)=>W_r24chem2(qm(x,SQ_r24chem2(U_r24chem2(p.m))),[['the film number is taken to go as the rate',qm(x,U_r24chem2(p.m))],['the speed-up is taken to stay',x],['the speed-up is taken as 1, as for a slow reaction',Q(1)]]),
  ln:(x,p,r)=>'Ha = √(kD)/k_L: '+qs(x)+' × √'+p.m+' = '+r});
sd('24·chem2.counts','24·chem2','constants, ratios and numbers',()=>pick([pick([10,20,50,25]),pick([1,43,2,4]),pick([100,25,36,400,4]),pick([Q(3,2),1,2,3,4,6])]));
//@st
const SI_r24chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24chem2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24chem2(v);
const V_r24chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* drift: the hours a liquid level took to fall from a to b mm to the hours on to c mm, depth squared in step with time */
T('24·chem2.tube','24·chem2','hours','hours','the drift technique',
  (q,c)=>{ const o=pk([[20,30,40],[10,20,30],[10,20,40],[30,40,50],[20,30,50]].filter(([a,b,d])=>qf(q.v)<=500&&OK_r24chem2(qm(q.v,Q(d*d-b*b,b*b-a*a))))); return o?{a:o[0],b:o[1],d:o[2]}:null; },
  p=>'that is how long the liquid in a narrow tube took to fall from '+p.a+' mm to '+p.b+' mm below the lip as its vapour spread up the still air; the depth squared grows in step with time: find in hours how long it takes to fall on from '+p.b+' mm to '+p.d+' mm',
  (p,x)=>qm(x,Q(p.d*p.d-p.b*p.b,p.b*p.b-p.a*p.a)),
  (p,x)=>V_r24chem2(qm(x,Q(p.d*p.d-p.b*p.b,p.b*p.b-p.a*p.a)),[[qm(x,Q(p.d-p.b,p.b-p.a)),'the depth is taken to grow in step with time'],[qm(x,Q(p.d*p.d-p.a*p.a,p.b*p.b-p.a*p.a)),'the time from the first depth is given, not the time on'],[qm(x,Q(p.d*p.d,p.b*p.b)),'the depths themselves are squared, not their change from the start']]));
//@src
S('24·chem2.s_tube','24·chem2','hours','a narrow tube of alcohol',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' times the alcohol in a narrow tube falling a step further below its lip at '+AT()+': it takes '+n+' hours.'}; });
