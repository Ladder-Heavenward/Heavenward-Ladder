/* 31·chem3 How Do Orbitals Mix When Three Atoms Share Electrons? (chemistry, rung 31). Techniques: three-atom-pair,
   three-atom-two-pair, many-pair, round-share, lean, approach-line.
   Numbers from the page: one pair over three atoms, order 1 shared over two links, half a bond each; bond order = (bonding −
   antibonding electrons)/2, 8 and 0 giving 4; round share 1/(1 + n), cos θ = −1/n (water n ≈ 4: 0.20 each bond, 0.30 each lone
   pair); a lean's gain about 2β²/Δ (Δ = 4, |β| = 1 gives 1/2), and β going as cos φ, so the gain as cos² φ.
   Other electron counts, p-weights, gaps and misalignments are cases.
   No stations: the page's only amounts with units are angles, and they come from cos θ = −1/n, exact only at 120° and 180°.
   No link: the three-atom gain 2√2|β| is not exact; the two-pair charges come from one fixed filling, not from an amount handed in;
   the δ overlap cos 2χ is exact at one useful twist only; the approach line is an angle read from measurement. */
//@nl
const W_r31chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31chem3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* many-pair: bond order = (bonding electrons − antibonding electrons) ÷ 2 */
nl('31·chem3.order',{cite:'the many-pair technique',mk:()=>({a:pick([0,0,1,2])}),
  say:(p,x,nm)=>'two metal atoms share orbitals end on, side on and face on; '+nm+' electrons sit in bonding mixes and '+(p.a?p.a:'none')+' in antibonding mixes; give the bond order',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=16?G_r31chem3(Q(n-p.a,2)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31chem3(Q(n-p.a,2),[['the difference is not halved',Q(n-p.a)],['the antibonding electrons are added, not taken off',Q(n+p.a,2)],['the antibonding electrons are forgotten',Q(n,2)],['each electron is taken as a bond',Q(n)]]):[]; },
  ln:(x,p,r)=>'(bonding − antibonding) ÷ 2 = ('+qs(x)+' − '+p.a+') ÷ 2 = '+r});
/* three-atom-pair: a bond order held by one pair over a row of atoms is shared over the links, one fewer than the atoms */
nl('31·chem3.perlink',{cite:'the three-atom-pair technique',mk:()=>({L:2}),
  say:(p,x,nm)=>'electrons in the lowest mix over a row of three atoms, sharing only between neighbours, give a bond order of '+nm+' in all, shared alike over the two links; give the order on each link',
  f:(x,p)=>x.p>0?G_r31chem3(qd(x,Q(p.L))):null,
  w:(x,p)=>W_r31chem3(qd(x,Q(p.L)),[['the whole order is put on each link',x],['the atoms are counted, not the links between them',qd(x,Q(p.L+1))],['the order is multiplied by the links',qm(x,Q(p.L))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' links = '+r});
/* round-share: a mix of p-weight n carries 1/(1 + n) of the round s */
nl('31·chem3.round',{cite:'the round-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a mix of an atom’s round s orbital and a p orbital has p-weight '+nm+', the p it carries for each part of s; give its round share',
  f:x=>x.p>0?G_r31chem3(qi(qa(Q(1),x))):null,
  w:x=>W_r31chem3(qi(qa(Q(1),x)),[['the p share is given, not the round share',qd(x,qa(Q(1),x))],['the p-weight is taken over the s alone',qi(x)],['the s is counted twice below, as if the mix held two parts of s',qi(qa(Q(2),x))]]),
  ln:(x,p,r)=>'1/(1 + n) = 1/(1 + '+qs(x)+') = '+r});
/* round-share: two bonds of p-weight n each; the s left, 1 − 2/(1 + n), is shared by two lone pairs */
nl('31·chem3.lone',{cite:'the round-share technique',mk:()=>({}),
  say:(p,x,nm)=>'an atom has two bonds and two lone pairs, and each bond’s mix has p-weight '+nm+'; the atom shares out its one s among all four: give the round share of each lone pair',
  f:x=>qlt(Q(1),x)?G_r31chem3(qd(qsub(x,Q(1)),qm(Q(2),qa(x,Q(1))))):null,
  w:x=>{ const s=qi(qa(Q(1),x)); return W_r31chem3(qd(qsub(x,Q(1)),qm(Q(2),qa(x,Q(1)))),[['the s left is not shared between the two lone pairs',qsub(Q(1),qm(Q(2),s))],['only one bond’s share is taken off',qm(qsub(Q(1),s),Q(1,2))],['the lone pairs are given the bonds’ share',s]]); },
  ln:(x,p,r)=>'(1 − 2/(1 + '+qs(x)+')) ÷ 2 = '+r});
/* lean: a filled orbital beside an empty one gains about 2β²/Δ */
nl('31·chem3.gain',{cite:'the lean technique',mk:()=>({b:pick([Q(1),Q(1),Q(1,2),Q(2),Q(3,2)])}),
  say:(p,x,nm)=>'a filled orbital leans on an empty one that lies Δ = '+nm+' higher, sharing |β| = '+qs(p.b)+' with it, β small beside Δ; give the pair’s gain, about 2β²/Δ',
  f:(x,p)=>x.p>0?G_r31chem3(qd(qm(Q(2),qm(p.b,p.b)),x)):null,
  w:(x,p)=>W_r31chem3(qd(qm(Q(2),qm(p.b,p.b)),x),[['the 2 for the two electrons of the pair is left off',qd(qm(p.b,p.b),x)],['β is not squared',qd(qm(Q(2),p.b),x)],['the gap is multiplied, not divided',qm(qm(Q(2),qm(p.b,p.b)),x)]]),
  ln:(x,p,r)=>'2β²/Δ = 2 · ('+qs(p.b)+')² ÷ '+qs(x)+' = '+r});
/* lean: β goes as cos φ, so the gain as cos² φ of the misalignment */
const PH_r31chem3=[{a:60,c2:Q(1,4),c:Q(1,2)},{a:45,c2:Q(1,2),c:null},{a:30,c2:Q(3,4),c:null}];
nl('31·chem3.tilt',{cite:'the lean technique',mk:()=>pick(PH_r31chem3),
  say:(p,x,nm)=>'a lone pair lined up with an empty mix beside it gains '+nm+'; the sharing β goes as the cosine of the misalignment, and the shape is turned so the two stand '+p.a+'° out of line; give the gain then',
  f:(x,p)=>x.p>0?G_r31chem3(qm(x,p.c2)):null,
  w:(x,p)=>W_r31chem3(qm(x,p.c2),[['the cosine is not squared',p.c?qm(x,p.c):null],['the sine squared is used',qm(x,qsub(Q(1),p.c2))],['the gain is divided by the cosine squared',qd(x,p.c2)],['the gain is taken as unchanged',x]]),
  ln:(x,p,r)=>qs(x)+' · cos² '+p.a+'° = '+qs(x)+' · '+qs(p.c2)+' = '+r});
sd('31·chem3.vals','31·chem3','electron counts, p-weights and gaps',()=>pick([pick([2,4,6,8,10]),pick([1,2,3,4,5]),pick([Q(1,2),Q(1,4),Q(4,5)]),pick([2,3,4,5,6,8])]));
