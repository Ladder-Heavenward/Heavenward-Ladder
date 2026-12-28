/* 16·phys2 How Big a Ball Can Gravity Hold Together? (astronomy and space, rung 16). Techniques: scatter, fall-in, shrinking,
   light-limit, bubble, tally. Numbers only from the page: the scatter energy three fifths of GM²/R (shells, ∫ r⁴ dr), so for one density
   it grows as R⁵; the least radius √(15kT/(8πGmρ)), so it goes as the square root of the temperature; the fall time t² = 3/(2πGρ), so
   it goes as one over the square root of the density; the shrinking time GM²/R over the light per second (3.8 × 10⁴¹ J over 3.8 × 10²⁶
   W is 10¹⁵ s); the light limit in step with the mass, about 33 000 Suns' output for the Sun's mass; the bubble's radius the cube root
   of 3Q/(4παn²); the tally, line photons over the share of rejoinings that send one. Other energies, outputs, temperatures, densities,
   radii and shares (the line share of 1/8 or 1/10 is a case) are made-up.
   All techniques linked. */
//@nl
const W_r16phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r16phys2=r=>r&&r.p>0&&r.p<=999&&r.q<=12;
/* scatter: for one density the work to scatter a ball grows as R⁵ */
nl('16·phys2.wider',{cite:'the scatter technique',mk:()=>pick([{k:Q(2),f:Q(32),s:'twice as wide'},{k:Q(1,2),f:Q(1,32),s:'half as wide'},{k:Q(3),f:Q(243),s:'three times as wide'}]),
  say:(p,x,nm)=>'a ball of even density takes '+nm+' units of work to scatter; a ball of the same density '+p.s+' takes: give it in the same units',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.f); return OKN_r16phys2(r)?r:null; },
  w:(x,p)=>W_r16phys2(qm(x,p.f),[['the work is taken to grow as the radius cubed, as the mass does',qm(x,qpow(p.k,3))],['the work is taken to go as GM²/R with the mass kept the same',qd(x,p.k)],['the work is taken to grow as the radius squared',qm(x,qm(p.k,p.k))],['the work is taken to grow as the radius',qm(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+'⁵ = '+r});
/* fall-in: the least radius that falls in goes as the square root of the temperature */
nl('16·phys2.least',{cite:'the fall-in technique',mk:()=>pick([{k:Q(2),f:Q(4),s:'four times as warm'},{k:Q(3),f:Q(9),s:'nine times as warm'},{k:Q(1,2),f:Q(1,4),s:'a quarter as warm'}]),
  say:(p,x,nm)=>'a cold cloud must be at least '+nm+' light years across to fall in on itself; a cloud of the same density and gas '+p.s+' must be at least: give its size in light years',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.k); return OKN_r16phys2(r)?r:null; },
  w:(x,p)=>W_r16phys2(qm(x,p.k),[['the size is taken to grow as the temperature',qm(x,p.f)],['the warmer cloud is taken to fall in at a smaller size',qd(x,p.k)],['the size is taken to grow as the temperature squared',qm(x,qm(p.f,p.f))]]),
  ln:(x,p,r)=>qs(x)+' × √'+qs(p.f)+' = '+qs(x)+' × '+qs(p.k)+' = '+r});
/* fall-in: the time to fall in goes as one over the square root of the density, the size cancelling */
nl('16·phys2.falltime',{cite:'the fall-in technique',mk:()=>pick([{k:Q(2),f:Q(4),s:'four times as dense'},{k:Q(3),f:Q(9),s:'nine times as dense'},{k:Q(1,2),f:Q(1,4),s:'a quarter as dense'}]),
  say:(p,x,nm)=>'a cloud falls in on itself in about '+nm+' hundred thousand years; a cloud '+p.s+', whatever its size, takes: give it in hundred thousand years',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,p.k); return OKN_r16phys2(r)?r:null; },
  w:(x,p)=>W_r16phys2(qd(x,p.k),[['the time is taken to go as one over the density',qd(x,p.f)],['the denser cloud is taken to fall more slowly',qm(x,p.k)],['the time is taken to go as one over the density squared',qd(x,qm(p.f,p.f))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+qs(p.f)+' = '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* light-limit: about 33 000 Suns' output for each Sun's mass, in step with the mass */
nl('16·phys2.limit',{cite:'the light-limit technique',mk:()=>({}),
  say:(p,x,nm)=>'a star has '+nm+' times the Sun’s mass, and the light limit for the Sun’s mass is about 33 thousand Suns’ output, in step with the mass; give the star’s light limit in thousand Suns’ output',
  f:x=>qpos(x)&&x.q<=4&&qf_r16phys2(x)<=30?qm(x,Q(33)):null,
  w:x=>W_r16phys2(qm(x,Q(33)),[['the limit is taken to grow as the mass squared',qm(qm(x,x),Q(33))],['the limit is divided by the mass',qd(Q(33),x)],['the limit is taken the same for every mass',Q(33)]]),
  ln:(x,p,r)=>'33 × '+qs(x)+' = '+r});
const qf_r16phys2=a=>a.p/a.q;
/* bubble: the radius of a lit bubble is the cube root of 3Q/(4παn²) */
nl('16·phys2.bubble',{cite:'the bubble technique',mk:()=>pick([
    {f:Q(2),s:'eight times as many tearing photons into the same gas',w:[[Q(8),'the size is taken to grow in step with the photons'],[Q(1,2),'the cube root is taken the wrong way round'],[Q(4),'the photons are taken to spread over the bubble’s skin, a square']]},
    {f:Q(3),s:'twenty-seven times as many tearing photons into the same gas',w:[[Q(27),'the size is taken to grow in step with the photons'],[Q(1,3),'the cube root is taken the wrong way round'],[Q(9),'the photons are taken to spread over the bubble’s skin, a square']]},
    {f:Q(1,2),s:'an eighth as many tearing photons into the same gas',w:[[Q(1,8),'the size is taken to shrink in step with the photons'],[Q(2),'the cube root is taken the wrong way round'],[Q(1,4),'the photons are taken to spread over the bubble’s skin, a square']]},
    {f:Q(1,4),s:'the same tearing photons into gas eight times as dense',w:[[Q(1,2),'the density is taken by itself, not squared'],[Q(1,8),'the size is taken to shrink in step with the density'],[Q(4),'the denser gas is taken to light a larger bubble']]},
    {f:Q(4),s:'the same tearing photons into gas an eighth as dense',w:[[Q(2),'the density is taken by itself, not squared'],[Q(8),'the size is taken to grow in step with the thinning'],[Q(1,4),'the thinner gas is taken to light a smaller bubble']]}]),
  say:(p,x,nm)=>'a hot star’s lit bubble is '+nm+' light years across, its radius the cube root of 3Q over 4παn²; a star sending '+p.s+' lights a bubble: give its size in light years',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,p.f); return OKN_r16phys2(r)?r:null; },
  w:(x,p)=>W_r16phys2(qm(x,p.f),p.w.map(([k,why])=>[why,qm(x,k)])),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.f)+' = '+r});
/* tally: the tearing photons a second are the line photons over the share of rejoinings that send one */
nl('16·phys2.tally',{cite:'the tally technique',mk:()=>({s:pick([8,10,9,12])}),
  say:(p,x,nm)=>'a nebula that catches all its star’s tearing light sends '+nm+' × 10⁴⁸ photons of hydrogen’s blue-green line each second, and, as a case, 1 in '+p.s+' rejoinings sends one: give the star’s tearing photons, in 10⁴⁸ a second',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.s)); return OKN_r16phys2(r)?r:null; },
  w:(x,p)=>W_r16phys2(qm(x,Q(p.s)),[['the line photons are divided by the 1 in '+p.s+' the wrong way',qd(x,Q(p.s))],['the line photons are taken as the tearing photons',x],['one more is counted for each rejoining',qm(x,Q(p.s+1))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+' = '+r});
sd('16·phys2.sizes','16·phys2','energies, sizes and counts of stars and clouds',()=>pick([pick([1,2,3,5,10,20]),pick([3,4,5,6,8,12]),pick([Q(1,2),1,2,3,4,5])]));
//@st
const F_r16phys2=a=>a.p/a.q;
const SI_r16phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16phys2=v=>nice(v)&&SI_r16phys2(v);
const V_r16phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16phys2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* scatter: GM²/R of an even ball to its scatter energy, three fifths of it (the shells each pulled only by the mass inside) */
T('16·phys2.scatter','16·phys2','joules','joules','the scatter technique',
  q=>{ const v=qm(q.v,Q(3,5)); return OK_r16phys2(v)?{}:null; },
  ()=>'that is G times the square of the mass of a ball of even density over its radius; taken apart shell by shell, each shell pulled only by the mass still inside it, the work adds up to three fifths of that: find the work to scatter the ball, in joules',
  (p,x)=>qm(x,Q(3,5)),
  (p,x)=>V_r16phys2(qm(x,Q(3,5)),[[qm(x,Q(2,5)),'two fifths is taken, the share left over'],[qm(x,Q(5,3)),'the fraction is turned over'],[qm(x,Q(1,2)),'half is taken, as for ½mv²']]));
/* shrinking: the energy a ball gave up shrinking to the time it could shine on it, at a steady output */
T('16·phys2.shrink','16·phys2','joules','seconds','the shrinking technique',
  q=>{ if(F_r16phys2(q.v)<10) return null; const L=pk([2,4,5,10,20,25,40,50,100].filter(L=>OK_r16phys2(qd(q.v,Q(L)))&&F_r16phys2(qd(q.v,Q(L)))>=1)); return L?{L}:null; },
  p=>'that is the energy a hot ball of gas gave up shrinking to its present size, and it shines '+p.L+' watts, gravity its only store: find its shrinking time, how long it could shine so, in seconds',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V_r16phys2(qd(x,Q(p.L)),[[qm(x,Q(p.L)),'the energy is multiplied by the output'],[qd(qm(x,Q(3,5)),Q(p.L)),'three fifths of the energy is taken, though the shrinking time uses GM²/R itself'],[qd(Q(p.L),x),'the output is divided by the energy']]));
//@src
S('16·phys2.s_model','16·phys2','joules','a model ball of gas',()=>{ const n=pk([500,1000,2000,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' works out G times the square of the mass over the radius for a small model ball in a computer at '+AT()+': '+n.toLocaleString('en-US')+' joules.'}; });
