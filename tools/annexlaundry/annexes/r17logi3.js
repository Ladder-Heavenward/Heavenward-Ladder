/* 17·logi3 How Do You Forecast Sales That Rise and Fall With the Seasons? (logistics, rung 17). Techniques: seasonal, three-number,
   short-count, now-and-then, scaled-miss, count-check. Numbers only from the page: 300, 900, 500, 300 a quarter, average 500, indices
   0.6, 1.8, 1.0, 0.6; level 550, rise 10, (550 + 10) × 0.6 = 336; level nudged 0.2 toward sales over the index (568), rise nudged 0.1,
   index 0.3; a Saturday in July 3,600 vehicles over 1.2 × 1.5 = 2,000; size and gap of a sale nudged by 0.2 (2.8 and 3.2), rate size
   over gap; mean misses 1.8 against 3.6, scaled miss 0.5; count check √(2(M − C)²/(M + C)), 5 counts as a match. Other sales, indices,
   gaps and flows are cases. Number links only: every amount on the page is a count of things sold or vehicles passing, carried as a
   plain number. All techniques linked; the count check only where the root comes out exact (the sum twice a square). */
//@nl
const W3_r17logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* seasonal: a season's index is its sales over the year's average a season */
const IX_r17logi3=(x,p)=>{ const n=wh(x); if(!(n>0)) return null; for(const a of p.As){ const r=Q(n,a); if(r.q<=12&&r.p<=999&&2*n<=5*a&&5*n>=a&&n!==a) return a; } return null; };
const IW_r17logi3=(x,a)=>W3_r17logi3(Q(wh(x),a),[['the average is put over the season',Q(a,wh(x))],['the season is taken over the year’s total, not the average a season',Q(wh(x),4*a)],['the average is taken away, not divided',wh(x)-a],['only the rise over the average is given, as a share',Q(Math.abs(wh(x)-a),a)]]);
nl('17·logi3.index',{cite:'the seasonal technique',mk:()=>{ const a=[10,12,20,25,30,40,50,60,100,200,250,300,400,500,600]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return {As:a}; },
  say:(p,x,nm)=>'a season sold '+nm+' items in a year that averaged '+(IX_r17logi3(x,p)||p.As[0])+' a season; give that season’s index',
  f:(x,p)=>{ const a=IX_r17logi3(x,p); return a&&IW_r17logi3(x,a).length>=3?Q(wh(x),a):null; },
  w:(x,p)=>{ const a=IX_r17logi3(x,p); return a?IW_r17logi3(x,a):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ '+IX_r17logi3(x,p)+' = '+r});
/* seasonal: take the season out, sales over the index */
nl('17·logi3.out',{cite:'the seasonal technique',mk:()=>({i:pick([Q(3,5),Q(9,5),Q(6,5),Q(4,5),Q(3,2),Q(1,2),Q(5,4)])}),
  say:(p,x,nm)=>'a season’s sales were '+nm+', and its index is '+qs(p.i)+'; give the sales with the season taken out',
  f:(x,p)=>qpos(x)?qd(x,p.i):null,
  w:(x,p)=>W3_r17logi3(qd(x,p.i),[['the sales are multiplied by the index, putting the season in twice',qm(x,p.i)],['the season is left in',x],['the index is taken off as a share added on',qd(x,qa(Q(1),p.i))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.i)+' = '+r});
/* three-number: the forecast is level plus rise, times the index of the season ahead */
nl('17·logi3.fcast',{cite:'the three-number technique',mk:()=>({r:pick([5,10,20,4]),i:pick([Q(3,5),Q(9,5),Q(6,5),Q(4,5),Q(3,2),Q(1,2)])}),
  say:(p,x,nm)=>'a seasonal forecast keeps a level of '+nm+' a season, a rise of '+p.r+' a season, and the index of the season ahead, '+qs(p.i)+': give the forecast for that season',
  f:(x,p)=>qpos(x)?qm(qa(x,Q(p.r)),p.i):null,
  w:(x,p)=>W3_r17logi3(qm(qa(x,Q(p.r)),p.i),[['the index is added, not multiplied',qa(x,qa(Q(p.r),p.i))],['the rise is added after the index',qa(qm(x,p.i),Q(p.r))],['the rise is left out',qm(x,p.i)],['the season is left out',qa(x,Q(p.r))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.r+') × '+qs(p.i)+' = '+r});
/* three-number: the level nudged a fifth of the way toward sales over the index */
nl('17·logi3.level',{cite:'the three-number technique',mk:()=>pick([{i:Q(3,5),L:550},{i:Q(9,5),L:550},{i:Q(1),L:500},{i:Q(6,5),L:500},{i:Q(4,5),L:600},{i:Q(3,5),L:500}]),
  say:(p,x,nm)=>'a seasonal forecast’s level stands at '+p.L+' a season; this season’s index is '+qs(p.i)+' and its sales were '+nm+'; the level is nudged one fifth of the way toward sales over the index: give the new level',
  f:(x,p)=>qpos(x)?qa(qm(Q(1,5),qd(x,p.i)),Q(4*p.L,5)):null,
  w:(x,p)=>W3_r17logi3(qa(qm(Q(1,5),qd(x,p.i)),Q(4*p.L,5)),[['the level is nudged toward raw sales, the season left in',qa(qm(Q(1,5),x),Q(4*p.L,5))],['the nudge sizes are swapped',qa(qm(Q(4,5),qd(x,p.i)),Q(p.L,5))],['the level is moved all the way to the new sales',qd(x,p.i)],['the old level is dropped',qm(Q(1,5),qd(x,p.i))]]),
  ln:(x,p,r)=>'0.2 × ('+qs(x)+' ÷ '+qs(p.i)+') + 0.8 × '+p.L+' = '+r});
/* short-count: a one-day count over the day's index times the month's */
nl('17·logi3.short',{cite:'the short-count technique',mk:()=>({d:pick([Q(6,5),Q(4,5),Q(1),Q(3,2),Q(5,4)]),m:pick([Q(3,2),Q(5,4),Q(4,5),Q(3,4),Q(6,5),Q(1,2)])}),
  say:(p,x,nm)=>'a single day’s traffic count on a road is '+nm+' vehicles; on a road of the same kind counted all year, that day of the week has index '+qs(p.d)+' and that month '+qs(p.m)+': give the year’s average day, in vehicles',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?qd(x,qm(p.d,p.m)):null; },
  w:(x,p)=>W3_r17logi3(qd(x,qm(p.d,p.m)),[['the count is multiplied by the indices',qm(x,qm(p.d,p.m))],['the month’s index is left out',qd(x,p.d)],['the indices are added, not multiplied',qd(x,qa(p.d,p.m))],['the day’s index is left out',qd(x,p.m)],['the one day is taken as the average day',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.d)+' × '+qs(p.m)+') = '+r});
/* now-and-then: the size of a sale nudged a fifth of the way toward the new sale, only in a week with a sale */
nl('17·logi3.size',{cite:'the now-and-then technique',mk:()=>({s:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a part sells now and then; its standing size of a sale is '+p.s+', and this week '+nm+' sold; the size is nudged one fifth of the way toward the new sale: give the new size',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40&&n!==p.s?qa(Q(p.s),qm(Q(1,5),qsub(x,Q(p.s)))):null; },
  w:(x,p)=>W3_r17logi3(qa(Q(p.s),qm(Q(1,5),qsub(x,Q(p.s)))),[['the size jumps to the last sale',x],['the sale is ignored',p.s],['the nudge is taken as halfway',qd(qa(x,Q(p.s)),Q(2))],['the new sale is added in at a fifth, the old size not scaled down',qa(Q(p.s),qm(Q(1,5),x))]]),
  ln:(x,p,r)=>p.s+' + 0.2 × ('+qs(x)+' − '+p.s+') = '+r});
/* now-and-then: the rate a week is the size of a sale over the gap between sales */
nl('17·logi3.rate',{cite:'the now-and-then technique',mk:()=>({g:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a part that sells now and then sells '+nm+' at a time, a sale coming about every '+p.g+' weeks: give the forecast rate a week',
  f:(x,p)=>qpos(x)?qd(x,Q(p.g)):null,
  w:(x,p)=>W3_r17logi3(qd(x,Q(p.g)),[['the size is multiplied by the gap',qm(x,Q(p.g))],['the size of a sale is taken as the weekly rate',x],['the gap is put over the size',qd(Q(p.g),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.g+' = '+r});
/* scaled-miss: a method's mean miss over the do-nothing forecast's */
nl('17·logi3.scaled',{cite:'the scaled-miss technique',mk:()=>({m:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a forecast’s mean size of miss is '+nm+' on a past where “same as last time” misses by '+p.m+' on average: give the scaled miss',
  f:(x,p)=>qpos(x)?qd(x,Q(p.m)):null,
  w:(x,p)=>W3_r17logi3(qd(x,Q(p.m)),[['the ratio is turned over',qd(Q(p.m),x)],['the misses are taken away, not divided',qlt(Q(p.m),x)?qsub(x,Q(p.m)):qsub(Q(p.m),x)],['the method’s misses are taken over both together',qd(x,qa(x,Q(p.m)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+r});
/* count-check: √(2(M − C)²/(M + C)); with the sum twice m², the check is the difference over m */
nl('17·logi3.check',{cite:'the count-check technique',mk:()=>({m:pick([5,6,10,15,20])}),
  say:(p,x,nm)=>'a traffic model and a count on one road differ by '+nm+' vehicles an hour, and the two add to '+(2*p.m*p.m)+'; the count check is the square root of twice the difference squared over the sum: give the check',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n%2===0&&n<2*p.m*p.m?Q(n,p.m):null; },
  w:(x,p)=>{ const n=wh(x), s=2*p.m*p.m; return W3_r17logi3(Q(n,p.m),[['the raw difference is given',x],['the square root is forgotten',Q(2*n*n,s)],['the difference is given as a percent of the count',Q(200*n,s-n)],['the 2 is put under the sum',Q(n,2*p.m)]]); },
  ln:(x,p,r)=>'√(2 × '+qs(x)+'² ÷ '+(2*p.m*p.m)+') = '+qs(x)+' ÷ '+p.m+' = '+r});
sd('17·logi3.counts','17·logi3','sales, counts and misses',()=>pick([pick([300,330,360,500,540,600,900]),pick([2,3,4,6,8,10,12]),pick([10,20,30,40,60,100])]));
