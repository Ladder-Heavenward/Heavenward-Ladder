/* 42·chem6 When Does a Group Get Swapped and When Does It Leave? (organic chemistry). Techniques: hand-keeping, acyl-swap,
   solvent-class, ferry, loss, addition, leaving-geometry, three-way break, ring-swap.
   No amount with a unit worth a station (only −110 °C and 5 °C as asides), so number links only, on what the page counts: the share
   of a handed batch that comes out flipped, the round trips a ferry ion makes, the places round a ring of six, the ring that a break
   in the middle leaves (two six-rings sharing a bond give one ring of ten). Millimoles and shares in the links are teaching cases.
   No link: acyl-swap, solvent-class, loss, addition and leaving-geometry choose a reagent, a liquid, a carbon or a face; they give
   no count. */
//@nl
const W_r42chem6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PL_r42chem6=(n,s,pl)=>n+' '+(n===1?s:pl);
/* hand-keeping: a share goes one step from behind (all flipped), the rest through a waiting positive carbon (half flipped) */
nl('42·chem6.hands',{cite:'the hand-keeping technique',mk:()=>pick([{a:Q(1,2),t:'half'},{a:Q(1,3),t:'a third'},{a:Q(2,3),t:'two thirds'},{a:Q(1,4),t:'a quarter'},{a:Q(3,4),t:'three quarters'}]),
  say:(p,x,nm)=>'a batch of '+nm+' millimoles of one hand of a handed bromide is swapped, '+p.t+' of it in one step from behind and the rest through a waiting positive carbon; give the millimoles that come out with the hand flipped',
  f:(x,p)=>qpos(x)?qm(x,qm(qa(Q(1),p.a),Q(1,2))):null,
  w:(x,p)=>W_r42chem6(qm(x,qm(qa(Q(1),p.a),Q(1,2))),[['the waiting positive carbon is taken to keep the hand',qm(x,p.a)],['every swap at a handed carbon is taken to flip it',x],['only the flipped half of the two-step share is counted',qm(x,qm(qsub(Q(1),p.a),Q(1,2)))],['the one-step share is taken to keep its hand and the rest to flip',qsub(x,qm(x,p.a))]]),
  ln:(x,p,r)=>'one step flips all, the waiting carbon half: '+qs(x)+' · ('+qs(p.a)+' + '+qs(qsub(Q(1),p.a))+' ÷ 2) = '+r});
/* ferry: a little greasy salt carries every cyanide across, round and round: trips per ferry ion = product ÷ ferry */
nl('42·chem6.ferry',{cite:'the ferry technique',mk:()=>({k:pick([1,2,4,5,10])}),
  say:(p,x,nm)=>'a batch makes '+nm+' millimoles of nitrile from a cyanide in water and a chloride in oil, with '+PL_r42chem6(p.k,'millimole','millimoles')+' of a greasy ferry salt; each round trip of a ferry ion carries one cyanide into the oil: give the round trips each ferry ion makes on average',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),qa(x,Q(1)))?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r42chem6(qd(x,Q(p.k)),[['the ferry is taken to be used up, each ion making one trip',Q(1)],['the trip there and the trip back are counted as two trips',qd(x,Q(2*p.k))],['the product is multiplied by the ferry',qm(x,Q(p.k))],['the ferry is divided by the product',qd(Q(p.k),x)]]),
  ln:(x,p,r)=>'trips = product ÷ ferry = '+qs(x)+' ÷ '+p.k+' = '+r});
/* ring-swap: the minus charge of the added ring sits next to the attacked carbon and opposite it; the place opposite on a ring of six */
nl('42·chem6.opp',{cite:'the ring-swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a newcomer adds at place '+nm+' of a benzene ring whose six places are numbered 1 to 6 round it; the minus charge can be written next to it and on the place opposite, where a pulling group speeds the swap: give the number of the place opposite',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=6?Q(n<=3?n+3:n-3):null; },
  w:x=>{ const n=wh(x), r=n<=3?n+3:n-3, wr=k=>((k-1)%6)+1; return W_r42chem6(Q(r),[['the count runs past 6 without coming round to 1',n+3],['the place next to it is given',wr(n+1)],['the place one along, where the charge never sits, is given',wr(n+2)],['the place on the other side next to it is given',wr(n+5)]]); },
  ln:(x,p,r)=>'three places on round a ring of six: '+qs(x)+(wh(x)<=3?' + 3':' − 3')+' = '+r});
/* three-way break: two rings sharing one bond lose that bond and become one ring of a + b − 2 atoms */
nl('42·chem6.break',{cite:'the three-way break technique',mk:()=>({b:pick([5,6,7])}),
  say:(p,x,nm)=>'two fused rings, one of '+nm+' atoms and one of '+p.b+', share one bond, and a break in the middle cuts that shared bond: give the atoms in the one ring left',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=3&&a<=30?Q(a+p.b-2):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42chem6(Q(a+p.b-2),[['the two shared atoms are counted twice',a+p.b],['only one shared atom is taken off',a+p.b-1],['the shared atoms are taken off both rings',a+p.b-4]]); },
  ln:(x,p,r)=>'the shared two atoms counted once: '+qs(x)+' + '+p.b+' − 2 = '+r});
sd('42·chem6.counts','42·chem6','ring places, ring sizes and millimoles',()=>pick([pick([1,2,3,4,5,6]),pick([5,6,7,8]),pick([10,12,20,30,40,60])]));
