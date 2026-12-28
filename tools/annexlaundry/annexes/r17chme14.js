/* 17·chme14 Which Reactor Gives the Most of the Wanted Product? (chemical engineering, rung 17). Techniques: over-react,
   competing-change, clump, send-back. Numbers only from the page: feed used at 0.5 and product at 0.1 of itself a minute; the tank's feed
   left 1/(1 + k₁τ) and best stay time 1/√(k₁k₂); share of feed used that becomes product 1/(1 + C) with k₂/k₁ = 1 L/mol; feed at 2 mol/L,
   nine tenths used, tank yield 0.9 × 1/1.2 = 0.75; a send-back of R carries R + 1 times the flow, each slice staying τ/(R + 1), and sees
   the mixed inlet (C₀ + R C_f)/(R + 1). Other rates, stay times, strengths and send-backs are made-up cases.
   The very large send-back gives the stirred tank's kτ = C₀/C_f − 1 (17a's log bounds), linked as a stay time.
   No link: the tube's best time ln(k₁/k₂)/(k₁ − k₂), the tube's yield by the log, the send-back's (R + 1) ln(...) are never exact;
   clump: at first order the clumped tank gives the mixed tank's 1/(1 + kτ) (the tank-left link), and at second order only strip sums. */
//@nl
const W_r17chme14=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const N_r17chme14=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* over-react: a stirred tank's feed left, 1/(1 + k₁τ) */
nl('17·chme14.left',{cite:'the over-react technique',mk:()=>({k:pick([Q(1,2),Q(1,4),Q(1,5),Q(1,3),Q(1,10)])}),
  say:(p,x,nm)=>'a stirred tank, fed steadily and kept even, has a stay time of '+nm+' minutes, and its feed is used at '+qs(p.k)+' of itself each minute; give the share of the feed left in the outflow',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>200*x.q) return null; const r=qi(qa(Q(1),qm(p.k,x))); return N_r17chme14(r)?r:null; },
  w:(x,p)=>{ const kt=qm(p.k,x); return W_r17chme14(qi(qa(Q(1),kt)),[['the share used is given instead',qd(kt,qa(Q(1),kt))],['the one is left out',qi(kt)],['the stay time is divided by the rate, not multiplied',qi(qa(Q(1),qd(x,p.k)))]]); },
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(p.k)+' · '+qs(x)+') = '+r});
/* over-react: the tank's best stay time, one over the root of the two rates multiplied */
nl('17·chme14.best',{cite:'the over-react technique',mk:()=>({m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'in a stirred tank the feed is used at '+nm+' of itself each minute and the wanted product goes on to tar at 1/'+(p.m*p.m)+' of that; give the tank’s best stay time, one over the square root of the two rates multiplied, in minutes',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>5*x.q) return null; const r=qd(Q(p.m),x); return N_r17chme14(r)?r:null; },
  w:(x,p)=>W_r17chme14(qd(Q(p.m),x),[['the square root is forgotten',qd(Q(p.m*p.m),qm(x,x))],['the feed’s rate alone is used',qi(x)],['the product’s rate alone is used',qd(Q(p.m*p.m),x)]]),
  ln:(x,p,r)=>'1 ÷ √('+qs(x)+' · '+qs(qd(x,Q(p.m*p.m)))+') = '+p.m+' ÷ '+qs(x)+' = '+r});
/* competing-change: the share of feed used that becomes product at strength C, 1/(1 + (k₂/k₁)C) */
nl('17·chme14.share',{cite:'the competing-change technique',mk:()=>({r:pick([Q(1),Q(1),Q(2),Q(1,2)])}),
  say:(p,x,nm)=>'a feed has a first-order change to the wanted product and a second-order side change to waste, the side change’s constant over the wanted one’s being '+qs(p.r)+' litre'+(qe(p.r,Q(1))||qlt(p.r,Q(1))?'':'s')+' a mole; at a strength of '+nm+' moles a litre, give the share of the feed used that becomes product',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>50*x.q) return null; const r=qi(qa(Q(1),qm(p.r,x))); return N_r17chme14(r)?r:null; },
  w:(x,p)=>{ const c=qm(p.r,x); return W_r17chme14(qi(qa(Q(1),c)),[['the side change’s share is given',qd(c,qa(Q(1),c))],['the one is left out',qi(c)],['the constants’ ratio is used the wrong way up',qe(p.r,Q(1))?null:qi(qa(Q(1),qd(x,p.r)))],['the strength is squared, as if the wanted change were second order too',qi(qa(Q(1),qm(c,x)))]]); },
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(p.r)+' · '+qs(x)+') = '+r});
/* competing-change: a stirred tank's yield, the share used times the share at its outlet strength */
nl('17·chme14.yield',{cite:'the competing-change technique',mk:()=>({u:pick([Q(9,10),Q(3,4),Q(1,2),Q(4,5)])}),
  say:(p,x,nm)=>'a stirred tank takes a feed at '+nm+' moles a litre and uses '+qs(p.u)+' of it; its wanted change is first order and a side change second order, their constants’ ratio 1 litre a mole, so of the feed used the share 1/(1 + C) becomes product at the strength C the tank runs at: give the yield, product made over feed fed',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>60*x.q) return null; const r=qd(p.u,qa(Q(1),qm(x,qsub(Q(1),p.u)))); return N_r17chme14(r)?r:null; },
  w:(x,p)=>{ const C=qm(x,qsub(Q(1),p.u)); return W_r17chme14(qd(p.u,qa(Q(1),C)),[['the share is not multiplied by the share used',qi(qa(Q(1),C))],['the share is taken at the feed strength, as at a tube’s inlet',qd(p.u,qa(Q(1),x))],['all the feed used is taken to become product',p.u]]); },
  ln:(x,p,r)=>{ const C=qm(x,qsub(Q(1),p.u)); return 'C = '+qs(x)+' · '+qs(qsub(Q(1),p.u))+' = '+qs(C)+'; yield = '+qs(p.u)+' ÷ (1 + '+qs(C)+') = '+r; }});
/* send-back: the mixed inlet strength, (C₀ + R C_f)/(R + 1), the outlet leaving a share o of the feed */
nl('17·chme14.inlet',{cite:'the send-back technique',mk:()=>({o:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)]),R:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a tube reactor takes fresh feed at '+nm+' moles a litre and leaves '+qs(p.o)+' of it at the outlet; '+(p.R===1?'as much as':p.R+' times')+' the product flow is sent back and mixed with the fresh feed at the inlet: give the strength the tube sees at its inlet, in moles a litre',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||x.p>100*x.q) return null; const r=qd(qa(x,qm(x,qm(p.o,Q(p.R)))),Q(p.R+1)); return N_r17chme14(r)?r:null; },
  w:(x,p)=>W_r17chme14(qd(qa(x,qm(x,qm(p.o,Q(p.R)))),Q(p.R+1)),[['the fresh feed’s strength is taken',x],['the two streams are averaged as if equal',qd(qa(x,qm(x,p.o)),Q(2))],['the fresh feed is left out of the mix',qd(qm(x,qm(p.o,Q(p.R))),Q(p.R+1))],['the mix is not divided by the larger flow',qa(x,qm(x,qm(p.o,Q(p.R))))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.R+' · '+qs(qm(x,p.o))+') ÷ '+(p.R+1)+' = '+r});
/* send-back: with a very large send-back the tube is a stirred tank, kτ = C₀/C_f − 1 */
nl('17·chme14.tank',{cite:'the send-back technique',mk:()=>({k:pick([Q(1,2),Q(1,4),Q(1,5),Q(1,10)]),f:pick([Q(1),Q(1,2),Q(1,4),Q(1,5)])}),
  say:(p,x,nm)=>'a tube reactor sends back so much of its outlet that it acts as a stirred tank; its fresh feed is '+nm+' moles a litre, its first-order change uses the feed at '+qs(p.k)+' of itself each minute, and the outlet must come down to '+qs(p.f)+' mole'+(qe(p.f,Q(1))||qlt(p.f,Q(1))?'':'s')+' a litre, so the rate constant times the stay time is the feed over the outlet strength, less one: give the stay time needed, in minutes',
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)||!qlt(p.f,x)||x.p>100*x.q) return null; const r=qd(qsub(qd(x,p.f),Q(1)),p.k); return N_r17chme14(r)?r:null; },
  w:(x,p)=>W_r17chme14(qd(qsub(qd(x,p.f),Q(1)),p.k),[['the one is not taken off',qd(qd(x,p.f),p.k)],['the strengths are taken away, not divided',qd(qsub(x,p.f),p.k)],['the rate constant multiplies instead of dividing',qm(qsub(qd(x,p.f),Q(1)),p.k)]]),
  ln:(x,p,r)=>'τ = ('+qs(x)+' ÷ '+qs(p.f)+' − 1) ÷ '+qs(p.k)+' = '+r});
sd('17·chme14.nums','17·chme14','stay times, rates and strengths',()=>pick([2,4,5,10,8,Q(1,2),Q(1,5),20]));
//@st
const SI_r17chme14=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r17chme14=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* send-back: a tube's stay time to the stay of each slice in one pass, τ/(R + 1) */
T('17·chme14.pass','17·chme14','minutes','minutes','the send-back technique',
  (q,c)=>{ if(!(qf(q.v)<=600)) return null; const R=pk([1,2,3,4,5].filter(R=>nice(qd(q.v,Q(R+1))))); return R?{R}:null; },
  p=>'that is the stay time of a tube reactor, its volume over its product flow; a pump sends '+(p.R===1?'as much again as':p.R+' times')+' the product flow back from the outlet to the inlet, so the tube carries '+(p.R+1)+' times the flow: find how long each slice stays in one pass, in minutes',
  (p,x)=>qd(x,Q(p.R+1)),
  (p,x)=>V_r17chme14(qd(x,Q(p.R+1)),[[qd(x,Q(p.R)),'the flow sent back is counted without the product flow'],[qm(x,Q(p.R+1)),'the larger flow is taken to stay longer'],[x,'the send-back is taken to leave each pass’s stay alone']],nice));
//@src
S('17·chme14.s_stay','17·chme14','minutes','a tube reactor’s stay time',()=>{ const n=pk([10,12,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the stay time of a long jacketed tube reactor at '+AT()+', its volume over its flow: '+n+' minutes.'}; });
