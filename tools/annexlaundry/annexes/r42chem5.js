/* 42·chem5 How Do You Turn a C=O Into a C=C or a Small Ring? (organic chemistry, rung 42). Techniques: metal-choice, partner,
   group-to-alkene, metal-carbene, self-leaving, one-electron. Numbers from the page: 2 R-X + 2 Na give one R-R; two kinds of R
   give three products; one magnesium gives two electrons, one to each of two carbonyls; an aldehyde gives a C≡C one carbon
   longer; rings of ten to twenty carbons closed from a chain with an ester at each end. Other sizes and amounts are cases.
   No amount with a unit: number links only.
   No link: the partner, metal-carbene and self-leaving techniques choose a shape, a reagent or a ring, not an amount. */
//@nl
const W_r42chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42chem5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* metal-choice: sodium joins each R with each R, so k kinds of R give k(k + 1)/2 products */
nl('42·chem5.wurtz',{cite:'the metal-choice technique',mk:()=>({}),
  say:(p,x,nm)=>'sodium is stirred with '+nm+' kinds of carbon-halogen molecule, and it joins them two at a time, each R meeting each R; give how many different products form',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=40?Q(k*(k+1)/2):null; },
  w:x=>{ const k=wh(x); return k?W_r42chem5(Q(k*(k+1)/2),[['R-R′ and R′-R are counted as two',k*k],['each R joined to itself is left out',k*(k-1)/2],['one product is taken for each kind',k]]):[]; },
  ln:(x,p,r)=>qs(x)+' joined to itself, and pairs of two kinds: '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* metal-choice: 2 R-X + 2 Na give R-R, so each mole of R-R takes two moles of sodium */
nl('42·chem5.sodium',{cite:'the metal-choice technique',mk:()=>({}),
  say:(p,x,nm)=>'two R-X and two sodium atoms give one R-R; give the moles of sodium needed to make '+nm+' moles of R-R',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem5(qm(x,Q(2))):null,
  w:x=>W_r42chem5(qm(x,Q(2)),[['one sodium is taken for each R-R',x],['the two is divided, not multiplied',qd(x,Q(2))],['the halides and the sodium are both counted',qm(x,Q(4))]]),
  ln:(x,p,r)=>'two sodium for each R-R: '+qs(x)+' · 2 = '+r});
/* one-electron: each carbonyl takes one electron, and each magnesium gives two */
nl('42·chem5.pinacol',{cite:'the one-electron technique',mk:()=>({}),
  say:(p,x,nm)=>'magnesium gives one electron to each of '+nm+' moles of a ketone, and each magnesium atom gives two; give the moles of magnesium used',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem5(qd(x,Q(2))):null,
  w:x=>W_r42chem5(qd(x,Q(2)),[['one magnesium is taken for each ketone',x],['each ketone is taken to need two electrons',qm(x,Q(2))],['the pair of ketones is halved again',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+' electrons, two from each magnesium: '+qs(x)+' ÷ 2 = '+r});
/* group-to-alkene: an aldehyde of n carbons becomes a C≡C one carbon longer */
nl('42·chem5.alkyne',{cite:'the group-to-alkene technique',mk:()=>({}),
  say:(p,x,nm)=>'an aldehyde with '+nm+' carbons is met with a diazo phosphonate and turned into an end C≡C; give the carbons of the alkyne',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem5(Q(n+1),[['no carbon is taken to be added',n],['two carbons are taken to be added, one for each end of the C≡C',n+2],['the aldehyde’s carbon is taken to be lost',n-1]]):[]; },
  ln:(x,p,r)=>qs(x)+' + 1 = '+r});
/* one-electron: a chain with an ester at each end and n CH₂ between them closes a ring of n + 2 carbons */
nl('42·chem5.ring',{cite:'the one-electron technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain carries an ethyl ester at each end with '+nm+' CH₂ between the two ester carbons, and molten sodium joins its ends; give the carbons of the ring',
  f:x=>{ const n=wh(x); return n&&n>=8&&n<=18?Q(n+2):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem5(Q(n+2),[['the two ester carbons are left out',n],['only one ester carbon is counted',n+1],['the ethyl groups are counted in the ring',n+6]]):[]; },
  ln:(x,p,r)=>qs(x)+' CH₂ and the 2 ester carbons: '+r});
sd('42·chem5.counts','42·chem5','kinds, moles and carbons',()=>pick([pick([2,3,4,5]),pick([Q(1,2),Q(1),Q(2),Q(3,2)]),pick([6,8,10,12,14,16])]));
