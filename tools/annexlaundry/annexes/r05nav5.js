/* 5·nav5 When Do the Sun and Moon Come Back Into Step? (navigation, rung 5: fractions shown as fractions). Techniques: spreading,
   carrying, average, near-step, slip, instant, arc, empty-month, arc-cut, lap, skip. Numbers only from the page: leap when
   r(7y + 1, 19) < 7, or r(11y + 14, 30) < 11; 1080 parts an hour, a month of 29 d 12 h 793 p; 30 lunar years are 10,631 days; a like
   eclipse after 18 y 11 d 8 h, a third of a turn west each time; 365 days against a cycle a quarter day longer, 365 ÷ ¼; marks spaced
   evenly round 360°; the equinox slides 1° in 72 years; a lunar day for each 12° of the Moon's lead, a station for each 13⅓°; two bodies
   line up when the difference of their shares of a turn makes a whole turn (1/S = 1/a − 1/b); 108 labels too many an hour, at 30
   labels a second; labels 00 and 01 skipped each minute but every tenth. Other periods for the lap station are made-up cases.
   No link: the average technique's drift is millionths of a day a month, too fine for these cards; the instant technique's leap
   years follow measured instants, which no rule of remainders lists; the empty-month technique's count, 235 − 12 · 19 = 7, is the
   spreading link's L, and naming a month by the Sun's entry is a reading of the sky, not a step on a number. */
//@nl
const W3_r05nav5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SP_r05nav5=(x,L,N,s)=>{ let c=0; for(let y=1;y<=x;y++) if((L*y+s)%N<L) c++; return c; };
/* spreading: the leap years among years 1 to n, year y a leap year when r(Ly + s, N) < L */
nl('5·nav5.leap',{cite:'the spreading technique',mk:()=>pick([{L:7,N:19,s:1},{L:11,N:30,s:14}]),
  say:(p,x,nm)=>'a calendar spreads '+p.L+' leap years through each '+p.N+', year y being a leap year when the remainder of '+p.L+'y + '+p.s+' by '+p.N+' is less than '+p.L+': give how many of years 1 to '+nm+' are leap years',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3||n>120) return null; const r=SP_r05nav5(n,p.L,p.N,p.s); return r?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav5(Q(SP_r05nav5(n,p.L,p.N,p.s)),[['a leap year is taken every third year',Math.floor(n/3)],['the shift is left out of the remainder',SP_r05nav5(n,p.L,p.N,0)],['the share is rounded up',Math.ceil(n*p.L/p.N)],['a year counts when its remainder is at most '+p.L+', not below it',(()=>{ let c=0; for(let y=1;y<=n;y++) if((p.L*y+p.s)%p.N<=p.L) c++; return c; })()]]); },
  ln:(x,p,r)=>'years 1 to '+qs(x)+' with r('+p.L+'y + '+p.s+', '+p.N+') < '+p.L+': '+r});
/* carrying: adding a month's 793 parts to the parts place, 1080 parts making an hour */
nl('5·nav5.parts',{cite:'the carrying technique',mk:()=>({}),
  say:(p,x,nm)=>'a table new moon falls '+nm+' parts into its hour, 1080 parts making an hour; a month of 29 days 12 hours 793 parts is added: give the parts place of the next table new moon',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>1079) return null; const r=(n+793)%1080; return r?Q(r):null; },
  w:x=>{ const n=wh(x); return W3_r05nav5(Q((n+793)%1080),[['no carry is made into the hours',n+793],['the carry is made at 1000 parts, not 1080',(n+793)%1000],['the parts are taken away, not added',Math.abs(n-793)],['the carry is made at 60, as with minutes',(n+793)%60]]); },
  ln:(x,p,r)=>qs(x)+' + 793 = '+(wh(x)+793)+(wh(x)+793>=1080?' = 1080 + '+r+', carry 1 hour':'')+': '+r});
/* near-step: each run of 18 y 11 d 8 h sees the like eclipse a third of a turn further west */
nl('5·nav5.west',{cite:'the near-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a like eclipse returns after 18 years 11 days 8 hours, and the 8 hours turn the Earth a third of a turn further, 120°; after '+nm+' such runs, give how many degrees west of the first place it is seen, taken round the circle',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>30) return null; const r=(120*n)%360; return r?Q(r):null; },
  w:x=>{ const n=wh(x); return W3_r05nav5(Q((120*n)%360),[['the degrees are not taken round the circle',120*n],['the hours left over are given, not the degrees',(8*n)%24],['the place is measured east, not west',360-(120*n)%360]]); },
  ln:(x,p,r)=>'120 · '+qs(x)+' = '+(120*wh(x))+', round the circle: '+r});
/* arc: marks spaced evenly round the Sun's circle are 360° over their count apart */
nl('5·nav5.arcs',{cite:'the arc technique',mk:()=>({}),
  say:(p,x,nm)=>'the Sun’s yearly circle, 360°, is cut into '+nm+' equal arcs by marks; give how many degrees apart the marks are',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=360?qd(Q(360),Q(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05nav5(qd(Q(360),Q(n)),[['the days of the year are divided, not the degrees',qd(Q(365),Q(n))],['the count is divided by 360',qd(Q(n),Q(360))],['the degrees are multiplied by the count',360*n],['half the circle is divided',qd(Q(180),Q(n))]]); },
  ln:(x,p,r)=>'360 ÷ '+qs(x)+' = '+r});
/* arc-cut: the lunar day is the Moon's lead on the Sun cut by 12°, quotient plus 1 */
nl('5·nav5.tithi',{cite:'the arc-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'the Moon’s lead on the Sun round the sky is '+nm+' degrees, and a lunar day lasts while the Moon pulls 12° further ahead: give the number of the lunar day',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=359?Q(Math.floor(n/12)+1):null; },
  w:x=>{ const n=wh(x); return W3_r05nav5(Q(Math.floor(n/12)+1),[['the 1 is not added to the quotient',Math.floor(n/12)],['the lead is cut by a station’s 13⅓°',Math.floor(3*n/40)+1],['the remainder is given, not the quotient',n%12+1]]); },
  ln:(x,p,r)=>qs(x)+' = 12 · '+Math.floor(wh(x)/12)+' + '+(wh(x)%12)+': '+r});
/* arc-cut: the Moon's station is its place cut by 13⅓°, quotient plus 1 */
nl('5·nav5.station',{cite:'the arc-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'the Moon’s place round the sky is '+nm+' degrees, and its stations are 27 equal arcs of 13⅓° each: give the number of its station',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=359?Q(Math.floor(3*n/40)+1):null; },
  w:x=>{ const n=wh(x); return W3_r05nav5(Q(Math.floor(3*n/40)+1),[['the 1 is not added to the quotient',Math.floor(3*n/40)],['the place is cut by a lunar day’s 12°',Math.floor(n/12)+1],['the third is dropped, so arcs of 13° are used',Math.floor(n/13)+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 13⅓ = '+qs(x)+' · 3/40, quotient '+(Math.floor(3*wh(x)/40))+': '+r});
/* skip: labels 00 and 01 skipped at the start of each minute, except minutes 00, 10, 20, ... */
nl('5·nav5.skip',{cite:'the skip technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame count skips the labels 00 and 01 at the start of each minute, except in minutes 00, 10, 20 and so on; give how many labels are skipped in a run of '+nm+' whole minutes starting at minute 00',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>500) return null; return Q(2*(n-Math.ceil(n/10))); },
  w:x=>{ const n=wh(x); return W3_r05nav5(Q(2*(n-Math.ceil(n/10))),[['every minute is taken to skip two labels',2*n],['one label a minute is taken',n-Math.ceil(n/10)],['the frames are taken as dropped and the tenth minutes skip too',2*n-Math.floor(n/10)],['minute 00 is not counted among the tenth minutes',2*(n-Math.floor(n/10))]]); },
  ln:(x,p,r)=>'2 · ('+qs(x)+' − '+Math.ceil(wh(x)/10)+') = '+r});
sd('5·nav5.counts','5·nav5','years, parts, degrees and minutes',()=>pick([pick([3,4,6,8,19,24,30,57]),pick([70,100,200,263,350,900]),pick([10,20,60,120,600])]));
//@st
const V3_r05nav5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['lunar years']='lunar year';
/* slip: a 365-day count that falls short of a cycle by a part of a day each year comes back into step after 365 over the shortfall */
T('5·nav5.slip','5·nav5','days','years','the slip technique',
  (q,c)=>qf(q.v)<=12&&nice(qd(Q(365),q.v))?{}:null,
  ()=>'that is how far a calendar of 365 days falls short, each year, of a longer cycle, as it falls a quarter day short of the star year: find after how many years of the cycle the two come back into step',
  (p,x)=>qd(Q(365),x),
  (p,x)=>V3_r05nav5(qd(Q(365),x),[[qm(Q(365),x),'the 365 is multiplied by the shortfall'],[qa(qd(Q(365),x),Q(1)),'the years of the shorter count are given, one more than the cycle’s'],[qd(Q(1),x),'the years to slip one day are given, not a whole year'],[qd(Q(360),x),'a year of 360 days is used']]));
/* arc: the equinox slides 1° against the stars in 72 years */
T('5·nav5.slide','5·nav5','years','degrees of angle','the arc technique',
  q=>qf(q.v)<=20000&&nice(qd(q.v,Q(72)))?{}:null,
  ()=>'that is a span of years, and the equinox slides backwards against the stars about 1° in 72 years: find how far it slides, in degrees',
  (p,x)=>qd(x,Q(72)),
  (p,x)=>V3_r05nav5(qd(x,Q(72)),[[qm(x,Q(72)),'the years are multiplied by 72'],[qd(x,Q(71)),'the day rule, about one day in 71 years, is used for degrees'],[qd(x,Q(360)),'the years are divided by a full turn']]));
/* lap: a faster body going round in x hours and a slower in k line up every xk ÷ (k − x) */
T('5·nav5.lap','5·nav5','hours','hours','the lap technique',
  (q,c)=>{ const k=pk([2,3,4,6,8,12,24].filter(k=>qlt_r05nav5(q.v,Q(k))&&nice(qd(qm(q.v,Q(k)),qa(Q(k),qn(q.v)))))); return k?{k}:null; },
  p=>'that is the time a fast hand or body takes to go round once; a slower one going the same way round takes '+p.k+' hours, and they line up again when the difference of their shares of a turn makes a whole turn: find the hours between line-ups',
  (p,x)=>qd(qm(x,Q(p.k)),qa(Q(p.k),qn(x))),
  (p,x)=>V3_r05nav5(qd(qm(x,Q(p.k)),qa(Q(p.k),qn(x))),[[qa(Q(p.k),qn(x)),'the times round are taken away, not their shares of a turn'],[qd(qm(x,Q(p.k)),qa(Q(p.k),x)),'the shares of a turn are added, as if they went opposite ways'],[Q(p.k),'the slower one’s time round is taken']]));
/* average: a moon-only calendar adds a leap day to 11 years in every 30, so x of its years take 11x ÷ 30 leap days on average */
T('5·nav5.lunar','5·nav5','lunar years','days','the average technique',
  q=>qf(q.v)<=3000&&nice(qm(q.v,Q(11,30)))?{}:null,
  ()=>'that is a span of years of a moon-only calendar whose years are 354 days, 12 months of 30 and 29 days in turn, and which adds a leap day to 11 years in every 30 to keep its average month on the moon’s: find the leap days it adds in that span, on average',
  (p,x)=>qm(x,Q(11,30)),
  (p,x)=>V3_r05nav5(qm(x,Q(11,30)),[[qm(x,Q(30,11)),'the 11 in 30 is turned over'],[qm(x,Q(11)),'every year is taken to add 11 days'],[qd(x,Q(30)),'one leap day is taken for every 30 years']]));
/* skip: labels run ahead of a clock 108 labels an hour, at 30 labels a second */
T('5·nav5.ahead','5·nav5','hours','seconds','the skip technique',
  q=>qf(q.v)<=1000&&nice(qm(q.v,Q(18,5)))?{}:null,
  ()=>'that is the running time of a video shown at 30,000 frames every 1001 seconds whose clock labels 30 frames to a second; left alone, its labels run 108 too many an hour: find how far the labels run ahead of the clock, in seconds',
  (p,x)=>qm(x,Q(18,5)),
  (p,x)=>V3_r05nav5(qm(x,Q(18,5)),[[qm(x,Q(108)),'the labels too many are taken as seconds'],[qm(x,Q(9,5)),'the labels are divided by 60, not by the 30 a second'],[qm(x,Q(36)),'the point is lost, so 108 ÷ 30 = 3.6 is read as 36']]));
const qlt_r05nav5=(a,b)=>a.p*b.q<b.p*a.q;
//@src
S('5·nav5.s_span','5·nav5','years','years of star records',()=>{ const n=pk([72,144,288,360,720]), w=pk(WHO); return {v:Q(n),story:w+' finds a run of star records kept at '+AT()+' over '+n+' years.'}; });
S('5·nav5.s_moon','5·nav5','lunar years','years of a moon-only calendar',()=>{ const n=pk([30,60,90,120,150]), w=pk(WHO); return {v:Q(n),story:w+' reads in an almanac at '+AT()+' that a moon-only calendar has run '+n+' of its years since a well dated event.'}; });
S('5·nav5.s_video','5·nav5','hours','a video’s running time',()=>{ const n=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(n),story:w+' sets a broadcast video running at '+AT()+': it lasts '+n+' '+(n===1?'hour':'hours')+'.'}; });
