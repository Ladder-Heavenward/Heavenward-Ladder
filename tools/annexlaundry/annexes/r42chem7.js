/* 42·chem7 How Do You Hang New Groups on a Benzene Ring? (organic chemistry). Techniques: placing, carbon-on-ring, richness,
   switchboard, coupling, lone-electron, ring-backward.
   No amount with a unit worth a station (below 5 °C and pH 4 to 5 or 9 to 10 are asides), so number links only, on what the page
   counts: the pairings of the places a lone electron can sit (next to with next to, next to with opposite, opposite with opposite,
   a carbon with an oxygen), the links of a ring drawn as a cycle (a five-ring with two links made), one cold solution split into
   four flasks. Millimoles in the links are teaching cases.
   No link: placing, carbon-on-ring, richness and coupling choose a place, a reagent or an acidity; they give no count. */
//@nl
const W_r42chem7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lone-electron: k kinds of place on each piece, any kind pairing with any kind, the same kind included: k(k + 1)/2 pairings */
nl('42·chem7.pairs',{cite:'the lone-electron technique',mk:()=>({}),
  say:(p,x,nm)=>'two pieces of one phenol, each having lost an electron and H⁺, can hold the lone electron at '+nm+' kinds of place, and any kind on one may pair with any kind on the other, the same kind included: give how many kinds of pairing there are',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=40?Q(k*(k+1)/2):null; },
  w:x=>{ const k=wh(x); return W_r42chem7(Q(k*(k+1)/2),[['each pairing is counted twice, once from each piece',k*k],['a kind pairing with its own kind is left out',k*(k-1)/2],['the kinds are added, not paired',2*k]]); },
  ln:(x,p,r)=>'pairings of '+qs(x)+' kinds, the same kind allowed: '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* ring-backward: a ring of n atoms is a cycle of n links; k made by the recipe, the rest came ready made */
nl('42·chem7.ready',{cite:'the ring-backward technique',mk:()=>({k:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a ring of '+nm+' atoms is drawn as a cycle, and a known recipe made '+p.k+' of its links; give how many of its links came in ready made in the pieces',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.k+2&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42chem7(Q(n-p.k),[['the ring is counted as a chain, one link fewer than its atoms',n-1-p.k],['the made links are not taken off',n],['the made links are given instead',p.k],['the pieces that fall out are counted as one more than the cuts',p.k+1]]); },
  ln:(x,p,r)=>'a cycle of '+qs(x)+' dots has '+qs(x)+' links: '+qs(x)+' − '+p.k+' = '+r});
/* switchboard: one cold diazonium solution shared among k flasks, each a different partner */
nl('42·chem7.split',{cite:'the switchboard technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'an amine on a ring is made into '+nm+' millimoles of its diazonium ion in the cold and shared equally among '+p.k+' flasks, each with a different partner; each ion lets one N₂ go: give the millimoles of nitrogen gas from one flask',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r42chem7(qd(x,Q(p.k)),[['the whole solution is taken to go into each flask',x],['the flasks are multiplied, not shared',qm(x,Q(p.k))],['each ion is taken to give two nitrogens’ worth of gas, N₂ counted twice',qd(x,Q(p.k)).p*2<=999?qm(qd(x,Q(p.k)),Q(2)):null]]),
  ln:(x,p,r)=>'one flask, one N₂ an ion: '+qs(x)+' ÷ '+p.k+' = '+r});
sd('42·chem7.counts','42·chem7','kinds of place, ring sizes and millimoles',()=>pick([pick([2,3,4,5]),pick([5,6,7,8,10]),pick([12,24,36,60,120])]));
