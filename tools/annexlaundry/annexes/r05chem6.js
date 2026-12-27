/* 5·chem6 Can Counting Electrons Predict a Shape? (chemistry, rung 5: whole numbers only). Techniques: pair-balance, cage-pair,
   same-shortfall, closing, layered-series. Numbers only from the page: hydrogen brings 1 electron, boron 3; a BH unit gives 2 to a cage,
   each further hydrogen and extra electron 1 (B₆H₆ with two extra, B₅H₉, B₄H₁₀ each 7 pairs); n + 1 pairs closed, n + 2 a nest,
   n + 3 a web; a metal of the long rows full at 18, manganese 7, iron 8, cobalt 9, each CO 2; layer n holds 10n² + 2; electrons close
   a shell at 2, 8, 20, 40, 58 and 92, sodium bringing 1 and aluminium 3; a repeat of n blocks of SrTiO₃ and one SrO holds 5n + 2 atoms.
   No stations: the page counts electrons, atoms and layers, with no amount in a unit. All techniques linked. */
//@nl
const W3_r05chem6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===wh(r)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* pair-balance: a boron hydride's electrons, 3 a boron and 1 a hydrogen, halved into the pairs its bonds share */
nl('5·chem6.pairs',{cite:'the pair-balance technique',mk:()=>({b:pick([2,4,5,6,10])}),
  say:(p,x,nm)=>'a boron hydride has '+p.b+' borons and '+nm+' hydrogens, boron bringing 3 outer electrons and hydrogen 1; give how many electron pairs its bonds must share',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40&&(3*p.b+n)%2===0?Q((3*p.b+n)/2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem6(Q((3*p.b+n)/2),[['the electrons are not halved into pairs',3*p.b+n],['boron is taken to bring 4, as carbon does',(4*p.b+n)/2],['one bond is drawn for each pair of neighbours, as in a carbon chain',p.b-1+n],['the hydrogens are left out',3*p.b/2]]); },
  ln:(x,p,r)=>'('+p.b+' · 3 + '+qs(x)+') ÷ 2 = '+r});
/* cage-pair: two cage electrons from each BH unit, one from each further hydrogen or extra electron, halved */
nl('5·chem6.cage',{cite:'the cage-pair technique',mk:()=>({e:pick([2,4,6])}),
  say:(p,x,nm)=>'a boron cluster has '+nm+' BH units, each pointing one hydrogen outward, and '+p.e+' further hydrogens and extra electrons; give its cage pairs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n+p.e/2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem6(Q(n+p.e/2),[['all four electrons of each BH unit go to the cage',2*n+p.e/2],['the further hydrogens and extra electrons are forgotten',n],['the cage electrons are not halved',2*n+p.e]]); },
  ln:(x,p,r)=>'('+qs(x)+' · 2 + '+p.e+') ÷ 2 = '+r});
/* cage-pair: from the cage pairs, the corners of a closed cage, a nest or a web */
nl('5·chem6.corners',{cite:'the cage-pair technique',mk:()=>pick([{d:1,s:'a closed cage'},{d:2,s:'a nest'},{d:3,s:'a web'}]),
  say:(p,x,nm)=>'a boron cluster has '+nm+' cage pairs, and it is known to be '+p.s+'; give its number of corners',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.d+4&&n<=60?Q(n-p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem6(Q(n-p.d),[1,2,3].filter(d=>d!==p.d).map(d=>['the shape is read as '+(d===1?'a closed cage':d===2?'a nest':'a web'),n-d]).concat([['the cage pairs are taken as the corners',n],['the extra pair is added, not taken away',n+p.d]])); },
  ln:(x,p,r)=>qs(x)+' − '+p.d+' = '+r});
/* same-shortfall: a metal fragment's electrons, its own and 2 from each CO, against the full count of 18 */
nl('5·chem6.short',{cite:'the same-shortfall technique',mk:()=>({c:pick([3,4,5])}),
  say:(p,x,nm)=>'a metal of the long rows brings '+nm+' electrons and holds '+p.c+' CO molecules, each bringing 2; give the fragment’s shortfall against the full count of 18',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=10&&n+2*p.c<18?Q(18-n-2*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem6(Q(18-n-2*p.c),[['each CO is taken to bring 1',18-n-p.c],['the COs are left out',18-n],['the electrons it has are given, not those it lacks',n+2*p.c],['carbon’s full count of 8 is used',8-n-2*p.c]]); },
  ln:(x,p,r)=>'18 − '+qs(x)+' − '+p.c+' · 2 = '+r});
/* closing: layer n round a centre in the twelve-round-one shape holds 10n² + 2 atoms */
nl('5·chem6.layer',{cite:'the closing technique',mk:()=>({}),
  say:(p,x,nm)=>'a clump of atoms grows in layers of the twenty-faced shape round one centre atom; give how many atoms layer '+nm+' holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(10*n*n+2):null; },
  w:x=>{ const n=wh(x); let t=1; for(let i=1;i<=n;i++) t+=10*i*i+2; return W3_r05chem6(Q(10*n*n+2),[['the faces are taken to fill as the layer number, not its square',10*n+2],['the 12 corners’ 2 is left off',10*n*n],['the whole clump is counted, not the layer',t],['each layer is taken to hold 12 more',12*n],['the next layer is read',10*(n+1)*(n+1)+2]]); },
  ln:(x,p,r)=>'10 · '+qs(x)+'² + 2 = '+r});
/* closing: electrons a clump brings, short of the next closing number */
nl('5·chem6.close',{cite:'the closing technique',mk:()=>pick([{e:1,s:'sodium'},{e:3,s:'aluminium'}]),
  say:(p,x,nm)=>'a clump of '+nm+' '+p.s+' atoms, each bringing '+p.e+' outer '+(p.e===1?'electron':'electrons')+'; shells close at 2, 8, 20, 40, 58 and 92 electrons: give how many electrons the clump is short of the next closing',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1)) return null; const t=n*p.e, c=[2,8,20,40,58,92].find(c=>c>t); return c?Q(c-t):null; },
  w:(x,p)=>{ const n=wh(x), t=n*p.e, C=[2,8,20,40,58,92], c=C.find(c=>c>t), b=C.filter(c=>c<=t).pop(); return W3_r05chem6(Q(c-t),[['each atom is taken to bring one electron',p.e>1&&C.find(c=>c>n)?C.find(c=>c>n)-n:null],['the overflow past the last closing is given',b?t-b:null],['the electrons are given, not the shortfall',t],['the closing number itself is given',c]]); },
  ln:(x,p,r)=>{ const t=wh(x)*p.e, c=[2,8,20,40,58,92].find(c=>c>t); return qs(x)+' · '+p.e+' = '+t+'; '+c+' − '+t+' = '+r; }});
/* layered-series: a repeat of n blocks of SrTiO₃ and one SrO holds 5n + 2 atoms */
nl('5·chem6.series',{cite:'the layered-series technique',mk:()=>({}),
  say:(p,x,nm)=>'a layered crystal repeats '+nm+' blocks of SrTiO₃ and one spacer layer of SrO; give how many atoms one repeat holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=2000?Q(5*n+2):null; },
  w:x=>{ const n=wh(x); return W3_r05chem6(Q(5*n+2),[['the spacer is left out',5*n],['the spacer is taken as one atom',5*n+1],['only the oxygens are counted',3*n+1],['the spacer is counted once for each block',7*n]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) + '+qs(x)+' + (3 · '+qs(x)+' + 1) = '+r});
sd('5·chem6.counts','5·chem6','counts of atoms, units and layers',()=>pick([pick([1,2,3,4]),pick([5,6,7,8,9]),pick([10,12,13,20])]));
