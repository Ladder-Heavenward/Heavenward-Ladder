/* 38·phys2 How Do You Work Out the Levels of a Many-Electron Atom? (quantum). Techniques: rescaling, steady-pull, level-slope,
   packed-crowd, self-consistent, pair-of-spins, adding-turnings, spin-orbit, lowest-term, magnet-pair, projection, turned-phase, phase-count.
   Numbers only from the page: levels times (μ/mₑ)(Z₁Z₂)², sizes times (mₑ/μ)/(Z₁Z₂), positronium μ = mₑ/2; steady pull: levels as
   (F²/m)^(1/3), heights as (1/mF)^(1/3); ⟨1/r⟩ = Z/(n²r₀); J(a, a) = 27.2 × ⅝a = 17a eV; E = 2ε − J (−24.4, 28.7, −77.5 eV);
   levels |j₁ − j₂| … j₁ + j₂, (2j₁ + 1)(2j₂ + 1) members; J² = j(j + 1); the gap between j and j − 1 is ζj (sodium 3/2 ζ);
   g = 1 ± 1/(2ℓ + 1) for one electron; two electrons in n orbitals: 15 joint states for p; slow σ = 4πa² = 4 × πa²;
   bound states = phase fall over π. Hydrogen lines (656, 486, 434, 410 nm, rounded) are textbook values.
   No link: packed-crowd (Z^(−1/3), Z^(7/3) give exact values only for cubes, and those run past the answer limits);
   magnet-pair and pair-of-spins are counted by the adding-turnings links (F = |I − J| … I + J is the same count). No new units. */
//@nl
const W_r38phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r38phys2=(r,c)=>r&&r.p>0&&r.q<=12&&r.p<=999&&W_r38phys2(r,c).length===3?r:null;
const T_r38phys2=x=>x&&x.p>0&&x.q<=2&&x.p/x.q<=20;
/* rescaling: a level of hydrogen (nucleus still) to the same level of another pair, times (μ/mₑ)(Z₁Z₂)² */
const P_r38phys2=[['an electron and a positron',Q(1,2),1],['a helium nucleus, held still, and one electron',Q(1),2],['a lithium nucleus, held still, and one electron',Q(1),3]];
const C_r38phys2_lev=(x,k,z)=>[['Z₁Z₂ is not squared',qm(x,qm(k,Q(z)))],['the joined mass is left out',qm(x,Q(z*z))],['the mass share is turned over, as for the size',qm(qd(x,k),Q(z*z))],['the joined mass share is squared',qm(x,qm(qm(k,k),Q(z*z)))]];
nl('38·phys2.level',{cite:'the rescaling technique',mk:()=>{ const c=pick(P_r38phys2); return {n:c[0],k:c[1],z:c[2]}; },
  say:(p,x,nm)=>'a level of hydrogen, its nucleus held still, lies '+nm+' electronvolts below the top; give the same level, in electronvolts below the top, for '+p.n+': joined mass '+qs(p.k)+' mₑ, charges multiplying to '+p.z,
  f:(x,p)=>x&&x.p>0?OK_r38phys2(qm(x,qm(p.k,Q(p.z*p.z))),C_r38phys2_lev(x,p.k,p.z)):null,
  w:(x,p)=>W_r38phys2(qm(x,qm(p.k,Q(p.z*p.z))),C_r38phys2_lev(x,p.k,p.z)),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' × '+p.z+'² = '+r});
const C_r38phys2_size=(x,k,z)=>[['the size is taken to go with the mass share, not against it',qm(x,qm(k,Q(z)))],['Z₁Z₂ is squared, as for the level',qd(x,qm(k,Q(z*z)))],['the joined mass is left out',qd(x,Q(z))],['the mass share is squared',qd(x,qm(qm(k,k),Q(z)))]];
nl('38·phys2.size',{cite:'the rescaling technique',mk:()=>{ const c=pick(P_r38phys2); return {n:c[0],k:c[1],z:c[2]}; },
  say:(p,x,nm)=>'hydrogen’s lowest orbit, its nucleus held still, has size '+nm+' picometres; give the size for '+p.n+': joined mass '+qs(p.k)+' mₑ, charges multiplying to '+p.z,
  f:(x,p)=>x&&x.p>0?OK_r38phys2(qd(x,qm(p.k,Q(p.z))),C_r38phys2_size(x,p.k,p.z)):null,
  w:(x,p)=>W_r38phys2(qd(x,qm(p.k,Q(p.z))),C_r38phys2_size(x,p.k,p.z)),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.k)+' × '+p.z+') = '+r});
/* steady-pull: levels go as (F²/m)^(1/3); a body k³ times heavier has them k times closer, a pull k³ times stronger k² times higher */
const C_r38phys2_st=(x,c)=>c.m?[['the levels are taken to spread in step with the mass, as in a 1/r pull',qm(x,Q(c.k*c.k*c.k))],['the levels are divided by the mass itself',qd(x,Q(c.k*c.k*c.k))],['the power is taken as −2/3, not −1/3',qd(x,Q(c.k*c.k))],['the mass is taken to leave the levels alone',x]]
  :[['the levels are taken to grow in step with the pull',qm(x,Q(c.k*c.k*c.k))],['the power is taken as 1/3, not 2/3',qm(x,Q(c.k))],['the levels are taken to shrink as the pull grows',qd(x,Q(c.k*c.k))],['the pull is taken to leave the levels alone',x]];
nl('38·phys2.steady',{cite:'the steady-pull technique',mk:()=>pick([{m:1,k:2},{m:1,k:3},{m:0,k:2},{m:0,k:3}]),
  say:(p,x,nm)=>'a body bouncing on a floor in a steady pull has a level '+nm+' peV up; give the same level for '+(p.m?'a body '+(p.k*p.k*p.k)+' times as heavy in the same pull':'the same body in a pull '+(p.k*p.k*p.k)+' times as strong')+', in peV, the levels going as (F²/m) to the power 1/3',
  f:(x,p)=>x&&x.p>0?OK_r38phys2(p.m?qd(x,Q(p.k)):qm(x,Q(p.k*p.k)),C_r38phys2_st(x,p)):null,
  w:(x,p)=>W_r38phys2(p.m?qd(x,Q(p.k)):qm(x,Q(p.k*p.k)),C_r38phys2_st(x,p)),
  ln:(x,p,r)=>p.m?qs(x)+' × ('+(p.k*p.k*p.k)+') to the power −1/3 = '+qs(x)+' ÷ '+p.k+' = '+r:qs(x)+' × ('+(p.k*p.k*p.k)+'²) to the power 1/3 = '+qs(x)+' × '+(p.k*p.k)+' = '+r});
/* level-slope: ⟨1/r⟩ = Z/(n² r₀), read off the slope of −13.6 Z²/n² eV with Z */
const C_r38phys2_inv=(n,z)=>[['n is not squared',Q(z,n)],['the share is turned over',Q(n*n,z)],['Z is squared, as in the level',Q(z*z,n*n)],['Z is left out',Q(1,n*n)]];
nl('38·phys2.inverse',{cite:'the level-slope technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'an electron is in level '+p.n+' of a nucleus of charge '+nm+', whose level is −13.6 Z²/n² eV; by the slope of the level with Z, give its average of 1/r in units of 1/r₀',
  f:(x,p)=>{ const z=wh(x); return z>=1&&z<=12?OK_r38phys2(Q(z,p.n*p.n),C_r38phys2_inv(p.n,z)):null; },
  w:(x,p)=>{ const z=wh(x); return W_r38phys2(Q(z,p.n*p.n),C_r38phys2_inv(p.n,z)); },
  ln:(x,p,r)=>'Z/n² = '+qs(x)+'/'+p.n+'² = '+r});
/* self-consistent: two electrons in one orbital of charge a push by J(a, a) = 27.2 × ⅝ a = 17a eV */
const C_r38phys2_push=x=>[['the ⅝ is left out',qm(x,Q(136,5))],['13.6 is used in place of 27.2',qm(x,Q(17,2))],['the charge is squared, as in the level',qm(qm(x,x),Q(17))]];
nl('38·phys2.push',{cite:'the self-consistent technique',mk:()=>({}),
  say:(p,x,nm)=>'two electrons both sit in hydrogen’s lowest orbital for charge '+nm+', and their average push is 27.2 × ⅝ × that charge electronvolts; give the push in electronvolts',
  f:x=>x&&x.p>0&&x.q<=4&&x.p/x.q<=6?OK_r38phys2(qm(x,Q(17)),C_r38phys2_push(x)):null,
  w:x=>W_r38phys2(qm(x,Q(17)),C_r38phys2_push(x)),
  ln:(x,p,r)=>'27.2 × ⅝ = 17, and 17 × '+qs(x)+' = '+r});
/* self-consistent: the atom's energy is not the sum of the orbital energies: E = 2ε − J */
const C_r38phys2_tw=(x,J)=>[['the orbital energies are added, so the push is counted twice',qm(x,Q(2))],['the push is taken back with the wrong sign',qsub(qm(x,Q(2)),J)],['one electron is counted',qa(x,J)]];
nl('38·phys2.atom',{cite:'the self-consistent technique',mk:()=>({J:pick([Q(287,10),Q(17),Q(34)])}),
  say:(p,x,nm)=>'each of two electrons has a settled orbital energy '+nm+' electronvolts below the top, and the average push between them is '+qs(p.J)+' electronvolts; give how far the atom’s energy lies below the top, E = 2ε − J',
  f:(x,p)=>x&&x.p>0?OK_r38phys2(qa(qm(x,Q(2)),p.J),C_r38phys2_tw(x,p.J)):null,
  w:(x,p)=>W_r38phys2(qa(qm(x,Q(2)),p.J),C_r38phys2_tw(x,p.J)),
  ln:(x,p,r)=>'2 × '+qs(x)+' + '+qs(p.J)+' = '+r});
/* adding-turnings: j₁ and j₂ add to the levels |j₁ − j₂| … j₁ + j₂, one of each: 2·min + 1 levels */
const C_r38phys2_lv=(a,b)=>{ const mn=qlt(a,b)?a:b, mx=qlt(a,b)?b:a; return [['the top level’s j is given, not the count',qa(a,b)],['the members are counted, not the levels',qm(qa(qm(a,Q(2)),Q(1)),qa(qm(b,Q(2)),Q(1)))],['the larger turning is used for the count',qa(qm(mx,Q(2)),Q(1))],['the bottom level is left out',qm(mn,Q(2))]]; };
nl('38·phys2.levels',{cite:'the adding-turnings technique',mk:()=>({b:pick([Q(1,2),Q(1),Q(3,2),Q(2)])}),
  say:(p,x,nm)=>'a turning j₁ = '+nm+' adds to a turning j₂ = '+qs(p.b)+'; give how many levels they make together',
  f:(x,p)=>{ if(!T_r38phys2(x)) return null; const mn=qlt(x,p.b)?x:p.b, r=qa(qm(mn,Q(2)),Q(1)); return wh(r)!==null?OK_r38phys2(r,C_r38phys2_lv(x,p.b)):null; },
  w:(x,p)=>W_r38phys2(qa(qm(qlt(x,p.b)?x:p.b,Q(2)),Q(1)),C_r38phys2_lv(x,p.b)),
  ln:(x,p,r)=>'one level for each j from |j₁ − j₂| to j₁ + j₂: 2 × the smaller + 1 = '+r});
const C_r38phys2_mb=(a,b)=>[['the two counts are added, not multiplied',qa(qa(qm(a,Q(2)),Q(1)),qa(qm(b,Q(2)),Q(1)))],['the 1s are left off',qm(qm(a,Q(2)),qm(b,Q(2)))],['only the top level is counted',qa(qm(qa(a,b),Q(2)),Q(1))]];
nl('38·phys2.members',{cite:'the adding-turnings technique',mk:()=>({b:pick([Q(1,2),Q(1),Q(3,2)])}),
  say:(p,x,nm)=>'a turning j₁ = '+nm+' adds to a turning j₂ = '+qs(p.b)+'; give how many members all the levels they make have together',
  f:(x,p)=>T_r38phys2(x)?OK_r38phys2(qm(qa(qm(x,Q(2)),Q(1)),qa(qm(p.b,Q(2)),Q(1))),C_r38phys2_mb(x,p.b)):null,
  w:(x,p)=>W_r38phys2(qm(qa(qm(x,Q(2)),Q(1)),qa(qm(p.b,Q(2)),Q(1))),C_r38phys2_mb(x,p.b)),
  ln:(x,p,r)=>'(2 × '+qs(x)+' + 1)(2 × '+qs(p.b)+' + 1) = '+r});
/* spin-orbit: the square of a turning is j(j + 1), three equal shares of the average m² */
const C_r38phys2_sq=j=>[['the square is taken as j²',qm(j,j)],['the average m², one share, is given',qd(qm(j,qa(j,Q(1))),Q(3))],['(j + 1)² is taken',qm(qa(j,Q(1)),qa(j,Q(1)))]];
nl('38·phys2.square',{cite:'the spin-orbit technique',mk:()=>({}),
  say:(p,x,nm)=>'a level has total turning j = '+nm+'; give the square of its turning, J²',
  f:x=>T_r38phys2(x)?OK_r38phys2(qm(x,qa(x,Q(1))),C_r38phys2_sq(x)):null,
  w:x=>W_r38phys2(qm(x,qa(x,Q(1))),C_r38phys2_sq(x)),
  ln:(x,p,r)=>'j(j + 1) = '+qs(x)+' × '+qs(qa(x,Q(1)))+' = '+r});
/* spin-orbit: the gap between the levels j and j − 1 is ζj */
const C_r38phys2_gap=(x,j)=>[['the lower level’s j is used',qm(x,qsub(j,Q(1)))],['j(j + 1) is used, a level and not a gap',qm(x,qm(j,qa(j,Q(1))))],['the ½ of L·S is kept on the gap',qm(x,qd(j,Q(2)))],['ζ itself is taken as the gap',x]];
nl('38·phys2.gap',{cite:'the spin-orbit technique',mk:()=>({j:pick([Q(3,2),Q(2),Q(5,2),Q(3)])}),
  say:(p,x,nm)=>'a level splits by spin and orbit with ζ = '+nm+' meV; give the gap between its levels of total turning '+qs(p.j)+' and '+qs(qsub(p.j,Q(1)))+', in meV',
  f:(x,p)=>x&&x.p>0?OK_r38phys2(qm(x,p.j),C_r38phys2_gap(x,p.j)):null,
  w:(x,p)=>W_r38phys2(qm(x,p.j),C_r38phys2_gap(x,p.j)),
  ln:(x,p,r)=>'gap = ζj = '+qs(x)+' × '+qs(p.j)+' = '+r});
/* lowest-term: two electrons in a shell of n orbitals, two spins each, take two different of the 2n states */
const C_r38phys2_tm=n=>[['the two electrons are told apart, so each pair is counted twice',2*n*(2*n-1)],['both electrons may take the same state',4*n*n],['the spins are left out',n*n],['each electron is counted on its own',2*n]];
nl('38·phys2.states',{cite:'the lowest-term technique',mk:()=>({}),
  say:(p,x,nm)=>'two electrons fill a shell of '+nm+' orbitals, two spins to each, and the swap sign forbids them one state; give how many joint states they have',
  f:x=>{ const n=wh(x); return n>=2&&n<=7?OK_r38phys2(Q(n*(2*n-1)),C_r38phys2_tm(n)):null; },
  w:x=>{ const n=wh(x); return W_r38phys2(Q(n*(2*n-1)),C_r38phys2_tm(n)); },
  ln:(x,p,r)=>{ const n=wh(x); return 'pairs of '+(2*n)+' states: '+(2*n)+' × '+(2*n-1)+' ÷ 2 = '+r; }});
/* projection: one electron's g = 1 + [j(j+1) + s(s+1) − ℓ(ℓ+1)]/(2j(j+1)), that is 1 ± 1/(2ℓ + 1) */
const G_r38phys2=(l,u)=>u?qa(Q(1),Q(1,2*l+1)):qsub(Q(1),Q(1,2*l+1));
const C_r38phys2_g=(l,u)=>[['the spin’s double magnet is forgotten, so g = 1',Q(1)],['the spin’s magnet alone is taken',Q(2)],['the other level’s g is given',G_r38phys2(l,!u)],['ℓ is put in place of 2ℓ + 1',u?qa(Q(1),Q(1,l)):qsub(Q(1),Q(1,l+1))]];
nl('38·phys2.g',{cite:'the projection technique',mk:()=>({u:pick([0,1])}),
  say:(p,x,nm)=>'one electron in an orbit of ℓ = '+nm+' has spin ½, in its level of total turning j = ℓ '+(p.u?'+':'−')+' ½; give the level’s number g, by which each member moves m g μ_B B',
  f:(x,p)=>{ const l=wh(x); return l>=1&&l<=5?OK_r38phys2(G_r38phys2(l,p.u),C_r38phys2_g(l,p.u)):null; },
  w:(x,p)=>{ const l=wh(x); return W_r38phys2(G_r38phys2(l,p.u),C_r38phys2_g(l,p.u)); },
  ln:(x,p,r)=>{ const l=wh(x); return 'g = 1 '+(p.u?'+':'−')+' 1/(2 × '+l+' + 1) = '+r; }});
/* turned-phase: a slow stream sees a hard ball take out 4πa², four times its shadow πa² */
const C_r38phys2_sh=x=>[['the ball’s shadow is taken',x],['the share is doubled, not made four times',qm(x,Q(2))],['the radius is doubled before squaring, twice over',qm(x,Q(16))]];
nl('38·phys2.shadow',{cite:'the turned-phase technique',mk:()=>({}),
  say:(p,x,nm)=>'a hard ball’s shadow across a stream is '+nm+' units of area; give how much a slow stream of waves takes out, in the same units',
  f:x=>x&&x.p>0?OK_r38phys2(qm(x,Q(4)),C_r38phys2_sh(x)):null,
  w:x=>W_r38phys2(qm(x,Q(4)),C_r38phys2_sh(x)),
  ln:(x,p,r)=>'4πa² = 4 × πa² = 4 × '+qs(x)+' = '+r});
/* phase-count: the phase shift falls by π (180 degrees) for each bound state */
const C_r38phys2_ph=n=>[['π is taken as a whole turn, 360 degrees',360*n],['π is taken as a quarter turn, 90 degrees',90*n],['the count is taken one too high',180*(n+1)],['the count is taken one too low',180*(n-1)]];
nl('38·phys2.bound',{cite:'the phase-count technique',mk:()=>({}),
  say:(p,x,nm)=>'the bound states a bump holds, for the part of a wave with no turning, number '+nm+'; give by how many degrees its phase shift falls from slow to fast',
  f:x=>{ const n=wh(x); return n>=1&&n<=5?OK_r38phys2(Q(180*n),C_r38phys2_ph(n)):null; },
  w:x=>{ const n=wh(x); return W_r38phys2(Q(180*n),C_r38phys2_ph(n)); },
  ln:(x,p,r)=>'the fall is π for each bound state: '+qs(x)+' × 180 = '+r});
sd('38·phys2.counts','38·phys2','levels, turnings and orbitals',()=>pick([pick([1,2,3,4,5]),pick([Q(1,2),Q(3,2),Q(5,2)]),pick([2,3,4,6,8])]));
sd('38·phys2.energies','38·phys2','energies in electronvolts and sizes',()=>pick([Q(68,5),Q(17,5),Q(122,5),Q(34,5),53,4,6]));
//@st
const ok_r38phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r38phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r38phys2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rescaling: a line of hydrogen to the same line of another pair; wavelengths go as one over the levels, (mₑ/μ)/(Z₁Z₂)² */
const L_r38phys2=[['helium with one electron left (its nucleus held still, charges multiplying to 2)',Q(1,4),[[Q(4),'the levels’ factor is put on the wavelength'],[Q(1,2),'the charges are not squared'],[Q(1),'the line is taken to stay put']]],
  ['lithium with one electron left (its nucleus held still, charges multiplying to 3)',Q(1,9),[[Q(9),'the levels’ factor is put on the wavelength'],[Q(1,3),'the charges are not squared'],[Q(1),'the line is taken to stay put']]],
  ['an electron and a positron (joined mass half an electron’s)',Q(2),[[Q(1,2),'the levels’ factor is put on the wavelength'],[Q(1),'the joined mass is left out'],[Q(4),'the mass share is squared']]]];
T('38·phys2.line','38·phys2','nanometres','nanometres','the rescaling technique',
  q=>{ const c=pk(L_r38phys2.filter(([n,k,s])=>{ const r=qm(q.v,k); return nice(r)&&ok_r38phys2(r)&&V_r38phys2(r,s.map(([m,w])=>[qm(q.v,m),w])).length===3; })); return c?{n:c[0],k:c[1],s:c[2]}:null; },
  p=>'that is the wavelength of a line of hydrogen, its nucleus held still; the same line of '+p.n+' has its levels times (μ/mₑ)(Z₁Z₂)², and a wavelength goes as one over the level: find the line’s wavelength in nanometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r38phys2(qm(x,p.k),p.s.map(([m,w])=>[qm(x,m),w])));
//@src
S('38·phys2.s_line','38·phys2','nanometres','a hydrogen lamp',()=>{ const n=pk([656,486,434,410]), w=pk(WHO); return {v:Q(n),story:w+' reads a line of a hydrogen lamp through a fine grating at '+AT()+': about '+n+' nanometres.'}; });
