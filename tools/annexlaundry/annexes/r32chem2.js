/* 32·chem2 How Does a Computer Build and Fit a Molecule? (chemistry, rung 32). Techniques: build-list, energy-kit, shape-search,
   shake, contact-spring, fold-score, wet-surface, charged-ball, grid-fit.
   Numbers from the page: one line per atom, a length from the second atom on, an angle from the third, a twist from the fourth;
   ½k(r − r₀)² for a spring; twist terms (V₁/2)(1 + cos φ) + (V₃/2)(1 + cos 3φ) (V₁ = 5, V₃ = 12 kJ/mol); the step HΔp = −g;
   3N − 6 shake patterns, 3N − 5 when straight; O=C=O stretches k/16 and k(1/16 + 2/12), ratio 1 + 2m_end/m_middle;
   the contact grid's middle holds each bead's number of joins; the fold-score weight 1/(1 + (d/d₀)²); the water ball 1.4 Å;
   the charging work grows as the square of the charge and falls as the radius grows; the share of known sitters in the top over
   their share overall (8/50 over 20/1000 = 8). Spring constants, stretches, masses, cut-offs and screen sizes other than the page's
   are cases, said as cases. Atom ball sizes in the source are textbook radii (hydrogen 1.2, carbon 1.7, sulphur 1.8 Å).
   One station: the wet-surface technique adds the water ball's 1.4 Å to an atom's ball, in ångströms. Energies are kilojoules a
   mole, which have no stations, so every other step is a number link. No link: the fold score's scale d₀ = 1.24∛(L − 15) − 1.8
   is a cube root, and the wet surface's area 4π(r + 1.4)² carries π; the transform's cost count runs to tens of billions. */
//@nl
const W_r32chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r32chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const COS_r32chem2=d=>{ const m=((d%360)+360)%360; return {0:Q(1),60:Q(1,2),90:Q(0),120:Q(-1,2),180:Q(-1),240:Q(-1,2),270:Q(0),300:Q(1,2)}[m]; };
const TW_r32chem2=(a,b,f)=>qa(qm(a,qa(Q(1),COS_r32chem2(f))),qm(b,qa(Q(1),COS_r32chem2(3*f))));
/* build-list: one line per atom; a length from the second atom on, an angle from the third, a twist from the fourth */
nl('32·chem2.build',{cite:'the build-list technique',mk:()=>pick([{part:'lengths',k:1},{part:'angles',k:2},{part:'twists',k:3},{part:'numbers in all',k:0}]),
  say:(p,x,nm)=>'a build list describes a molecule of '+nm+' atoms, one line per atom: each atom after the first gives a length to one already placed, each from the third on an angle, each from the fourth on a twist; give how many '+p.part+' it holds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=300?Q(p.k?n-p.k:3*n-6):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32chem2(Q(p.k?n-p.k:3*n-6),[['every atom is given one, the first included',n],['the three coordinates of every atom are counted',3*n],['the first atom’s line is counted as giving a length',p.k?n-p.k+1:3*n-5],['the atoms that give a twist are counted as giving an angle',n-2],['one line too few is taken off',p.k?n-p.k-1:3*n-7]]):[]; },
  ln:(x,p,r)=>p.k?qs(x)+' − '+p.k+' = '+r:'('+qs(x)+' − 1) + ('+qs(x)+' − 2) + ('+qs(x)+' − 3) = 3 · '+qs(x)+' − 6 = '+r});
/* energy-kit: a spring for every bond, ½k(r − r₀)² */
nl('32·chem2.spring',{cite:'the energy-kit technique',mk:()=>({d:pick([Q(1,2),Q(1,4),Q(1,3),Q(1,5),Q(1,10)])}),
  say:(p,x,nm)=>'an energy kit gives a bond a spring of '+nm+' kJ/mol for each square ångström, and the bond is stretched '+qs(p.d)+' Å past its own length; give its spring energy ½k(r − r₀)², in kJ/mol',
  f:(x,p)=>x.p>0?G_r32chem2(qm(Q(1,2),qm(x,qm(p.d,p.d)))):null,
  w:(x,p)=>W_r32chem2(qm(Q(1,2),qm(x,qm(p.d,p.d))),[['the half is forgotten',qm(x,qm(p.d,p.d))],['the stretch is not squared',qm(Q(1,2),qm(x,p.d))],['the stretch is doubled before squaring',qm(Q(2),qm(x,qm(p.d,p.d)))]]),
  ln:(x,p,r)=>'½ · '+qs(x)+' · ('+qs(p.d)+')² = '+r});
/* energy-kit: twist terms (V₁/2)(1 + cos φ) + (V₃/2)(1 + cos 3φ), φ from the end groups lined up */
nl('32·chem2.twist',{cite:'the energy-kit technique',mk:()=>({v1:pick([2,4,5,6,8]),f:pick([0,90,120])}),
  say:(p,x,nm)=>'an energy kit gives the twist about a middle bond as (V₁/2)(1 + cos φ) + (V₃/2)(1 + cos 3φ), with V₁ = '+p.v1+' and V₃ = '+nm+' kJ/mol and φ measured from the end groups lined up; give the twist energy at φ = '+p.f+'°, in kJ/mol',
  f:(x,p)=>x.p>0?G_r32chem2(TW_r32chem2(Q(p.v1,2),qm(x,Q(1,2)),p.f)):null,
  w:(x,p)=>W_r32chem2(TW_r32chem2(Q(p.v1,2),qm(x,Q(1,2)),p.f),[['the halves are forgotten',TW_r32chem2(Q(p.v1),x,p.f)],['cos 3φ is read as cos φ',qm(qa(Q(p.v1,2),qm(x,Q(1,2))),qa(Q(1),COS_r32chem2(p.f)))],['φ is measured from the end groups opposite',TW_r32chem2(Q(p.v1,2),qm(x,Q(1,2)),180-p.f)],['only the V₃ term is kept',qm(qm(x,Q(1,2)),qa(Q(1),COS_r32chem2(3*p.f)))]]),
  ln:(x,p,r)=>'('+p.v1+'/2)(1 + cos '+p.f+'°) + ('+qs(x)+'/2)(1 + cos '+(3*p.f)+'°) = '+r});
/* shape-search: one step from the hug of degree 2 along one axis, Δp = −g/H, its size the slope over the curvature */
nl('32·chem2.step',{cite:'the shape-search technique',mk:()=>({h:pick([2,3,4,5,6,8,10,12,24,50,100])}),
  say:(p,x,nm)=>'along one axis of an energy surface the slope is '+nm+' and the curvature '+p.h+', both above 0; the step from the hug of degree 2 solves HΔp = −g: give how far it moves, the size of Δp',
  f:(x,p)=>x.p>0?G_r32chem2(qd(x,Q(p.h))):null,
  w:(x,p)=>W_r32chem2(qd(x,Q(p.h)),[['the slope is multiplied by the curvature',qm(x,Q(p.h))],['the step is turned over, curvature over slope',qd(Q(p.h),x)],['the slope itself is taken as the step, as in a plain downhill walk',x]]),
  ln:(x,p,r)=>'|Δp| = g ÷ H = '+qs(x)+' ÷ '+p.h+' = '+r});
/* shake: 3N − 6 shake patterns, 3N − 5 for a straight molecule */
nl('32·chem2.shakes',{cite:'the shake technique',mk:()=>({s:pick([0,1])}),
  say:(p,x,nm)=>'a '+(p.s?'straight':'bent')+' molecule has '+nm+' atoms, each moving in three directions; give how many shake patterns it has once the slides and turns are taken out',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=300?Q(3*n-6+p.s):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32chem2(Q(3*n-6+p.s),[['the slides and turns are kept',3*n],[p.s?'it is treated as bent, with three turns':'it is treated as straight, with two turns',3*n-5-p.s],['only the three slides are taken out',3*n-3],['each atom is taken to move along one line only',n-1]]):[]; },
  ln:(x,p,r)=>'3 · '+qs(x)+' − '+(6-p.s)+' = '+r});
/* shake: a straight A–B–A along its line, stretches k/m_A and k(1/m_A + 2/m_B); their ratio 1 + 2m_A/m_B */
nl('32·chem2.ratio',{cite:'the shake technique',mk:()=>({b:pick([12,12,6,4,3,2])}),
  say:(p,x,nm)=>'a straight molecule of three atoms has ends of mass '+nm+' each and a middle of mass '+p.b+', with the same spring in both bonds, moving along its line; give the square of the rate of the shake with the middle rattling over the square of the rate with the ends moving out and in together',
  f:(x,p)=>x.p>0?G_r32chem2(qa(Q(1),qd(qm(Q(2),x),Q(p.b)))):null,
  w:(x,p)=>W_r32chem2(qa(Q(1),qd(qm(Q(2),x),Q(p.b))),[['the 2 is dropped',qa(Q(1),qd(x,Q(p.b)))],['the 1 is dropped',qd(qm(Q(2),x),Q(p.b))],['the masses are swapped',qa(Q(1),qd(Q(2*p.b),x))]]),
  ln:(x,p,r)=>'1 + 2 · '+qs(x)+'/'+p.b+' = '+r});
/* contact-spring: a chain of n beads each joined to the next r along; the middle of Γ holds the joins of each bead, adding to twice the joins */
nl('32·chem2.joins',{cite:'the contact-spring technique',mk:()=>({r:pick([1,2,3])}),
  say:(p,x,nm)=>'a folded chain of '+nm+' beads has every bead closer than the cut-off to the next '+(p.r===1?'bead':p.r+' beads')+' along the chain and to no others; give the sum of the numbers down the middle of its contact grid',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.r+2||n>200) return null; const j=p.r*n-p.r*(p.r+1)/2; return Q(2*j); },
  w:(x,p)=>{ const n=wh(x), j=p.r*n-p.r*(p.r+1)/2; return n?W_r32chem2(Q(2*j),[['the joins are counted once, not once for each end',j],['the beads near the ends are given the full count of joins',2*p.r*n],['each bead is taken to join only the next',2*(n-1)],['the beads are counted, not their joins',n]]):[]; },
  ln:(x,p,r)=>'joins = '+(p.r>1?Array.from({length:p.r},(_,i)=>'('+qs(x)+' − '+(i+1)+')').join(' + '):qs(x)+' − 1')+', twice that = '+r});
/* fold-score: a link d off counts 1/(1 + (d/d₀)²) */
nl('32·chem2.weight',{cite:'the fold-score technique',mk:()=>({d0:pick([1,2,3,4])}),
  say:(p,x,nm)=>'two folds laid together use the fold score with scale d₀ = '+p.d0+' Å, and one link sits '+nm+' Å from its match; give the weight that link counts, 1/(1 + (d/d₀)²)',
  f:(x,p)=>x.p>0?G_r32chem2(qd(Q(1),qa(Q(1),qm(qd(x,Q(p.d0)),qd(x,Q(p.d0)))))):null,
  w:(x,p)=>{ const t=qd(x,Q(p.d0)); return W_r32chem2(qd(Q(1),qa(Q(1),qm(t,t))),[['the ratio is not squared',qd(Q(1),qa(Q(1),t))],['the ratio is turned over',qd(Q(1),qa(Q(1),qd(Q(1),qm(t,t))))],['the 1 below is dropped',qd(Q(1),qm(t,t))]]); },
  ln:(x,p,r)=>'1/(1 + ('+qs(x)+'/'+p.d0+')²) = '+r});
/* fold-score: links in place count about 1, far ones about 0, so the score is near the share in place */
nl('32·chem2.score',{cite:'the fold-score technique',mk:()=>({L:pick([10,20,40,50,60,80,100,120,150,200])}),
  say:(p,x,nm)=>'a predicted fold of '+p.L+' links is laid on the measured one; '+nm+' links sit nearly in place, each weighing about 1, and the rest far off, each weighing about 0; give the fold score near enough',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<p.L?G_r32chem2(Q(a,p.L)):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r32chem2(Q(a,p.L),[['the share of far links is given',Q(p.L-a,p.L)],['the weights are added but not averaged',a],['the far links are taken to spoil the whole score',Q(1,p.L)],['the share is turned over',Q(p.L,a)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 1 + '+(p.L-wh(x))+' × 0, over '+p.L+' = '+r});
/* charged-ball: the energy given out goes as the square of the charge over the radius */
nl('32·chem2.charge',{cite:'the charged-ball technique',mk:()=>pick([{z:2,k:1},{z:3,k:1},{z:1,k:2},{z:2,k:2},{z:1,k:3},{z:3,k:3},{z:2,k:4},{z:1,k:4}]),
  say:(p,x,nm)=>'by the charged-ball rule, −(KQ²/2a)(1 − 1/ε), a ball of one charge moved from empty space into water gives out '+nm+' kJ/mol; give how much a ball of '+(p.z===1?'one charge':p.z+' charges')+' and '+(p.k===1?'the same radius':p.k+' times the radius')+' gives out, in kJ/mol',
  f:(x,p)=>x.p>0?G_r32chem2(qd(qm(x,Q(p.z*p.z)),Q(p.k))):null,
  w:(x,p)=>W_r32chem2(qd(qm(x,Q(p.z*p.z)),Q(p.k)),[['the charge is not squared',qd(qm(x,Q(p.z)),Q(p.k))],['the radius multiplies instead of dividing',qm(x,Q(p.z*p.z*p.k))],['the radius is left out',qm(x,Q(p.z*p.z))],['the charge divides and the radius multiplies',qd(qm(x,Q(p.k)),Q(p.z*p.z))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.z+'² ÷ '+p.k+' = '+r});
/* grid-fit: the share of known sitters in the top over their share overall */
nl('32·chem2.enrich',{cite:'the grid-fit technique',mk:()=>pick([{T:100,K:20,N:1000},{T:50,K:10,N:1000},{T:20,K:25,N:1000},{T:100,K:10,N:500},{T:25,K:20,N:1000},{T:50,K:40,N:1000},{T:20,K:10,N:600},{T:30,K:20,N:1000}]),
  say:(p,x,nm)=>'a screen ranks '+p.N.toLocaleString('en-US')+' candidate guests for one host, '+p.K+' of them known to sit in it, and '+nm+' of the known sitters are among the top '+p.T+'; give how many times the blind share that is',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=Math.min(p.T,p.K)?G_r32chem2(Q(a*p.N,p.T*p.K)):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r32chem2(Q(a*p.N,p.T*p.K),[['the share in the top is given, not set against the share overall',Q(a,p.T)],['the share of the known sitters found is given',Q(a,p.K)],['the two shares are divided the wrong way round',Q(p.T*p.K,a*p.N)],['the count found is taken as the answer',a]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+'/'+p.T+') ÷ ('+p.K+'/'+p.N+') = '+r});
sd('32·chem2.vals','32·chem2','atom counts, constants and counts found',()=>pick([pick([4,5,6,8,10,12,20]),pick([100,200,300,400,500,12,24]),pick([1,2,3,4,6,8]),pick([12,16,14,24,6])]));
//@st
const ok_r32chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const EQ_r32chem2=(a,b)=>a.p*b.q===b.p*a.q;
const V_r32chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r32chem2(v)||!nice(v)||EQ_r32chem2(v,r)||o.some(z=>EQ_r32chem2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const WW_r32chem2=(p,x)=>V_r32chem2(qa(x,Q(7,5)),[[qa(x,Q(14,5)),'the water ball’s width is added, not its radius'],[qa(qm(x,Q(2)),Q(7,5)),'the atom’s width is used, not its radius'],[qa(x,Q(7,10)),'only half the water ball’s radius is added'],[x,'the atom’s own ball is used, not enlarged']]);
/* wet-surface: an atom's ball radius to the radius of its enlarged sphere, r + 1.4 Å */
T('32·chem2.wet','32·chem2','ångströms','ångströms','the wet-surface technique',
  (q,c)=>{ const r=qa(q.v,Q(7,5)); return qf(q.v)>=0.5&&qf(q.v)<=4&&nice(r)&&ok_r32chem2(r)&&WW_r32chem2({},q.v).length===3?{}:null; },
  ()=>'that is the radius of an atom’s ball, and the surface water can touch is traced by the centre of a water ball of radius 1.4 Å rolled over the atoms: find the radius of the atom’s enlarged sphere in ångströms',
  (p,x)=>qa(x,Q(7,5)),WW_r32chem2,{par:1});
//@src
S('32·chem2.s_atom','32·chem2','ångströms','an atom’s ball in a model',()=>{ const a=pk([['hydrogen',Q(6,5),'1.2'],['carbon',Q(17,10),'1.7'],['sulphur',Q(9,5),'1.8']]), w=pk(WHO); return {v:a[1],story:w+' looks up the ball size of a '+a[0]+' atom for a molecule model at '+AT()+': '+a[2]+' ångströms.'}; });
