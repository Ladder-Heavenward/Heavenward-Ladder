/* 18·stat2 How Do You Sort Things Into Groups Nobody Named? (statistics, rung 18). Techniques: mixed-columns, centres, robust-centre,
   shares, joining, large-data, pair-count, fit, how-many, plant-split, signal-sort. Numbers only from the page: a number column's
   difference over its range, column scores averaged over the columns both records fill; a centre moves to its group's mean; stops at
   1, 2, 1 and 30, mean 8.5, median 1.5; shares in proportion to one over the distance squared (1 and 3: 0.9 and 0.1); bird songs of
   2, 3, 5, 9 and 10 seconds joined by nearest members, farthest members or the mean of all pairs ({2, 3} with {5}: 2, 3, 2.5);
   N, Σx, Σx² give the spread squared as Σx²/N less the mean squared; 10 pairs of five photos, agreement (2 + 4)/10; fit (b − a) over
   the larger; the random-spot share; a plant's score the mean of its meadows' scores. Other ranges, counts and sums are made-up cases.
   Units: seconds (the songs); no new unit.
   No link: signal-sort (a group holding two signals closer than a thousandth of a second holds two cells: a check, not an amount). */
//@nl
const W3_r18stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18stat2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* mixed-columns: a number column's difference over its range is that column's score */
nl('18·stat2.col',{cite:'the mixed-columns technique',mk:()=>({r:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a number column of a table of records runs over a range of '+p.r+', and two records differ in it by '+nm+'; give that column’s score for the pair, on the scale from 0 to 1',
  f:(x,p)=>x.p>0&&x.q>=1&&x.p*1<x.q*p.r?qd(x,Q(p.r)):null,
  w:(x,p)=>W3_r18stat2(qd(x,Q(p.r)),[['the raw difference is used, not scored over the range',x],['the count of values is used, not the range',qd(x,Q(p.r+1))],['the likeness is given, not the unlikeness',qsub(Q(1),qd(x,Q(p.r)))],['the difference is scored over twice the range',qd(x,Q(2*p.r))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+' = '+r});
/* mixed-columns: column scores averaged over the columns both records fill, a missing column left out */
nl('18·stat2.mix',{cite:'the mixed-columns technique',mk:()=>{ const k=pick([4,5,6,7]), m=pick([1,1,2]); return {k,m}; },
  say:(p,x,nm)=>'two records have '+p.k+' columns, '+(p.m===1?'one':'two')+' of them missing from one record; the scores of the other '+(p.k-p.m)+' columns, each from 0 to 1, add to '+nm+'; give how unlike the two records are',
  f:(x,p)=>x.p>0&&x.q>=1&&x.p<=x.q*(p.k-p.m)?qd(x,Q(p.k-p.m)):null,
  w:(x,p)=>W3_r18stat2(qd(x,Q(p.k-p.m)),[['the missing '+(p.m===1?'column is':'columns are')+' kept in the count',qd(x,Q(p.k))],['the scores are added, not averaged',x],['the missing '+(p.m===1?'column is':'columns are')+' scored as different',qd(qa(x,Q(p.m)),Q(p.k))]]),
  ln:(x,p,r)=>'mean of the '+(p.k-p.m)+' filled scores: '+qs(x)+' ÷ '+(p.k-p.m)+' = '+r});
/* centres: a centre moves to the mean of its group */
nl('18·stat2.centre',{cite:'the centres technique',mk:()=>({n:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a group of '+p.n+' points has east coordinates adding to '+nm+'; give the east coordinate its centre moves to on the next turn',
  f:(x,p)=>x.p>0&&x.q>=1?qd(x,Q(p.n)):null,
  w:(x,p)=>W3_r18stat2(qd(x,Q(p.n)),[['one point is left out of the count',qd(x,Q(p.n-1))],['the total is taken as the centre',x],['the old centre is counted as a member',qd(x,Q(p.n+1))]]),
  ln:(x,p,r)=>'mean = '+qs(x)+' ÷ '+p.n+' = '+r});
/* robust-centre: a far point drags the mean and not the median; stops at 1, 2, 1 and a far one */
nl('18·stat2.drag',{cite:'the robust-centre technique',mk:()=>({}),
  say:(p,x,nm)=>'a group’s stops sit at 1, 2 and 1 along one coordinate and a far one at '+nm+'; give how far the group’s mean sits beyond its median, 1.5',
  f:x=>x.p>2*x.q&&x.q>=1&&x.q<=3?qd(qsub(x,Q(2)),Q(4)):null,
  w:x=>W3_r18stat2(qd(qsub(x,Q(2)),Q(4)),[['the mean itself is given',qd(qa(x,Q(4)),Q(4))],['the far stop’s own distance from the median is given',qsub(x,Q(3,2))],['the median is taken as 1, the middle of the three near stops',qd(x,Q(4))]]),
  ln:(x,p,r)=>'(1 + 2 + 1 + '+qs(x)+') ÷ 4 − 3/2 = '+r});
/* shares: a point x times as far from a second centre as from a first has share x²/(x² + 1) in the first */
nl('18·stat2.share',{cite:'the shares technique',mk:()=>({}),
  say:(p,x,nm)=>'a point is '+nm+' times as far from a second centre as from a first; with shares in proportion to one over the distance squared and adding to 1, give its share in the first group',
  f:x=>{ if(!(x.p>0)||x.q<1||qe(x,Q(1))) return null; const s=qm(x,x), r=qd(s,qa(s,Q(1))); return OKN_r18stat2(r)?r:null; },
  w:x=>{ const s=qm(x,x); return W3_r18stat2(qd(s,qa(s,Q(1))),[['one over the distance is used, not squared',qd(x,qa(x,Q(1)))],['the share in the second group is given',qd(Q(1),qa(s,Q(1)))],['the shares are not made to add to 1',s]]); },
  ln:(x,p,r)=>'share in the first: (1/1²) ÷ (1/1² + 1/'+(x.q===1?qs(x):'('+qs(x)+')')+'²) = '+qs(qm(x,x))+' ÷ ('+qs(qm(x,x))+' + 1) = '+r});
/* large-data: kept sums N, Σx and Σx² give the spread squared, Σx²/N less the mean squared */
nl('18·stat2.sums',{cite:'the large-data technique',mk:()=>{ const [N,S]=pick([[3,6],[4,8],[2,4],[4,12],[3,9],[2,6],[5,10],[2,2],[3,3]]); return {N,S,m:S/N}; },
  say:(p,x,nm)=>'a group keeps only its sums: a count of '+p.N+', a sum of '+p.S+', and a sum of squares of '+nm+'; give its spread squared',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qsub(qd(x,Q(p.N)),Q(p.m*p.m)); return r.p>0?r:null; },
  w:(x,p)=>W3_r18stat2(qsub(qd(x,Q(p.N)),Q(p.m*p.m)),[['the mean is taken off without squaring it',qsub(qd(x,Q(p.N)),Q(p.m))],['the mean squared is not taken off',qd(x,Q(p.N))],['the sum, not the mean squared, is taken off',qsub(qd(x,Q(p.N)),Q(p.S))],['the sum is taken off the squares before dividing',qd(qsub(x,Q(p.S)),Q(p.N))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.N+' − '+p.m+'² = '+r});
/* pair-count: n things make n(n − 1)/2 pairs to compare */
nl('18·stat2.pairs',{cite:'the pair-count technique',mk:()=>({}),
  say:(p,x,nm)=>'two sortings of the same '+nm+' things are compared pair by pair; give how many pairs there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r18stat2(Q(n*(n-1)/2),[['each pair is counted both ways',n*(n-1)],['each thing is paired with itself too',n*(n+1)/2],['each thing is paired with every one, itself too, both ways',n*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* pair-count: the share of pairs both sortings treat alike */
nl('18·stat2.agree',{cite:'the pair-count technique',mk:()=>{ const n=pick([4,5,5,6,9]); return {n,T:n*(n-1)/2}; },
  say:(p,x,nm)=>'two sortings of '+p.n+' things treat '+nm+' of the '+p.T+' pairs alike, together in both or apart in both; give their agreement score',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>=p.T) return null; const r=Q(a,p.T); return OKN_r18stat2(r)?r:null; },
  w:(x,p)=>W3_r18stat2(Q(wh(x),p.T),[['the share treated differently is given',Q(p.T-wh(x),p.T)],['each pair is counted both ways',Q(wh(x),2*p.T)],['the things are counted, not the pairs',Q(wh(x),p.n)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' = '+r});
/* fit: (b − a) over the larger of a and b */
nl('18·stat2.fit',{cite:'the fit technique',mk:()=>({a:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a point’s mean distance to its own group is '+p.a+' and to the nearest other group '+nm+'; give its fit',
  f:(x,p)=>{ if(!(x.p>p.a*x.q)||x.q<1) return null; const r=qd(qsub(x,Q(p.a)),x); return OKN_r18stat2(r)?r:null; },
  w:(x,p)=>W3_r18stat2(qd(qsub(x,Q(p.a)),x),[['the difference is divided by the smaller distance',qd(qsub(x,Q(p.a)),Q(p.a))],['the difference is not divided',qsub(x,Q(p.a))],['the ratio of the two distances is given',qd(Q(p.a),x)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ '+qs(x)+' = '+r});
/* how-many: the random spots' share of the two sums of nearest distances */
nl('18·stat2.spots',{cite:'the how-many technique',mk:()=>({W:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'random spots are, in all, '+nm+' from their nearest data points, and as many data points are, in all, '+p.W+' from their nearest other points; give the share the spots’ sum makes of the two together',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(x,qa(x,Q(p.W))); return OKN_r18stat2(r)?r:null; },
  w:(x,p)=>W3_r18stat2(qd(x,qa(x,Q(p.W))),[['the data points’ share is given',qd(Q(p.W),qa(x,Q(p.W)))],['the two sums are divided, not shared',qd(x,Q(p.W))],['the even-spread half is given whatever the sums',Q(1,2)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.W+') = '+r});
/* plant-split: a plant's score is the mean of the scores of the meadows it grows in */
nl('18·stat2.plant',{cite:'the plant-split technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a plant grows in '+p.k+' meadows whose scores, each from 0 to 1, add to '+nm+'; give the plant’s score',
  f:(x,p)=>x.p>0&&x.q>=1&&x.p<=p.k*x.q?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r18stat2(qd(x,Q(p.k)),[['the scores are added, not averaged',x],['the sum is shared over one meadow more',qd(x,Q(p.k+1))],['the sum is halved, as if it grew in two',qd(x,Q(2))],['the mean is stretched by the meadows again',qd(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('18·stat2.counts','18·stat2','counts, sums and distances in a sorting',()=>pick([1,2,3,4,5,6,8,10,12,14,20,30,Q(1,2),Q(3,2)]));
//@st
const B_r18stat2=BigInt, PR_r18stat2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18stat2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18stat2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18stat2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18stat2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18stat2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18stat2(Math.round(v.p)), d=B_r18stat2(v.q); if(k>=0) n*=B_r18stat2(10)**B_r18stat2(k); else d*=B_r18stat2(10)**B_r18stat2(-k); if(n%d!==B_r18stat2(0)) continue; const t=n/d; if(t>=B_r18stat2(10)&&t<B_r18stat2(10000)) return true; } return false; };
const V_r18stat2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18stat2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18stat2=v=>v.p/v.q;
const qsub_r18stat2=(a,b)=>qa(a,qn(b));
/* joining: a lone song's length to its distance from a group of two shorter songs, by the chosen rule */
T('18·stat2.join','18·stat2','seconds','seconds','the joining technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18stat2(q.v)>600) return null; const m=pk([[2,1],[1,1],[2,3],[3,2],[4,1],[1,2]].filter(([a,d])=>F_r18stat2(q.v)>a+d+0.4)); if(!m) return null; const [a,d]=m, R=pk([['nearest-members',a+d],['farthest-members',a],['mean-of-all-pairs',a+d/2]]); const r=qsub_r18stat2(q.v,Q(R[1]*2,2)); return OK_r18stat2(r,'seconds')?{a,d,rule:R[0],k:Q(R[1]*2,2)}:null; },
  p=>'that is the length of a bird song standing alone as a group, and the nearest group holds two shorter songs of '+p.a+' and '+(p.a+p.d)+' seconds; under the '+p.rule+' rule for the distance between groups, find how far apart the two groups are, in seconds',
  (p,x)=>qsub_r18stat2(x,p.k),
  (p,x)=>V_r18stat2(qsub_r18stat2(x,p.k),[[qsub_r18stat2(x,Q(p.a+p.d)),'the nearest-members rule is used'],[qsub_r18stat2(x,Q(p.a)),'the farthest-members rule is used'],[qsub_r18stat2(x,Q(2*p.a+p.d,2)),'the mean of all pairs is used'],[qsub_r18stat2(x,Q(2*p.a+p.d)),'the two songs are added before taking them off']],'seconds'),{par:1});
//@src
S('18·stat2.s_song','18·stat2','seconds','a bird song timed',()=>{ const n=pk([5,6,8,9,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' times one bird song on a recording made at '+AT()+': '+n+' seconds.'}; });
