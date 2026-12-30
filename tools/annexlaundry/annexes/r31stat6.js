/* 31·stat6 How Do You Draw a Map From Likes and Dislikes? (statistics, rung 31). Techniques: win-share distance, agree-sum,
   best-worst, sort-and-group, response-gap. Numbers from the page: marks 1 to 5 turned over as 6 less the mark (4, 5, 2, 4, 3 gives 20);
   best and worst of k settle 2k − 3 pairs; shown 30, best 18, worst 3 gives 0.5; a grid of columns 1, 2, 3, 2, 1 from −2 to +2 has
   sum of squares 12, so products adding to 9 give 0.75; distances 0.50 and 0.99 add to 1.49; a gap of 850 − 700 ms over a spread of
   200 ms gives 0.75. The six-statement grid 1, 1, 2, 1, 1 and other counts are cases.
   No link: reading a share of wins as a distance needs the bell table backwards, which is not exact; grouping persons by the axes
   of their correlation grid works on whole grids, not on one number. */
//@nl
const W_r31stat6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31stat6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* agree-sum: one statement written the other way is turned over, 6 less its mark, before the score is taken */
nl('31·stat6.turn',{cite:'the agree-sum technique',mk:()=>({n:pick([4,5,6]),m:pick([1,2,4,5])}),
  say:(p,x,nm)=>'a member marks '+p.n+' statements from 1, strongly disagree, to 5, strongly agree, and the marks as they stand add to '+nm+'; one statement, written the other way round, is marked '+p.m+'; give the member’s score once that mark is turned over to 6 less the mark',
  f:(x,p)=>{ const s=wh(x); return s&&s>=p.m+(p.n-1)&&s<=p.m+5*(p.n-1)?G_r31stat6(Q(s+6-2*p.m)):null; },
  w:(x,p)=>{ const s=wh(x); return s?W_r31stat6(Q(s+6-2*p.m),[['the mark is not turned over',Q(s)],['the turned mark is added and the old one left in',Q(s+6-p.m)],['the statement written the other way is dropped',Q(s-p.m)],['the mark is turned over as 5 less the mark',Q(s+5-2*p.m)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.m+' + (6 − '+p.m+') = '+r});
/* best-worst: the best and the worst of a set of k settle 2k − 3 of its pairs */
nl('31·stat6.pairs',{cite:'the best-worst technique',mk:()=>({}),
  say:(p,x,nm)=>'a best-and-worst question shows a set of '+nm+' items and asks only for the best and the worst; give how many of the set’s pairs one answer settles',
  f:x=>{ const k=wh(x); return k&&k>=4&&k<=40?Q(2*k-3):null; },
  w:x=>{ const k=wh(x); return k?W_r31stat6(Q(2*k-3),[['every pair of the set is counted',Q(k*(k-1)/2)],['only the pairs with the best item are counted',Q(k-1)],['the pair of the best with the worst is counted twice',Q(2*k-2)],['only the two items picked are counted',Q(2)]]):[]; },
  ln:(x,p,r)=>'2k − 3 = 2 · '+qs(x)+' − 3 = '+r});
/* best-worst: times best less times worst, over times shown */
nl('31·stat6.score',{cite:'the best-worst technique',mk:()=>pick([{b:18,w:3},{b:6,w:2},{b:9,w:1},{b:10,w:4},{b:5,w:1},{b:8,w:2},{b:12,w:3}]),
  say:(p,x,nm)=>'in a balanced best-and-worst layout an item is shown '+nm+' times, picked best '+p.b+' times and worst '+(p.w===1?'once':p.w+' times')+'; give its best-less-worst score',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.b+p.w&&n<=120?G_r31stat6(Q(p.b-p.w,n)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31stat6(Q(p.b-p.w,n),[['the best and worst picks are added, not subtracted',Q(p.b+p.w,n)],['only the best picks are counted',Q(p.b,n)],['the score is taken over the picks, not the times shown',Q(p.b-p.w,p.b+p.w)],['the count is not divided by the times shown',Q(p.b-p.w)]]):[]; },
  ln:(x,p,r)=>'('+p.b+' − '+p.w+') ÷ '+qs(x)+' = '+r});
/* sort-and-group: every sort of a fixed grid has the same sum of squares, so a correlation is the sum of products over it */
nl('31·stat6.sortr',{cite:'the sort-and-group technique',mk:()=>pick([{N:9,c:'1, 2, 3, 2 and 1',S:12},{N:6,c:'1, 1, 2, 1 and 1',S:10}]),
  say:(p,x,nm)=>'two persons each sort the same '+p.N+' statements into a grid of five columns marked −2, −1, 0, +1 and +2, holding '+p.c+' statements; the products of their marks add to '+nm+'; give the correlation of the two sorts',
  f:(x,p)=>{ const s=wh(x); return s&&s<=p.S?G_r31stat6(Q(s,p.S)):null; },
  w:(x,p)=>{ const s=wh(x); return s?W_r31stat6(Q(s,p.S),[['the products are divided by the number of statements',Q(s,p.N)],['both persons’ sums of squares are added below',Q(s,2*p.S)],['the products are not divided at all',Q(s)],['the column marks are added below, not squared',Q(s,6)]]):[]; },
  ln:(x,p,r)=>'r = '+qs(x)+' ÷ '+p.S+' = '+r});
/* win-share distance: along one line, distances add */
nl('31·stat6.add',{cite:'the win-share distance technique',mk:()=>({d:pick([Q(1,2),Q(1),Q(1,4),Q(3,4),Q(3,2)])}),
  say:(p,x,nm)=>'on a scale found from shares of wins, item A sits '+nm+' spreads above item B, and B sits '+qs(p.d)+' above item C; give how far A sits above C if one line holds the likings',
  f:(x,p)=>x.p>0?G_r31stat6(qa(x,p.d)):null,
  w:(x,p)=>W_r31stat6(qa(x,p.d),[['the smaller distance is taken from the larger',qa(x,qn(p.d)).p>0?qa(x,qn(p.d)):qa(p.d,qn(x))],['the two distances are averaged',qd(qa(x,p.d),Q(2))],['the two distances are multiplied',qm(x,p.d)]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.d)+' = '+r});
sd('31·stat6.counts','31·stat6','marks, set sizes and sums of products',()=>pick([pick([4,5,6,7,8]),pick([12,15,16,18,20]),pick([3,6,9,10]),pick([Q(1,2),Q(1),Q(3,4)])]));
//@st
const OK_r31stat6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const NI_r31stat6=v=>!!(v&&v.p>0&&v.q>=1&&nice(v)&&qf(v)<=999);
const V3_r31stat6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!NI_r31stat6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* response-gap: milliseconds between the blocks' average times to the gap score, over the spread of all trials */
T('31·stat6.gap','31·stat6','milliseconds','plain numbers','the response-gap technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>600) return null; const s=pk([100,150,200,250,300,400].filter(s=>{ const r=qd(q.v,Q(s)); return NI_r31stat6(r)&&r.q<=12&&qf(r)>=0.1&&qf(r)<=3&&V3_r31stat6(r,[[qd(Q(s),q.v),''],[qd(q.v,Q(100)),''],[qd(q.v,Q(2*s)),''],[qm(q.v,Q(s)),'']]).length===3; })); return s?{s}:null; },
  p=>'that is the gap between the average times of two blocks of a word-sorting task, one pairing of keys against the other, and the spread of all the trials of both blocks together is '+p.s+' milliseconds: find the gap score, the gap in units of that spread',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V3_r31stat6(qd(x,Q(p.s)),[[qd(Q(p.s),x),'the spread is divided by the gap'],[qd(x,Q(100)),'the gap is put in tenths of a second, with no spread'],[qd(x,Q(2*p.s)),'the spread is doubled for the two blocks'],[qm(x,Q(p.s)),'the gap is multiplied by the spread']]));
//@src
S('31·stat6.s_gap','31·stat6','milliseconds','a gap between two pairings of keys',()=>{ const n=pk([50,75,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' runs a word-sorting task on a laptop at '+AT()+': the slower pairing of keys averages '+n+' milliseconds longer than the quicker one.'}; });
