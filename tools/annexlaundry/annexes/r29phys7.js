/* 29·phys7 How Do You Do Sums With Fast Particles? (physics, rung 29). Techniques: kept-total, threshold, two-way-split, pair-map,
   sideways-mass, three-totals, width-sharing.
   Numbers from the page: masses and momenta written as energies in MeV, so c drops out; two lumps of light give M² = 2E₁E₂(1 − cos θ);
   least beam energy ((Σm)² − m_b² − m_t²)/(2m_t), seven proton masses for an antiproton, not four; a parent at rest gives a daughter
   E₁ = (M² + m₁² − m₂²)/(2M); the three pair masses squared add to M² + m₁² + m₂² + m₃²; m_T² = 2p_T1 p_T2 (1 − cos Δφ); s = m² + 2Em
   for light on a still electron; partial widths Γᵢ = BᵢΓ, the unseen share 20 %; R = 3 × the sum of the squared quark charges
   (2, 10/3, 11/3). Angles are cases whose cosines make the roots exact (cos θ = ±7/25, −1/8, 7/9).
   Number links only: the page's amounts are MeV and GeV, and the web's electronvolts are written raw with no front part, so an
   energy of hundreds of MeV cannot ride a station; a new MeV unit would have no way in or out of the mainland.
   No link: the width-from-life rule Γ = ħ/τ is held in trust (32f) and needs ħ; head-on beams need s = (2E)² against 2Em with
   energies far past what a number link holds; the count of unseen kinds, 499/167, is not exact. */
//@nl
const W_r29phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const ok_r29phys7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r29phys7=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* kept-total: two lumps of light of one energy E, cos θ between them, rebuild the parent: M = E√(2(1 − cos θ)) */
const PAIR_r29phys7=[['7/25',Q(7,25)],['−7/25',Q(-7,25)],['−1/8',Q(-1,8)],['7/9',Q(7,9)]];
const PW_r29phys7=(x,c)=>{ const one=qsub(Q(1),c), r=qm(x,RT_r29phys7(qm(Q(2),one))), fl=RT_r29phys7(qm(Q(2),qa(Q(1),c)));
  return W_r29phys7(r,[['the two energies are added, as if the parent’s mass were its fragments’ total energy',qm(x,Q(2))],['the parent is taken to have the mass of one lump’s energy',x],fl?['the sign of the cosine is turned, so 1 + cos θ is used',qm(x,fl)]:null,['the root is not taken, so 2(1 − cos θ) times the energy is given',qm(x,qm(Q(2),one))]].filter(Boolean)); };
nl('29·phys7.pair',{cite:'the kept-total technique',mk:()=>{ const c=pick(PAIR_r29phys7); return {cs:c[0],c:c[1]}; },
  say:(p,x,nm)=>'two lumps of light, each of '+nm+' MeV, leave one point with cos θ = '+p.cs+' between them, and nothing else came out; give the mass of the parent that made them, as its energy mc² in MeV',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,RT_r29phys7(qm(Q(2),qsub(Q(1),p.c)))); return ok_r29phys7(r)&&PW_r29phys7(x,p.c).length===3?r:null; },
  w:(x,p)=>PW_r29phys7(x,p.c),
  ln:(x,p,r)=>'M² = 2E₁E₂(1 − cos θ) = 2 · '+qs(x)+'² · (1 − ('+p.cs+')), so M = '+r});
/* threshold: a beam on a still target of mass m; least beam energy ((Σm)² − m_b² − m_t²)/(2m_t) */
const THR_r29phys7=[{t:'a beam of the same particles',k:4,b:1},{t:'a beam of the same particles',k:3,b:1},{t:'a beam of light',k:2,b:0},{t:'a beam of light',k:3,b:0}];
nl('29·phys7.least',{cite:'the threshold technique',mk:()=>pick(THR_r29phys7),
  say:(p,x,nm)=>'a still target of particles of mass '+nm+' MeV is struck by '+p.t+', and the least that can come out is '+p.k+' particles of that mass; give the least beam energy, in MeV',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k*p.k-p.b-1,2)); return ok_r29phys7(r)?r:null; },
  w:(x,p)=>W_r29phys7(qm(x,Q(p.k*p.k-p.b-1,2)),[['the beam is taken to need just the total mass it is to make',qm(x,Q(p.k))],['the 2 below the line is forgotten',qm(x,Q(p.k*p.k-p.b-1))],[p.b?'only the beam’s energy of motion is given, its own mass taken off':'the target’s mass is taken off as if it were the beam’s',qm(x,Q(p.k*p.k-p.b-1-2,2))],['the masses squared are taken away before squaring the total',qm(x,Q(p.k*p.k,2))]]),
  ln:(x,p,r)=>'E_b = ((Σm)² − m_b² − m_t²)/(2m_t) = ('+p.k+'² − '+(p.b+1)+') · '+qs(x)+' ÷ 2 = '+r});
/* two-way-split: a parent of mass M at rest splits into a daughter of mass fM and a massless one: E₁ = (1 + f²)M/2 */
const SPL_r29phys7=[['one half',Q(1,2)],['one third',Q(1,3)],['one quarter',Q(1,4)],['three fifths',Q(3,5)]];
nl('29·phys7.split',{cite:'the two-way-split technique',mk:()=>{ const f=pick(SPL_r29phys7); return {fs:f[0],f:f[1]}; },
  say:(p,x,nm)=>'a parent of mass '+nm+' MeV at rest splits in two: a daughter with '+p.fs+' of its mass and a massless one; give the heavy daughter’s energy, in MeV',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,qm(qa(Q(1),qm(p.f,p.f)),Q(1,2))); return ok_r29phys7(r)?r:null; },
  w:(x,p)=>W_r29phys7(qm(x,qm(qa(Q(1),qm(p.f,p.f)),Q(1,2))),[['the energy is shared equally between the two',qm(x,Q(1,2))],['the massless daughter’s energy is given',qm(x,qm(qsub(Q(1),qm(p.f,p.f)),Q(1,2)))],['only its mass is counted, with no energy of motion',qm(x,p.f)],['the daughter’s mass is not squared',qm(x,qm(qa(Q(1),p.f),Q(1,2)))]]),
  ln:(x,p,r)=>'E₁ = (M² + m₁² − 0)/(2M) = (1 + ('+qs(p.f)+')²) · '+qs(x)+' ÷ 2 = '+r});
/* pair-map: three daughters each of mass 1 (in a daughter's mass squared): m₁₂² + m₂₃² + m₁₃² = M² + 3 */
nl('29·phys7.third',{cite:'the pair-map technique',mk:()=>({M:pick([12,13,16,20,25]),y:pick([4,5,6])}),
  say:(p,x,nm)=>'a parent splits into three daughters of equal mass; in units of a daughter’s mass squared, the parent’s mass squared is '+p.M+' and two pair masses squared are '+nm+' and '+p.y+'; give the third pair mass squared',
  f:(x,p)=>{ if(!(x.p>0)||qlt(x,Q(4))) return null; const r=qsub(Q(p.M+3-p.y),x); return r.p>0&&!qlt(r,Q(4))&&ok_r29phys7(r)?r:null; },
  w:(x,p)=>W_r29phys7(qsub(Q(p.M+3-p.y),x),[['the daughters’ own masses squared are left out',qsub(Q(p.M-p.y),x)],['one daughter’s mass squared is counted, not three',qsub(Q(p.M+1-p.y),x)],['the second pair mass is forgotten',qsub(Q(p.M+3),x)],['the parent’s mass squared is counted three times, as in the sum before the energies are used',qsub(Q(3*p.M+3-p.y),x)]]),
  ln:(x,p,r)=>'m₁₂² + m₂₃² + m₁₃² = M² + 3 = '+(p.M+3)+', so the third = '+(p.M+3)+' − '+qs(x)+' − '+p.y+' = '+r});
/* sideways-mass: two daughters with equal sideways momentum p_T, cos Δφ between them round the beam: m_T = p_T√(2(1 − cos Δφ)) */
const SW_r29phys7=(x,c)=>{ const r=qm(x,RT_r29phys7(qm(Q(2),qsub(Q(1),c)))), fl=qm(Q(2),qa(Q(1),c)), g=fl.p>0?RT_r29phys7(fl):null;
  return W_r29phys7(r,[['one daughter’s sideways momentum is taken for the mass',x],['the root is not taken',qm(x,qm(Q(2),qsub(Q(1),c)))],g?['the sign of the cosine is turned',qm(x,g)]:null,['half the mass is given, as if the 2 were left out',qm(r,Q(1,2))],['the two momenta are added, as if the mass were their total',qm(x,Q(2))]].filter(Boolean)); };
nl('29·phys7.side',{cite:'the sideways-mass technique',mk:()=>{ const c=pick([['7/9',Q(7,9)],['−7/25',Q(-7,25)],['−1/8',Q(-1,8)]]); return {cs:c[0],c:c[1]}; },
  say:(p,x,nm)=>'a parent splits into two massless daughters, one unseen, each with sideways momentum '+nm+' GeV, and cos Δφ round the beam between them is '+p.cs+'; give the sideways mass, in GeV',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,RT_r29phys7(qm(Q(2),qsub(Q(1),p.c)))); return ok_r29phys7(r)&&SW_r29phys7(x,p.c).length===3?r:null; },
  w:(x,p)=>SW_r29phys7(x,p.c),
  ln:(x,p,r)=>'m_T² = 2p_T1p_T2(1 − cos Δφ) = 2 · '+qs(x)+'² · (1 − ('+p.cs+')), so m_T = '+r});
/* three-totals: light of energy E (in electron masses) on a still electron: s = m² + 2Em = 1 + 2E in electron masses squared */
nl('29·phys7.s',{cite:'the three-totals technique',mk:()=>({}),
  say:(p,x,nm)=>'light carrying '+nm+' electron masses of energy strikes an electron at rest; give s, the kept total of the incoming pair, in electron masses squared',
  f:x=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qm(Q(2),x)); return ok_r29phys7(r)?r:null; },
  w:x=>W_r29phys7(qa(Q(1),qm(Q(2),x)),[['the electron’s own mass squared is left out',qm(Q(2),x)],['the energies are added and squared, the momentum forgotten',qm(qa(Q(1),x),qa(Q(1),x))],['the 2 is forgotten',qa(Q(1),x)]]),
  ln:(x,p,r)=>'s = m² + 2Em = 1 + 2 · '+qs(x)+' = '+r});
/* width-sharing: a partial width is the share of the ends times the whole width */
nl('29·phys7.width',{cite:'the width-sharing technique',mk:()=>{ const b=pick([['a fifth',Q(1,5)],['a tenth',Q(1,10)],['a quarter',Q(1,4)],['three tenths',Q(3,10)]]); return {bs:b[0],b:b[1]}; },
  say:(p,x,nm)=>'a short-lived particle shows as a peak '+nm+' MeV wide, and '+p.bs+' of such particles end one way; give the partial width of that way, in MeV',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,p.b); return ok_r29phys7(r)?r:null; },
  w:(x,p)=>W_r29phys7(qm(x,p.b),[['the share is taken as the partial width itself, so the width is divided by it',qd(x,p.b)],['the share of the other ways is used',qm(x,qsub(Q(1),p.b))],['each way is given the whole width',x],['the share is halved, as if the width were read at half the peak',qm(x,qm(p.b,Q(1,2)))]]),
  ln:(x,p,r)=>'Γᵢ = Bᵢ Γ = '+qs(p.b)+' × '+qs(x)+' = '+r});
/* width-sharing: R counts three times the squared charges of the quarks that can be made, lightest first 2/3, 1/3, 1/3, 2/3, 1/3 */
const QC_r29phys7=[Q(2,3),Q(1,3),Q(1,3),Q(2,3),Q(1,3)];
nl('29·phys7.R',{cite:'the width-sharing technique',mk:()=>({}),
  say:(p,x,nm)=>'beams of electrons and their opposites have energy to make the lightest '+nm+' kinds of quark, whose charges, lightest first, are 2/3, −1/3, −1/3, 2/3, −1/3; give R, the rate of making strongly bound matter over the rate of making muon pairs',
  f:x=>{ const n=wh(x); if(!n||n<1||n>5) return null; let s=Q(0); for(let i=0;i<n;i++) s=qa(s,qm(QC_r29phys7[i],QC_r29phys7[i])); return qm(Q(3),s); },
  w:x=>{ const n=wh(x); let s=Q(0), a=Q(0); for(let i=0;i<n;i++){ s=qa(s,qm(QC_r29phys7[i],QC_r29phys7[i])); a=qa(a,QC_r29phys7[i]); } const r=qm(Q(3),s);
    return W_r29phys7(r,[['the three for the hidden label is left out',s],['the charges are not squared',qm(Q(3),a)],['each kind is counted as one, whatever its charge',Q(n)],['the three is counted twice over',qm(Q(9),s)]]); },
  ln:(x,p,r)=>'R = 3 × (sum of the squared charges of the first '+qs(x)+' kinds) = '+r});
sd('29·phys7.energies','29·phys7','energies in MeV and GeV, and kinds of quark',()=>pick([pick([45,50,75,90,100,125,150,200,250,300]),pick([1,2,3,4,5]),pick([Q(1,2),Q(1),Q(2),Q(5)])]));
