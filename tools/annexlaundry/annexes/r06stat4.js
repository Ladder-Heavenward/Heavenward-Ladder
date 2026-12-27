/* 6·stat4 How Lucky Would You Have to Be? (testing). Techniques: exact-count, fixed-total, disagreeing-pairs, paired-visit,
   paired-letter, runs, end-count. No amount with a unit on the page, so no stations and no sources: number links only, on the counts
   the page works with. Numbers only from the page: 2 to the 10 = 1024 ways, 10 + 1 = 11 with nine or more right, 22 either way;
   8 choose 4 = 70 sets, 16 with three right, 17 with three or more; 30 people, 12 and 8 agreeing, 10 disagreeing; 40 landlords,
   22 and 6 alike, 12 differing; rows of six heads cut by choosing k − 1 of the 5 gaps; end counts 7, 10, 13 at about 5%, 1%, 0.1%.
   Sizes in the links are made-up cases. Shares like 22/1024 are not given as answers (their bottoms are far too big for a card); the
   links give the counts of ways that the shares are made from.
   No link of its own: the paired-letter technique judges its differing places by the same coin count as the paired-visit link. */
//@nl
const W3_r06stat4=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isFinite(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const CH_r06stat4=(n,k)=>{ if(k<0||k>n) return 0; let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
/* exact-count: n guesses of right or wrong fall in 2ⁿ equally likely ways */
nl('6·stat4.ways',{cite:'the exact-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a run of '+nm+' guesses is made, each right or wrong with chance one half; give how many equally likely ways the run can fall',
  f:x=>{ const n=wh(x); return n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r06stat4(Q(Math.pow(2,n)),[['the guesses are doubled, not two taken to their power',2*n],['the number of right answers that could come out is counted, not the ways',n+1],['the power is turned round',Math.pow(n,2)],['one guess too few is counted',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' = '+r});
/* exact-count: ways at least as lopsided as all but j right, on one side or on both */
nl('6·stat4.tail',{cite:'the exact-count technique',mk:()=>({j:pick([0,1,1,2,2]),both:pick([0,1])}),
  say:(p,x,nm)=>'a run of '+nm+' guesses comes out with '+(p.j===0?'every one right':p.j===1?'all but one right':'all but two right')+'; give how many of the equally likely ways are at least as lopsided, '+(p.both?'counting both sides, as the side was not named before looking':'on the right side only, as that side was named before looking'),
  f:(x,p)=>{ const n=wh(x); if(!(n>=2*p.j+3&&n<=14)) return null; let s=0; for(let i=0;i<=p.j;i++) s+=CH_r06stat4(n,i); s*=p.both?2:1; return s<=999?Q(s):null; },
  w:(x,p)=>{ const n=wh(x); let s=0; for(let i=0;i<=p.j;i++) s+=CH_r06stat4(n,i); const r=p.both?2*s:s; return W3_r06stat4(Q(r),[['only the count seen is taken, not every count at least as lopsided',(p.both?2:1)*CH_r06stat4(n,p.j)],p.both?['one side only is counted',s]:['both sides are counted, though the side was named before looking',2*s],['the number of right guesses is given, not the ways',n-p.j],['one count too many is added in',(p.both?2:1)*(s+CH_r06stat4(n,p.j+1))]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=0;i<=p.j;i++) a.push(CH_r06stat4(n,i)); return (p.both?'2 × (':'')+a.join(' + ')+(p.both?')':'')+' = '+r; }});
/* fixed-total: n cups of each kind, n to be picked: the sets of n among 2n */
nl('6·stat4.cups',{cite:'the fixed-total technique',mk:()=>({}),
  say:(p,x,nm)=>'a tasting test makes two kinds of cup, '+nm+' of each, in a shuffled order, and the taster, told how many there are of each, picks the cups of one kind; give how many sets the taster might pick, all equally likely if the taste tells nothing',
  f:x=>{ const n=wh(x); return n>=2&&n<=6?Q(CH_r06stat4(2*n,n)):null; },
  w:x=>{ const n=wh(x); return W3_r06stat4(Q(CH_r06stat4(2*n,n)),[['every cup is picked or not freely, as if the totals were not fixed',Math.pow(2,2*n)],['the cups are multiplied by the cups picked',2*n*n],['the sets are counted with one wrong cup only',n*n],['the cups are counted, not the sets',2*n]]); },
  ln:(x,p,r)=>(2*wh(x))+' choose '+qs(x)+' = '+r});
/* fixed-total: n of each, at least n − 1 right: the one right set and the n × n sets that swap one right cup for one wrong */
nl('6·stat4.near',{cite:'the fixed-total technique',mk:()=>({}),
  say:(p,x,nm)=>'a tasting test makes two kinds of cup, '+nm+' of each, and the taster picks that many as the cups of one kind; give how many of the possible sets have all but one right or better',
  f:x=>{ const n=wh(x); return n>=3&&n<=12?Q(1+n*n):null; },
  w:x=>{ const n=wh(x); return W3_r06stat4(Q(1+n*n),[['the all-right set is left out',n*n],['only which wrong cup is counted, not which right cup it takes the place of',1+n],['the sets with one wrong are counted twice',1+2*n*n],['only the all-right set is counted',1]]); },
  ln:(x,p,r)=>'1 + '+qs(x)+' × '+qs(x)+' = '+r});
/* disagreeing-pairs: of the people asked twice, those whose two answers agree are set aside */
nl('6·stat4.pairs',{cite:'the disagreeing-pairs technique',mk:()=>({a:rint(3,15),b:rint(2,12)}),
  say:(p,x,nm)=>'a survey asks '+nm+' people the same yes-or-no question twice; '+p.a+' say yes both times and '+p.b+' say no both times: give how many pairs of answers are judged as tosses of a fair coin',
  f:(x,p)=>{ const n=wh(x); return n&&n-p.a-p.b>=3&&n<=999?Q(n-p.a-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06stat4(Q(n-p.a-p.b),[['every pair is judged, the agreeing ones too',n],['only those who said yes both times are set aside',n-p.a],['only those who said no both times are set aside',n-p.b],['the agreeing pairs are judged instead',p.a+p.b]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.a+' − '+p.b+' = '+r});
/* paired-visit: of the places visited, those that treated both testers alike are set aside */
nl('6·stat4.visit',{cite:'the paired-visit technique',mk:()=>({a:rint(10,30),b:rint(2,10)}),
  say:(p,x,nm)=>'two testers alike but for one trait visit the same places, '+nm+' of them; '+p.a+' places offer both of them and '+p.b+' offer neither: give how many places are judged by a coin count',
  f:(x,p)=>{ const n=wh(x); return n&&n-p.a-p.b>=3&&n<=999?Q(n-p.a-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06stat4(Q(n-p.a-p.b),[['every place is judged',n],['only the places that offered both are set aside',n-p.a],['only the places that offered neither are set aside',n-p.b],['the places that treated them alike are judged instead',p.a+p.b]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.a+' − '+p.b+' = '+r});
/* runs: n heads cut into k runs by choosing k − 1 of the n − 1 gaps between them */
nl('6·stat4.runs',{cite:'the runs technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a row of tosses holds '+nm+' heads; give how many ways the heads can be cut into '+p.k+' runs, choosing where the breaks go among the gaps between them',
  f:(x,p)=>{ const n=wh(x); return n>=p.k+2&&n<=12?Q(CH_r06stat4(n-1,p.k-1)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06stat4(Q(CH_r06stat4(n-1,p.k-1)),[['the heads are counted as the gaps',CH_r06stat4(n,p.k-1)],['a break is chosen for every run, not one fewer',CH_r06stat4(n-1,p.k)],['the heads are chosen as the runs',CH_r06stat4(n,p.k)],['the gaps are counted, not chosen',n-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return (n-1)+' gaps choose '+(p.k-1)+' = '+r; }});
/* end-count: an end count of 7 or more has a luck chance of about 5% or less, 10 or more about 1%, 13 or more about 0.1% */
nl('6·stat4.end',{cite:'the end-count technique',mk:()=>({}),
  say:(p,x,nm)=>'two samples of similar size, lined up together, have an end count of '+nm+'; give the percent its luck chance is about or under, by the end-count rule',
  f:x=>{ const e=wh(x); return e>=7&&e<=20?(e>=13?Q(1,10):e>=10?Q(1):Q(5)):null; },
  w:x=>{ const e=wh(x), r=e>=13?Q(1,10):e>=10?Q(1):Q(5); return W3_r06stat4(r,[['the count is read as the percent',e],['the row above is read',e>=13?Q(1):e>=10?Q(5):Q(10)],['the row below is read',e>=13?Q(1,100):e>=10?Q(1,10):Q(1)],['the luck chance is taken as the percent left over',e>=13?null:e>=10?Q(99):Q(95)]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)>=13?' is 13 or more':wh(x)>=10?' is from 10 to 12':' is from 7 to 9')+', so about '+r+'%'});
sd('6·stat4.counts','6·stat4','counts of guesses, cups, people and places',()=>pick([pick([4,5,6,8,9,10,12]),pick([3,4,5,6]),pick([30,40,50,60,100]),pick([7,8,10,11,13,14])]));
