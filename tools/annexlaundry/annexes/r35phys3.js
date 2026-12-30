/* 35·phys3 What Can You Solve About a Particle Shut in a Box? (quantum, rung 35). Techniques: ring, time-share, return, clear-well,
   quantum-gas, shooting, partner.
   Numbers from the page: on a ring E_m = m²ħ²/(2I), levels full at 2, 6, 10, 14 electrons, benzene's step 1.97 eV and its m = 1 to 2
   gap (4 − 1) times it; level n of the spring swings out to x² = 2n + 1; return at h/E₁, mirrored at half, E_n = n²E₁ and E₁ ∝ 1/L²;
   the grating's copy at z = 2d²/λ (d = 0.1 mm, λ = 0.5 μm, 4 cm); clear when E + V₀ = 9.40 n² eV (E = 0.40 eV); the heat wavelength
   h/√(2πmkT), nλ³; plain steps cut the error four times a halving, weighted sixteen; V_ℓ's levels (ℓ + 1)², (ℓ + 2)², …
   Ring steps, well depths, other floors and widths are made-up cases, said as cases. */
//@nl
const W_r35phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r35phys3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* ring: shapes fill two to a shape, m = 0 then ±1, ±2, …: full to |m| = M at 4M + 2 electrons */
nl('35·phys3.fill',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'electrons on a ring of atoms fill its levels two to a shape, the lowest level m = 0 with one shape and every level above with two, m and −m; give how many electrons fill every level up to m = '+nm,
  f:x=>{ const n=wh(x); return n>0&&n<=200?Q(4*n+2):null; },
  w:x=>{ const n=wh(x); return W_r35phys3(Q(4*n+2),[['each level is taken to hold one shape',Q(2*n+2)],['the lowest level, m = 0, is left out',Q(4*n)],['one electron is put in each shape',Q(2*n+1)]]); },
  ln:(x,p,r)=>'2 for m = 0, then 4 for each level: 2 + 4 · '+qs(x)+' = '+r});
/* time-share: level n of the spring swings out to where ½x² = n + ½ */
nl('35·phys3.turn',{cite:'the time-share technique',mk:()=>({}),
  say:(p,x,nm)=>'in the spring’s own units, a level n swings out to where ½x² = n + ½, and its time-share density follows 1/(π√(2n + 1 − x²)); give x² at the turning point of level '+nm,
  f:x=>{ const n=wh(x); return n>0&&n<=400?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r35phys3(Q(2*n+1),[['the half is not doubled with the rest',Q(2*n+1,2)],['the half is left out',Q(2*n)],['the level is taken as n + 1 without doubling',Q(n+1)]]); },
  ln:(x,p,r)=>'x² = 2('+qs(x)+' + ½) = '+r});
/* return: E₁ ∝ 1/L², so a box k times as wide returns k² times as late */
nl('35·phys3.back',{cite:'the return technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'a packet in a box returns whole after '+nm+' femtoseconds, h over the box’s lowest energy, which goes as one over the width squared; give the return time in a box '+(qe(Q(p.k),Q(1,2))?'half as wide':p.k+' times as wide'),
  f:(x,p)=>x.p>0?G_r35phys3(qm(x,qm(Q(p.k),Q(p.k)))):null,
  w:(x,p)=>{ const k=Q(p.k); return W_r35phys3(qm(x,qm(k,k)),[['the time is taken to go as the width',qm(x,k)],['a wider box is taken to return sooner',qd(x,qm(k,k))],['the width is cubed',qm(x,qm(k,qm(k,k)))],['the mirrored time, half way, is given',qm(qm(x,qm(k,k)),Q(1,2))]]); },
  ln:(x,p,r)=>'t = h/E₁ ∝ L²: '+qs(x)+' · ('+qs(Q(p.k))+')² = '+r});
/* quantum-gas: the heat wavelength goes as 1/√T, so nλ³ grows k³ times when T falls k² times */
nl('35·phys3.crowd',{cite:'the quantum-gas technique',mk:()=>({k:pick([2,3]),c:pick([1,1,2])}),
  say:(p,x,nm)=>'a gas has quantum crowding nλ³ of '+nm+'; it is cooled to a '+(p.k===2?'quarter':'ninth')+' of its temperature'+(p.c===2?' and squeezed to twice as many particles a cubic metre':', as many particles a cubic metre')+': give the new nλ³',
  f:(x,p)=>x.p>0?G_r35phys3(qm(x,Q(p.k*p.k*p.k*p.c))):null,
  w:(x,p)=>W_r35phys3(qm(x,Q(p.k*p.k*p.k*p.c)),[['the wavelength is taken to go as 1/T, not 1/√T',qm(x,Q(Math.pow(p.k,6)*p.c))],['the wavelength is not cubed',qm(x,Q(p.k*p.c))],['the wavelength is taken to grow as much as the temperature falls, and not cubed',qm(x,Q(p.k*p.k*p.c))],['cooling is taken to shorten the wave',qd(qm(x,Q(p.c)),Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>'λ ∝ 1/√T grows '+p.k+' times; nλ³: '+qs(x)+' · '+p.k+'³'+(p.c===2?' · 2':'')+' = '+r});
/* shooting: halving the step cuts the error four times plain, sixteen times weighted */
nl('35·phys3.halve',{cite:'the shooting technique',mk:()=>({wt:pick([0,1]),h:pick([1,2])}),
  say:(p,x,nm)=>'a held energy found by stepping the shape statement across with the '+(p.wt?'weighted step':'plain three-height step')+' is off by '+nm+' millionths; give the error after the step is halved '+(p.h===1?'once':'twice'),
  f:(x,p)=>x.p>0?G_r35phys3(qd(x,Q(Math.pow(p.wt?16:4,p.h)))):null,
  w:(x,p)=>W_r35phys3(qd(x,Q(Math.pow(p.wt?16:4,p.h))),[[p.wt?'the weighted step is taken to cut it only four times':'the plain step is taken to cut it sixteen times',qd(x,Q(Math.pow(p.wt?4:16,p.h)))],['the error is taken to halve with the step',qd(x,Q(Math.pow(2,p.h)))],['a finer step is taken to make the error grow',qm(x,Q(Math.pow(p.wt?16:4,p.h)))],['only the first halving is counted',qd(x,Q(p.wt?16:4))]]),
  ln:(x,p,r)=>'the error goes as s'+(p.wt?'⁴':'²')+': '+qs(x)+' ÷ '+(p.wt?16:4)+(p.h===2?'²':'')+' = '+r});
/* partner: the family V_ℓ = ℓ(ℓ + 1)/sin²x has levels (ℓ + 1)², (ℓ + 2)², … in units where ħ²/(2m) = 1 */
nl('35·phys3.family',{cite:'the partner technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the well ℓ(ℓ + 1)/sin²x with ℓ = '+nm+' is a partner in the box’s family, in units where ħ²/(2m) = 1 and the walls are at 0 and π, and each level is the ground of the next well in the family; give its '+['','lowest','second','third'][p.k]+' energy',
  f:(x,p)=>{ const l=wh(x); return l>0&&l<=28?G_r35phys3(Q((l+p.k)*(l+p.k))):null; },
  w:(x,p)=>{ const l=wh(x); return W_r35phys3(Q((l+p.k)*(l+p.k)),[['the levels are counted from ℓ, as if the ground were ℓ²',Q((l+p.k-1)*(l+p.k-1))],['the partner’s levels are given, one rung up',Q((l+p.k+1)*(l+p.k+1))],['the level is taken as ℓ + k, not squared',Q(l+p.k)],['the well’s height ℓ(ℓ + 1) is added on',Q(l*(l+1)+p.k*p.k)]]); },
  ln:(x,p,r)=>'levels (ℓ + 1)², (ℓ + 2)², …: ('+qs(x)+' + '+p.k+')² = '+r});
sd('35·phys3.levels','35·phys3','levels, times and crowding',()=>pick([1,2,3,4,5,6,8,11,12,16,Q(1,2)]));
//@st
const DS_r35phys3=v=>String(+(v.p/v.q).toFixed(4));
const D_r35phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const E_r35phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; return isFinite(f)&&f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r35phys3=(r,ws,ev)=>{ const d=ev?E_r35phys3:D_r35phys3; return nice(r)&&d(r)&&ws.length===3&&ws.every(w=>nice(w)&&d(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]); };
/* ring: the step ħ²/(2I) to the gap from m to m + 1, (2m + 1) steps */
const W_r35phys3_ring=(p,x)=>[[qm(x,Q((p.m+1)*(p.m+1))),'the upper level is given, not the gap'],[x,'the levels are taken as evenly spaced'],[qm(x,Q(2*p.m)),'the square is taken by its slope, 2m, not differenced']];
T('35·phys3.ring','35·phys3','electronvolts','electronvolts','the ring technique',
  q=>{ const m=pk([1,2,3].filter(m=>OK_r35phys3(qm(q.v,Q(2*m+1)),W_r35phys3_ring({m},q.v).map(a=>a[0]),1))); return m?{m}:null; },
  p=>'that is the step ħ²/(2I) of an electron running round a ring of atoms, whose levels are m² steps; light lifts one electron from m = '+p.m+' to m = '+(p.m+1)+': find the energy it takes in electronvolts',
  (p,x)=>qm(x,Q(2*p.m+1)), W_r35phys3_ring);
/* clear-well: a well of depth V₀ whose box levels from its floor are n²b is clear at the least n²b − V₀ above 0 */
const C_r35phys3=(p,x)=>{ let n=1; while(qf(qm(Q(n*n),p.b))<=qf(x)) n++; return n; };
const W_r35phys3_clear=(p,x)=>{ const n=C_r35phys3(p,x); return [[qm(Q(n*n),p.b),'the energy is counted from the well’s floor, the depth not taken off'],[qa(qm(Q(n*n),p.b),x),'the depth is added, not taken off'],[qa(qm(Q((n+1)*(n+1)),p.b),qn(x)),'the next whole number of half waves is taken']]; };
T('35·phys3.clear','35·phys3','electronvolts','electronvolts','the clear-well technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const b=pk([Q(47,5),Q(5,2),Q(4),Q(6)].filter(b=>{ const p={b}, n=C_r35phys3(p,q.v); return n<=6&&OK_r35phys3(qa(qm(Q(n*n),b),qn(q.v)),W_r35phys3_clear(p,q.v).map(a=>a[0]),1); })); return b?{b}:null; },
  p=>'that is the depth of a well on a line, and a box as wide as the well has energies '+DS_r35phys3(p.b)+' times n² electronvolts from its floor; a slow electron crosses with nothing turned back when its energy from the floor is one of those: find the least such energy above the top of the well, in electronvolts',
  (p,x)=>{ const n=C_r35phys3(p,x); return qa(qm(Q(n*n),p.b),qn(x)); }, W_r35phys3_clear, {par:1});
/* return, the grating's copy: spacing d in micrometres to z = 2d²/λ in millimetres */
const W_r35phys3_tal=(p,x)=>{ const z=qd(qm(Q(2),qm(x,x)),qm(p.l,Q(1000))); return [[qd(z,Q(2)),'the half copy, d²/λ, is given'],[qd(z,Q(4)),'the 2 is put below the square'],[qd(qm(Q(2),x),qm(p.l,Q(1000))),'the spacing is not squared']]; };
T('35·phys3.talbot','35·phys3','micrometres','millimetres','the return technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const l=pk([Q(2,5),Q(1,2),Q(3,5)].filter(l=>{ const z=qd(qm(Q(2),qm(q.v,q.v)),qm(l,Q(1000))); return z.p>0&&qf(z)<=99999&&OK_r35phys3(z,W_r35phys3_tal({l},q.v).map(a=>a[0])); })); return l?{l}:null; },
  p=>'that is the spacing of a grating lit by light of '+DS_r35phys3(p.l)+' μm; the beams behind it fall back in step, and the grating’s exact picture appears with no lens, at z = 2d²/λ: find that distance in millimetres',
  (p,x)=>qd(qm(Q(2),qm(x,x)),qm(p.l,Q(1000))), W_r35phys3_tal);
/* quantum-gas: the heat wavelength h/√(2πmkT), cooled to 1/k² of its temperature, or made of particles k² as heavy */
const W_r35phys3_heat=(p,x)=>[[qm(x,Q(p.k*p.k)),'the root is forgotten, so the wavelength goes as 1/T'],[qd(x,Q(p.k)),'cooling is taken to shorten the wave'],[qm(x,Q(p.k*p.k*p.k)),'the cube of nλ³ is put on the wavelength']];
T('35·phys3.heat','35·phys3','nanometres','nanometres','the quantum-gas technique',
  q=>{ const k=pk([2,3].filter(k=>OK_r35phys3(qm(q.v,Q(k)),W_r35phys3_heat({k},q.v).map(a=>a[0])))); return k?{k}:null; },
  p=>'that is the heat wavelength h/√(2πmkT) of the particles of a gas; the gas is cooled to a '+(p.k===2?'quarter':'ninth')+' of its temperature: find the new heat wavelength in nanometres',
  (p,x)=>qm(x,Q(p.k)), W_r35phys3_heat);
//@src
S('35·phys3.s_ring','35·phys3','electronvolts','a ring of atoms in a dye',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' models an electron running round a ring of atoms in a dye molecule at '+AT()+': its step ħ²/(2I) comes out at '+n+' electronvolts.'}; });
S('35·phys3.s_well','35·phys3','electronvolts','a well in a line model',()=>{ const n=pk([9,18,20,30,35,10]), w=pk(WHO); return {v:Q(n),story:w+' sets up a line model of an atom as a well at '+AT()+': the well is '+n+' electronvolts deep.'}; });
S('35·phys3.s_grating','35·phys3','micrometres','a ruled grating',()=>{ const n=pk([50,100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' sets a ruled grating in a beam at '+AT()+': its lines are '+n+' μm apart.'}; });
