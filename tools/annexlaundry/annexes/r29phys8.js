/* 29·phys8 What Does Fast Motion Do to Light? (physics, rung 29). Techniques: bounced-pulse, fast-jet, wiggler, light-drag, recoil-free.
   Numbers from the page: k = √((1 + β)/(1 − β)) = e^u, γ = (k + 1/k)/2, frequency ÷ k going away and × k coming, k ≈ 1 + β only when
   slow; the seen speed across the sky at most βγ; λ = λ_u(1 + K²/2)/(2γ²), not λ_u/γ; magnets alternating every 3 cm; a grain spirals
   in from distance r in a time 4πρsc²r²/(3L), so as its radius times r²; light-drag time 21,000 years for 10 μm at the earth's distance.
   Speeds are cases that make k exact (3/5 c gives k = 2, 4/5 c gives 3, 5/13 c gives 3/2); beams with γ of a thousand or two thousand
   and wiggle strengths K of 1, 2 and 3 are cases; lamp lines are cases.
   No link: recoil-free sending needs E²/(2Mc²) with 931.5 MeV a mass unit and gh/c² with c = 3.00 × 10⁸, which come out as long
   decimals; the brightness ratio δ³ or δ⁴ is held in trust. */
//@nl
const W_r29phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const ok_r29phys8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r29phys8=v=>{ if(!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* bounced-pulse: the clock slowing from the stretch factor, γ = (k + 1/k)/2 */
nl('29·phys8.gamma',{cite:'the bounced-pulse technique',mk:()=>({}),
  say:(p,x,nm)=>'pulses between two steady travellers moving apart stretch by the factor '+nm+'; give γ, the factor by which a moving clock runs slow',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qm(qa(x,qi(x)),Q(1,2)); return ok_r29phys8(r)?r:null; },
  w:x=>W_r29phys8(qm(qa(x,qi(x)),Q(1,2)),[['the 1/k is left out',qm(x,Q(1,2))],['1/k is taken away, not added, which gives βγ',qm(qsub(x,qi(x)),Q(1,2))],['the halving is forgotten',qa(x,qi(x))],['the stretch factor is taken as γ itself',x]]),
  ln:(x,p,r)=>'γ = (k + 1/k)/2 = ('+qs(x)+' + '+qs(qi(x))+') ÷ 2 = '+r});
/* bounced-pulse: the speed from the stretch factor, β = (k² − 1)/(k² + 1) */
nl('29·phys8.beta',{cite:'the bounced-pulse technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulse bounced off a traveller moving straight away comes back with its gaps stretched by the factor '+nm+' each way; give the traveller’s speed as a share of the speed of light',
  f:x=>{ if(!(x.p>x.q)) return null; const k2=qm(x,x), r=qd(qsub(k2,Q(1)),qa(k2,Q(1))); return ok_r29phys8(r)&&r.p<r.q?r:null; },
  w:x=>{ const k2=qm(x,x); return W_r29phys8(qd(qsub(k2,Q(1)),qa(k2,Q(1))),[['the slow rule k = 1 + β is used at every speed',qsub(x,Q(1))],['k is used where k² belongs',qd(qsub(x,Q(1)),qa(x,Q(1)))],['the 1 below is taken away, not added',qd(qsub(k2,Q(1)),k2)],['the round trip’s stretch k² is read as one leg',qd(qsub(qm(k2,k2),Q(1)),qa(qm(k2,k2),Q(1)))]].filter(z=>z[1].p<z[1].q)); },
  ln:(x,p,r)=>'β = (k² − 1)/(k² + 1) = ('+qs(qm(x,x))+' − 1)/('+qs(qm(x,x))+' + 1) = '+r});
/* fast-jet: the fastest a blob seems to cross the sky is βγ, which from the stretch factor is (k − 1/k)/2 */
nl('29·phys8.seen',{cite:'the fast-jet technique',mk:()=>({}),
  say:(p,x,nm)=>'a blob in a jet moves so fast that light it sends straight ahead is raised by the stretch factor '+nm+'; give the fastest it can seem to cross the sky, βγ, as a multiple of the speed of light',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qm(qsub(x,qi(x)),Q(1,2)); return ok_r29phys8(r)?r:null; },
  w:x=>W_r29phys8(qm(qsub(x,qi(x)),Q(1,2)),[['γ is given, 1/k added instead of taken away',qm(qa(x,qi(x)),Q(1,2))],['the blob’s true speed β is given, and seen speeds are taken never to pass it',qd(qsub(qm(x,x),Q(1)),qa(qm(x,x),Q(1)))],['the halving is forgotten',qsub(x,qi(x))],['the stretch factor is taken as the seen speed',x]]),
  ln:(x,p,r)=>'βγ = sinh u = (k − 1/k)/2 = ('+qs(x)+' − '+qs(qi(x))+') ÷ 2 = '+r});
/* light-drag: the time to spiral in goes as the grain's radius times its distance squared */
nl('29·phys8.drag',{cite:'the light-drag technique',mk:()=>pick([{k:2,ks:'twice as wide',n:1,ns:'the same distance'},{k:Q(1,2),ks:'half as wide',n:1,ns:'the same distance'},{k:1,ks:'as wide',n:2,ns:'twice the distance'},{k:Q(1,2),ks:'half as wide',n:2,ns:'twice the distance'},{k:3,ks:'three times as wide',n:1,ns:'the same distance'},{k:1,ks:'as wide',n:3,ns:'three times the distance'}]),
  say:(p,x,nm)=>'sunlight’s drag spirals a round grain of rock into the sun in '+nm+' thousand years; give the thousand years for a grain of the same rock '+p.ks+' from '+p.ns,
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,qm(Q(p.k),Q(p.n*p.n))); return ok_r29phys8(r)?r:null; },
  w:(x,p)=>W_r29phys8(qm(x,qm(Q(p.k),Q(p.n*p.n))),[['the distance is not squared',qm(x,qm(Q(p.k),Q(p.n)))],['a smaller grain is taken to fall in more slowly, so the radius divides',qm(x,qd(Q(p.n*p.n),Q(p.k)))],['the radius is squared as well',qm(x,qm(qm(Q(p.k),Q(p.k)),Q(p.n*p.n)))],['the time is taken not to change',x]]),
  ln:(x,p,r)=>'t ∝ s r²: '+qs(x)+' × '+qs(Q(p.k))+' × '+p.n+'² = '+r});
sd('29·phys8.factors','29·phys8','stretch factors, γ and spiral-in times',()=>pick([pick([2,3,Q(3,2),4,5,6]),pick([Q(5,4),Q(5,3),Q(13,12),Q(13,5),Q(17,8)]),pick([10,20,21,30])]));
//@st
const SI_r29phys8=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n=n*(BigInt(10)**BigInt(k)); else d=d*(BigInt(10)**BigInt(-k)); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const NM_r29phys8=v=>SI_r29phys8(v,-9,-9,3);
const V_r29phys8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!NM_r29phys8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bounced-pulse: light's wavelength stretched by k from a source moving away, shrunk by k from one coming */
const SH_r29phys8=[{b:'3/5',k:2,g:Q(5,4),s:Q(8,5),away:1},{b:'4/5',k:3,g:Q(5,3),s:Q(9,5),away:1},{b:'3/5',k:2,g:Q(5,4),s:Q(2,5),away:0},{b:'4/5',k:3,g:Q(5,3),s:Q(1,5),away:0},{b:'5/13',k:Q(3,2),g:Q(13,12),s:Q(18,13),away:1}];
const SHW_r29phys8=(x,c)=>{ const k=Q(c.k), r=c.away?qm(x,k):qd(x,k); return [r,V_r29phys8(r,[[qm(x,c.s),'the slow rule k ≈ 1 + β is used at this speed'],[c.away?qd(x,k):qm(x,k),'the stretch is taken the wrong way, as if the source were '+(c.away?'coming':'going away')],[qm(x,c.g),'only the slowed clock is counted, the catching up left out'],[x,'light is taken to keep its wavelength, since its speed is the same']])]; };
T('29·phys8.shift','29·phys8','nanometres','nanometres','the bounced-pulse technique',
  q=>{ const v=q.v.p/q.v.q; if(v<100||v>3000) return null; const c=pk(SH_r29phys8.filter(c=>{ const [r,w]=SHW_r29phys8(q.v,c); return NM_r29phys8(r)&&w.length===3; })); return c?{c}:null; },
  p=>'that is the wavelength a lamp sends out in its own frame, and the lamp moves '+(p.c.away?'straight away from':'straight toward')+' a watcher at '+p.c.b+' of the speed of light, and the stretch factor between them is k = √((1 + β)/(1 − β)) = '+qs(Q(p.c.k))+', which divides the gaps of a source coming and multiplies those of one going away: find the wavelength the watcher receives, in nanometres',
  (p,x)=>SHW_r29phys8(x,p.c)[0],
  (p,x)=>SHW_r29phys8(x,p.c)[1]);
/* wiggler: magnets of period λ_u (centimetres) make light of λ_u(1 + K²/2)/(2γ²); 1 cm is 10⁷ nm */
const WG_r29phys8=(x,c)=>{ const g2=c.g*c.g, base=qm(x,Q(10000000,2*g2)), r=qm(base,Q(2+c.K*c.K,2));
  return [r,V_r29phys8(r,[[qm(x,Q(10000000,c.g)),'the magnets’ shortened period in the electron’s own frame is given, with no forward squeeze'],[base,'the forward speed the wiggle takes is left out, so K is dropped'],[qm(r,Q(2)),'the 2 in 2γ² is forgotten'],[qm(base,Q(1+c.K*c.K)),'K² is not halved']])]; };
T('29·phys8.wiggle','29·phys8','centimetres','nanometres','the wiggler technique',
  q=>{ const v=q.v.p/q.v.q; if(v<1||v>10) return null; const c=pk([{g:1000,gs:'a thousand',K:1},{g:1000,gs:'a thousand',K:2},{g:2000,gs:'two thousand',K:2},{g:1000,gs:'a thousand',K:3},{g:2000,gs:'two thousand',K:1}].filter(c=>{ const [r,w]=WG_r29phys8(q.v,c); return NM_r29phys8(r)&&w.length===3; })); return c?{c}:null; },
  p=>'that is the period of a row of magnets whose pull alternates, and electrons with γ of '+p.c.gs+' wiggle through it with strength K = '+p.c.K+'; the light comes out at λ_u(1 + K²/2)/(2γ²), and a centimetre is ten million nanometres: find the wavelength in nanometres',
  (p,x)=>WG_r29phys8(x,p.c)[0],
  (p,x)=>WG_r29phys8(x,p.c)[1]);
//@src
S('29·phys8.s_lamp','29·phys8','nanometres','a lamp’s line',()=>{ const n=pk([400,450,500,600,650]), w=pk(WHO); return {v:Q(n),story:w+' sets up a lamp at '+AT()+' whose light, in its own frame, has a wavelength of '+n+' nanometres.'}; });
S('29·phys8.s_magnets','29·phys8','centimetres','a row of magnets',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' measures a row of magnets at '+AT()+': their pull alternates every '+n+' centimetres.'}; });
