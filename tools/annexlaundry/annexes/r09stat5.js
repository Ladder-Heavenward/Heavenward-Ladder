/* 9·stat5 Which Picture Suits Which Data? (statistics, rung 9). Techniques: reshape, nested-rectangle, tile, spoke, overlap-column,
   month-panel, two-totals, ward-dot. Numbers only from the page: four animals by three months, twelve weights; a year's spending of
   24,000 drawn in squares of 400 (60 squares, housing 24, food 12 cut 9 + 3); tile widths 120/200 and 80/200, heights 0.3, 0.4, 0.3 and
   0.1, 0.3, 0.6; spokes at right angles, area half the sum of neighbours' products (8, 2, 8, 2 gives 32 or 50; 5, 5, 5, 5 gives 50);
   four groups give 2 × 2 × 2 × 2 = 16 mixes; panels of three years' sales with their mean (20, 22, 24: 22); running totals arrived
   and gone (9 and 6 leave 3 inside); a ward of 20 beds, 365 days, 1,460 patients, 5,840 bed-days: stay 4, gap 1, full share 0.8,
   73 patients a bed. Other wards (10 beds, 7,300 or 2,920 bed-days, gaps 2 and 1/2) are stated cases.
   All techniques linked. */
//@nl
const W_r09stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* reshape: a full wide table of n subjects by k measurements makes a narrow table of n × k rows */
nl('9·stat5.narrow',{cite:'the reshape technique',mk:()=>({k:pick([3,4,6,12])}),
  say:(p,x,nm)=>'a wide table has one row for each of '+nm+' subjects and '+p.k+' measurement columns, every cell filled; give the rows of the narrow table rebuilt from it, one row per reading',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09stat5(Q(n*p.k),[['the subjects and measurements are added, not multiplied',n+p.k],['the wide table’s rows are kept as they are',n],['the key columns are counted as readings too',n*(p.k+2)],['one row is given to each measurement',p.k]]); },
  ln:(x,p,r)=>'rows = subjects × measurements = '+qs(x)+' × '+p.k+' = '+r});
/* nested-rectangle: a whole of 24,000 drawn as 60 squares of 400 (or 120 of 200); a part takes its amount over a square's worth */
nl('9·stat5.squares',{cite:'the nested-rectangle technique',mk:()=>({s:pick([100,200,400])}),
  say:(p,x,nm)=>'a year’s spending of 24,000 is drawn as a rectangle of squares worth '+p.s+' each, and one part of it is '+nm+'; give how many squares that part’s piece takes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=0||n>=24000) return null; const v=Q(n,p.s); return v.q<=4?v:null; },
  w:(x,p)=>{ const n=wh(x), T=24000/p.s; return W_r09stat5(Q(n/p.s),[['the part is counted in hundreds, not in squares of '+p.s,n/100],['the squares of the whole are given, not of the part',T],['the part is taken out of the whole, so the squares left are given',T-n/p.s],['a square is taken to be worth twice '+p.s,Q(n,2*p.s)],['a square is taken to be worth half of '+p.s,Q(2*n,p.s)]]); },
  ln:(x,p,r)=>'squares = '+qs(x)+' ÷ '+p.s+' = '+r});
/* tile: a tile's area is its column's width share times its height share inside the column */
nl('9·stat5.tile',{cite:'the tile technique',mk:()=>({h:pick([Q(3,10),Q(2,5),Q(1,10),Q(3,5),Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a tile chart gives a group a column whose width is the share '+nm+' of the square, and an answer inside that group a tile '+qs(p.h)+' of the column tall; give the tile’s share of the whole square',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,p.h):null,
  w:(x,p)=>W_r09stat5(qm(x,p.h),[['the width and height shares are added',qa(x,p.h)],['the height inside the column is read as the share of the whole',p.h],['the column’s width is read as the tile’s share',x],['the height is divided by the width',qlt(p.h,x)?qd(p.h,x):null],['the width is divided by the height',qlt(x,p.h)?qd(x,p.h):null],['the height is taken of what is left beside the column',qm(qsub(Q(1),x),p.h)]]),
  ln:(x,p,r)=>'tile = width × height = '+qs(x)+' × '+qs(p.h)+' = '+r});
/* spoke: four spokes at right angles, scores a, b, a, b in that order: area ½(4ab) = 2ab; in the order a, a, b, b it is ½(a + b)² */
nl('9·stat5.spoke',{cite:'the spoke technique',mk:()=>({b:rint(1,10)}),
  say:(p,x,nm)=>'a spoke drawing has four spokes at right angles, opposite spokes carrying equal scores, one pair '+nm+' and the other pair '+p.b+', and the marks are joined; give the shape’s area, half the sum of the products of neighbouring scores',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=10&&a!==p.b?Q(2*a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r09stat5(Q(2*a*p.b),[['the half is forgotten',4*a*p.b],['one triangle is taken for the whole shape',Q(a*p.b,2)],['the spokes are taken in the order with the equal scores side by side',Q((a+p.b)*(a+p.b),2)],['the scores are added, not multiplied',2*(a+p.b)]]); },
  ln:(x,p,r)=>'½('+qs(x)+'·'+p.b+' + '+p.b+'·'+qs(x)+' + '+qs(x)+'·'+p.b+' + '+p.b+'·'+qs(x)+') = '+r});
/* overlap-column: each member is in or out of each of n groups, so there are 2ⁿ mixes, one of them in none */
nl('9·stat5.mixes',{cite:'the overlap-column technique',mk:()=>({}),
  say:(p,x,nm)=>'members of a club may sign up for any of '+nm+' groups, each member in or out of each; give how many mixes of in and out there are, counting “in none”',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r09stat5(Q(Math.pow(2,n)),[['the groups are doubled, not two taken to their number',2*n],['the number of groups is squared',n*n],['the mix “in none” is left out',Math.pow(2,n)-1],['one group too few is counted in the power',Math.pow(2,n-1)],['one group too many is counted in the power',Math.pow(2,n+1)],['each group is taken as one mix, with “in none” added',n+1]]); },
  ln:(x,p,r)=>'mixes = 2 to the power '+qs(x)+' = '+r});
/* month-panel: a month's panel holds its three years' sales, and its line sits at their mean */
nl('9·stat5.panel',{cite:'the month-panel technique',mk:()=>{ const a=pick([20,22,24,38,40,44,45,46,80,84,94]); let b; do{ b=pick([20,22,24,38,40,44,45,46,80,84,94]); }while(b===a); return {a,b}; },
  say:(p,x,nm)=>'a month’s panel holds that month’s sales in three years, '+nm+', '+p.a+' and '+p.b+'; give the height of the panel’s mean line',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=500?Q(n+p.a+p.b,3):null; },
  w:(x,p)=>{ const n=wh(x), s=[n,p.a,p.b].sort((u,v)=>u-v); return W_r09stat5(Q(n+p.a+p.b,3),[['the sales are added and not divided',n+p.a+p.b],['the middle sale is taken for the mean',s[1]],['the sum is divided by 2, not by the 3 years',Q(n+p.a+p.b,2)],['the first year is left out of the mean',Q(p.a+p.b,2)],['the largest sale is taken for the mean',s[2]],['the sum is divided by 4',Q(n+p.a+p.b,4)]]); },
  ln:(x,p,r)=>'mean = ('+qs(x)+' + '+p.a+' + '+p.b+') ÷ 3 = '+r});
/* two-totals: the up-and-down gap between the running totals is the number inside */
nl('9·stat5.inside',{cite:'the two-totals technique',mk:()=>({g:rint(2,15)}),
  say:(p,x,nm)=>'a shop’s running total of items arrived so far stands at '+nm+' on a day, and its running total gone so far at '+p.g+'; give how many items are inside on that day',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.g&&n<=999?Q(n-p.g):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09stat5(Q(n-p.g),[['the two totals are added',n+p.g],['the gone total is read as the number inside',p.g],['the arrived total is read as the number inside',n],['the day itself is counted as one more inside',n-p.g+1],['one too few is counted inside',n-p.g-1]]); },
  ln:(x,p,r)=>'inside = arrived − gone = '+qs(x)+' − '+p.g+' = '+r});
sd('9·stat5.counts','9·stat5','subjects, groups, scores and running totals',()=>pick([pick([2,3,4,5,8,10,20]),pick([3,4,5,6,7]),pick([1,2,5,8,9,10]),pick([4800,3600,6000,9600,1200]),pick([Q(3,5),Q(2,5),Q(1,2)]),pick([9,10,13,15,20,22,45,80])]));
//@st
const V_r09stat5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09stat5=a=>a.p/a.q;
/* ward-dot: patients a ward took in a year to the mean stay, bed-days used over patients */
T('9·stat5.stay','9·stat5','people','days','the ward-dot technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)) return null; const m=pk([[20,5840],[20,7300],[10,2920],[10,3650]].filter(([B,N])=>{ const v=qd(Q(N),q.v); return nice(v)&&F_r09stat5(v)>=1&&F_r09stat5(v)<=30&&F_r09stat5(q.v)<B*365; })); return m?{B:m[0],N:m[1]}:null; },
  p=>'that is how many patients a ward of '+p.B+' beds took in a year of 365 days, and between them they used '+p.N.toLocaleString('en-US')+' bed-days; the mean stay is the bed-days used over the patients: find it in days',
  (p,x)=>qd(Q(p.N),x),
  (p,x)=>V_r09stat5(qd(Q(p.N),x),[[qd(qa(Q(p.B*365),qn(Q(p.N))),x),'the empty bed-days are shared out, which gives the gap, not the stay'],[Q(p.N,365),'the bed-days are shared over the days of the year, not over the patients'],[qd(Q(p.B*365),x),'every bed-day of the year is counted as used']]));
/* ward-dot: mean stay to patients a year, beds × 365 over stay plus gap */
T('9·stat5.turn','9·stat5','days','people','the ward-dot technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r09stat5(q.v)>60) return null; const m=pk([].concat(...[10,20,30,40].map(B=>[1,2,3,Q(1,2)].map(g=>[B,typeof g==='number'?Q(g):g]))).filter(([B,g])=>{ const v=qd(Q(B*365),qa(q.v,g)); return nice(v)&&v.q===1; })); return m?{B:m[0],g:m[1]}:null; },
  p=>'that is the mean stay on a ward of '+p.B+' beds, and each bed stands empty '+qs(p.g)+' day'+(qe(p.g,Q(1))?'':'s')+' on average between one patient leaving and the next arriving; each bed takes 365 days over stay plus gap patients a year: find the patients the ward takes in a year',
  (p,x)=>qd(Q(p.B*365),qa(x,p.g)),
  (p,x)=>V_r09stat5(qd(Q(p.B*365),qa(x,p.g)),[[qd(Q(p.B*365),x),'the empty days between patients are forgotten'],[qd(Q(365),qa(x,p.g)),'the patients for one bed are given, not for the ward'],[qm(Q(p.B),qa(x,p.g)),'the beds are multiplied by stay plus gap instead of dividing the year by it']]));
/* ward-dot: mean stay to the full share, stay over stay plus gap, in percent */
T('9·stat5.full','9·stat5','days','percent','the ward-dot technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r09stat5(q.v)>60) return null; const g=pk([Q(1),Q(2),Q(1,2),Q(3)].filter(g=>nice(qd(qm(q.v,Q(100)),qa(q.v,g))))); return g?{g}:null; },
  p=>'that is the mean stay on a ward whose beds stand empty '+qs(p.g)+' day'+(qe(p.g,Q(1))?'':'s')+' on average between patients; the share of beds in use is stay over stay plus gap: find it in percent',
  (p,x)=>qd(qm(x,Q(100)),qa(x,p.g)),
  (p,x)=>V_r09stat5(qd(qm(x,Q(100)),qa(x,p.g)),[[qd(qm(p.g,Q(100)),qa(x,p.g)),'the empty share is given, not the full share'],[qd(Q(100),qa(x,p.g)),'the stay is left off the top'],[qd(qm(x,Q(100)),Q(365)),'the stay is put over the days of the year'],[qd(qm(x,Q(100)),p.g),'the stay is put over the gap'],[qd(qm(qa(x,p.g),Q(100)),x),'stay over stay plus gap is turned upside down']]));
//@src
S('9·stat5.s_ward','9·stat5','days','a ward’s mean stay',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' looks over a year’s records of a hospital ward at '+AT()+': patients stayed '+n+' days on average.'}; });
S('9·stat5.s_gap','9·stat5','days','a ward’s mean stay, from its bed-days',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' divides a ward’s bed-days used in a year by its patients at '+AT()+': the mean stay is '+n+' days.'}; });
