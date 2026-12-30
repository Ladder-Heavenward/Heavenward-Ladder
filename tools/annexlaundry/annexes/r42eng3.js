/* 42·eng3 How Can Fewer Channels Serve Everyone? (engineering, rung 42). Techniques: reuse, covering, colour-count, climbing.
   No amount with a unit on the page (districts, channels, lines, jacks, offices and links are counts), so no stations: number links.
   Numbers from the page: five districts on a valley path take 2 channels, not 5; 400 lines on 6 sections, 4 groups, 6 pairs, each group
   on 3 sections, 1,200 jacks, not 2,400; 10 offices, 45 links each to each, 10 through a hub; a ring of 5 needs 3, a centre one more;
   a dot with at most d links needs at most d + 1 colours. Other sizes are cases.
   No link: the climbing technique traces the move up the ladder and counts nothing. */
//@nl
const W_r42eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* reuse: districts on a path are two-sided, so two channels serve them all: n − 2 channels saved */
nl('42·eng3.saved',{cite:'the reuse technique',mk:()=>({}),
  say:(p,x,nm)=>'along a valley lie '+nm+' radio districts in a string, each touching only its neighbours; give how many channels are saved by reusing channels where districts never touch, against one channel a district',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-2):null; },
  w:x=>{ const n=wh(x); return n?W_r42eng3(Q(n-2),[['the channels needed are given, not the channels saved',2],['every other district is taken to need its own channel',Math.floor(n/2)],['one channel is taken to serve them all',n-1]]):[]; },
  ln:(x,p,r)=>'the path is two-sided, 2 channels: '+qs(x)+' − 2 = '+r});
/* colour-count: a ring of n needs 2 if n is even and 3 if odd; a centre touching all adds one */
nl('42·eng3.ring',{cite:'the colour-count technique',mk:()=>({c:pick([0,1])}),
  say:(p,x,nm)=>'a ring of '+nm+' districts has each touching its two neighbours'+(p.c?', and a centre district touches them all':'')+'; give the fewest channels so that no two touching districts share one',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=999?Q((n%2?3:2)+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r42eng3(Q((n%2?3:2)+p.c),[['a ring is taken always to need two',2+p.c],['the ring is taken always to need three',3+p.c],[p.c?'the centre is forgotten':'one channel a district is taken',p.c?(n%2?3:2):n],['one channel a district is taken',n+p.c]]):[]; },
  ln:(x,p,r)=>'a ring of '+qs(x)+' is '+(wh(x)%2?'an odd cycle, 3':'two-sided, 2')+(p.c?', and the centre one more':'')+': '+r});
/* colour-count: coloured one at a time with the first free colour, a dot with at most d links needs at most d + 1 */
nl('42·eng3.bound',{cite:'the colour-count technique',mk:()=>({}),
  say:(p,x,nm)=>'in a clash graph no user clashes with more than '+nm+' others; colouring one user at a time with the first channel its coloured neighbours do not use, give the most channels it can need',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=900?Q(d+1):null; },
  w:x=>{ const d=wh(x); return d?W_r42eng3(Q(d+1),[['the user itself is forgotten',d],['a channel for each end of each link is counted',2*d],['the flat bound of five is used though the graph need not be flat',d+1===5?null:5]]):[]; },
  ln:(x,p,r)=>qs(x)+' neighbours use at most '+qs(x)+' channels, one more is free: '+r});
/* covering: g groups, a section for each pair of groups: g(g − 1)/2 sections */
nl('42·eng3.pairs',{cite:'the covering technique',mk:()=>({}),
  say:(p,x,nm)=>'an exchange splits its lines into '+nm+' groups and gives each operator section exactly one pair of groups, so every pair of groups shares a section; give the sections',
  f:x=>{ const g=wh(x); return g&&g>=3&&g<=40?Q(g*(g-1)/2):null; },
  w:x=>{ const g=wh(x); return g?W_r42eng3(Q(g*(g-1)/2),[['each pair is counted from both ends',g*(g-1)],['each group is paired with itself too',g*g],['one section a group is taken',g]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* covering: L lines in g groups, each line on the g − 1 sections of its group: L(g − 1) jacks */
nl('42·eng3.jacks',{cite:'the covering technique',mk:()=>({g:pick([3,4,5])}),
  say:(p,x,nm)=>'an exchange has '+nm+' lines in '+p.g+' equal groups, and a section for each pair of groups carries a jack for every line of its two groups; give the jacks',
  f:(x,p)=>{ const L=wh(x); return L&&L>=p.g&&L%p.g===0&&L*(p.g-1)<=999?Q(L*(p.g-1)):null; },
  w:(x,p)=>{ const L=wh(x); return L?W_r42eng3(Q(L*(p.g-1)),[['every section carries every line',L*p.g*(p.g-1)/2],['each line is put on one section for each group',L*p.g],['each section is given one group only',L*(p.g-1)/2]]):[]; },
  ln:(x,p,r)=>'each line sits on '+(p.g-1)+' sections: '+qs(x)+' · '+(p.g-1)+' = '+r});
/* covering: through a hub, n offices need n links, not n(n − 1)/2 */
nl('42·eng3.hub',{cite:'the covering technique',mk:()=>({}),
  say:(p,x,nm)=>'through a hub, one link each, '+nm+' offices are joined instead of by a link between every pair; give how many fewer links that takes',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=40?Q(n*(n-3)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r42eng3(Q(n*(n-3)/2),[['the pairs are counted from both ends',n*(n-1)-n],['the hub’s own links are not taken off',n*(n-1)/2],['the hub is counted as an office too',(n+1)*(n-2)/2]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 − '+qs(x)+' = '+r});
sd('42·eng3.counts','42·eng3','districts, groups, lines and offices',()=>pick([pick([4,5,6,7,9]),pick([3,4,5,6]),pick([60,120,200,240]),pick([8,10,12])]));
