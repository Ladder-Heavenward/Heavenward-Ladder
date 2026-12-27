/* 5·chem4 How Do You Read a Chain You Cannot See? (chemistry, rung 5: whole numbers only). Techniques: one-end, overlap, ladder,
   gap-filling, rebuild. Numbers only from the page: a unit is one water, 18 Da, lighter than the free amino acid; a front piece weighs its
   units and 1, a back piece its units, the end water 18 and 1; partners weigh the whole ion and 1 more (ions of 579 and 531 Da); three
   pieces stand in 3! = 6 orders; the ozone cut: acid piece of nine carbons, middle piece of three, double bonds at 9 and 12. The free
   amino acids’ masses in the seed are the table’s unit masses plus 18.
   No stations: the page’s masses are in daltons, which no unit of the web means; its losses (98 in 100 a round) multiply as fractions.
   No link: the one-end technique’s round-by-round losses are shares, past this rung. */
//@nl
const W3_r05chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===wh(r)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* ladder: a unit in a chain is one water lighter than the free amino acid */
nl('5·chem4.unit',{cite:'the ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'a free amino acid weighs '+nm+' daltons, and a water weighs 18; give what one unit of it weighs inside a chain, the gap it makes in a ladder of pieces',
  f:x=>{ const n=wh(x); return n&&n>=60&&n<=300?Q(n-18):null; },
  w:x=>{ const n=wh(x); return W3_r05chem4(Q(n-18),[['the free amino acid’s mass is used as the gap',n],['the water is added, not taken away',n+18],['the charge’s 1 is taken off instead of the water',n-1]]); },
  ln:(x,p,r)=>qs(x)+' − 18 = '+r});
/* ladder: the first front piece is one unit and the charge-carrying hydrogen's 1 */
nl('5·chem4.first',{cite:'the ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'the lightest front piece of a broken ion, one unit long, weighs '+nm+' daltons, a front piece weighing its units and 1 for the hydrogen that carries the charge; give the mass of its unit',
  f:x=>{ const n=wh(x); return n&&n>=40&&n<=300?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r05chem4(Q(n-1),[['the piece is read as the unit with nothing taken off',n],['the end water is taken off, as for a back piece',n-18],['both the end water and the 1 are taken off',n-19]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* ladder: the last unit is the whole ion less the longest front piece and the end water */
nl('5·chem4.last',{cite:'the ladder technique',mk:()=>({f:pick([72,159,306,405])}),
  say:(p,x,nm)=>'a broken ion weighs '+nm+' daltons in all, and its longest front piece, every unit but the last, weighs '+p.f+'; the back end keeps the chain’s end water of 18: give the mass of the last unit',
  f:(x,p)=>{ const n=wh(x); return n&&n-p.f-18>=50&&n-p.f-18<=200?Q(n-p.f-18):null; },
  w:(x,p)=>{ const n=wh(x), r=n-p.f-18; return W3_r05chem4(Q(r),[['the end water is forgotten',r+18],['the charge’s 1 is taken off as well',r-1],['the end water is taken off twice',r-18]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.f+' − 18 = '+r});
/* gap-filling: a front piece and its back partner weigh the whole ion and 1 more */
nl('5·chem4.partner',{cite:'the gap-filling technique',mk:()=>({M:pick([531,579])}),
  say:(p,x,nm)=>'an ion of '+p.M+' daltons breaks into a front piece and a back piece of '+nm+' daltons; partners hold every unit once, the end water and two charge-carrying hydrogens, so together they weigh the whole ion and 1 more: give the front partner’s mass',
  f:(x,p)=>{ const n=wh(x); return n&&n>=19&&n<p.M?Q(p.M+1-n):null; },
  w:(x,p)=>{ const n=wh(x), r=p.M+1-n; return W3_r05chem4(Q(r),[['the extra 1 is forgotten',r-1],['the end water is taken off again',r-18],['the 1 is taken away, not added',r-2]]); },
  ln:(x,p,r)=>p.M+' + 1 − '+qs(x)+' = '+r});
/* overlap: the pieces of one cut, jumbled, can stand in n! orders */
nl('5·chem4.orders',{cite:'the overlap technique',mk:()=>({}),
  say:(p,x,nm)=>'one cut breaks a chain into '+nm+' pieces and jumbles them; give how many orders they could stand in before a second cut’s overlap pieces rule them out',
  f:x=>{ const n=wh(x); if(!(n>=3&&n<=7)) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<n;i++) f*=i; return W3_r05chem4(Q(f*n),[['the count of pieces is squared',n*n],['the joins between the pieces are counted',n-1],['the first piece is taken as fixed',f],['each piece is given two places',2*n]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=n;i>=1;i--) a.push(i); return qs(x)+'! = '+a.join(' · ')+' = '+r; }});
/* rebuild: counting from the acid carbon, a middle piece of m carbons puts the second double bond at the acid piece's length plus m */
nl('5·chem4.rebuild',{cite:'the rebuild technique',mk:()=>({m:pick([3,3,4,6])}),
  say:(p,x,nm)=>'an ozone cut leaves an acid piece of '+nm+' carbons, its cut mark on its last carbon, and a middle piece of '+p.m+' carbons with a cut mark at each end; counting from the acid carbon as 1, give the carbon at which the second double bond starts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem4(Q(n+p.m),[['the first double bond’s far carbon is given',n+1],['the bond is placed one carbon too far along',n+p.m+1],['the middle piece’s cut-mark carbons are counted once too few',n+p.m-1],['the middle piece is left out',n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.m+' = '+r});
sd('5·chem4.masses','5·chem4','masses in daltons and counts of pieces',()=>pick([pick([75,89,105,117,131,147,165,174,181]),pick([72,88,100,114,130]),pick([3,4,5,9]),pick([175,304,361,418,600,620,700])]));
