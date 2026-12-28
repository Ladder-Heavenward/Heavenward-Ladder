/* 18·comp How Do You Number the Cells of a Map? (computing). Techniques: count-from-two-lines, restart, slanted-axes, three-number,
   cell-by-cell, neighbourhood-and-zone. No amount with a unit a station could carry (the miles are township counts times six, and no
   unit of the web means miles), so number links only. Numbers from the page: townships six miles on a side counted from a baseline;
   36 sections numbered back and forth from the north-east; a correction line every 24 miles, every fourth row of townships; three
   numbers that add to 0, moves the largest difference; neighbour heights 1 to 6 round a cell of height 3.
   No link: slanted axes place a centre at a multiple of √3/2; cell-by-cell layers combine yes and no answers, not counts. */
//@nl
const W_r18comp=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* count-from-two-lines: a township's south edge, six miles a row */
nl('18·comp.south',{cite:'the count-from-two-lines technique',mk:()=>({}),
  say:(p,x,nm)=>'a township of six-mile squares is numbered '+nm+' North, counting rows from the baseline; give how many miles north of the baseline its south edge lies',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=100?Q(6*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r18comp(Q(6*(n-1)),[['its north edge is given',6*n],['the rows are counted, not the miles',n-1],['sections are taken as miles, six times too many',36*(n-1)]]); },
  ln:(x,p,r)=>'6 × ('+qs(x)+' − 1) = '+r});
/* count-from-two-lines: a section's row from the north, six to a row */
nl('18·comp.row',{cite:'the count-from-two-lines technique',mk:()=>({}),
  say:(p,x,nm)=>'a township’s 36 sections are numbered six to a row, back and forth from the north-east corner; give the row, counted from the north, of section '+nm,
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=36?Q(Math.ceil(n/6)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/6); return W_r18comp(Q(r),[['the number is divided by six and rounded down',Math.floor(n/6)],['the rows are counted from the south',7-r],['the place in the row is given',n-6*(r-1)],['the number is divided by six and rounded down, then one added',Math.floor(n/6)+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 6, rounded up = row '+r});
/* count-from-two-lines: a section's column from the west; odd rows run east to west */
nl('18·comp.col',{cite:'the count-from-two-lines technique',mk:()=>({}),
  say:(p,x,nm)=>'a township’s 36 sections are numbered six to a row like a plough, the first row from east to west, the next from west to east, and so on; give the column, counted from the west, of section '+nm,
  f:x=>{ const n=wh(x); if(!n||n<1||n>36) return null; const r=Math.ceil(n/6), k=n-6*(r-1); return Q(r%2?7-k:k); },
  w:x=>{ const n=wh(x), r=Math.ceil(n/6), k=n-6*(r-1), c=r%2?7-k:k; return W_r18comp(Q(c),[['every row is read the same way',r%2?k:7-k],['the column is counted from the east',7-c],['the row is given, not the column',r]]); },
  ln:(x,p,r)=>{ const n=wh(x), R=Math.ceil(n/6); return 'row '+R+(R%2?', numbered east to west: 7 − ':', numbered west to east: ')+(n-6*(R-1))+' = '+r; }});
/* restart: correction lines every 24 miles, every fourth row of townships */
nl('18·comp.restart',{cite:'the restart technique',mk:()=>({}),
  say:(p,x,nm)=>'correction lines run every 24 miles north of the baseline, and a township numbered '+nm+' North starts 6 miles for each row below it; give how many correction lines lie between the baseline and its south edge, counting one on that edge',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=200?Q(Math.floor((n-1)/4)):null; },
  w:x=>{ const n=wh(x), r=Math.floor((n-1)/4); return W_r18comp(Q(r),[['the township’s own row is counted as below it',Math.floor(n/4)],['the count is rounded up',Math.ceil((n-1)/4)],['a line is taken every six miles',n-1],['a line is taken every 24 rows, not every 24 miles',Math.floor((n-1)/24)]]); },
  ln:(x,p,r)=>'6 × ('+qs(x)+' − 1) ÷ 24, rounded down = '+r});
/* three-number: moves between hexagons, the largest of the three differences */
nl('18·comp.hex',{cite:'the three-number technique',mk:()=>({a:pick([1,2,3,4,5]),s:pick([1,-1])}),
  say:(p,x,nm)=>'two hexagons’ three-number names differ by '+nm+' in the first number and by '+(p.s>0?'':'−')+p.a+' in the second; give the moves between them',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>300) return null; const t=-n-p.s*p.a; return Q(Math.max(n,p.a,Math.abs(t))); },
  w:(x,p)=>{ const n=wh(x), t=-n-p.s*p.a, r=Math.max(n,p.a,Math.abs(t)); return W_r18comp(Q(r),[['the sizes are added but not halved',n+p.a+Math.abs(t)],['the third number is forgotten',Math.max(n,p.a)],['the first two are added, as on squares',n+p.a],['only the first number is read',n]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=-n-p.s*p.a; return 'third difference '+(t<0?'−':'')+Math.abs(t)+': largest of '+n+', '+p.a+', '+Math.abs(t)+' = '+r; }});
/* neighbourhood-and-zone: a cell's largest height difference to its neighbours */
nl('18·comp.steep',{cite:'the neighbourhood-and-zone technique',mk:()=>{ const c=pick([[1,6],[2,8],[1,5],[3,9],[2,7]]); return {lo:c[0],hi:c[1]}; },
  say:(p,x,nm)=>'a map cell has height '+nm+' m and its eight neighbours run from '+p.lo+' m to '+p.hi+' m; give its largest height difference to a neighbour, in m',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(p.lo))||qlt(Q(p.hi),x)) return null; const a=qsub(x,Q(p.lo)), b=qsub(Q(p.hi),x), r=qlt(a,b)?b:a; return qpos(r)?r:null; },
  w:(x,p)=>{ const a=qsub(x,Q(p.lo)), b=qsub(Q(p.hi),x); return W_r18comp(qlt(a,b)?b:a,[['the neighbours are compared with each other, not with the cell',Q(p.hi-p.lo)],['the smaller difference is given',qlt(a,b)?a:b],['the cell’s own height is read, cell by cell',x]]); },
  ln:(x,p,r)=>'larger of '+qs(x)+' − '+p.lo+' and '+p.hi+' − '+qs(x)+' = '+r});
sd('18·comp.counts','18·comp','township, section and hexagon counts',()=>pick([2,3,4,5,6,7,8,9,12,14,18,23,30]));
