/* 30·chem What Can Counting Molecules Say About Meeting and Mixing? (chemistry, rung 30). Techniques: meeting-rate, collision,
   jump-reach, wall-strike, leaking-cell, mixing-entropy, alike-molecules.
   Numbers from the page: shared mass μ = m_A m_B/(m_A + m_B) (30 and 60 give 20 g/mol); the front factor creeps up as √T; ke² = 1.44
   eV nm, R_c = ke²/(I − E_c), potassium's I = 4.34 eV; target areas go as the square of the reach (P ≈ 1.9/0.5); covering time =
   sites over sJ with s the sticking share; at one pressure the leak of molecules goes as 1/√M; 2R ln 2 ≈ 11.5 J/K for a mole of
   each of two gases; N alike molecules are counted as the ways of N that can be told apart divided by N!.
   Textbook constants, rounded to one decimal so the walk can carry them: pull-off energies of potassium 4.3,
   rubidium 4.2 and caesium 3.9 eV. Catch energies,
   sticking shares, ratios and site counts are made-up cases.
   No link: the collision technique's share e^(−E/kT) and the meeting rate σ v̄ n carry π, roots and exponentials that are not exact;
   the shared-mass link stands for the meeting rate. */
//@nl
const W_r30chem=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r30chem=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r30chem=x=>{ if(!(x&&x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* meeting-rate: the shared mass, 1/μ = 1/m_A + 1/m_B */
nl('30·chem.mu',{cite:'the meeting-rate technique',mk:()=>({b:pick([2,4,20,28,30,32,40,60])}),
  say:(p,x,nm)=>'a molecule of molar mass '+nm+' g/mol meets molecules of molar mass '+p.b+' g/mol; give their shared mass μ, with 1/μ = 1/m_A + 1/m_B, in g/mol',
  f:(x,p)=>x&&x.p>0?G_r30chem(qd(qm(x,Q(p.b)),qa(x,Q(p.b)))):null,
  w:(x,p)=>W_r30chem(qd(qm(x,Q(p.b)),qa(x,Q(p.b))),[['the masses are added',qa(x,Q(p.b))],['the masses are averaged',qd(qa(x,Q(p.b)),Q(2))],['one mass alone is used',x],['the other mass alone is used',Q(p.b)]]),
  ln:(x,p,r)=>qs(x)+' · '+p.b+'/('+qs(x)+' + '+p.b+') = '+r});
/* meeting-rate: the front factor σ v̄_rel N_A creeps up as the root of the temperature */
nl('30·chem.creep',{cite:'the meeting-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas reaction is warmed so that its temperature in kelvin is '+nm+' times what it was; the relative speeds, and so the worked front factor, go as the root of the temperature: give how many times larger the front factor is',
  f:x=>{ const r=RT_r30chem(x); return r&&r.p>r.q?G_r30chem(r):null; },
  w:x=>{ const r=RT_r30chem(x); return W_r30chem(r,[['the front factor is taken to grow as the temperature',x],['the front factor is taken to grow as its square',qm(x,x)],['the root is turned over',qi(r)]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* jump-reach: the reach over the touching distance to the shape share, the ratio of target areas */
nl('30·chem.reach',{cite:'the jump-reach technique',mk:()=>({}),
  say:(p,x,nm)=>'an electron jumps from an atom to a molecule at a distance '+nm+' times the distance at which they touch; target areas go as the square of the distance: give the shape share, the target area over the touching one',
  f:x=>x&&x.p>x.q?G_r30chem(qm(x,x)):null,
  w:x=>W_r30chem(qm(x,x),[['the reach is not squared',x],['the reach is doubled, not squared',qm(Q(2),x)],['the share is turned over',qi(qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* leaking-cell: at one pressure, the molecules leaking go as 1/√M */
nl('30·chem.leak',{cite:'the leaking-cell technique',mk:()=>({}),
  say:(p,x,nm)=>'two vapours at one pressure and warmth leak through the same pinhole, the second of molar mass '+nm+' times the first; give how many times the first’s count of molecules the second loses each second',
  f:x=>{ const r=RT_r30chem(x); return r&&!qe(r,Q(1))?G_r30chem(qi(r)):null; },
  w:x=>{ const r=RT_r30chem(x); return W_r30chem(qi(r),[['the root is left off',qi(x)],['the leak is taken to grow as the root, as the mass lost does',r],['the leak is taken to grow as the mass',x]]); },
  ln:(x,p,r)=>'1/√'+qs(x)+' = '+r});
/* alike-molecules: the ways of N alike molecules on V sites, V!/(N!(V − N)!) */
nl('30·chem.alike',{cite:'the alike-molecules technique',mk:()=>({v:pick([6,7,8,9,10])}),
  say:(p,x,nm)=>'a box has '+p.v+' sites for '+nm+' molecules of one gas that cannot be told apart, one at most to a site; give the ways they can sit, the ways of molecules that can be told apart divided by the orders of them',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2&&n<p.v)) return null; let a=1, b=1; for(let i=0;i<n;i++){ a*=p.v-i; b*=i+1; } return G_r30chem(Q(a/b)); },
  w:(x,p)=>{ const n=wh(x); let a=1, b=1; for(let i=0;i<n;i++){ a*=p.v-i; b*=i+1; } return W_r30chem(Q(a/b),[['the molecules are counted as if they could be told apart',Q(a)],['each molecule is given every site, crowding allowed',Q(Math.pow(p.v,n))],['only the orders of the molecules are counted',Q(b)],['the orders are taken off, not divided out',Q(a-b)]]); },
  ln:(x,p,r)=>{ const n=wh(x); let a=1, b=1; for(let i=0;i<n;i++){ a*=p.v-i; b*=i+1; } return a+' ÷ '+qs(x)+'! = '+a+' ÷ '+b+' = '+r; }});
sd('30·chem.masses','30·chem','molar masses, ratios and counts',()=>pick([pick([2,4,16,28,30,32,40,44,60]),pick([Q(4),Q(9),Q(16),Q(9,4),Q(16,9),Q(25,16),Q(4,9)]),pick([Q(2),Q(3),Q(3,2),Q(5,2)]),pick([2,3,4,5])]));
//@st
const F_r30chem=v=>v.p/v.q;
const SI_r30chem=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r30chem(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30chem=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r30chem(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r30chem=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0){ const n=v.p*m/v.q, s=String(n); return k?(s.length>k?s.slice(0,s.length-k):'0')+'.'+s.slice(-k).padStart(k,'0'):s; } } return null; };
const KE_r30chem=Q(144,100);
/* jump-reach: the pull-off energy to the distance at which the electron jumps, R_c = ke²/(I − E_c) */
const WJ_r30chem=(x,e)=>{ const d=qa(x,qn(e)); return V_r30chem(qd(KE_r30chem,d),[[qd(KE_r30chem,x),'the catch energy is left out'],[qd(KE_r30chem,qa(x,e)),'the catch energy is added to the pull-off energy'],[qm(KE_r30chem,d),'ke² is multiplied by the energy, not divided'],[qd(d,KE_r30chem),'the division is turned over'],[qd(KE_r30chem,qm(Q(2),d)),'the distance is halved, as if it were a radius'],[qd(qm(Q(2),KE_r30chem),d),'the distance is doubled, as if it ran across both']]); };
T('30·chem.jump','30·chem','electronvolts','nanometres','the jump-reach technique',
  (q,c)=>{ const v=F_r30chem(q.v); if(v<1.5||v>6) return null; const e=pk([Q(144,100),Q(120,100),Q(90,100),Q(80,100),Q(72,100),Q(60,100),Q(48,100)].map(d=>qa(q.v,qn(d))).filter(e=>F_r30chem(e)>=1&&F_r30chem(e)<=3.7&&DC_r30chem(e)!==null&&WJ_r30chem(q.v,e).length===3)); return e?{e,s:DC_r30chem(e)}:null; },
  p=>'that is the energy to pull the outer electron off an atom, and a molecule nearby gives out '+p.s+' eV when it catches one; with ke² = 1.44 eV nm, the jump pays once ke²/R reaches the pull-off energy less the catch energy: find the distance R_c at which it jumps, in nanometres',
  (p,x)=>qd(KE_r30chem,qa(x,qn(p.e))),
  (p,x)=>WJ_r30chem(x,p.e));
/* wall-strike: the time to cover a surface if every molecule stayed, to the time with a sticking share s, or at k times the pressure */
const WC_r30chem=(x,c)=>c.s?V_r30chem(qd(x,c.s),[[qm(x,c.s),'the time is multiplied by the sticking share'],[x,'every molecule that strikes is taken to stay'],[qd(x,qm(c.s,c.s)),'the sticking share is counted twice']])
  :V_r30chem(qd(x,Q(c.k)),[[qm(x,Q(c.k)),'the time is taken to grow with the pressure'],[x,'the time is taken not to depend on the pressure'],[qd(x,Q(c.k*c.k)),'the time is taken to go as one over the pressure squared']]);
T('30·chem.cover','30·chem','seconds','seconds','the wall-strike technique',
  q=>{ const v=F_r30chem(q.v); if(v<=0||v>5000) return null; const c=pk([{s:Q(1,2),t:'a half'},{s:Q(1,4),t:'a quarter'},{s:Q(1,5),t:'a fifth'},{s:Q(1,10),t:'a tenth'},{k:2},{k:4},{k:10}].filter(c=>SI_r30chem(c.s?qd(q.v,c.s):qd(q.v,Q(c.k)))&&WC_r30chem(q.v,c).length===3)); return c?c:null; },
  p=>p.s?'that is the time a clean surface takes to gather one layer if every molecule that strikes it stays; only '+p.t+' of them stay, the sticking share, and the strikes do not change: find the time to cover it, in seconds'
    :'that is the time a clean surface takes to gather one layer in a gas at some pressure; the strikes on a wall go as the pressure, and the pressure is raised '+p.k+' times at the same warmth: find the new time to cover it, in seconds',
  (p,x)=>p.s?qd(x,p.s):qd(x,Q(p.k)),
  (p,x)=>WC_r30chem(x,p));
/* mixing-entropy: moles of each of two different gases to the entropy gained, 2R ln 2 ≈ 11.5 J/K for a mole of each */
SING['joules a kelvin']='joule a kelvin';
const WM_r30chem=x=>V_r30chem(qm(x,Q(23,2)),[[qm(x,Q(23,4)),'only one gas is counted as spreading'],[qm(x,Q(23)),'each gas is counted twice'],[Q(23,2),'the amount is left out, as if it were always a mole of each'],[qd(Q(23,2),x),'the entropy is divided by the amount'],[qm(x,qm(x,Q(23,2))),'the amount is squared']]);
T('30·chem.mix','30·chem','moles','joules a kelvin','the mixing-entropy technique',
  q=>{ const v=F_r30chem(q.v); return v>0&&v<=80&&SI_r30chem(qm(q.v,Q(23,2)))&&WM_r30chem(q.v).length===3?{}:null; },
  ()=>'that is the amount of each of two different ideal gases, equal amounts, at one temperature and pressure, and a wall between them is lifted; each spreads into the whole room, gaining 2R ln 2 ≈ 11.5 J/K for a mole of each: find the entropy gained, in joules a kelvin',
  (p,x)=>qm(x,Q(23,2)),
  (p,x)=>WM_r30chem(x));
//@src
S('30·chem.s_atom','30·chem','electronvolts','an atom that gives up an electron easily',()=>{ const c=pk([['potassium',43],['rubidium',42],['caesium',39]]), w=pk(WHO); return {v:Q(c[1],10),story:w+' looks up at '+AT()+' the energy to pull the outer electron off a '+c[0]+' atom: about '+(c[1]/10).toFixed(1)+' electronvolts.'}; });
S('30·chem.s_vac','30·chem','seconds','a clean surface in a vacuum',()=>{ const n=pk([2,3,4,5,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that at the chamber’s pressure a clean crystal surface would gather one layer of gas in '+n+' seconds if every molecule that struck it stayed.'}; });
S('30·chem.s_gas','30·chem','moles','two gases side by side',()=>{ const n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' fills a box split by a wall at '+AT()+': '+n+' '+(n===1?'mole':'moles')+' of argon on one side and '+n+' of neon on the other.'}; });
