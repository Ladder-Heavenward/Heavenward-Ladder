/* 42·chem3 Can a Molecule Be Treated as Dots and Lines? (chemistry on graphs, rung 42). Techniques: walk-string, agreed-string,
   likeness, cell-graph, ring, corner, stiffness-count, unit-count, tree-rate. Numbers from the page: a tree on V atoms has V − 1
   links, one digit pair for each ring, E − V + 1; vanillin 5 pieces, ethyl vanillin 6, shared 5: 5/6; benzaldehyde 2 shared of
   5: 2/5; graphite 2 atoms and 3 links a cell, diamond 2 and 4; graphite's 3 pairs at a corner, diamond's 6; angles 2r − 3 an atom,
   freedoms 6 − 5r̄/2, stiff at r̄ = 2.4, r̄ = 2 + 2x with germanium share x; a stiff unit's 6 freedoms against 3 ties a corner,
   halved; three forms in a loop, three trees into each, nine in D. Other sizes and counts are cases.
   No amount with a unit: number links only.
   No link: the agreed-string technique ranks atoms of one drawn graph and the ring technique adds shifts that are vectors; neither
   turns one number into another. */
//@nl
const W_r42chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42chem3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* walk-string: V heavy atoms and r pairs of matching digits mean V − 1 tree links and r more */
nl('42·chem3.links',{cite:'the walk-string technique',mk:()=>({r:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a molecule’s graph has '+nm+' heavy atoms, and its walk string holds '+(p.r===1?'one pair':p.r+' pairs')+' of matching digits; give how many links join its heavy atoms',
  f:(x,p)=>{ const V=wh(x); return V&&V>=3&&V<=60?Q(V-1+p.r):null; },
  w:(x,p)=>{ const V=wh(x); return V?W_r42chem3(Q(V-1+p.r),[['the walk’s tree is taken to have as many links as atoms',V+p.r],['the rings’ links are left out',V-1],['each digit is taken as a link of its own',V-1+2*p.r],['the rings are taken off, not added',V-1-p.r]]):[]; },
  ln:(x,p,r)=>'tree links '+qs(x)+' − 1, and '+p.r+' for the digit pairs: '+qs(x)+' − 1 + '+p.r+' = '+r});
/* likeness: shared pieces over the pieces either holds, s/(a + b − s) */
nl('42·chem3.like',{cite:'the likeness technique',mk:()=>pick([{b:6,s:5},{b:2,s:2},{b:4,s:3},{b:5,s:4},{b:3,s:2},{b:6,s:4}]),
  say:(p,x,nm)=>'one molecule’s piece list holds '+nm+' pieces and another’s holds '+p.b+', and '+p.s+' pieces are on both; give their likeness score',
  f:(x,p)=>{ const a=wh(x); return a&&a>=p.s&&a<=20?G_r42chem3(Q(p.s,a+p.b-p.s)):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r42chem3(Q(p.s,a+p.b-p.s),[['the shared pieces are counted twice in the total',Q(p.s,a+p.b)],['the shared pieces are set over the first list only',Q(p.s,a)],['the distance, one less the score, is given',Q(a+p.b-2*p.s,a+p.b-p.s)],['the shared pieces are set over the second list only',Q(p.s,p.b)]]):[]; },
  ln:(x,p,r)=>'together '+qs(x)+' + '+p.b+' − '+p.s+' = '+(wh(x)+p.b-p.s)+'; score '+p.s+' ÷ '+(wh(x)+p.b-p.s)+' = '+r});
/* cell-graph: a atoms a cell, each with d links, give a · d ÷ 2 links in the cell graph */
nl('42·chem3.cell',{cite:'the cell-graph technique',mk:()=>({d:pick([3,4])}),
  say:(p,x,nm)=>'a crystal’s cell holds '+nm+' atoms, each joined to '+p.d+' others; give how many marked links the cell graph has',
  f:(x,p)=>{ const a=wh(x); return a&&a<=60&&(a*p.d)%2===0?Q(a*p.d/2):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r42chem3(Q(a*p.d/2),[['each link is counted from both its ends',a*p.d],['one atom’s links are taken for the cell',p.d],['one link is taken for each atom',a]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.d+' ÷ 2 = '+r});
/* corner: an atom with d links has C(d, 2) pairs of links, each with an entry in its corner pattern */
nl('42·chem3.corner',{cite:'the corner technique',mk:()=>({}),
  say:(p,x,nm)=>'an atom of a crystal has '+nm+' links; give how many entries its corner pattern lists, one for each pair of its links',
  f:x=>{ const d=wh(x); return d&&d>=3&&d<=40?Q(d*(d-1)/2):null; },
  w:x=>{ const d=wh(x); return d?W_r42chem3(Q(d*(d-1)/2),[['each pair is counted in both orders',d*(d-1)],['one entry is taken for each link',d],['the links are squared',d*d]]):[]; },
  ln:(x,p,r)=>'C('+qs(x)+', 2) = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* stiffness-count: germanium share x, four links, the rest selenium, two: r̄ = 4x + 2(1 − x) */
nl('42·chem3.avg',{cite:'the stiffness-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a glass mixes germanium, with four links, and selenium, with two, germanium being a share '+nm+' of its atoms; give the average number of links per atom',
  f:x=>x&&x.p>0&&x.q>0&&x.p<x.q?G_r42chem3(qa(Q(2),qm(Q(2),x))):null,
  w:x=>W_r42chem3(qa(Q(2),qm(Q(2),x)),[['the selenium share is taken as 1, not 1 − x',qa(Q(2),qm(Q(4),x))],['the shares are swapped',qa(Q(4),qn(qm(Q(2),x)))],['the two elements are averaged as if equal in number',Q(3)],['germanium’s extra links are taken as one',qa(Q(2),x)]]),
  ln:(x,p,r)=>'r̄ = 4 · '+qs(x)+' + 2 · (1 − '+qs(x)+') = 2 + 2 · '+qs(x)+' = '+r});
/* stiffness-count: freedoms left per atom, 6 − 5r̄/2, for a floppy network, r̄ below 2.4 */
nl('42·chem3.free',{cite:'the stiffness-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a network whose atoms hold their link lengths and angles has on average '+nm+' links per atom; give the freedoms left per atom',
  f:x=>x&&x.p>=2*x.q&&5*x.p<12*x.q?G_r42chem3(qa(Q(6),qn(qm(Q(5,2),x)))):null,
  w:x=>W_r42chem3(qa(Q(6),qn(qm(Q(5,2),x))),[['the angles are left out',qa(Q(3),qn(qm(Q(1,2),x)))],['the lengths are left out',qa(Q(6),qn(qm(Q(2),x)))],['the ties per atom are given, not the freedoms left',qa(qm(Q(5,2),x),Q(-3))],['each link’s length is counted whole for each atom',qa(Q(6),qn(qm(Q(3),x)))]]),
  ln:(x,p,r)=>'6 − 5 · '+qs(x)+' ÷ 2 = '+r});
/* stiffness-count: an atom with r links fixes 2r − 3 angles */
nl('42·chem3.angles',{cite:'the stiffness-count technique',mk:()=>({}),
  say:(p,x,nm)=>'an atom in a glass has '+nm+' links, held at stiff angles; give how many things its angles fix, two numbers for each direction less three for turning the whole star',
  f:x=>{ const r=wh(x); return r&&r>=2&&r<=12?Q(2*r-3):null; },
  w:x=>{ const r=wh(x); return r?W_r42chem3(Q(2*r-3),[['the turn of the whole star is not taken off',2*r],['one angle is taken for each link',r],['the turn is taken as one number',2*r-1],['one angle is taken for each pair of links',r*(r-1)/2]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 3 = '+r});
/* unit-count: c shared corners, three ties each, halved since two units share each corner */
nl('42·chem3.ties',{cite:'the unit-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a stiff unit has '+nm+' corners, each shared with one other unit, and keeping a shared corner together is three ties; give the ties that fall to this unit',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=12?G_r42chem3(Q(3*c,2)):null; },
  w:x=>{ const c=wh(x); return c?W_r42chem3(Q(3*c,2),[['the ties are not halved',3*c],['one tie is taken for each corner',c],['the ties are halved twice',Q(3*c,4)]]):[]; },
  ln:(x,p,r)=>qs(x)+' · 3 ÷ 2 = '+r});
/* tree-rate: n forms in a loop, both ways, have n trees into each form, n · n terms in D */
nl('42·chem3.trees',{cite:'the tree-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'an enzyme passes round a loop of '+nm+' forms, every step running both ways; give how many trees there are into all its forms together, the terms of the bottom line D',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem3(Q(n*n),[['the trees into one form are given',n],['one tree each way is taken for each form',2*n],['each form is taken to have one tree from each of the other forms',n*(n-1)]]):[]; },
  ln:(x,p,r)=>'drop any one of the '+qs(x)+' steps: '+qs(x)+' trees into each form, '+qs(x)+' · '+qs(x)+' = '+r});
sd('42·chem3.counts','42·chem3','atoms, links and shares',()=>pick([pick([3,4,5,6,8,10,12]),pick([Q(1,5),Q(1,10),Q(1,4),Q(1,8)]),pick([2,3,4,6]),pick([Q(2),Q(11,5),Q(9,4),Q(7,3)])]));
