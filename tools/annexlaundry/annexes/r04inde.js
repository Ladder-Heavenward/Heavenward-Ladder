/* 4·inde How Do You Watch Two Hands at Once? (industrial engineering, rung 4: whole numbers only). Techniques: basic-motion,
   film-count, two-hand, body-rules, bench. Numbers only from the page: seventeen basic motions, eight useful and nine wasted; a washer
   is 8 motions, 5 useful and 3 wasted; the film clock ticks 2000 times a minute, 120,000 an hour; one washer 28 ticks; the search over
   five cycles 30 ticks, 6 a cycle; the old cycle 84 ticks (left hand working 28, holding 56), 1428 parts an hour with 48 ticks over;
   the mirrored bench 60 ticks for two parts, 4000 parts an hour.
   New units: film-clock ticks (the ticks of the page's fast clock, 2000 a minute; the web's 'ticks' are a computer's clock ticks of no
   stated length, so they do not mean the same), parts an hour and parts (finished pieces, one unit for any part, the part a case).
   No link: the body-rules technique (mirror image, classes of motion, smooth curves) ranks motions and gives no amount. */
//@nl
const W_r04inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<1||v>999||(r&&wh(r)===v)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* basic-motion: a cycle written as basic motions, some useful; the rest are wasted */
nl('4·inde.waste',{cite:'the basic-motion technique',mk:()=>({u:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a cycle of hand work is written as '+nm+' basic motions from the fixed list, and '+p.u+' of them are in the useful class; give how many are wasted motions, the ones a better bench aims at first',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.u&&n<=200?Q(n-p.u):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04inde(Q(n-p.u),[['the useful motions are counted instead',p.u],['a busy hand is taken as useful, so nothing is counted as wasted but the useful ones added on',n+p.u],['every motion is counted as wasted',n],['one motion too few is taken off',n-p.u+1]]); },
  ln:(x,p,r)=>'wasted = '+qs(x)+' − '+p.u+' = '+r});
/* film-count: the ticks of a motion over several filmed cycles, shared out to one cycle */
nl('4·inde.avg',{cite:'the film-count technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a motion filmed over '+p.k+' cycles takes '+nm+' ticks of the fast clock in all; give the ticks it takes in one cycle, on the average',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>0&&n%p.k===0?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04inde(Q(n/p.k),[['the cycles are multiplied in, not shared out',n*p.k],['the cycles are taken away, not shared out',n-p.k],['the whole film is taken as one cycle',n],['one cycle too many is shared out',n%(p.k+1)===0?n/(p.k+1):null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* two-hand: each column of the chart adds to the cycle by itself, so a hand's holding and waiting is the cycle less its working */
nl('4·inde.hold',{cite:'the two-hand technique',mk:()=>({w:pick([7,14,21,28,30])}),
  say:(p,x,nm)=>'a two-hand chart has a cycle of '+nm+' ticks, and in its column the left hand works for '+p.w+' of them; give the ticks the left hand spends holding or waiting',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.w&&n<=999?Q(n-p.w):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04inde(Q(n-p.w),[['the two columns are added, as if together they made the cycle',n+p.w],['the working ticks are given instead',p.w],['the cycle is taken as the holding time',n],['the working ticks are taken off twice',n-2*p.w]]); },
  ln:(x,p,r)=>'holding and waiting = '+qs(x)+' − '+p.w+' = '+r});
/* bench: a mirrored bench makes a part in each hand every cycle */
nl('4·inde.pair',{cite:'the bench technique',mk:()=>({}),
  say:(p,x,nm)=>'a bench laid out in mirror image runs '+nm+' cycles in a shift, both hands making a whole part each cycle; give the parts made in the shift',
  f:x=>{ const n=wh(x); return n!==null&&n>0&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r04inde(Q(2*n),[['each cycle is taken as one part, as on the old bench',n],['the cycles are shared between the hands',n%2===0?n/2:null],['two is added, not multiplied',n+2],['each hand is taken to make two parts',4*n]]); },
  ln:(x,p,r)=>qs(x)+' × 2 = '+r});
sd('4·inde.counts','4·inde','counts of motions, ticks and cycles',()=>pick([8,9,16,24,28,30,56,60,84,pick([10,12,20,40,50])]));
//@st
SING['film-clock ticks']='film-clock tick'; SING['parts an hour']='part an hour'; SING['parts']='part';
const V_r04inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* film-count: seconds of filmed work to ticks of the fast clock, 2000 a minute, so 100 every 3 seconds */
T('4·inde.film','4·inde','seconds','film-clock ticks','the film-count technique',
  q=>q.v.q===1&&q.v.p>=3&&q.v.p<=900&&q.v.p%3===0?{}:null,
  ()=>'that is how long a stretch of hand work runs on film, with a fast clock in view whose hand goes round in ticks, two thousand to a minute, which is 100 ticks every 3 seconds: find the number of ticks it runs',
  (p,x)=>qm(x,Q(100,3)),
  (p,x)=>V_r04inde(qm(x,Q(100,3)),[[qm(x,Q(2000)),'the seconds are taken as minutes'],[qm(x,Q(100)),'100 ticks are taken for every second, not every 3'],[qm(x,Q(10,3)),'a nought of the two thousand is dropped'],[qm(x,Q(50,3)),'the clock is taken to tick a thousand times a minute']]));
/* film-count: minutes of filmed work to ticks, 2000 a minute (the same clock read from a longer film; not walked back, the seconds link is) */
T('4·inde.filmmin','4·inde','minutes','film-clock ticks','the film-count technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=15?{}:null,
  ()=>'that is how long a film of hand work runs, with a fast clock in view whose hand goes round in ticks, two thousand to a minute: find the number of ticks it runs',
  (p,x)=>qm(x,Q(2000)),
  (p,x)=>V_r04inde(qm(x,Q(2000)),[[qm(x,Q(60)),'the ticks are taken as seconds, sixty to a minute'],[qm(x,Q(200)),'a nought of the two thousand is dropped'],[qm(x,Q(1000)),'the clock is taken to tick a thousand times a minute']]));
/* two-hand: a cycle in film-clock ticks to the parts an hour, 120,000 ticks an hour, the part of a cycle left over making nothing */
T('4·inde.rate','4·inde','film-clock ticks','parts an hour','the two-hand technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<20||q.v.p>30000) return null; const k=pk([1,1,2]); return {k}; },
  p=>'that is one cycle of hand work at a bench, timed on film against a clock that ticks two thousand times a minute, so a hundred and twenty thousand times an hour; '+(p.k===1?'each cycle makes one part, one hand holding while the other works':'the bench is laid out in mirror image, so each cycle makes two parts, one in each hand')+', and a cycle not finished when the hour ends makes nothing: find the number of parts made in an hour',
  (p,x)=>Q(Math.floor(120000/x.p)*p.k),
  (p,x)=>{ const c=Math.floor(120000/x.p), r=120000%x.p; return V_r04inde(Q(c*p.k),[[Q(p.k===1?c*2:c),p.k===1?'both hands are counted as making a part, though one only holds':'each cycle is counted as one part, though both hands make one'],[Q((c+1)*p.k),'the cycle left unfinished at the end of the hour is counted as a whole one'],[Q(Math.floor(2000/x.p)*60*p.k),'the cycles in a minute are counted, the part cycle dropped, and then taken sixty times'],[Q(Math.floor(60000/x.p)*p.k),'the hour is taken as sixty thousand ticks'],[Q((c-1)*p.k),'one cycle too few is counted']]); });
/* film-count: parts an hour to the parts of a shift, the cycle repeated being the shift */
T('4·inde.shift','4·inde','parts an hour','parts','the film-count technique',
  q=>{ if(q.v.q!==1||q.v.p<1) return null; const h=pk([7,8].filter(h=>q.v.p*h<=60000)); return h?{h}:null; },
  p=>'that is how many parts a bench makes in an hour, the same cycle repeated all day; a shift is '+p.h+' hours of that work, the time for rest left out: find the number of parts made in the shift',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V_r04inde(qm(x,Q(p.h)),[[qa(x,Q(p.h)),'the hours are added, not multiplied'],[qm(x,Q(60)),'the minutes of one hour are used instead of the hours of the shift'],[qm(x,Q(p.h-1)),'one hour of the shift is left out'],[qm(x,Q(p.h+1)),'one hour too many is counted']]));
//@src
S('4·inde.s_cycle','4·inde','film-clock ticks','a filmed cycle at a bench',()=>{ const n=pk([28,56,60,75,84,96,120,150,240]), w=pk(WHO); return {v:Q(n),story:w+' films a worker at a bench at '+AT()+', with a fast clock in view: one cycle of the work runs '+n+' ticks of the clock.'}; });
S('4·inde.s_film','4·inde','seconds','a film of hand work',()=>{ const n=pk([3,6,9,12,15,30,60]), w=pk(WHO); return {v:Q(n),story:w+' films one cycle of hand work at a bench at '+AT()+': it runs '+n+' seconds.'}; });
