/* 42·math Can You Win a Game Played on Dots and Lines? (graphs and games). Techniques: lives, fixed-length, party-game, two-trees,
   danger-sum, shrinking-branch, never-closing. No amount with a unit on the page, so no stations and no sources: number links on the
   counts the page works with. Numbers only from the page: Sprouts from n dots ends within 3n − 1 moves (three dots: 8); Brussels
   sprouts from n crosses lasts 5n − 2; Sim on six dots has 15 links, the first player inking 8; two spanning trees of n − 1 links
   each; 12 lines of 5 on a five by five board give danger 12 · 2⁻⁵ = 3/8; the runner's stages last 1/i of the first.
   No link: the shrinking-branch technique only bounds the rounds by the dots, which hands the count back unchanged. */
//@nl
const W_r42math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math(r,c).length===3?r:null;
/* lives: n dots, three lives each; each move loses one life and the last new dot keeps one */
const C_r42mathlv=n=>[['the life the last new dot keeps is forgotten',3*n],['the new dot’s life is forgotten, so each move spends two',Q(3*n,2)],['one move is allowed for each dot',n],['each dot is taken to give three moves and one more',3*n+1]];
nl('42·math.lives',{cite:'the lives technique',mk:()=>({}),
  say:(p,x,nm)=>'a game of Sprouts starts from '+nm+' dots, each with three lives, and every move spends two lives and brings a new dot with one; give the most moves the game can last',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=300?Z_r42math(Q(3*n-1),C_r42mathlv(n)):null; },
  w:x=>W_r42math(Q(3*wh(x)-1),C_r42mathlv(wh(x))),
  ln:(x,p,r)=>'moves ≤ 3n − 1 = 3 · '+qs(x)+' − 1 = '+r});
/* fixed-length: Brussels sprouts from n crosses, V = n + m, E = 2m, F = 4n, so m = 5n − 2 */
const C_r42mathfx=n=>[['a sign is slipped in the flat count',5*n+2],['the free arms are taken as the moves',4*n],['the 2 of the flat count is left out',5*n],['each move is taken to add one link, not two',Q(5*n-2,2)]];
nl('42·math.fixed',{cite:'the fixed-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a game of Brussels sprouts starts from '+nm+' crosses with four free arms each, and every game ends with one free arm in each face; give how many moves every game lasts, by the flat count V − E + F = 2',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=190?Z_r42math(Q(5*n-2),C_r42mathfx(n)):null; },
  w:x=>W_r42math(Q(5*wh(x)-2),C_r42mathfx(wh(x))),
  ln:(x,p,r)=>'('+qs(x)+' + m) − 2m + 4 · '+qs(x)+' = 2, so m = 5 · '+qs(x)+' − 2 = '+r});
/* party-game: Sim on n dots inks every link of the complete graph, the first player one more when the count is odd */
const C_r42mathsm=n=>{ const L=n*(n-1)/2; return [['the links are all counted, not shared',L],['the second player’s links are given',Math.floor(L/2)],['each link is counted from both its ends',n*(n-1)],['the links are taken as n²/4',Q(n*n,4)]]; };
nl('42·math.sim',{cite:'the party-game technique',mk:()=>({}),
  say:(p,x,nm)=>'a game like Sim is played on '+nm+' dots with every link between them faint, the two players inking one link a turn until every link is inked; give how many links the first player inks',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>44) return null; return Z_r42math(Q(Math.ceil(n*(n-1)/4)),C_r42mathsm(n)); },
  w:x=>W_r42math(Q(Math.ceil(wh(x)*(wh(x)-1)/4)),C_r42mathsm(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+' · '+(n-1)+' ÷ 2 = '+(n*(n-1)/2)+' links, the first player inking half rounded up = '+r; }});
/* two-trees: two spanning trees with no link in common hold 2(n − 1) links */
const C_r42mathtt=n=>[['one tree’s links are given',n-1],['a tree is taken to have one link for each dot',2*n],['every link of the complete graph is counted',n*(n-1)/2],['the two trees are taken to share a link',2*n-3]];
nl('42·math.trees',{cite:'the two-trees technique',mk:()=>({}),
  say:(p,x,nm)=>'in the game of inking and rubbing out, the inker’s plan needs two spanning trees with no link in common on a graph of '+nm+' dots; give the fewest links the graph must have for that',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=400?Z_r42math(Q(2*n-2),C_r42mathtt(n)):null; },
  w:x=>W_r42math(Q(2*wh(x)-2),C_r42mathtt(wh(x))),
  ln:(x,p,r)=>'2 · ('+qs(x)+' − 1) = '+r});
/* danger-sum: a k by k board has 2k + 2 lines of k squares, danger (2k + 2) ÷ 2ᵏ */
const C_r42mathdg=k=>{ const P=Math.pow(2,k); return [['the power is taken one too low',Q(2*k+2,P/2)],['each line’s danger is taken as one half, whatever its length',Q(k+1)],['the safe share, one less the danger, is given',Q(P-2*k-2,P)],['the long diagonals are left out',Q(2*k,P)]]; };
nl('42·math.danger',{cite:'the danger-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a maker wants a whole row, column or long diagonal of a square board '+nm+' squares on a side; give the total danger at the start, the sum over the lines of one half to the power of their length',
  f:x=>{ const k=wh(x); return [3,4,5,7].includes(k)?Z_r42math(Q(2*k+2,Math.pow(2,k)),C_r42mathdg(k)):null; },
  w:x=>W_r42math(Q(2*wh(x)+2,Math.pow(2,wh(x))),C_r42mathdg(wh(x))),
  ln:(x,p,r)=>{ const k=wh(x); return (2*k+2)+' lines × 2^(−'+k+') = '+r; }});
/* never-closing: stage i lasts 1/i of the first stage, so the first k stages take the first stage times 1 + 1/2 + … + 1/k */
const H_r42math=k=>{ let v=Q(0); for(let i=1;i<=k;i++) v=qa(v,Q(1,i)); return v; };
const C_r42mathnc=(x,k)=>[['each stage is taken to last as long as the first',qm(x,Q(k))],['the last stage alone is given',qm(x,Q(1,k))],['the first stage is left out',qm(x,qa(H_r42math(k),Q(-1)))],['the squares of the stage lengths are added',k===2?qm(x,Q(5,4)):null]];
nl('42·math.stages',{cite:'the never-closing technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a runner escapes in stages, the first lasting '+nm+' units of time and stage i lasting 1/i of the first; give the time the first '+p.k+' stages take together',
  f:(x,p)=>x&&x.p>0&&x.q>=1?Z_r42math(qm(x,H_r42math(p.k)),C_r42mathnc(x,p.k)):null,
  w:(x,p)=>W_r42math(qm(x,H_r42math(p.k)),C_r42mathnc(x,p.k)),
  ln:(x,p,r)=>{ const t=[]; for(let i=1;i<=p.k;i++) t.push(i===1?'1':'1/'+i); return qs(x)+' · ('+t.join(' + ')+') = '+r; }});
sd('42·math.counts','42·math','counts of dots, crosses, board sides and stages',()=>pick([pick([2,3,4]),pick([3,4,5,7]),pick([6,8,10,12,15])]));
