/* 25·chem4 How Much Binds, and How Tightly? (chemistry, rung 25). Techniques: layer-line, sieve, shared-surface, cast-and-blank,
   heat-pulse, gap-and-shift.
   Numbers only from the page: v_m = 1/(slope + crossing), c = 1 + slope/crossing; 6.02 × 10²³ a mole and 0.162 nm² a nitrogen, so
   97.5 square metres for each millimole in one layer (4.0 mmol gives 390); a site for each aluminium, one over the mass of frame
   holding one; θ_A = K_A p_A/(1 + K_A p_A + K_B p_B), the peak at K_A p_A = 1 + K_B p_B; turn rate = rate over sites (2.0 over 4.0);
   bound q_max C/(K + C) with q_max 20 µmol/g; heat = ΔH × amount newly bound, ΔH 40 kJ/mol; missing bands 61 to 80 cover 20
   letters; share bound P/(K + P) with K = 3 nM. Other frame masses, heats, levels and band numbers are cases.
   All techniques linked. */
//@nl
const W_r25chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r25chem4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* layer-line: the one-layer amount from the best line, 1/(slope + crossing) */
nl('25·chem4.vm',{cite:'the layer-line technique',mk:()=>({c:pick([Q(1,12),Q(1,10),Q(1,6),Q(1,4)])}),
  say:(p,x,nm)=>'a layer line, x/(v(1 − x)) against x, has slope '+nm+' grams a millimole and crossing '+qs(p.c)+'; give the one-layer amount v_m, one over slope plus crossing, in millimoles a gram',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(Q(1),qa(x,p.c)); return OK_r25chem4(r)?r:null; },
  w:(x,p)=>W_r25chem4(qd(Q(1),qa(x,p.c)),[['one over the slope alone is taken',qd(Q(1),x)],['the slope and crossing are added and not turned over',qa(x,p.c)],['one over the crossing alone is taken',qd(Q(1),p.c)]]),
  ln:(x,p,r)=>'v_m = 1/('+qs(x)+' + '+qs(p.c)+') = '+r});
/* layer-line: the first layer's firmness, c = 1 + slope/crossing */
nl('25·chem4.firm',{cite:'the layer-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a layer line’s slope is '+nm+' times its crossing; give the first layer’s firmness c, 1 + slope over crossing',
  f:x=>{ if(!(x.p>0)) return null; const r=qa(Q(1),x); return OK_r25chem4(r)?r:null; },
  w:x=>W_r25chem4(qa(Q(1),x),[['the 1 is left off',x],['crossing over slope is used',qa(Q(1),qd(Q(1),x))],['1 is taken off, not added',qsub(x,Q(1))]]),
  ln:(x,p,r)=>'c = 1 + '+qs(x)+' = '+r});
/* shared-surface: the share of sites held by A, a/(1 + a + b) */
nl('25·chem4.share',{cite:'the shared-surface technique',mk:()=>({b:pick([1,2,3,5])}),
  say:(p,x,nm)=>'two gases share a metal’s sites, with K_A p_A = '+nm+' and K_B p_B = '+p.b+'; give the share of sites held by A',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,qa(Q(1+p.b),x)); return OK_r25chem4(r)?r:null; },
  w:(x,p)=>W_r25chem4(qd(x,qa(Q(1+p.b),x)),[['the other gas is left out, as for one gas alone',qd(x,qa(Q(1),x))],['the 1 for the empty sites is left out',qd(x,qa(Q(p.b),x))],['the share held by B is given',qd(Q(p.b),qa(Q(1+p.b),x))]]),
  ln:(x,p,r)=>'θ_A = '+qs(x)+'/(1 + '+qs(x)+' + '+p.b+') = '+r});
/* shared-surface: the side-by-side rate peaks where K_A p_A = 1 + K_B p_B */
nl('25·chem4.peak',{cite:'the shared-surface technique',mk:()=>({}),
  say:(p,x,nm)=>'two gases react side by side on shared sites, and K_B p_B = '+nm+'; the rate k θ_A θ_B has zero slope in p_A where K_A p_A = 1 + K_B p_B: give K_A p_A at the peak',
  f:x=>{ if(!(x.p>0)) return null; const r=qa(Q(1),x); return OK_r25chem4(r)?r:null; },
  w:x=>W_r25chem4(qa(Q(1),x),[['the peak is put at half the sites, K_A p_A = 1, as for one gas',Q(1)],['the 1 is left off, so the two gases are matched',x],['the peak is put where A holds twice B',qm(x,Q(2))]]),
  ln:(x,p,r)=>'K_A p_A = 1 + '+qs(x)+' = '+r});
/* shared-surface: a turn rate is the rate over the sites counted */
nl('25·chem4.turn',{cite:'the shared-surface technique',mk:()=>({s:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'a catalyst makes '+nm+' micromoles a second on '+p.s+' micromoles of counted sites; give how many times each site turns a second',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.s)); return OK_r25chem4(r)?r:null; },
  w:(x,p)=>W_r25chem4(qd(x,Q(p.s)),[['the sites are divided by the rate',qd(Q(p.s),x)],['the rate is multiplied by the sites',qm(x,Q(p.s))],['the rate itself is taken as the turn rate',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* cast-and-blank: bound per gram, q_max C/(K + C) with q_max = 20 µmol/g */
nl('25·chem4.bound',{cite:'the cast-and-blank technique',mk:()=>({K:pick([Q(1),Q(1,2),Q(1,4),Q(2)])}),
  say:(p,x,nm)=>'a polymer whose sites fit the site curve with q_max = 20 µmol a gram and half-fill level '+qs(p.K)+' mM is shaken with a molecule at '+nm+' mM; give the micromoles bound a gram',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(Q(20),x),qa(p.K,x)); return OK_r25chem4(r)?r:null; },
  w:(x,p)=>W_r25chem4(qd(qm(Q(20),x),qa(p.K,x)),[['the half-fill level is left out, so every site is taken as full',Q(20)],['the level is divided by K alone',qd(qm(Q(20),x),p.K)],['the share of sites empty is used',qd(qm(Q(20),p.K),qa(p.K,x))]]),
  ln:(x,p,r)=>'q = 20 × '+qs(x)+'/('+qs(p.K)+' + '+qs(x)+') = '+r});
/* gap-and-shift: a run of missing bands from the first to the last covers last − first + 1 letters */
nl('25·chem4.cover',{cite:'the gap-and-shift technique',mk:()=>({L:pick([40,60,80,100,120])}),
  say:(p,x,nm)=>'end-marked DNA cut lightly at random with a protein on it shows its bands missing from band '+nm+' up to band '+p.L+', counted from the mark; give how many letters the protein covers',
  f:(x,p)=>{ const a=wh(x); return a&&a<p.L&&p.L-a<=60?Q(p.L-a+1):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r25chem4(Q(p.L-a+1),[['the end band is not counted',Q(p.L-a)],['the last missing band is taken as the cover',Q(p.L)],['the two ends are each left out',Q(p.L-a-1)]]):[]; },
  ln:(x,p,r)=>p.L+' − '+qs(x)+' + 1 = '+r});
/* gap-and-shift: with the DNA scarce the share bound is P/(K + P), K = 3 nM */
nl('25·chem4.shift',{cite:'the gap-and-shift technique',mk:()=>({}),
  say:(p,x,nm)=>'a trace of DNA is mixed with a protein at '+nm+' nM, the protein binding half the DNA at 3 nM; give the share of the DNA bound',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,qa(x,Q(3))); return OK_r25chem4(r)?r:null; },
  w:x=>W_r25chem4(qd(x,qa(x,Q(3))),[['the share free is given',qd(Q(3),qa(x,Q(3)))],['the share is taken as P over K',qd(x,Q(3))],['the share is taken as P over 3 + 1',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+'/(3 + '+qs(x)+') = '+r});
sd('25·chem4.seed','25·chem4','slopes, levels and band numbers',()=>pick([pick([Q(1,4),Q(1,3),Q(1,6),Q(1,12)]),pick([1,2,3,6,9,99]),pick([21,41,61,81,101]),pick([1,2,3,4,6])]));
//@st
const SI_r25chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK2_r25chem4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25chem4(v);
const V_r25chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK2_r25chem4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r25chem4=v=>v.p/v.q;
/* sieve: grams of a zeolite to millimoles of sites, one site for each M grams of frame */
const WS_r25chem4=(x,M)=>V_r25chem4(qm(x,Q(1000,M)),[[qm(x,Q(M,1000)),'the mass per site is multiplied, not divided into'],[qd(x,Q(M)),'the sites are counted in moles and written as millimoles'],[qm(x,Q(2000,M)),'each aluminium is taken to give two sites'],[qm(x,Q(500,M)),'each site is taken to need two aluminiums']]);
T('25·chem4.sites','25·chem4','grams','millimoles','the sieve technique',
  q=>{ if(F_r25chem4(q.v)>200) return null; const M=pk([125,200,250,500].filter(M=>OK2_r25chem4(qm(q.v,Q(1000,M)))&&WS_r25chem4(q.v,M).length===3)); return M?{M}:null; },
  p=>'that is a zeolite whose frame holds one aluminium, and so one swappable cation, for every '+p.M+' grams; the sites are the grams over the mass that holds one: find the sites in millimoles',
  (p,x)=>qm(x,Q(1000,p.M)),
  (p,x)=>WS_r25chem4(x,p.M));
/* layer-line: millimoles in one layer to square metres, 6.02 × 10²³ × 0.162 nm² = 97.5 m² a millimole */
const WA_r25chem4=x=>V_r25chem4(qm(x,Q(195,2)),[[qm(x,Q(975)),'a millimole is taken as a hundredth of a mole'],[qm(x,Q(39,4)),'a millimole is taken as a ten-thousandth of a mole'],[qm(x,Q(195)),'each nitrogen is taken to cover twice 0.162 nm², its width counted on both sides'],[qm(x,Q(195,4)),'each nitrogen is taken to cover half of 0.162 nm²']]);
T('25·chem4.area','25·chem4','millimoles','square metres','the layer-line technique',
  q=>{ if(F_r25chem4(q.v)>100) return null; return OK2_r25chem4(qm(q.v,Q(195,2)))&&WA_r25chem4(q.v).length===3?{}:null; },
  ()=>'that is the nitrogen that would just cover a powder one molecule deep; a millimole is 6.02 × 10²⁰ molecules and each covers 0.162 nm², 97.5 square metres a millimole: find the surface area in square metres',
  (p,x)=>qm(x,Q(195,2)),
  (p,x)=>WA_r25chem4(x));
/* heat-pulse: millimoles newly bound to joules of heat, ΔH a mole */
const WH_r25chem4=(x,H)=>V_r25chem4(qm(x,Q(H)),[[qm(x,Q(H,1000)),'the kilojoules a mole are read as joules a mole'],[qm(x,Q(2*H)),'every protein is taken to hold two partners, though n is one'],[qm(x,Q(H,2)),'the heat of a pulse is halved as if only half were newly bound']]);
T('25·chem4.heat','25·chem4','millimoles','joules','the heat-pulse technique',
  q=>{ if(F_r25chem4(q.v)>200) return null; const H=pk([20,40,50].filter(H=>OK2_r25chem4(qm(q.v,Q(H)))&&qm(q.v,Q(H)).p<=99999*qm(q.v,Q(H)).q&&WH_r25chem4(q.v,H).length===3)); return H?{H}:null; },
  p=>'that is the partner newly gripped by a protein in one small addition, and the grip gives out '+p.H+' kJ a mole, so the pulse’s heat is ΔH times the amount newly bound: find the heat in joules',
  (p,x)=>qm(x,Q(p.H)),
  (p,x)=>WH_r25chem4(x,p.H));
//@src
S('25·chem4.s_powder','25·chem4','grams','a powder to measure',()=>{ const n=pk([1,2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' weighs out a grey zeolite powder at '+AT()+': '+n+' gram'+(n===1?'':'s')+'.'}; });
