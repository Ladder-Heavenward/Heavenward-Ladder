/* 33·bio3 Can a Better Model Make Diving Safer? (biology, rung 33). Techniques: seed, fixed-excess, slab, fed-tissue, steady-rate.
   Numbers from the page (all made up for the model, and said so): skin push 2γ/r, rest radius r* = 2γ/Δ; at four times the pressure a
   seed's radius falls by the cube root of four; ratio rule 1.6 and fixed excess 0.6 atm, agreeing at the surface (4.0 atm gives
   2.5 atm, 15 m, and 3.4 atm, 24 m: 10 m of water to an atmosphere above the first); depth × √time = 100 m √min (20 m, 25 min);
   a tissue with bubbles empties along a straight line at a fixed rate. Skin pulls, ratios and rates other than the page's are cases.
   No link: the fed-tissue technique's rates (0.153, 0.0065) and half-times need ln 2 and roots that are not exact; the slab's late
   half-time carries π². */
//@nl
const G_r33bio3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const W_r33bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!G_r33bio3(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* seed: the rest radius r* = 2γ/Δ from the over-fullness Δ */
nl('33·bio3.seed',{cite:'the seed technique',mk:()=>({k:pick([Q(3,2),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'a tissue is over-full by Δ = '+nm+' atm, and a seed’s skin pull 2γ is '+qs(p.k)+' atm·μm, so a seed of radius r feels a skin push 2γ/r; give the radius r* = 2γ/Δ, in μm, above which seeds grow',
  f:(x,p)=>x.p>0?G_r33bio3(qd(p.k,x)):null,
  w:(x,p)=>W_r33bio3(qd(p.k,x),[['the over-fullness is divided by the pull, upside down',qd(x,p.k)],['the pull and the over-fullness are multiplied',qm(p.k,x)],['the 2 of 2γ is put in again, as if the pull given were γ',qd(qm(p.k,Q(2)),x)],['the skin pull is taken as half of what is given',qd(qm(p.k,Q(1,2)),x)]]),
  ln:(x,p,r)=>'r* = 2γ/Δ = '+qs(p.k)+' ÷ '+qs(x)+' = '+r});
/* seed: squeezed at k³ times the pressure, a seed keeps its gas and its radius falls by the cube root, k */
nl('33·bio3.squeeze',{cite:'the seed technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a seed of radius '+nm+' μm is carried down to '+(p.k*p.k*p.k)+' times the pressure, its gas kept, so its volume falls by that factor; give its new radius in μm',
  f:(x,p)=>x.p>0?G_r33bio3(qd(x,Q(p.k))):null,
  w:(x,p)=>W_r33bio3(qd(x,Q(p.k)),[['the radius is divided by the whole factor, as if it were the volume',qd(x,Q(p.k*p.k*p.k))],['the radius is taken to grow with the pressure',qm(x,Q(p.k))],['the radius is taken to be unchanged by the squeeze',x]]),
  ln:(x,p,r)=>'r ÷ ∛'+(p.k*p.k*p.k)+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* fixed-excess: how much deeper the fixed cap stops than the ratio rule, the two agreeing at the surface (Δ = m − 1) */
const DP_r33bio3=(x,m)=>qm(Q(10),qsub(qsub(x,qsub(m,Q(1))),qd(x,m)));
nl('33·bio3.deeper',{cite:'the fixed-excess technique',mk:()=>({m:pick([Q(8,5),Q(8,5),Q(3,2),Q(5,4),Q(2)])}),
  say:(p,x,nm)=>'a model tissue holds '+nm+' atm of gas on leaving the bottom; a ratio rule lets it hold '+qs(p.m)+' times the outside pressure, a fixed-excess rule lets it pass the outside pressure by '+qs(qsub(p.m,Q(1)))+' atm, and every 10 m of water adds 1 atm; give how many metres deeper the fixed-excess rule’s first stop is',
  f:(x,p)=>{ if(!(x.p>0)||!qlt(p.m,x)) return null; return G_r33bio3(DP_r33bio3(x,p.m)); },
  w:(x,p)=>{ const d=qsub(p.m,Q(1)); return W_r33bio3(DP_r33bio3(x,p.m),[['the gap is left in atmospheres, not turned into metres of water',qsub(qsub(x,d),qd(x,p.m))],['the fixed-excess stop’s depth is given, not the gap',qm(Q(10),qsub(qsub(x,d),Q(1)))],['the ratio stop’s depth is given, not the gap',qm(Q(10),qsub(qd(x,p.m),Q(1)))],['the ratio is multiplied in, not divided',qm(Q(10),qsub(qm(x,p.m),qsub(x,d)))]]); },
  ln:(x,p,r)=>'10 × ((x − '+qs(qsub(p.m,Q(1)))+') − x/'+qs(p.m)+') = 10 × ('+qs(qsub(x,qsub(p.m,Q(1))))+' − '+qs(qd(x,p.m))+') = '+r});
/* steady-rate: with bubbles the load falls along a line at a fixed rate to the outside pressure of 1 atm */
nl('33·bio3.line',{cite:'the steady-rate technique',mk:()=>({r:pick([Q(1,100),Q(1,50),Q(1,20),Q(1,10)])}),
  say:(p,x,nm)=>'a model tissue holding bubbles surfaces with '+nm+' atm of gas, and, its gas held near the outside pressure of 1 atm, it empties at a steady '+qs(p.r)+' atm a minute; give the minutes until it is back to the outside pressure, when halving takes over',
  f:(x,p)=>x.p>0&&qlt(Q(1),x)?G_r33bio3(qd(qsub(x,Q(1)),p.r)):null,
  w:(x,p)=>W_r33bio3(qd(qsub(x,Q(1)),p.r),[['the whole load is cleared to nothing, not to the outside pressure',qd(x,p.r)],['the rate is multiplied by the load to clear',qm(qsub(x,Q(1)),p.r)],['the load is taken to halve once at that rate',qd(qm(x,Q(1,2)),p.r)],['only one atmosphere is taken as the load to clear',qd(Q(1),p.r)]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ '+qs(p.r)+' = '+r});
sd('33·bio3.loads','33·bio3','tissue loads in atm, over-fullnesses and seed radii',()=>pick([Q(4),Q(3),Q(5),Q(2),Q(6),Q(5,2),Q(1,2),Q(3,2)]));
//@st
const SI_r33bio3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r33bio3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r33bio3(v);
const V_r33bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33bio3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* slab: depth × √time = K, so the stay without stops is (K/d)² minutes */
const SW_r33bio3=(x,K)=>V_r33bio3(qm(qd(Q(K),x),qd(Q(K),x)),[[qd(Q(K),x),'the square root is left in, so the stay is taken as K over the depth'],[qm(qd(Q(K),x),Q(2)),'halving the depth is taken to double the stay, not make it four times'],[qm(qd(Q(K),qm(x,Q(2))),qd(Q(K),qm(x,Q(2)))),'the depth is doubled, as if measured down and back'],[qd(qm(Q(K),Q(K)),x),'the depth is not squared']]);
T('33·bio3.stay','33·bio3','metres','minutes','the slab technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<5||qf(q.v)>60) return null; const K=pk([100,120,90,60].filter(K=>{ const t=qm(qd(Q(K),q.v),qd(Q(K),q.v)); return OK_r33bio3(t)&&qf(t)>=2&&qf(t)<=400&&SW_r33bio3(q.v,K).length===3; })); return K?{K}:null; },
  p=>'that is the depth of a dive in a slab model of a tissue, whose early take-up grows as √(Dt), and the model’s stay without stops keeps depth times the square root of the minutes at '+p.K+' m√min: find the stay in minutes',
  (p,x)=>qm(qd(Q(p.K),x),qd(Q(p.K),x)),
  (p,x)=>SW_r33bio3(x,p.K));
//@src
S('33·bio3.s_dive','33·bio3','metres','a planned depth for a model dive',()=>{ const n=pk([10,12,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' runs a made-up dive through a tissue model at '+AT()+': '+n+' metres deep.'}; });
