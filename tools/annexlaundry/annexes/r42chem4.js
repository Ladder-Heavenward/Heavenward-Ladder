/* 42·chem4 How Does a Carbonyl Grow a New Carbon Bond? (organic chemistry, rung 42). Techniques: add-then-expel, giver-taker,
   next-door, base-choice, cut, middle-carbon, far-end, same-pattern, flip. Numbers from the page: pKa table (HCl −7, acetic 5,
   alcohol or water 16, H₂ 35, ammonia 38, methane 50; beside an aldehyde 17, ketone 20, ester 25; between two C=O 11);
   10^(20 − 16) = 10⁴, one in ten thousand; two butanals, four carbons each, give eight; an ester takes two PhMgBr; two ethyl
   acetates give ethyl acetoacetate, six carbons, losing ethanol; butyl on acetoacetic ester gives heptan-2-one, seven carbons,
   on malonic ester hexanoic acid, six. Other sizes and bases are cases. No amount with a unit: number links only.
   No link: the add-then-expel, cut, far-end, same-pattern and flip techniques choose a leaving group, a bond or a spacing,
   not an amount. */
//@nl
const W_r42chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42chem4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* base-choice: a base whose own acid's pKa b lies above the hydrogen's pKa takes it completely, with b − pKa powers of ten to spare */
nl('42·chem4.spare',{cite:'the base-choice technique',mk:()=>pick([{b:26,n:'lithium hexamethyldisilazide'},{b:35,n:'sodium hydride'},{b:36,n:'lithium diisopropylamide'},{b:37,n:'lithium tetramethylpiperidide'}]),
  say:(p,x,nm)=>'a hydrogen to be taken has a pKa of '+nm+', and the base is '+p.n+', whose own acid has a pKa of about '+p.b+'; give by how many powers of ten the hand-over runs forward',
  f:(x,p)=>{ const a=wh(x); return a&&a>=5&&a<p.b?Q(p.b-a):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r42chem4(Q(p.b-a),[['the pKas are added, not taken one from the other',p.b+a],['the base’s pKa alone is read',p.b],['the hydrogen’s pKa alone is read',a],['the gap is turned into the ratio itself, ten to its power',p.b-a<=2?Math.pow(10,p.b-a):null]]):[]; },
  ln:(x,p,r)=>p.b+' − '+qs(x)+' = '+r+' powers of ten'});
/* next-door: two aldehydes of n carbons join and lose water: 2n carbons */
nl('42·chem4.aldol',{cite:'the next-door technique',mk:()=>({}),
  say:(p,x,nm)=>'two molecules of an aldehyde with '+nm+' carbons join through a next-door giver and, warmed, lose water; give the carbons of the product',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem4(Q(2*n),[['the water lost is taken to carry a carbon away',2*n-1],['only the next-door carbon is taken to join',n+1],['the giver is taken to bring two carbons only',n+2]]):[]; },
  ln:(x,p,r)=>'two of '+qs(x)+' carbons, water losing none: 2 · '+qs(x)+' = '+r});
/* giver-taker: an ester takes a carbon-on-magnesium giver, expels OR′, and the ketone takes a second giver */
nl('42·chem4.grignard',{cite:'the giver-taker technique',mk:()=>({}),
  say:(p,x,nm)=>'an ester meets a carbon-on-magnesium giver: the giver adds, the OR′ is pushed out, and the ketone made takes a second giver; give the moles of giver used up by '+nm+' moles of ester',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem4(qm(x,Q(2))):null,
  w:x=>W_r42chem4(qm(x,Q(2)),[['the join is taken to stop at the ketone',x],['the OR′ is taken to need a giver of its own',qm(x,Q(3))],['two esters are taken to share one giver',qd(x,Q(2))]]),
  ln:(x,p,r)=>'two givers each: '+qs(x)+' · 2 = '+r});
/* next-door: two ethyl esters of n carbons join, the second expelling ethoxide (two carbons): 2n − 2 */
nl('42·chem4.claisen',{cite:'the next-door technique',mk:()=>({}),
  say:(p,x,nm)=>'two molecules of an ethyl ester with '+nm+' carbons join, a next-door giver of one adding to the other’s C=O, which pushes out ethoxide; give the carbons of the product',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=30?Q(2*n-2):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem4(Q(2*n-2),[['the ethoxide is taken to stay',2*n],['the ethoxide is taken to carry one carbon',2*n-1],['both esters are taken to lose their ethoxide',2*n-4]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 2 for the ethoxide = '+r});
/* middle-carbon: a group of n carbons on acetoacetic ester gives a methyl ketone of n + 3, on malonic ester an acid of n + 2 */
nl('42·chem4.middle',{cite:'the middle-carbon technique',mk:()=>pick([{e:'acetoacetic ester',a:'a methyl ketone',k:3,w:[[4,'the carbon dioxide is taken to stay'],[6,'the ester’s ethyl and the carbon dioxide are kept'],[2,'the malonic ester count is used']]},{e:'malonic ester',a:'an acid',k:2,w:[[3,'the carbon dioxide is taken to stay'],[7,'both ethyls and the carbon dioxide are kept'],[1,'both acid carbons are taken to leave']]}]),
  say:(p,x,nm)=>'a group of '+nm+' carbons, from an uncrowded halide, is put on the middle carbon of '+p.e+'; the ester is opened and warmed until carbon dioxide leaves; give the carbons of '+p.a+' made',
  f:(x,p)=>{ const n=wh(x); return n&&n<=12?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r42chem4(Q(n+p.k),p.w.map(([d,why])=>[why,n+d])):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' left of '+p.e+' = '+r});
sd('42·chem4.counts','42·chem4','carbons, moles and pKa values',()=>pick([pick([11,17,20,25]),pick([2,3,4,5,6]),pick([Q(1,2),Q(1),Q(3,2),Q(2)])]));
