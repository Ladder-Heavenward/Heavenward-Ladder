/* 42·chem8 How Does a Molecule Rearrange Itself? (organic chemistry). Techniques: step-over, moving-group, six-ring shift,
   five-ring shift, turning, catcher, three-and-two, count rule, driver, two-arm, one-carbon.
   No amount with a unit on the page, so number links only, on what the page counts: electrons passing round a ring (two for each
   double bond or spare pair: a pair and two bonds make six), a six-ring ketone becoming a seven-ring amide or ester, an amide giving an
   amine with one carbon fewer, an acid made one carbon longer.
   No link: step-over, the six- and five-ring shifts, catcher, three-and-two, driver and two-arm say which link moves or what pays,
   not a number; turning reads signs off a chain's grid, whose values (√3) are not exact. */
//@nl
const W_r42chem8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* count rule: each double bond or spare pair passing round the ring brings two electrons */
nl('42·chem8.count',{cite:'the count rule',mk:()=>({}),
  say:(p,x,nm)=>'in a one-step closing or shift, '+nm+' double bonds and spare pairs pass round the ring, and whether heat carries it depends on the count of electrons, 4m + 2 by heat and 4m by light: give the electrons that pass',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r42chem8(Q(2*n),[['each double bond or pair is counted as one electron',n],['each double bond is counted as four electrons, both its links twice',4*n],['two are added for the ring, as if 4m + 2 were the count itself',2*n+2]]); },
  ln:(x,p,r)=>'two electrons each: 2 · '+qs(x)+' = '+r});
/* moving-group: a group steps onto the N or O that lost its leaving group, putting that atom into the ring: n atoms to n + 1 */
nl('42·chem8.grow',{cite:'the moving-group technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring ketone has '+nm+' atoms in its ring; made into its C=N-OH and met by strong acid, a ring carbon steps onto the nitrogen: give the atoms in the ring of the amide',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=30?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r42chem8(Q(n+1),[['the nitrogen is taken to swap for a carbon, not to join the ring',n],['the oxygen of the C=N-OH is put in as well',n+2],['the ring is taken to lose the carbon that stepped',n-1]]); },
  ln:(x,p,r)=>'the nitrogen goes into the ring: '+qs(x)+' + 1 = '+r});
/* moving-group: an amide with bromine and base, or an acid azide warmed: the group steps to N and CO₂ goes, one carbon fewer */
nl('42·chem8.fewer',{cite:'the moving-group technique',mk:()=>({}),
  say:(p,x,nm)=>'an amide holds '+nm+' carbons, its C=O carbon among them; with bromine and base its carbon group steps to the nitrogen and water lets carbon dioxide go: give the carbons in the amine left',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r42chem8(Q(n-1),[['the C=O carbon is taken to stay in the amine',n],['the carbon dioxide is taken to carry two carbons',n-2],['the step is taken to add a carbon, as in the one-carbon lengthening',n+1]]); },
  ln:(x,p,r)=>'the C=O carbon leaves as CO₂: '+qs(x)+' − 1 = '+r});
/* one-carbon: each pass through the diazo ketone and the step-over adds exactly one CH₂ */
nl('42·chem8.longer',{cite:'the one-carbon technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'an acid holds '+nm+' carbons and is taken '+(p.k===1?'once':p.k===2?'twice':'three times')+' through the diazo ketone, the loss of nitrogen gas and the step-over onto the two-arm carbon: give the carbons in the acid at the end',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=60?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42chem8(Q(n+p.k),[['the step-over is taken to leave the length as it was',n],['a carbon is taken off each time, as when carbon dioxide goes',n>p.k?n-p.k:null],['each pass is taken to add the two carbons of the C=C=O piece',n+2*p.k]]); },
  ln:(x,p,r)=>'one CH₂ a pass: '+qs(x)+' + '+p.k+' = '+r});
sd('42·chem8.counts','42·chem8','pieces, ring sizes and carbons',()=>pick([pick([2,3,4]),pick([5,6,7,8,12]),pick([3,4,6,8,10,16])]));
