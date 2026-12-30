/* 31·comp2 How Do You Find the Few Patterns Inside a Big Table? (computing, rung 31). Techniques: topic, two-thin-tables,
   fewest-patterns, parts, few-patterns, three-way, step-grid, random-arrows, distance-map, neighbour-map.
   Numbers from the page: a member's taste p = Σ q r ÷ Σ q² over the films rated (q_A = 2, q_B = 1, ratings 4 and 2 give 2);
   a one-dimension fill ?/3 = 4/2 gives 6; free numbers r(m + n − r); the multiply step H ← H × (WᵀV)/(WᵀWH), W = 2, H = 1, V = 6
   giving 3; a reading on d₁ = (1, 1, 0, 0)/√2 rebuilds each of the two greys as their average (3 and 3); a three-way table of r
   patterns stores 3rn numbers against n³. Table sizes, film numbers and greys other than the page's are cases.
   No stations: the page's tables hold counts and ratings without units, and its one amount with units, a shedding pace in hertz,
   has 2π below it. No link: the topic technique compares words by cosines that need roots; the step-grid pace and the random-arrows
   rows need π and a log; the distance-map and neighbour-map misfits are sums over whole maps. */
//@nl
const W_r31comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31comp2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* fewest-patterns: a table of m rows, n columns reaching r dimensions is set by r(m + n − r) free numbers */
nl('31·comp2.free',{cite:'the fewest-patterns technique',mk:()=>({n:pick([4,5,6,8,10,12]),r:pick([1,2,3])}),
  say:(p,x,nm)=>'a table of '+nm+' rows and '+p.n+' columns is believed to reach '+p.r+' dimension'+(p.r===1?'':'s')+'; give how many free numbers set it, which the seen cells must outnumber',
  f:(x,p)=>{ const m=wh(x); return m&&m>=p.r&&m<=200?G_r31comp2(Q(p.r*(m+p.n-p.r))):null; },
  w:(x,p)=>{ const m=wh(x); return m?W_r31comp2(Q(p.r*(m+p.n-p.r)),[['every cell is counted',Q(m*p.n)],['the r² numbers counted twice are not taken off',Q(p.r*(m+p.n))],['the count of patterns is left out',Q(m+p.n-p.r)]]):[]; },
  ln:(x,p,r)=>'r(m + n − r) = '+p.r+'('+qs(x)+' + '+p.n+' − '+p.r+') = '+r});
/* fewest-patterns: a lost reading in a table of one dimension keeps its row's ratio */
nl('31·comp2.fill',{cite:'the fewest-patterns technique',mk:()=>pick([{a:2,b:4},{a:2,b:3},{a:3,b:4},{a:4,b:6},{a:2,b:5},{a:3,b:2}]),
  say:(p,x,nm)=>'a table reaching one dimension has a first row '+p.a+', '+p.b+' and a second row starting '+nm+', its second reading lost; give the only fill that keeps one dimension',
  f:(x,p)=>x.p>0?G_r31comp2(qd(qm(x,Q(p.b)),Q(p.a))):null,
  w:(x,p)=>W_r31comp2(qd(qm(x,Q(p.b)),Q(p.a)),[['the ratio is turned over',qd(qm(x,Q(p.a)),Q(p.b))],['the difference along the row is kept, not the ratio',qa(x,Q(p.b-p.a))],['the reading above is copied',Q(p.b)]]),
  ln:(x,p,r)=>'?/'+qs(x)+' = '+p.b+'/'+p.a+': ? = '+r});
/* two-thin-tables: a member's taste by the best line through zero, p = Σ q r ÷ Σ q² */
nl('31·comp2.taste',{cite:'the two-thin-tables technique',mk:()=>pick([{a:2,b:1,rb:2},{a:2,b:1,rb:3},{a:1,b:1,rb:2},{a:1,b:2,rb:4},{a:2,b:2,rb:2},{a:3,b:1,rb:1}]),
  say:(p,x,nm)=>'film numbers are held still, film A’s at '+p.a+' and film B’s at '+p.b+', and a member rated film A '+nm+' and film B '+p.rb+'; give the member’s taste number, fitted by the best line through zero',
  f:(x,p)=>x.p>0?G_r31comp2(qd(qa(qm(Q(p.a),x),Q(p.b*p.rb)),Q(p.a*p.a+p.b*p.b))):null,
  w:(x,p)=>W_r31comp2(qd(qa(qm(Q(p.a),x),Q(p.b*p.rb)),Q(p.a*p.a+p.b*p.b)),[['the film numbers are not squared below',qd(qa(qm(Q(p.a),x),Q(p.b*p.rb)),Q(p.a+p.b))],['only film A is used',qd(x,Q(p.a))],['the ratings are averaged and the film numbers left out',qd(qa(x,Q(p.rb)),Q(2))]]),
  ln:(x,p,r)=>'('+p.a+' · '+qs(x)+' + '+p.b+' · '+p.rb+') ÷ ('+p.a+'² + '+p.b+'²) = '+r});
/* parts: one cell of the multiply step H ← H × (WV)/(W·W·H) */
nl('31·comp2.update',{cite:'the parts technique',mk:()=>pick([{W:2,H:1},{W:2,H:2},{W:3,H:1},{W:4,H:1},{W:3,H:2},{W:2,H:3}]),
  say:(p,x,nm)=>'a split V ≈ WH of one cell has W = '+p.W+' and H = '+p.H+', and the cell reads V = '+nm+'; give H after one multiply-and-divide step, H × (WᵀV)/(WᵀWH)',
  f:(x,p)=>x.p>0?G_r31comp2(qd(qm(Q(p.H),qm(Q(p.W),x)),Q(p.W*p.W*p.H))):null,
  w:(x,p)=>W_r31comp2(qd(qm(Q(p.H),qm(Q(p.W),x)),Q(p.W*p.W*p.H)),[['the ratio is turned over',qd(Q(p.W*p.W*p.H*p.H),qm(Q(p.W),x))],['the H below is left out',qd(qm(Q(p.H),x),Q(p.W))],['V is multiplied by W, not divided',qm(x,Q(p.W))],['a plain downhill step of size 1 is taken',qa(Q(p.H),qsub(qm(Q(p.W),x),Q(p.W*p.W*p.H)))]]),
  ln:(x,p,r)=>p.H+' × ('+p.W+' · '+qs(x)+')/('+p.W+' · '+p.W+' · '+p.H+') = '+r});
/* few-patterns: rebuilding two greys from their reading on (1, 1)/√2 gives each their average */
nl('31·comp2.rebuild',{cite:'the few-patterns technique',mk:()=>({g:pick([1,2,3,4,5,6,8])}),
  say:(p,x,nm)=>'two greys of a small square read '+nm+' and '+p.g+', and the only pattern kept for them is (1, 1)/√2; give each grey as rebuilt from its reading on that pattern',
  f:(x,p)=>x.p>0&&!qe(x,Q(p.g))?G_r31comp2(qd(qa(x,Q(p.g)),Q(2))):null,
  w:(x,p)=>W_r31comp2(qd(qa(x,Q(p.g)),Q(2)),[['the 1/√2 is used once, not twice',qa(x,Q(p.g))],['the grey is left as it was',x],['the other grey is copied',Q(p.g)]]),
  ln:(x,p,r)=>'reading ('+qs(x)+' + '+p.g+')/√2, rebuilt × 1/√2: ('+qs(x)+' + '+p.g+') ÷ 2 = '+r});
/* three-way: r patterns of three lists of n each store 3rn numbers */
nl('31·comp2.store',{cite:'the three-way technique',mk:()=>({r:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a table with three directions, '+nm+' long on each side, is written as '+(p.r===1?'a single product':'a sum of '+p.r+' products')+' of three lists; give how many numbers must be stored',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=60?G_r31comp2(Q(3*p.r*n)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31comp2(Q(3*p.r*n),[['the whole table is stored',Q(n*n*n)],['one list is stored for each pattern, not three',Q(p.r*n)],['the patterns are left out',Q(3*n)],['the three lists are multiplied, not added',Q(p.r*n*n*n)]]):[]; },
  ln:(x,p,r)=>'3rn = 3 · '+p.r+' · '+qs(x)+' = '+r});
sd('31·comp2.vals','31·comp2','table sizes, ratings and greys',()=>pick([pick([2,3,4,5,6]),pick([6,8,10,12,20]),pick([1,2,3,4])]));
