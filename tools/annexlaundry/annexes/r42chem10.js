/* 42·chem10 How Do You Change One Group and Leave the Rest Alone? (organic chemistry, rung 42). Techniques: boron-first,
   bulky-borane, sugar-join, guarding-neighbour, lively-first, C=O-walk, browning. Numbers from the page: one BH₃ adds three
   times; a bulky borane is made from BH₃ and an alkene that takes two of its hydrogens, leaving one; glucose, six carbons, C=O at
   carbon 1, five OH; fructose, C=O at carbon 2; closing from carbon 5 or 4 makes a ring of six or five; three glucoses joined in
   a row; an amino acid loses its COOH as CO₂ and leaves an aldehyde one carbon shorter. Batch sizes and sugar sizes are cases.
   No amount with a unit is worked on the page: number links only.
   No link: the guarding-neighbour technique and the C=O walk decide a face or a mixture, not an amount. */
//@nl
const W_r42chem10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42chem10=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* boron-first: one BH₃ adds to three C=C, so x moles of an end alkene need x/3 moles of BH₃ */
nl('42·chem10.bh3',{cite:'the boron-first technique',mk:()=>({}),
  say:(p,x,nm)=>'a batch holds '+nm+' moles of an alkene with its C=C at the end, and one BH₃ adds to three C=C before it is spent; give the fewest moles of BH₃ that reach every C=C',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem10(qd(x,Q(3))):null,
  w:x=>W_r42chem10(qd(x,Q(3)),[['one BH₃ is taken for each C=C',x],['the three is multiplied, not divided',qm(x,Q(3))],['BH₃ is taken to add twice, as if it came as diborane',qd(x,Q(2))]]),
  ln:(x,p,r)=>'moles of BH₃ = '+qs(x)+' ÷ 3 = '+r});
/* bulky-borane: the shaping alkene takes two of BH₃'s three hydrogens, so each mole of bulky borane uses two moles of it */
nl('42·chem10.bulky',{cite:'the bulky-borane technique',mk:()=>({}),
  say:(p,x,nm)=>'a bulky borane is made from BH₃ and an alkene of the right shape, which takes up two of the three hydrogens and leaves one; give the moles of that alkene used to make '+nm+' moles of the bulky borane',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem10(qm(x,Q(2))):null,
  w:x=>W_r42chem10(qm(x,Q(2)),[['one alkene is taken for each borane',x],['all three hydrogens are taken up',qm(x,Q(3))],['the two is divided, not multiplied',qd(x,Q(2))]]),
  ln:(x,p,r)=>'two alkenes to each borane: '+qs(x)+' · 2 = '+r});
/* sugar-join: the OH on carbon c closing onto the join carbon j makes a ring of the carbons j to c and the oxygen */
nl('42·chem10.ring',{cite:'the sugar-join technique',mk:()=>pick([{j:1,k:'an aldehyde sugar, its C=O at carbon 1'},{j:2,k:'a ketone sugar, its C=O at carbon 2'}]),
  say:(p,x,nm)=>'in '+p.k+', the OH on carbon '+nm+' closes onto the join carbon; give how many atoms the ring holds, its carbons and the oxygen',
  f:(x,p)=>{ const c=wh(x); return c&&c-p.j>=3&&c<=9?Q(c-p.j+2):null; },
  w:(x,p)=>{ const c=wh(x); return c?W_r42chem10(Q(c-p.j+2),[['the ring oxygen is left out',c-p.j+1],['the count starts from carbon 1 whatever the sugar',c+1],['the carbons up to the OH are taken as the ring',c],['only the carbons between the two ends are counted',c-p.j-1],['the OH’s hydrogen is counted as a ring atom',c-p.j+3]]):[]; },
  ln:(x,p,r)=>{ const c=wh(x); return 'carbons '+p.j+' to '+c+' are '+(c-p.j+1)+', and the oxygen makes '+r; }});
/* lively-first: a sugar with n OH, all but one capped, r of the caps ring caps tying two OH each: (n − 1) − r moves */
nl('42·chem10.caps',{cite:'the lively-first technique',mk:()=>({t:pick([1,2])}),
  say:(p,x,nm)=>'a sugar carries '+nm+' OH groups and all but one are to be capped; '+(p.t===1?'one ring cap ties':p.t+' ring caps each tie')+' two neighbouring OH in one move, and each of the rest takes a move of its own; give the moves',
  f:(x,p)=>{ const n=wh(x); return n&&n-1-2*p.t>=1&&n<=12?Q(n-1-p.t):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r42chem10(Q(n-1-p.t),[['each ring cap is counted as two moves',n-1],['the OH left free is capped too',n-p.t],['the ring caps are left out',n-1-2*p.t],['every OH is taken as a move',n]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 1) OH to cap, '+p.t+' ring cap'+(p.t===1?'':'s')+' taking two at once: '+qs(x)+' − 1 − '+p.t+' = '+r});
/* lively-first: a row of n sugars built one join at a time takes n − 1 joins */
nl('42·chem10.joins',{cite:'the lively-first technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of '+nm+' sugars in a row is built one join at a time, each join firing one incoming sugar onto a receiving partner’s free OH; give the joins',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem10(Q(n-1),[['one join is counted for each sugar',n],['the end sugars are left out',n-2],['each join is counted from both its sugars',2*(n-1)]]):[]; },
  ln:(x,p,r)=>'joins between '+qs(x)+' sugars in a row: '+qs(x)+' − 1 = '+r});
/* browning: an amino acid of n carbons loses its COOH carbon as CO₂ and leaves an aldehyde of n − 1 carbons */
nl('42·chem10.strecker',{cite:'the browning technique',mk:()=>({}),
  say:(p,x,nm)=>'an amino acid with '+nm+' carbons meets a sugar piece with two C=O side by side, and its COOH leaves as carbon dioxide; give how many carbons the aldehyde left from it holds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=20?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem10(Q(n-1),[['the carbon dioxide’s carbon is kept',n],['the carbon beside the COOH is lost too',n-2],['the sugar piece’s carbon is counted in',n+1]]):[]; },
  ln:(x,p,r)=>qs(x)+' carbons, less the one in CO₂: '+qs(x)+' − 1 = '+r});
sd('42·chem10.counts','42·chem10','moles, carbons and sugars',()=>pick([pick([3,4,5,6,9,10,12]),pick([Q(1,2),Q(3,2),Q(1),Q(2)]),pick([5,6,7])]));
