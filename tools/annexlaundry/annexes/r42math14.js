/* 42·math14 Which Puzzles Become Easy as Dots and Lines? (graphs). Techniques: cube-stacking, caterpillar, round, phone-tree,
   mirror-line, shortest-loop, state-graph, face-to-face. No amount with a unit on the page, so no stations and no sources:
   number links on the counts the page works with. Numbers only from the page: differences 1 to m along a tree of m links;
   the k players with fewest wins played k(k − 1)/2 games among themselves; 2n − 4 calls for n ≥ 4 friends, 3 for three, 1 for
   two; gcd(m, n) lines round an m by n grid, closing after 4 lcm(m, n) strokes; turn-string totals 3, 9, 25, 71, 201, 569 and
   4 × 71 = 284 for five blocks; 3 · 2ⁿ⁻¹ on hexagons; costs 0, 1, 1, 1 for joint split, copy, switch, loss.
   No link: the cube-stacking technique picks cycles in a coloured pair graph, a yes or no about one drawing, not a count;
   the state-graph technique turns a toy into a graph whose size is found only by flexing it. */
//@nl
const W_r42math14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math14=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math14(r,c).length===3?r:null;
const G_r42math14=(a,b)=>b?G_r42math14(b,a%b):a;
/* caterpillar: an evenly numbered tree of m links has the differences 1 to m once each, adding to m(m + 1)/2 */
const C_r42math14cp=m=>[['the differences are taken as 1 to m − 1',m*(m-1)/2],['each difference is taken as m',m*m],['the numbers on the dots, 0 to m, are counted',m+1],['the largest difference is given, not the sum',m]];
nl('42·math14.diffs',{cite:'the caterpillar technique',mk:()=>({}),
  say:(p,x,nm)=>'a caterpillar tree with '+nm+' links is evenly numbered, its dots carrying different numbers from 0 to the number of links; give what the differences along all its links add to',
  f:x=>{ const m=wh(x); return m!==null&&m>=3&&m<=44?Z_r42math14(Q(m*(m+1)/2),C_r42math14cp(m)):null; },
  w:x=>W_r42math14(Q(wh(x)*(wh(x)+1)/2),C_r42math14cp(wh(x))),
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* round: the k players with fewest wins played k(k − 1)/2 games among themselves, so their wins add to at least that */
const C_r42math14rd=k=>[['each game is counted for both its players',k*(k-1)],['the games are taken as k(k + 1)/2',k*(k+1)/2],['each player is taken to play every other and itself',k*k],['each player is taken to win once',k]];
nl('42·math14.fewest',{cite:'the round technique',mk:()=>({}),
  say:(p,x,nm)=>'in a round where every two players met once with no draws, take the players with the fewest wins, '+nm+' of them; give the least their wins can add to',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=44?Z_r42math14(Q(k*(k-1)/2),C_r42math14rd(k)):null; },
  w:x=>W_r42math14(Q(wh(x)*(wh(x)-1)/2),C_r42math14rd(wh(x))),
  ln:(x,p,r)=>'k(k − 1)/2 = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* phone-tree: 2n − 4 calls spread every piece of news among n ≥ 4 friends; 3 for three, 1 for two */
const P_r42math14=n=>n===2?1:n===3?3:2*n-4;
const C_r42math14pt=n=>[['one call a friend, less one, is taken as enough',n-1],['one call too many: the extra friends call in and out, plus five among the four',2*n-3],['every pair of friends is taken to call',n*(n-1)/2],['each friend is taken to call in and out',2*n]];
nl('42·math14.calls',{cite:'the phone-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'among '+nm+' friends each knows one piece of news, and on a call two friends tell each other all they know; give the fewest calls that let everyone know everything',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Z_r42math14(Q(P_r42math14(n)),C_r42math14pt(n)):null; },
  w:x=>W_r42math14(Q(P_r42math14(wh(x))),C_r42math14pt(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return n>=4?'2n − 4 = 2 · '+n+' − 4 = '+r:n===3?'for three friends, three calls: '+r:'for two friends, one call: '+r; }});
/* mirror-line: a slanted line round an m by n grid closes after 4 lcm(m, n) of the 4mn strokes, so gcd(m, n) lines */
const C_r42math14ml=(m,n)=>{ const g=G_r42math14(m,n), l=m*n/g; return [['the least common multiple is given, not the greatest common factor',l],['the strokes of one line are given',4*l],['every drawing is taken to be one line',1],['the dots are counted',m*n]]; };
nl('42·math14.lines',{cite:'the mirror-line technique',mk:()=>({n:pick([2,3,4,6,8,9,10,12])}),
  say:(p,x,nm)=>'a line is drawn at a slant round a grid of dots '+nm+' across and '+p.n+' down, bouncing off the border; give how many separate lines the drawing needs',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=2&&m<=200?Z_r42math14(Q(G_r42math14(m,p.n)),C_r42math14ml(m,p.n)):null; },
  w:(x,p)=>W_r42math14(Q(G_r42math14(wh(x),p.n)),C_r42math14ml(wh(x),p.n)),
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.n+') = '+r});
/* shortest-loop: walks of n blocks on the square grid that avoid three equal turns in a row number at most 4 × T(n − 1) */
const T_r42math14=[1,3,9,25,71,201,569];
const C_r42math14sl=n=>[['no turns are forbidden, three ways at every crossing',4*Math.pow(3,n-1)],['the first block’s four ways are left out',T_r42math14[n-1]],['the count of turn strings for n turns is used, one too many',4*T_r42math14[n]],['every block is given four ways',Math.pow(4,n)]];
nl('42·math14.walks',{cite:'the shortest-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'walks of '+nm+' blocks on a square grid of streets turn left, go straight or turn right at each crossing after the first block, and three equal turns in a row are forbidden; give the ceiling this count puts on walks that never come back to a crossing',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Z_r42math14(Q(4*T_r42math14[n-1]),C_r42math14sl(n)):null; },
  w:x=>W_r42math14(Q(4*T_r42math14[wh(x)-1]),C_r42math14sl(wh(x))),
  ln:(x,p,r)=>'4 × (turn strings of '+(wh(x)-1)+') = 4 × '+T_r42math14[wh(x)-1]+' = '+r});
/* shortest-loop: on a grid of hexagons each crossing has three streets, so at most 3 · 2ⁿ⁻¹ walks of n blocks */
const C_r42math14hx=n=>[['the square grid’s three ways are kept',3*Math.pow(3,n-1)],['the first block is given two ways like the rest',Math.pow(2,n)],['each later block is given three ways',Math.pow(3,n)],['the first block’s three ways are left out',Math.pow(2,n-1)]];
nl('42·math14.hex',{cite:'the shortest-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'on a grid of hexagons each crossing has three streets; give the most walks of '+nm+' blocks that never turn straight back',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=8?Z_r42math14(Q(3*Math.pow(2,n-1)),C_r42math14hx(n)):null; },
  w:x=>W_r42math14(Q(3*Math.pow(2,wh(x)-1)),C_r42math14hx(wh(x))),
  ln:(x,p,r)=>'3 · 2^('+qs(x)+' − 1) = '+r});
/* face-to-face: a story's cost at costs 0 a joint split, c a copy, s a switch, l a loss */
const C_r42math14ff=(L,p)=>[['the losses are left out',p.c*p.cc+p.s*p.sc],['the events are counted without their costs',p.j+p.c+p.s+L],['the joint splits are charged as copies',(p.j+p.c)*p.cc+p.s*p.sc+L*p.lc],['each loss is charged as a copy and a loss',p.c*p.cc+p.s*p.sc+L*(p.lc+p.cc)]];
nl('42·math14.cost',{cite:'the face-to-face technique',mk:()=>({j:pick([1,2,3]),c:pick([0,1,2]),s:pick([0,1]),cc:pick([1,2]),sc:pick([1,2,3]),lc:pick([1,2])}),
  say:(p,x,nm)=>'a story fitting a guest tree into its hosts’ tree has '+p.j+' joint '+(p.j===1?'split':'splits')+', '+p.c+' '+(p.c===1?'copy':'copies')+', '+p.s+' '+(p.s===1?'switch':'switches')+', and its losses number '+nm+'; at costs of 0 a joint split, '+p.cc+' a copy, '+p.sc+' a switch and '+p.lc+' a loss, give the story’s cost',
  f:(x,p)=>{ const L=wh(x); return L!==null&&L>=1&&L<=60?Z_r42math14(Q(p.c*p.cc+p.s*p.sc+L*p.lc),C_r42math14ff(L,p)):null; },
  w:(x,p)=>W_r42math14(Q(p.c*p.cc+p.s*p.sc+wh(x)*p.lc),C_r42math14ff(wh(x),p)),
  ln:(x,p,r)=>p.j+' · 0 + '+p.c+' · '+p.cc+' + '+p.s+' · '+p.sc+' + '+qs(x)+' · '+p.lc+' = '+r});
sd('42·math14.counts','42·math14','counts of links, players, friends and blocks',()=>pick([2,3,4,5,6,7,8,9,10,12,15,20]));
