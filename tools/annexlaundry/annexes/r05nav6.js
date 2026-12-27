/* 5·nav6 How Does a Turning Earth Tell the Time? (navigation, rung 5: fractions shown as fractions). Techniques: zone, date-line,
   Mars-day, stretch-hour, star-clock, hands, advance, squeeze. Numbers only from the page: 15° an hour, a degree every 4 minutes; zone
   offsets −8, +9, +13, −10, through Greenwich, carried past 24; a Mars day 24 h 39 min 35 s, 2375 s longer than an Earth day; daylight
   cut into twelve hours; the Pointers turn 15° an hour and run about 2 hours ahead each month; the minute hand gains 5.5° a minute,
   meeting after h o'clock at 30h ÷ 5.5 minutes; degrees early = 6 × turns a minute × seconds, burn 1.5 thousandths of a second; a long
   span squeezed onto a short one by one ratio. Other burn times and squeezed spans are made-up cases said as cases.
   No link: the date-line technique is the zone link's carry past 24 hours (going through Greenwich carries the date by itself), and a
   bare day added or taken off at the line would be a one-step count with nothing to work. */
//@nl
const W3_r05nav6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const M24_r05nav6=n=>((n%24)+24)%24, SG_r05nav6=n=>(n<0?'−':'+')+Math.abs(n);
/* zone: through Greenwich, take away the first offset, add the second, carry past 24 */
nl('5·nav6.zone',{cite:'the zone technique',mk:()=>pick([{a:-8,b:9},{a:13,b:-10},{a:0,b:9},{a:1,b:-5},{a:-5,b:1},{a:9,b:-8},{a:-10,b:13}]),
  say:(p,x,nm)=>'a clock in a zone '+SG_r05nav6(p.a)+' hours from Greenwich reads '+nm+' o’clock, on the hour; give the hour on a clock in a zone '+SG_r05nav6(p.b)+' hours from Greenwich at that moment, on a 24-hour clock',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>23) return null; const r=M24_r05nav6(n-p.a+p.b); return r?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav6(Q(M24_r05nav6(n-p.a+p.b)),[['the first offset is added, not taken away',M24_r05nav6(n+p.a+p.b)],['the second offset is taken away, not added',M24_r05nav6(n-p.a-p.b)],['Greenwich is skipped: only the second offset is added',M24_r05nav6(n+p.b)],['no day is carried or borrowed past 24',n-p.a+p.b]]); },
  ln:(x,p,r)=>qs(x)+' − ('+SG_r05nav6(p.a)+') '+(p.b<0?'− '+(-p.b):'+ '+p.b)+' = '+(wh(x)-p.a+p.b)+(r===String(wh(x)-p.a+p.b)?'':', carried round 24, = '+r)});
/* star-clock: the reference hour 00:00, plus the Pointers' angle at 15° an hour, less 2 hours for each month since the reference date */
nl('5·nav6.star',{cite:'the star-clock technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'the Pointers stand straight above the pole star at 00:00 on a reference date; '+p.k+' '+(p.k===1?'month':'months')+' after it they have turned '+nm+' degrees past that place, at 15° an hour: give the hour by the stars, on a 24-hour clock',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<15||n>720||n%15) return null; const r=M24_r05nav6(n/15-2*p.k); return r?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav6(Q(M24_r05nav6(n/15-2*p.k)),[['the months are added, not taken away',M24_r05nav6(n/15+2*p.k)],['the months are left out',n/15],['one hour a month is taken off, not two',M24_r05nav6(n/15-p.k)],['the angle is turned into hours at 4 minutes a degree, as for the Sun',M24_r05nav6(Math.floor(4*n/60)-2*p.k)]]); },
  ln:(x,p,r)=>'00:00 + '+qs(x)+' ÷ 15 − '+p.k+' · 2 = '+(wh(x)/15)+' − '+(2*p.k)+', round 24: '+r});
/* hands: the hands first meet after h o'clock when 5.5m − 30h = 0, so m = 60h ÷ 11 */
nl('5·nav6.hands',{cite:'the hands technique',mk:()=>({}),
  say:(p,x,nm)=>'the minute hand gains 5.5° a minute on the hour hand; give how many minutes past '+nm+' o’clock the hands first meet',
  f:x=>{ const h=wh(x); return h!==null&&h>=1&&h<=11?qd(Q(60*h),Q(11)):null; },
  w:x=>{ const h=wh(x); return W3_r05nav6(qd(Q(60*h),Q(11)),[['the minute hand is sent to where the hour hand stood at the hour',5*h],['the meeting after the next hour is found',qd(Q(60*(h+1)),Q(11))],['the gap is divided by the hour hand’s half degree, not by the gain',60*h],['the gap is divided by the minute hand’s 6° alone',5*h]]); },
  ln:(x,p,r)=>'5.5m − 30 · '+qs(x)+' = 0, m = '+(30*wh(x))+' ÷ 5.5 = '+r});
sd('5·nav6.counts','5·nav6','hours on a clock and angles',()=>pick([pick([1,2,3,4,5,6,7,8,9,10,11]),pick([30,45,60,90,135,180,225]),pick([15,18,20,21,23])]));
//@st
const V3_r05nav6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* zone: a longitude in degrees to minutes of sun time from Greenwich, 4 minutes a degree */
T('5·nav6.sun','5·nav6','degrees of angle','minutes','the zone technique',
  q=>qf(q.v)<=180&&nice(qm(q.v,Q(4)))?{}:null,
  ()=>'that is a place’s longitude, east or west of Greenwich; the Earth turns 15° an hour, one degree every 4 minutes: find how many minutes its own sun time differs from Greenwich time',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V3_r05nav6(qm(x,Q(4)),[[qd(x,Q(15)),'the degrees are divided by 15, which gives hours, not minutes'],[qm(x,Q(15)),'the degrees are multiplied by 15'],[qd(x,Q(4)),'the degrees are divided by 4']]));
/* Mars-day: Mars days to the minutes by which the working day's start slips on Earth clocks, 39 min 35 s a day */
T('5·nav6.mars','5·nav6','days','minutes','the Mars-day technique',
  q=>qf(q.v)<=120&&nice(qm(q.v,Q(475,12)))?{}:null,
  ()=>'that is how many days a team lives on Mars time; a Mars day is 24 h 39 min 35 s, so each day starts 39 minutes 35 seconds later by Earth clocks: find how far the start has slipped, in minutes',
  (p,x)=>qm(x,Q(475,12)),
  (p,x)=>V3_r05nav6(qm(x,Q(475,12)),[[qm(x,Q(39)),'the 35 seconds are left out'],[qm(x,Q(2375)),'the slip is left in seconds'],[qm(x,Q(787,20)),'39 min 35 s is read as 39.35 minutes']]));
/* stretch-hour: hours of daylight to the minutes in one hour of daylight, the daylight over twelve */
T('5·nav6.stretch','5·nav6','hours','minutes','the stretch-hour technique',
  q=>qf(q.v)<=24&&qf(q.v)>=2&&nice(qm(q.v,Q(5)))?{}:null,
  ()=>'that is the daylight from sunrise to sunset on one day, and the daylight is cut into twelve hours whatever its length: find how many minutes one of those hours lasts',
  (p,x)=>qm(x,Q(5)),
  (p,x)=>V3_r05nav6(qm(x,Q(5)),[[Q(60),'a clock hour is taken'],[qm(x,Q(5,2)),'the daylight is cut into 24 hours'],[qm(x,Q(12)),'the daylight is multiplied by twelve']]));
/* advance: turns a minute to the degrees the spark must come early, 6 × turns a minute × the burn time */
T('5·nav6.advance','5·nav6','turns a minute','degrees of angle','the advance technique',
  q=>{ if(qf(q.v)>8000) return null; const t=pk([Q(1),Q(3,2),Q(2)].filter(t=>nice(qm(q.v,qm(Q(6,1000),t))))); return t?{t}:null; },
  p=>'that is the speed of an engine whose burn takes '+qs(p.t)+' thousandths of a second to build its push; the crank turns 360° each turn, 6 × the turns a minute degrees each second: find how many degrees early the spark must come',
  (p,x)=>qm(x,qm(Q(6,1000),p.t)),
  (p,x)=>V3_r05nav6(qm(x,qm(Q(6,1000),p.t)),[[qm(x,qm(Q(360,1000),p.t)),'the turns a minute are taken as turns a second'],[qm(x,qm(Q(6),p.t)),'the thousandths are left as whole seconds'],[qm(x,qm(Q(1,1000),p.t)),'the 360 over 60 is left out']]));
/* squeeze: years before now in a long span to days before the end of one squeezed year of 365 days */
T('5·nav6.squeeze','5·nav6','years','days','the squeeze technique',
  (q,c)=>{ const L=pk([730,1460,3650,7300,36500].filter(L=>qf(q.v)<L&&nice(qm(q.v,Q(365,L))))); return L?{L}:null; },
  p=>'that is how long ago something happened in a history of '+p.L.toLocaleString('en-US')+' years, squeezed into one year of 365 days that ends now: find how many days before the end of the squeezed year it lands',
  (p,x)=>qm(x,Q(365,p.L)),
  (p,x)=>V3_r05nav6(qm(x,Q(365,p.L)),[[qm(x,Q(p.L,365)),'the ratio is turned over'],[qd(x,Q(365)),'the years are divided by 365 as if a day stood for 365 years'],[qm(qa(Q(p.L),qn(x)),Q(365,p.L)),'the days are counted from the start of the year, not back from the end']]));
//@src
S('5·nav6.s_place','5·nav6','degrees of angle','a place’s longitude',()=>{ const n=pk([15,30,45,75,105,120,135]), w=pk(WHO); return {v:Q(n),story:w+' reads off a chart that '+AT()+' lies '+n+'° west of Greenwich.'}; });
S('5·nav6.s_engine','5·nav6','turns a minute','an engine’s speed',()=>{ const n=pk([1000,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' runs an old car engine at '+AT()+' at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('5·nav6.s_mars','5·nav6','days','days on Mars time',()=>{ const n=pk([3,5,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+'’s team at '+AT()+' has lived on Mars time for '+n+' days while driving a lander.'}; });
S('5·nav6.s_day','5·nav6','hours','a day’s daylight',()=>{ const n=pk([8,9,10,12,15,16]), w=pk(WHO); return {v:Q(n),story:w+' notes the daylight on one day at '+AT()+': '+n+' hours from sunrise to sunset.'}; });
