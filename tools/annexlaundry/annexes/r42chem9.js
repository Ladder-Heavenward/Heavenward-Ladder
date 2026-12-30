/* 42·chem9 How Do Lone Electrons Build and Break Bonds? (organic chemistry). Techniques: chain, lone-maker, reach, slow-release,
   ring-closing, long-lived-partner, one-electron, metal-in-ammonia, stop.
   The page's amounts with units are rate constants (k_c about 2.3 × 10⁵ a second, k_H about 2.4 × 10⁶ litres a mole a second) and a
   hydrogen giver in moles a litre: per-second constants and moles a litre have almost no stations, so number links only, on what the
   page counts and compares: a start breaking into two pieces, each hand-on using one piece and making one; the H on the fourth carbon
   reached through a passing ring of six; ring to straight = k_c ÷ (k_H [SnH]), up tenfold when the giver is cut to a tenth, and a
   ratio of 10 being 10/11 ring; each R-R pairing leaving two long-lived pieces with no partner; two electrons for a ring in ammonia.
   Chain lengths and millimoles are teaching cases.
   No link: lone-maker, slow-release, one-electron and stop choose a weak link, a carrier, an order of steps or a reagent; they give
   no count (slow-release turns each HBr into one Br₂, a count that returns its input). */
//@nl
const W_r42chem9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* chain: each start gives two pieces, each piece runs k hand-on rounds, each round one product */
nl('42·chem9.chain',{cite:'the chain technique',mk:()=>({k:pick([5,10,20,50])}),
  say:(p,x,nm)=>'in a lone-electron chain, '+nm+' millimoles of peroxide break at the weak O-O link, each giving two pieces, and each piece goes round the two hand-on steps '+p.k+' times before a stop, one product a round: give the millimoles of product',
  f:(x,p)=>qpos(x)?qm(x,Q(2*p.k)):null,
  w:(x,p)=>W_r42chem9(qm(x,Q(2*p.k)),[['each start is taken to give one piece',qm(x,Q(p.k))],['the hand-on rounds are left out, one product a piece',qm(x,Q(2))],['each round’s two hand-on steps are counted as two products',qm(x,Q(4*p.k))]]),
  ln:(x,p,r)=>'2 pieces a start, '+p.k+' products a piece: '+qs(x)+' · 2 · '+p.k+' = '+r});
/* reach: the piece takes the H that closes a passing ring of n atoms, counting the N and the H: carbon n − 2 from it */
nl('42·chem9.reach',{cite:'the reach technique',mk:()=>({}),
  say:(p,x,nm)=>'a lone electron on a nitrogen takes a hydrogen through a passing ring of '+nm+' atoms, counting the nitrogen and the hydrogen; with the nitrogen’s own carbon counted as the first, give which carbon along the chain loses the hydrogen',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=12?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W_r42chem9(Q(n-2),[['the hydrogen is counted as a carbon',n-1],['the ring’s size is taken as the carbon',n],['the nitrogen and the hydrogen are both left out and one more besides',n-3]]); },
  ln:(x,p,r)=>'take off the N and the H: '+qs(x)+' − 2 = '+r});
/* ring-closing: ring ÷ straight = k_c ÷ (k_H [SnH]), so cutting the giver to 1/k multiplies it by k */
nl('42·chem9.lower',{cite:'the ring-closing technique',mk:()=>({k:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a carbon piece closes a ring or takes a hydrogen first, and ring to straight comes out at '+nm+'; the tin hydride is now added slowly, held at one '+(p.k===2?'half':p.k===4?'quarter':p.k===5?'fifth':'tenth')+' of its strength: give the new ring to straight',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r42chem9(qm(x,Q(p.k)),[['less giver is taken to give less ring',qd(x,Q(p.k))],['the giver is taken in squared',qm(x,Q(p.k*p.k))],['the factor is added, not multiplied',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'ring ÷ straight = k_c ÷ (k_H [SnH]): '+qs(x)+' · '+p.k+' = '+r});
/* ring-closing: a ring to straight of r means r parts ring to 1 part straight: a share r ÷ (r + 1) */
nl('42·chem9.share',{cite:'the ring-closing technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring closing races a straight hand-on, and ring to straight is '+nm+': give the share of the product that is ring',
  f:x=>qpos(x)?qd(x,qa(x,Q(1))):null,
  w:x=>W_r42chem9(qd(x,qa(x,Q(1))),[['the straight share is given',qd(Q(1),qa(x,Q(1)))],['the ratio is read as the share',x],['the share is taken over twice the ratio and one',qd(x,qa(qm(x,Q(2)),Q(1)))]]),
  ln:(x,p,r)=>'ring ÷ (ring + straight) = '+qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* long-lived partner: each R-R pairing leaves two Y pieces with no partner */
nl('42·chem9.excess',{cite:'the long-lived-partner technique',mk:()=>({}),
  say:(p,x,nm)=>'a molecule splits into a carbon piece and a crowded piece that cannot pair with its own kind, the two made in equal amounts; carbon pieces pairing with each other make '+nm+' micromoles of R-R: give the micromoles of crowded pieces left with no partner',
  f:x=>qpos(x)?qm(x,Q(2)):null,
  w:x=>W_r42chem9(qm(x,Q(2)),[['each pairing is taken to leave one crowded piece',x],['the pairs are halved, not doubled',qd(x,Q(2))],['each R-R is taken to leave two spare pieces for each of its two carbon pieces',qm(x,Q(4))]]),
  ln:(x,p,r)=>'two carbon pieces a pair, two crowded pieces spare: 2 · '+qs(x)+' = '+r});
/* metal-in-ammonia: two electrons for each ring, one from each sodium atom */
nl('42·chem9.sodium',{cite:'the metal-in-ammonia technique',mk:()=>({}),
  say:(p,x,nm)=>'sodium dissolved in ammonia, with an alcohol, reduces '+nm+' millimoles of a benzene ring carrying OCH₃ to the ring with two C=C opposite each other; each sodium atom gives one electron: give the least millimoles of sodium',
  f:x=>qpos(x)?qm(x,Q(2)):null,
  w:x=>W_r42chem9(qm(x,Q(2)),[['one electron is taken to do for a ring',x],['the ring is taken to be made fully single, two electrons for each of its three C=C',qm(x,Q(6))],['the protons from the alcohol are counted as electrons too',qm(x,Q(4))]]),
  ln:(x,p,r)=>'two electrons a ring, one a sodium: 2 · '+qs(x)+' = '+r});
sd('42·chem9.counts','42·chem9','ratios, ring sizes and millimoles',()=>pick([pick([Q(1,10),Q(1,2),Q(1),Q(2),Q(5),Q(10)]),pick([5,6,7]),pick([2,5,10,20,40,100])]));
