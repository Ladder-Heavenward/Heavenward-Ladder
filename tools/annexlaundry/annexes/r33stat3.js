/* 33·stat3 How Many Hits Are Just Luck When You Test Thousands? (testing, rung 33). Techniques: step-down, closed, joining,
   counted-places, map, two-axis, crowding, plate-grade.
   No amount with a real unit worth a station (the page's quantities are surprise chances, scores, counts of tests and shares), so number
   links only. Numbers from the page: the k-th bar of the walk down α/(m − k + 1) (.05/5, .05/4, .05/3); the sorted bar kα/g (2/3 of .05);
   −2 Σ ln p has 2k degrees; Σz/√k; places = range ÷ width (1000 ÷ 10 = 100); across, log₂ of the ratio (a doubling is 1), up, −log₁₀ p
   (0.001 is 3), so of 1000 tests with nothing to find about 1 reaches 3; 400 × 100/20 000 = 2 expected; Z′ = 1 − 3(s₊ + s₋)/|m₊ − m₋| (1 − 3 × 0.13/1.00 = 0.61); the gap over √(s₊² + s₋²).
   Other counts are cases. All answers in percent where a chance is asked, so they stay whole or in twelfths.
   No link: map (its bar comes from shuffles, not a sum); the Šidák bar and the crossing count need roots and powers of e that are not
   exact. */
//@nl
const W_r33stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33stat3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* step-down: the k-th smallest chance of m is set against α/(m − k + 1), here α = 5% */
nl('33·stat3.holm',{cite:'the step-down technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the surprise chances of '+nm+' tests are sorted and walked down from the smallest, keeping the chance of any false claim at 5%; give the bar, in percent, the '+['','smallest','second smallest','third smallest'][p.k]+' chance must pass',
  f:(x,p)=>{ const m=wh(x); return m&&m>=p.k+1&&m<=60?G_r33stat3(Q(5,m-p.k+1)):null; },
  w:(x,p)=>{ const m=wh(x); return W_r33stat3(Q(5,m-p.k+1),[['the divided bar is kept at every step',Q(5,m)],['the place is not counted back by one',Q(5,m-p.k)],['the sorted bar kα/m is used, which belongs to the step-up walk',Q(5*p.k,m)],['5% is used unchanged',Q(5)]]); },
  ln:(x,p,r)=>'α/(m − k + 1) = 5% ÷ ('+qs(x)+' − '+p.k+' + 1) = '+r+'%'});
/* closed: the sorted bar kα/g used as one test of a group of g claims */
nl('33·stat3.simes',{cite:'the closed technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a group of '+nm+' claims is tested as one by the sorted bar at 5%; give the bar, in percent, its '+['','smallest','second smallest','third smallest'][p.k]+' chance is set against',
  f:(x,p)=>{ const g=wh(x); return g&&g>=p.k+1&&g<=60?G_r33stat3(Q(5*p.k,g)):null; },
  w:(x,p)=>{ const g=wh(x); return W_r33stat3(Q(5*p.k,g),[['the divided bar is used for every place',Q(5,g)],['the walk-down bar is used',Q(5,g-p.k+1)],['the place is put below',Q(5,p.k*g)]]); },
  ln:(x,p,r)=>'kα/g = '+p.k+' · 5% ÷ '+qs(x)+' = '+r+'%'});
/* joining: k studies' bell scores summed are divided by √k */
nl('33·stat3.stouffer',{cite:'the joining technique',mk:()=>({k:pick([4,9,16])}),
  say:(p,x,nm)=>'the bell scores of '+p.k+' independent studies of one claim add to '+nm+'; give the joined bell score',
  f:(x,p)=>x.p>0?G_r33stat3(qd(x,Q(Math.sqrt(p.k)))):null,
  w:(x,p)=>W_r33stat3(qd(x,Q(Math.sqrt(p.k))),[['the sum is divided by the count, not its root',qd(x,Q(p.k))],['the sum is taken as it is',x],['the sum is multiplied by the root',qm(x,Q(Math.sqrt(p.k)))]]),
  ln:(x,p,r)=>'Σz/√k = '+qs(x)+' ÷ √'+p.k+' = '+r});
/* joining: −2 Σ ln p over k studies has the χ² pattern with 2k degrees */
nl('33·stat3.degrees',{cite:'the joining technique',mk:()=>({}),
  say:(p,x,nm)=>'the surprise chances of '+nm+' independent studies are joined by minus twice the sum of their logs; give the degrees of the χ² pattern it is judged against',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=40?Q(2*k):null; },
  w:x=>{ const k=wh(x); return W_r33stat3(Q(2*k),[['one degree is taken for each study',Q(k)],['one degree is taken off, as for a fitted weight',Q(2*k-1)],['the 2 is used twice',Q(4*k)]]); },
  ln:(x,p,r)=>'2k = 2 · '+qs(x)+' = '+r});
/* counted-places: a scan's separate places, the range over the bump's width */
nl('33·stat3.places',{cite:'the counted-places technique',mk:()=>({w:pick([4,5,8,10,20,25])}),
  say:(p,x,nm)=>'a scan runs across '+nm+' channels, looking for a bump about '+p.w+' channels wide; give the rough number of separate places a bump could have turned up',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.w&&n%p.w===0?G_r33stat3(Q(n/p.w)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r33stat3(Q(n/p.w),[['every channel is counted as a place',Q(n)],['the bump is taken to cover half its width',Q(2*n/p.w)],['the place where it was found is the only one counted',Q(1)]]); },
  ln:(x,p,r)=>'range ÷ width = '+qs(x)+' ÷ '+p.w+' = '+r});
/* two-axis: across, the log₂ of a ratio of activity; a gene x across has a ratio of 2ˣ */
nl('33·stat3.across',{cite:'the two-axis technique',mk:()=>({}),
  say:(p,x,nm)=>'on a two-axis plot drawn with the log₂ of each gene’s ratio of activity across, a gene sits at '+nm+' across, right of the middle; give how many times as active it is under one treatment as under the other',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r33stat3(Q(Math.pow(2,n)),[['the place is doubled, not used as a power of 2',Q(2*n)],['the place is squared',Q(n*n)],['one doubling too many is counted',Q(Math.pow(2,n+1))],['the place is read as a power of 10',n<=2?Q(Math.pow(10,n)):null]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* two-axis: up, −log₁₀ of the surprise chance; of 1000 tests with nothing to find, about 1000 × 10 to the minus h reach height h */
nl('33·stat3.up',{cite:'the two-axis technique',mk:()=>({}),
  say:(p,x,nm)=>'a plot drawn with minus the log₁₀ of each test’s surprise chance up has a level line '+nm+' high; give about how many of 1000 tests with nothing to find reach the line by luck alone',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=3?Q(1000,Math.pow(10,n)):null; },
  w:x=>{ const n=wh(x); return W_r33stat3(Q(1000,Math.pow(10,n)),[['one zero too few is taken off',Q(1000,Math.pow(10,n-1))],['one zero too many is taken off',Q(1000,Math.pow(10,n+1))],['the chance is halved, as for a test with two sides',Q(500,Math.pow(10,n))],['the height itself is taken as the chance in tenths',Q(100*n)]]); },
  ln:(x,p,r)=>'1000 × 10 to the minus '+qs(x)+' = '+r});
/* crowding: hits expected in a category by chance, hits × category ÷ whole list */
nl('33·stat3.expect',{cite:'the crowding technique',mk:()=>pick([{g:100,n:20000},{g:50,n:10000},{g:200,n:20000},{g:60,n:12000},{g:300,n:15000}]),
  say:(p,x,nm)=>'a list of '+p.n.toLocaleString('en-US')+' genes holds '+p.g+' with one label, and '+nm+' genes are hits; give how many labelled genes are expected among the hits by chance',
  f:(x,p)=>{ const h=wh(x); return h&&h>=1?G_r33stat3(qm(x,Q(p.g,p.n))):null; },
  w:(x,p)=>W_r33stat3(qm(x,Q(p.g,p.n)),[['the labelled genes are shared among the hits, not the hits among the list',qd(Q(p.g),x)],['the share is turned over',qm(x,Q(p.n,p.g))],['every labelled gene is expected among the hits',Q(p.g)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.g+'/'+p.n+' = '+r});
/* plate-grade: Z′ = 1 − 3(s₊ + s₋)/|m₊ − m₋|, the spreads in hundredths */
nl('33·stat3.zprime',{cite:'the plate-grade technique',mk:()=>({s:pick([1,2,3,4,5,10])}),
  say:(p,x,nm)=>'a plate’s two kinds of control wells average '+nm+' hundredths apart, and their spreads add to '+p.s+' hundredths; give the plate’s grade Z′',
  f:(x,p)=>{ const g=wh(x); return g&&g>3*p.s?G_r33stat3(qsub(Q(1),Q(3*p.s,g))):null; },
  w:(x,p)=>{ const g=wh(x); return W_r33stat3(qsub(Q(1),Q(3*p.s,g)),[['the 3 is left out',qsub(Q(1),Q(p.s,g))],['the share of the gap the bands cover is given, not the share left clear',Q(3*p.s,g)],['one spread a side is used for the pair, 3 taken as 3/2',qsub(Q(1),Q(3*p.s,2*g))]]); },
  ln:(x,p,r)=>'Z′ = 1 − 3 · '+p.s+'/'+qs(x)+' = '+r});
/* plate-grade: the gap over the spread of the difference, √(s₊² + s₋²), with spreads 3 and 4 hundredths: 5 hundredths */
nl('33·stat3.ssmd',{cite:'the plate-grade technique',mk:()=>pick([{a:3,b:4,c:5},{a:6,b:8,c:10},{a:5,b:12,c:13}]),
  say:(p,x,nm)=>'a plate’s two kinds of control wells average '+nm+' hundredths apart, with spreads of '+p.a+' and '+p.b+' hundredths; give the gap in spreads of the difference',
  f:(x,p)=>x.p>0?G_r33stat3(qd(x,Q(p.c))):null,
  w:(x,p)=>W_r33stat3(qd(x,Q(p.c)),[['the spreads are added, not their squares',qd(x,Q(p.a+p.b))],['the squares are added and not rooted',qd(x,Q(p.a*p.a+p.b*p.b))],['only the larger spread is used',qd(x,Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √('+p.a+'² + '+p.b+'²) = '+qs(x)+' ÷ '+p.c+' = '+r});
sd('33·stat3.tests','33·stat3','counts of tests, studies and channels',()=>pick([pick([3,4,5,6,8,10,12,20]),pick([4,8,16,32,64,128,10,100,1000,10000]),pick([50,60,100,200,400,1000])]));
