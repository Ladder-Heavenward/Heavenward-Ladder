/* 5·nav4 Which Day of the Week Will It Fall On? (navigation, rung 5). Techniques: roster, bell, step, Roman date, Sunday letter,
   long-run, moon-number, moon Sunday. Numbers only from the page: seven watches, two halves or three crews, back in step at lcm; bells are
   the half hours since midnight by remainder with 8, 0 rung as eight; 24 hours ∼₇ 3, lights 0 to 6 from Saturn; Kalends 1st, Nones 5th or
   7th, Ides 13th or 15th, the day n before is the named date + 1 − n; moon number = remainder by 19 + 1; new moons 11 days earlier a year,
   30 added when that runs off the month; the moon-Sunday sum a, b, c, d, e for 1900 to 2099, with its two pull-backs.
   Number links only: the page's amounts are places on short cycles (hours, days, years read by remainder), which do not scale, so no
   station carries them. No link: the Sunday-letter technique moves letters, not amounts; the long-run technique is a tally of
   4800 thirteenths over the fourteen calendars, not a step from one number to the next. */
//@nl
const W3_r05nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r05nav4=(a,b)=>b?G_r05nav4(b,a%b):a;
/* roster: teams taking turns round a day of n turns come back to their start after lcm(n, k) ÷ n days */
nl('5·nav4.roster',{cite:'the roster technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>p.k+' crews take turns, round the clock, through a day cut into '+nm+' watches: give how many days pass before the roster is back where it started',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=24?Q(p.k/G_r05nav4(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x), L=n*p.k/G_r05nav4(n,p.k); return W3_r05nav4(Q(p.k/G_r05nav4(n,p.k)),[['the watches passed are given, not the days',L],['the crews are taken as the days',p.k],['the watches and crews are multiplied as days',n*p.k],['the day’s move on the roster is given',n%p.k]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'lcm('+n+', '+p.k+') = '+(n*p.k/G_r05nav4(n,p.k))+' watches, ÷ '+n+' = '+r; }});
/* bell: the bells rung are the half hours since midnight by remainder with 8, a remainder of 0 rung as eight */
nl('5·nav4.bells',{cite:'the bell technique',mk:()=>({}),
  say:(p,x,nm)=>'on a ship, '+nm+' half hours have passed since midnight; give the bells rung at that moment',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=48?Q(n%8||8):null; },
  w:x=>{ const n=wh(x); return W3_r05nav4(Q(n%8||8),[['every half hour since midnight is rung',n],['the watches gone are counted instead',Math.floor(n/8)],['the bell for the half hour just starting is rung',(n%8)+1],['the hours are counted, not the half hours',Math.floor(n/2)%8||8]]); },
  ln:(x,p,r)=>qs(x)+' = 8 · '+Math.floor(wh(x)/8)+' + '+(wh(x)%8)+(wh(x)%8?'':', and 0 is rung as eight')+': '+r});
/* step: walking round 7 lights in steps of 24 hours, the first hour of day s is light 24s by remainder with 7 */
nl('5·nav4.light',{cite:'the step technique',mk:()=>({}),
  say:(p,x,nm)=>'seven lights, numbered 0 to 6, are handed one each to the hours round and round, and day 0 starts with light 0; give the number of the light of the first hour of the day that comes '+nm+' days after day 0, a day being 24 hours',
  f:x=>{ const s=wh(x); if(s===null||s<1||s>40) return null; const r=(24*s)%7; return r?Q(r):null; },
  w:x=>{ const s=wh(x); return W3_r05nav4(Q((24*s)%7),[['each day is taken to move on by one light',s%7],['24 on the cycle of 7 is taken as 3 back, not 3 on',(4*s)%7],['the remainder is not taken, so the hours are given',24*s],['the step is taken as 23 hours, the last hour of the day before',(23*s)%7]]); },
  ln:(x,p,r)=>'24 · '+qs(x)+' = '+(24*wh(x))+' ∼₇ '+r});
/* Roman date: the day n before a named day, counted both ends, is the named date + 1 − n */
nl('5·nav4.roman',{cite:'the Roman date technique',mk:()=>pick([{nm:'the Nones of January',D:5},{nm:'the Nones of May',D:7},{nm:'the Ides of March',D:15},{nm:'the Ides of April',D:13},{nm:'the Kalends of March, February having 28 days',D:29},{nm:'the Kalends of a month that follows one of 31 days',D:32}]),
  say:(p,x,nm)=>'a Roman letter is dated by a count of days back to '+p.nm+', the count taking in both ends, and the count is '+nm+': give the day of the month'+(p.D>16?' it falls on, in the month before':''),
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<p.D?Q(p.D+1-n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05nav4(Q(p.D+1-n),[['only one end is counted: the difference of the dates',p.D-n],['the count is taken forward, not back',p.D+n-1],['both ends are left out',p.D+2-n]]); },
  ln:(x,p,r)=>p.D+' + 1 − '+qs(x)+' = '+r});
/* moon-number: the year's remainder by 19, plus 1 */
nl('5·nav4.moon',{cite:'the moon-number technique',mk:()=>({}),
  say:(p,x,nm)=>'give the moon number of the year '+nm+', its remainder by 19 plus 1',
  f:x=>{ const y=wh(x); return y!==null&&y>=1?Q(y%19+1):null; },
  w:x=>{ const y=wh(x); return W3_r05nav4(Q(y%19+1),[['the 1 is not added',y%19],['the quotient is given, not the remainder',Math.floor(y/19)],['the remainder by 30, the days of a moon month, is used',y%30+1]]); },
  ln:(x,p,r)=>qs(x)+' = 19 · '+Math.floor(wh(x)/19)+' + '+(wh(x)%19)+': '+r});
/* moon-number: next year's new moon falls 11 days earlier, 30 added when that runs off the start of the month */
nl('5·nav4.newmoon',{cite:'the moon-number technique',mk:()=>({}),
  say:(p,x,nm)=>'this year a new moon falls on a date of a month, and that date is '+nm+': give the date in the same month it falls on next year',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=30?Q(d>11?d-11:d+19):null; },
  w:x=>{ const d=wh(x); return W3_r05nav4(Q(d>11?d-11:d+19),[['the new moon is taken to come 11 days later',d+11],['30 is added though 11 back stays in the month',d+19],['twelve moon months are taken as 12 days short of the year',d>12?d-12:d+18],['11 is taken back with no 30 added',d-11]]); },
  ln:(x,p,r)=>qs(x)+' − 11'+(wh(x)>11?'':' + 30')+' = '+r});
/* moon Sunday: 22 March + d + e, counted from 1 March (so 1 April is 32), for 1900 to 2099 */
const EA_r05nav4=Y=>{ const a=Y%19,b=Y%4,c=Y%7,d=(19*a+24)%30,e=(2*b+4*c+6*d+5)%7; let r=22+d+e; if(r===57) r=50; else if(r===56&&d===28&&e===6&&a>10) r=49; return {a,b,c,d,e,r}; };
nl('5·nav4.sunday',{cite:'the moon Sunday technique',mk:()=>({}),
  say:(p,x,nm)=>'find the moon Sunday of the year 2000 + '+nm+' by the sum of remainders: a, b, c are its remainders by 19, 4 and 7, d = r(19a + 24, 30), e = r(2b + 4c + 6d + 5, 7); give the date as a count of days from 1 March, so that 1 April is 32',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=99?Q(EA_r05nav4(2000+n).r):null; },
  w:x=>{ const E=EA_r05nav4(2000+wh(x)); return W3_r05nav4(Q(E.r),[['e is left off, so the day after the table full moon is given',22+E.d],['the count starts from 21 March, not 22',21+E.d+E.e],['the 5 is left out of e',22+E.d+((2*E.b+4*E.c+6*E.d)%7)],['a week is added, as if the Sunday had to be a full week on',29+E.d+E.e]]); },
  ln:(x,p,r)=>{ const E=EA_r05nav4(2000+wh(x)); return 'year '+(2000+wh(x))+': a = '+E.a+', b = '+E.b+', c = '+E.c+', d = '+E.d+', e = '+E.e+': 22 + '+E.d+' + '+E.e+(22+E.d+E.e===E.r?'':', pulled back a week,')+' = '+r; }});
sd('5·nav4.counts','5·nav4','watches, half hours, days and years',()=>pick([pick([3,4,5,6,7,8,9,10]),pick([13,18,25,28,31,7]),pick([1999,2026,2027,2030,2045,2000])]));
