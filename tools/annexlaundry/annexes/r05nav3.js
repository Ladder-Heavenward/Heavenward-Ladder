/* 5·nav3 How Many Days Lie Between Two Dates? (navigation, rung 5). Techniques: day-count, old-style, era, fixed-month, week-date,
   sortable-moment, calendar. Numbers only from the page: months from March as 0, quo(153m + 2, 5) days before month m; the remainder by
   7 gives the weekday; the old-style gap c − quo(c, 4) − 2 for century c, from 1 March; n BC is year 1 − n; the count from Rome's founding
   runs 753 ahead (2026 + 753 = 2779); 33 lunar years of 12 months last about as long as 32 of the sun (new unit: lunar years, out to months and days); the Baháʼí calendar has months of 19 days; the week number
   is quo(d − w + 10, 7); Sweden's running total moved one day for each leap day left out.
   No link: the sortable-moment technique orders strings of figures and letters, not amounts; the day count itself runs to seven
   figures, too long for a card, so its parts are linked (months before, weekday) instead of the whole recipe. */
//@nl
const W3_r05nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const DAY_r05nav3=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
/* day-count: the days before month m, months counted from March as 0 */
nl('5·nav3.before',{cite:'the day-count technique',mk:()=>({}),
  say:(p,x,nm)=>'months are counted from March as 0, so February is 11, and their lengths run 31, 30, 31, 30, 31 and repeat; give the days before the month numbered '+nm+', which is quo(153m + 2, 5)',
  f:x=>{ const m=wh(x); return m!==null&&m>=1&&m<=11?Q(Math.floor((153*m+2)/5)):null; },
  w:x=>{ const m=wh(x); return W3_r05nav3(Q(Math.floor((153*m+2)/5)),[['every month is taken as 30 days',30*m],['every month is taken as 31 days',31*m],['the 2 is left out of the quotient',Math.floor(153*m/5)],['the months are counted from January',Math.floor((153*(m+2)+2)/5)-59]]); },
  ln:(x,p,r)=>'quo(153 · '+qs(x)+' + 2, 5) = quo('+(153*wh(x)+2)+', 5) = '+r});
/* day-count: the weekday n days after a known weekday, by the remainder by 7 */
nl('5·nav3.weekday',{cite:'the day-count technique',mk:()=>({w:rint(1,7)}),
  say:(p,x,nm)=>'weekdays are numbered Monday 1 to Sunday 7, and a date falls on a '+DAY_r05nav3[p.w-1]+'; give the number of the weekday '+nm+' days later',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=99999?Q((p.w-1+n)%7+1):null; },
  w:(x,p)=>{ const n=wh(x), r=(p.w-1+n)%7+1; return W3_r05nav3(Q(r),[['the first day is counted as one of the days',(p.w-2+n)%7+1],['the days are counted backwards',((p.w-1-n)%7+7)%7+1],['the remainder by 7 is given without the start',n%7],['one day too many is added',(p.w+n)%7+1]]); },
  ln:(x,p,r)=>'('+(p.w-1)+' + '+qs(x)+') by 7 leaves '+(r-1)+', so weekday '+r});
/* old-style: the gap between the old calendar and the new for a date from 1 March of year y */
nl('5·nav3.gap',{cite:'the old-style technique',mk:()=>({}),
  say:(p,x,nm)=>'a date after 1 March of a year whose century, quo(year, 100), is '+nm+' is written in the old calendar; give the days the old calendar runs behind the new, c − quo(c, 4) − 2 for the century c',
  f:x=>{ const c=wh(x); if(c===null||c<15||c>99) return null; return Q(c-Math.floor(c/4)-2); },
  w:x=>{ const c=wh(x), r=c-Math.floor(c/4)-2; return W3_r05nav3(Q(r),[['the gap of 1582 is kept for every century',10],['the century years the new calendar keeps as leap are not taken off',c-2],['the 2 is left off',c-Math.floor(c/4)]]); },
  ln:(x,p,r)=>{ const c=wh(x); return c+' − '+Math.floor(c/4)+' − 2 = '+r; }});
/* old-style: years from n BC to AD k, with no year 0 between */
nl('5·nav3.bc',{cite:'the old-style technique',mk:()=>({k:pick([1,14,30,70,100,200])}),
  say:(p,x,nm)=>'give the years from '+nm+' BC to AD '+p.k+', remembering that the year before AD 1 is 1 BC',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.k-1<=999&&n+p.k>2?Q(n+p.k-1):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav3(Q(n+p.k-1),[['a year 0 is counted between them',n+p.k],['the BC year is taken as an AD year',Math.abs(p.k-n)],['a year is taken off at each end',n+p.k-2]]); },
  ln:(x,p,r)=>p.k+' − (1 − '+qs(x)+') = '+r});
/* era: a count of years from the founding of Rome runs 753 ahead of the calendar in use (2026 is 2779) */
nl('5·nav3.era',{cite:'the era technique',mk:()=>({}),
  say:(p,x,nm)=>'a count of years from the founding of Rome runs on the same years as the calendar in use, 753 ahead of it; give its year for AD '+nm,
  f:x=>{ const y=wh(x); return y!==null&&y>=1&&y<=246?Q(y+753):null; },
  w:x=>{ const y=wh(x); return W3_r05nav3(Q(y+753),[['the offset is taken away, not added',y-753],['the count is taken to start with a year 0',y+752],['the offset is counted one too many',y+754],['the year is taken away from the offset',753-y]]); },
  ln:(x,p,r)=>qs(x)+' + 753 = '+r});
/* fixed-month: months of 19 days; day d after new year's day (that day 0) is in month quo(d, 19) + 1 */
nl('5·nav3.month',{cite:'the fixed-month technique',mk:()=>({}),
  say:(p,x,nm)=>'a calendar has months of 19 days; a date is '+nm+' days after its new-year day, counting that day as 0: give the month it falls in',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=360?Q(Math.floor(d/19)+1):null; },
  w:x=>{ const d=wh(x); return W3_r05nav3(Q(Math.floor(d/19)+1),[['the months gone are given, not the one running',Math.floor(d/19)],['months of 30 days are used',Math.floor(d/30)+1],['the new-year day is counted as day 1, not day 0',Math.floor((d-1)/19)+1]]); },
  ln:(x,p,r)=>qs(x)+' = 19 · '+Math.floor(wh(x)/19)+' + '+(wh(x)%19)+', so month '+r});
nl('5·nav3.day',{cite:'the fixed-month technique',mk:()=>({}),
  say:(p,x,nm)=>'a calendar has months of 19 days; a date is '+nm+' days after its new-year day, counting that day as 0: give its day of the month, the first day of a month being 1',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=360?Q(d%19+1):null; },
  w:x=>{ const d=wh(x); return W3_r05nav3(Q(d%19+1),[['the remainder is given as the day, counting from 0',d%19],['months of 30 days are used',d%30+1],['the months gone are given',Math.floor(d/19)]]); },
  ln:(x,p,r)=>qs(x)+' = 19 · '+Math.floor(wh(x)/19)+' + '+(wh(x)%19)+', so day '+r});
/* week-date: the week number quo(d − w + 10, 7) */
nl('5·nav3.week',{cite:'the week-date technique',mk:()=>({w:rint(1,7)}),
  say:(p,x,nm)=>'the day of the year of a date, counting 1 January as 1, is '+nm+', and it falls on a '+DAY_r05nav3[p.w-1]+', weekday '+p.w+' counting Monday as 1; weeks start on Monday and week 1 holds the year’s first Thursday: give its week number',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<1||d>365) return null; const r=Math.floor((d-p.w+10)/7); return r>=1&&r<=52?Q(r):null; },
  w:(x,p)=>{ const d=wh(x); return W3_r05nav3(Q(Math.floor((d-p.w+10)/7)),[['the weeks are counted from 1 January',Math.floor((d-1)/7)+1],['the weekday is added, not taken away',Math.floor((d+p.w+10)/7)],['the 10 is left out',Math.floor((d-p.w)/7)],['one is added after the quotient',Math.floor((d-p.w+10)/7)+1]]); },
  ln:(x,p,r)=>'quo('+qs(x)+' − '+p.w+' + 10, 7) = quo('+(wh(x)-p.w+10)+', 7) = '+r});
/* calendar: a running total of days ahead of the old calendar, one more for each leap day left out */
nl('5·nav3.total',{cite:'the calendar technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a calendar runs '+nm+' days ahead of the old one, and leaves out the leap days of its next '+p.k+' leap '+(p.k===1?'year':'years')+' while the old one keeps them: give how many days ahead it then runs',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=900?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav3(Q(n+p.k),[['the left-out days are taken away from the total',n-p.k],['the total is started again from the left-out days',p.k],['each left-out leap day is counted twice',n+2*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
sd('5·nav3.counts','5·nav3','months, days and years',()=>pick([pick([1,2,3,5,9,10,11]),pick([30,100,200,263,344,47]),pick([15,17,18,19,20,21]),pick([44,46,4])]));
//@st
const V3_r05nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['lunar years']='lunar year';
/* era: years of the sun to lunar years by the rough rule, 33 lunar years to 32 of the sun */
T('5·nav3.lunar','5·nav3','years','lunar years','the era technique',
  q=>qf(q.v)<=3000&&nice(qm(q.v,Q(33,32)))?{}:null,
  ()=>'that is a span of years of the sun; lunar years of 12 moon months are shorter, and by the rough rule 33 of them last about as long as 32 of the sun’s: find the lunar years in that span',
  (p,x)=>qm(x,Q(33,32)),
  (p,x)=>V3_r05nav3(qm(x,Q(33,32)),[[x,'the years are counted one for one'],[qm(x,Q(32,33)),'the rule is turned over, as if lunar years were longer'],[qm(x,Q(31,32)),'one year in 32 is taken away instead of added']]));
/* fixed-month: a lunar year is 12 months of its calendar, 30 and 29 days in turn */
T('5·nav3.months','5·nav3','lunar years','months','the fixed-month technique',
  q=>qf(q.v)<=4000&&nice(qm(q.v,Q(12)))?{}:null,
  ()=>'that is a count of lunar years, and each lunar year is 12 months of its calendar, 30 and 29 days in turn, with no leap month: find the months in that count',
  (p,x)=>qm(x,Q(12)),
  (p,x)=>V3_r05nav3(qm(x,Q(12)),[[qm(x,Q(13)),'a leap month is added every year, as in a calendar that follows the sun too'],[qm(x,Q(59,5)),'the year’s 354 days are divided by 30'],[qa(x,Q(12)),'12 is added, not multiplied']]));
SING.months=SING.months||'month';
//@src
S('5·nav3.s_span','5·nav3','years','years since a founding',()=>{ const n=pk([32,64,96,128,160,320,640]), w=pk(WHO); return {v:Q(n),story:w+' reads on a stone at '+AT()+' that the market there was founded '+n+' years ago.'}; });
