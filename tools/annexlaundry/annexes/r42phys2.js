/* 42·phys2 How Do Many Small Magnets Settle Together? (physics). Techniques: agreement-plot, shape-stretch, thinning, field-root,
   tilt-wave, at-odds, flip-star, flip-time, lean-loop. Numbers only from the page: point powers (average field β ½, γ 1, δ 3; flat
   grid β ⅛, γ 7/4, δ 15), α + 2β + γ = 2, γ = β(δ − 1); t′ = t² and ξ halved each thinning step; ħω = 2JS(1 − cos ka); a triangle
   has 6 of 8 arrangements lowest; 6 of 16 for a tetrahedron, (3/2)^(N/2) for N arrows, entropy (N/2) k ln(3/2); KV at least about 40 kT; Q = C₀V₀.
   The amounts with units (kT 4.1 zeptojoules, a charge in microcoulombs, an energy in millielectronvolts) lead to units with no
   way on in the web at this rung, so they are number links with the unit said in the sentence: no stations, no sources.
   No link: the agreement plot and the flip star read lines and curves, not counts; the field roots all lie on |x| = 1, which gives
   nothing to compute beyond the input; the flip time needs a log that is not exact. */
//@nl
const W_r42phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r42phys2=v=>v&&v.p>0&&v.q>0&&v.q<=12&&v.p<=999;
/* shape-stretch: γ = β(δ − 1) */
nl('42·phys2.gamma',{cite:'the shape-stretch technique',mk:()=>({d:pick([3,5,15])}),
  say:(p,x,nm)=>'near its temperature of agreement a magnet’s point power β is '+nm+' and δ is '+p.d+'; if its free energy is one stretched shape, give γ',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.d-1)); return ok_r42phys2(r)?r:null; },
  w:(x,p)=>W_r42phys2(qm(x,Q(p.d-1)),[['β is multiplied by δ, not δ − 1',qm(x,Q(p.d))],['β is multiplied by δ + 1',qm(x,Q(p.d+1))],['δ − 1 is divided by β',qd(Q(p.d-1),x)],['γ is taken as β + δ − 1',qa(x,Q(p.d-1))]]),
  ln:(x,p,r)=>'γ = β(δ − 1) = '+qs(x)+' × '+(p.d-1)+' = '+r});
/* shape-stretch: δ = 1 + γ/β */
nl('42·phys2.delta',{cite:'the shape-stretch technique',mk:()=>({g:pick([Q(1),Q(7,4),Q(5,4),Q(3,2)])}),
  say:(p,x,nm)=>'near its temperature of agreement a magnet’s point power β is '+nm+' and γ is '+qs(p.g)+'; if its free energy is one stretched shape, give δ',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qd(p.g,x)); return ok_r42phys2(r)?r:null; },
  w:(x,p)=>{ const r=qa(Q(1),qd(p.g,x)); return W_r42phys2(r,[['the 1 is left off',qd(p.g,x)],['β is put over γ',qa(Q(1),qd(x,p.g))],['1 is taken off, not added',qa(qd(p.g,x),Q(-1))],['γ is multiplied by β',qa(Q(1),qm(p.g,x))]]); },
  ln:(x,p,r)=>'γ = β(δ − 1), so δ = 1 + γ ÷ β = 1 + '+qs(p.g)+' ÷ '+qs(x)+' = '+r});
/* shape-stretch: α = 2 − 2β − γ, with β one over a whole number */
nl('42·phys2.alpha',{cite:'the shape-stretch technique',mk:()=>({g:pick([Q(1),Q(5,4),Q(1,2),Q(3,4)])}),
  say:(p,x,nm)=>'near its temperature of agreement a magnet’s point power β is measured as one over '+nm+', and γ as '+qs(p.g)+'; if its free energy is one stretched shape, give α',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const r=qa(Q(2),qa(Q(-2,n),qm(p.g,Q(-1)))); return ok_r42phys2(r)?r:null; },
  w:(x,p)=>{ const n=wh(x), b=Q(1,n), r=qa(Q(2),qa(qm(b,Q(-2)),qm(p.g,Q(-1)))); return W_r42phys2(r,[['β is taken once, not twice',qa(Q(2),qa(qm(b,Q(-1)),qm(p.g,Q(-1))))],['γ is left out',qa(Q(2),qm(b,Q(-2)))],['γ is added, not taken away',qa(Q(2),qa(qm(b,Q(-2)),p.g))],['the 2 is taken as 1',qa(Q(1),qa(qm(b,Q(-2)),qm(p.g,Q(-1))))]]); },
  ln:(x,p,r)=>'α = 2 − 2β − γ = 2 − 2 × 1/'+qs(x)+' − '+qs(p.g)+' = '+r});
/* thinning: on a line, one thinning step squares t = tanh K */
nl('42·phys2.thin',{cite:'the thinning technique',mk:()=>({}),
  say:(p,x,nm)=>'a line of arrows has pull with t = tanh K = '+nm+'; every other arrow is summed out: give t for the thinned line',
  f:x=>{ if(!(x.p>0)||!(x.p<x.q)) return null; const r=qm(x,x); return ok_r42phys2(r)?r:null; },
  w:x=>W_r42phys2(qm(x,x),[['thinning is taken to keep the pull the same',x],['t is halved, as the distances are',qd(x,Q(2))],['t is doubled, not squared',qm(x,Q(2))],['t is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'t′ = t² = ('+qs(x)+')² = '+r});
/* thinning: each step halves the distances, so the agreement length in spacings halves */
nl('42·phys2.xi',{cite:'the thinning technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'arrows on a line agree over a length of '+nm+' spacings; give that length, in the new spacings, after '+p.k+' thinning '+(p.k===1?'step':'steps')+', each summing out every other arrow',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(Math.pow(2,p.k))); return ok_r42phys2(r)?r:null; },
  w:(x,p)=>W_r42phys2(qd(x,Q(Math.pow(2,p.k))),[['the length is doubled each step',qm(x,Q(Math.pow(2,p.k)))],['the length is halved once only',p.k>1?qd(x,Q(2)):null],['the length is taken to stay the same',x],['2 is taken off each step',qa(x,Q(-2*p.k))],['the length is divided by 2k, not 2 to the k',qd(x,Q(2*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k>1?'^'+p.k:'')+' = '+r});
/* tilt-wave: ħω = 2JS(1 − cos ka) */
nl('42·phys2.tilt',{cite:'the tilt-wave technique',mk:()=>pick([{a:60,c:Q(1,2)},{a:90,c:Q(0)},{a:120,c:Q(-1,2)},{a:180,c:Q(-1)}]),
  say:(p,x,nm)=>'on a chain of magnets JS is '+nm+' millielectronvolts, and a tilt wave has ka = '+p.a+'°; give the energy ħω of one lump of the wave, in millielectronvolts',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(qm(x,Q(2)),qa(Q(1),qm(p.c,Q(-1)))); return ok_r42phys2(r)?r:null; },
  w:(x,p)=>{ const r=qm(qm(x,Q(2)),qa(Q(1),qm(p.c,Q(-1)))); return W_r42phys2(r,[['the 2 in front is left off',qm(x,qa(Q(1),qm(p.c,Q(-1))))],['cos ka is added, not taken away',qm(qm(x,Q(2)),qa(Q(1),p.c))],['the cost of one arrow turned over is used for every link',qm(x,Q(4))],['the long-wave form is used with ka taken as 1',x]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' × (1 − cos '+p.a+'°) = 2 × '+qs(x)+' × '+qs(qa(Q(1),qm(p.c,Q(-1))))+' = '+r});
/* at-odds: a ring of an odd number n of arrows that pull to disagree has one agreeing link at best, in n places, each two ways */
nl('42·phys2.ring',{cite:'the at-odds technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of '+nm+' arrows, an odd number, has links that all pull to disagree, so the lowest arrangements leave just one link agreeing; give how many arrangements tie for lowest',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n%2===1&&2*n<=999?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r42phys2(Q(2*n),[['each place of the agreeing link is counted once, not flipped over too',n],['only the two all-alike arrangements are counted',2],['the agreeing link is taken to be fixed in one place',2],['the ring is taken as able to disagree all round, with two arrangements and one spare',n+1],['every arrangement but the two all-alike ones is counted',n<=9?Math.pow(2,n)-2:null]]); },
  ln:(x,p,r)=>qs(x)+' places for the agreeing link, each in 2 ways: 2 × '+qs(x)+' = '+r});
/* at-odds: N arrows on N/2 tetrahedra, each passing two in, two out with chance 6/16, keep entropy (N/2) k ln(3/2) at the coldest */
nl('42·phys2.ice',{cite:'the at-odds technique',mk:()=>({}),
  say:(p,x,nm)=>'a crystal of '+nm+' arrows sits on the corners of touching tetrahedra, each corner shared by two, and each tetrahedron obeys two in and two out in 6 of its 16 arrangements; taking the tetrahedra as passing independently, give its entropy at the coldest, in units of k ln(3/2)',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n%2===0&&n<=1998?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r42phys2(Q(n/2),[['the arrows are counted, not the tetrahedra',n],['the tetrahedra are taken as a quarter of the arrows, one for each four corners',Q(n,4)],['each arrow is taken to give two',2*n],['one tetrahedron is taken for each arrow, less one',n-1]]); },
  ln:(x,p,r)=>'2^N × (6/16)^(N/2) = (3/2)^(N/2), so S = (N/2) k ln(3/2) with N/2 = '+qs(x)+' ÷ 2 = '+r});
/* flip-time: to keep its bit for years a grain's hill KV must be about 40 times kT */
nl('42·phys2.hill',{cite:'the flip-time technique',mk:()=>({}),
  say:(p,x,nm)=>'at the working heat kT is '+nm+' zeptojoules, and a grain must keep its bit for years, which takes an energy hill KV of about forty times kT; give the smallest hill, in zeptojoules',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,Q(40)); return ok_r42phys2(r)?r:null; },
  w:x=>W_r42phys2(qm(x,Q(40)),[['kT is divided by forty',qd(x,Q(40))],['forty is added to kT',qa(x,Q(40))],['the hill is taken as kT itself',x],['the hill is taken as twenty times kT, half of what is needed',qm(x,Q(20))]]),
  ln:(x,p,r)=>'KV ≥ 40 kT = 40 × '+qs(x)+' = '+r});
/* lean-loop: a known capacitor in series carries the sample's charge, Q = C₀V₀ */
nl('42·phys2.charge',{cite:'the lean-loop technique',mk:()=>({c:pick([2,4,5,10,20])}),
  say:(p,x,nm)=>'a known capacitor of '+p.c+' microfarads, far larger than a disc in series with it, reads '+nm+' volts; give the charge the disc carries, in microcoulombs',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.c)); return ok_r42phys2(r)?r:null; },
  w:(x,p)=>W_r42phys2(qm(x,Q(p.c)),[['the voltage is divided by the capacitance',qd(x,Q(p.c))],['the capacitance is divided by the voltage',qd(Q(p.c),x)],['the capacitance and the voltage are added',qa(x,Q(p.c))],['the charge is halved, as for stored energy',qd(qm(x,Q(p.c)),Q(2))]]),
  ln:(x,p,r)=>'Q = C₀V₀ = '+p.c+' × '+qs(x)+' = '+r});
sd('42·phys2.vals','42·phys2','point powers, pulls, lengths and counts',()=>pick([pick([Q(1,2),Q(1,8),Q(1,3),Q(1,4),Q(2,3),Q(3,4)]),pick([Q(1,2),Q(1,3),Q(2,3)]),pick([3,5,7,9,11]),pick([2,4,6]),pick([4,6,8,10,12,16,20])]));
