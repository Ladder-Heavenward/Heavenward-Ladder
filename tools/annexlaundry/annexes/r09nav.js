/* 9·nav How High Is the Tide Between the Tables? (navigation, rung 9). Techniques: moon-lag, moon-interval, small-harbour, diamond,
   sounding, tide-fill, sea-level.
   Numbers only from the page: the Moon about 50 minutes later each day; an interval of 3 h 40 min; differences −0.2 m at 4.4 m and
   −0.6 m at 6.0 m; diamond A at springs 1.8, 2.4, 2.0 kn and neaps 0.9, 1.2, 1.0 kn, mean ranges 5.0 and 2.0 m; sound 1500 m/s assumed,
   1470 m/s found, a sounder 0.5 m down, tide 2.3 m; a lagoon of 2 km² and range 1.5 m, 3 million m³ each way; a gauge rise of
   3.5 mm a year, land −1.5 and +4; the ocean about 361 million km².
   Other intervals, cases, speeds, depths, ranges, areas, rises and years are made-up cases.
   New units: millimetres a year (a rise per year; no rate of that kind in the live web), led out to millimetres by the years link;
   cubic kilometres (a volume of melt), led out to millimetres by the melt link.
   The moon-interval technique is a number link in hours after midnight, since a clock time is not an amount. */
//@nl
const W_r09nav=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const D24_r09nav=v=>qlt(v,Q(24))?v:qsub(v,Q(24));
/* moon-interval: high water a fixed interval after the Moon crosses south, carried past midnight */
nl('9·nav.hw',{cite:'the moon-interval technique',mk:()=>pick([{t:'3 h 40 min',I:Q(11,3)},{t:'2 h 30 min',I:Q(5,2)},{t:'4 h 15 min',I:Q(17,4)},{t:'1 h 20 min',I:Q(4,3)},{t:'5 h',I:Q(5)},{t:'6 h 45 min',I:Q(27,4)}]),
  say:(p,x,nm)=>'the Moon crosses south '+nm+' hours after midnight, and a harbour’s Moon interval is '+p.t+'; give the time of the next high water there, in hours after midnight, carrying a day past 24',
  f:(x,p)=>qpos(x)&&qlt(x,Q(24))?D24_r09nav(qa(x,p.I)):null,
  w:(x,p)=>{ const r=D24_r09nav(qa(x,p.I)); return W_r09nav(r,[['the interval is taken away, not added',qlt(p.I,x)?qsub(x,p.I):null],['the day is not carried past midnight',qa(x,p.I)],['the Moon’s 50-minute daily lag is added as well',D24_r09nav(qa(qa(x,p.I),Q(5,6)))],['the interval is left out: high water is taken at the crossing',x],['half a Moon day, 12 h 25 min, is added as well',D24_r09nav(qa(qa(x,p.I),Q(149,12)))]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(p.I)+(qlt(qa(x,p.I),Q(24))?'':' = '+qs(qa(x,p.I))+', less 24 past midnight,')+' = '+r});
/* tide-fill: the high-water volume over the fill, roughly how many tides change a basin's water */
nl('9·nav.flush',{cite:'the tide-fill technique',mk:()=>({L:pick([1,2,3,4,6,8,9,12])}),
  say:(p,x,nm)=>'a basin’s tide fill is '+nm+' million cubic metres and at low water it holds '+p.L+' million; give roughly how many tides it takes to change its water, the high-water volume over the fill',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(qa(x,Q(p.L)),x):null,
  w:(x,p)=>W_r09nav(qd(qa(x,Q(p.L)),x),[['the low-water volume is put over the fill',qd(Q(p.L),x)],['the fill is put over the high-water volume',qd(x,qa(x,Q(p.L)))],['the high-water volume is given, not the tides',qa(x,Q(p.L))],['the fill is counted twice, in and out',qd(qa(qm(x,Q(2)),Q(p.L)),x)]]),
  ln:(x,p,r)=>'('+p.L+' + '+qs(x)+') ÷ '+qs(x)+' = '+r});
sd('9·nav.times','9·nav','crossing times in hours and fills in millions of cubic metres',()=>pick([pick([1,2,3,4,6]),pick([Q(85,4),Q(43,2),Q(19,1),Q(37,3),Q(9,2),Q(15,1),Q(22,1),Q(65,6)])]));
//@st
SING['millimetres a year']='millimetre a year'; SING['cubic kilometres']='cubic kilometre';
const F_r09nav=a=>a.p/a.q, qsub_r09nav=(a,b)=>qa(a,qn(b)), qlt_r09nav=(a,b)=>F_r09nav(a)<F_r09nav(b);
const V_r09nav=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09nav(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* moon-lag: days to how much later the Moon rises, about 50 minutes a day */
T('9·nav.lag','9·nav','days','minutes','the moon-lag technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=1000?{}:null,
  ()=>'that is how many days on from an evening when the Moon rose; it rises about 50 minutes later each day on average: find how much later it rises, in minutes',
  (p,x)=>qm(x,Q(50)),
  (p,x)=>V_r09nav(qm(x,Q(50)),[[qm(x,Q(60)),'the lag is taken as an hour a day'],[qm(qsub_r09nav(x,Q(1)),Q(50)),'the first day is not counted'],[qm(x,Q(25)),'the lag is taken for half a Moon day'],[Q(50),'the lag of one day is given'],[qm(x,Q(100)),'fifty minutes are counted for each of the day’s two high waters']]));
/* small-harbour: the big harbour's height to the cove's, the difference read on the line between two printed cases */
const HC_r09nav=[[Q(22,5),'4.4',Q(-1,5),'−0.2',Q(6),'6.0',Q(-3,5),'−0.6'],[Q(2),'2.0',Q(1,2),'+0.5',Q(4),'4.0',Q(3,2),'+1.5'],[Q(3),'3.0',Q(-1,2),'−0.5',Q(5),'5.0',Q(-1),'−1.0']];
T('9·nav.cove','9·nav','metres','metres','the small-harbour technique',
  (q,c)=>{ const i=pk([0,1,2].filter(i=>{ const h=HC_r09nav[i]; if(!(qlt_r09nav(h[0],q.v)&&qlt_r09nav(q.v,h[4]))) return false; const s=qd(qsub_r09nav(q.v,h[0]),qsub_r09nav(h[4],h[0])), v=qa(q.v,qa(h[2],qm(s,qsub_r09nav(h[6],h[2])))); return nice(v); })); return i==null?null:{i}; },
  p=>{ const h=HC_r09nav[p.i]; return 'that is the height of high water at a big harbour today; a cove’s height difference is printed as '+h[3]+' m when the big harbour has '+h[1]+' m and '+h[7]+' m when it has '+h[5]+' m, and today’s difference lies on the straight line between them: find the cove’s high water in metres'; },
  (p,x)=>{ const h=HC_r09nav[p.i], s=qd(qsub_r09nav(x,h[0]),qsub_r09nav(h[4],h[0])); return qa(x,qa(h[2],qm(s,qsub_r09nav(h[6],h[2])))); },
  (p,x)=>{ const h=HC_r09nav[p.i], s=qd(qsub_r09nav(x,h[0]),qsub_r09nav(h[4],h[0])), d=qa(h[2],qm(s,qsub_r09nav(h[6],h[2]))); return V_r09nav(qa(x,d),[[qa(x,h[6]),'the difference at the higher case is used every day'],[qa(x,h[2]),'the difference at the lower case is used every day'],[qsub_r09nav(x,d),'the difference is taken off, not added'],[qa(x,qd(qa(h[2],h[6]),Q(2))),'the difference is taken halfway, by eye'],[d,'the difference is given, not the cove’s height']]); },{par:1});
/* diamond: today's range to the stream's rate, on the line from neaps to springs at the range share (ranges 2.0 and 5.0 m) */
const DM_r09nav=[['two hours before',Q(9,10),'0.9',Q(9,5),'1.8'],['one hour before',Q(6,5),'1.2',Q(12,5),'2.4'],['at',Q(1),'1.0',Q(2),'2.0']];
T('9·nav.stream','9·nav','metres','knots','the diamond technique',
  (q,c)=>{ if(F_r09nav(q.v)<2||F_r09nav(q.v)>5) return null; const i=pk([0,1,2].filter(i=>{ const d=DM_r09nav[i]; return nice(qa(d[1],qm(qd(qsub_r09nav(q.v,Q(2)),Q(3)),qsub_r09nav(d[3],d[1])))); })); return i==null?null:{i}; },
  p=>{ const d=DM_r09nav[p.i]; return 'that is today’s range at a big harbour, against mean ranges of 2.0 m at neaps and 5.0 m at springs; '+d[0]+' high water a diamond’s stream runs at '+d[2]+' knots at neaps and '+d[4]+' at springs: find today’s rate in knots'; },
  (p,x)=>{ const d=DM_r09nav[p.i]; return qa(d[1],qm(qd(qsub_r09nav(x,Q(2)),Q(3)),qsub_r09nav(d[3],d[1]))); },
  (p,x)=>{ const d=DM_r09nav[p.i], s=qd(qsub_r09nav(x,Q(2)),Q(3)); return V_r09nav(qa(d[1],qm(s,qsub_r09nav(d[3],d[1]))),[[d[3],'the spring rate is used every day'],[d[1],'the neap rate is used every day'],[qm(d[3],qd(x,Q(5))),'the rate is scaled from zero by the spring range'],[qd(qa(d[1],d[3]),Q(2)),'the rate is taken halfway, by the date'],[qm(qd(x,Q(5)),qsub_r09nav(d[3],d[1])),'the neap rate is left out']]); });
/* sounding: an echo sounder's metres to the true depth, scaled by the true speed of sound over the 1500 m/s it assumes */
T('9·nav.echo','9·nav','metres','metres','the sounding technique',
  q=>{ const c=pk([1470,1450,1530,1440,1560].filter(c=>nice(qm(q.v,Q(c,1500)))&&F_r09nav(q.v)<=5000)); return c?{c}:null; },
  p=>'that is the depth an echo sounder shows, half the echo’s path at the 1,500 metres a second it assumes; the water here carries sound at '+p.c.toLocaleString('en-US')+' metres a second: find the true depth below the sounder in metres',
  (p,x)=>qm(x,Q(p.c,1500)),
  (p,x)=>V_r09nav(qm(x,Q(p.c,1500)),[[qm(x,Q(1500,p.c)),'the speeds are turned upside down'],[x,'the sounder’s reading is taken as true'],[qm(x,Q(p.c,3000)),'the sounder’s half is halved again'],[qm(x,Q(p.c,750)),'the echo’s whole path out and back is given']]));
/* sounding: a depth below the sounder to the depth below the chart's zero, sounder's depth added, tide taken away */
T('9·nav.chart','9·nav','metres','metres','the sounding technique',
  q=>{ const c=pk([[Q(1,2),'0.5',Q(23,10),'2.3'],[Q(1,2),'0.5',Q(3,2),'1.5'],[Q(1),'1',Q(3),'3.0'],[Q(3,10),'0.3',Q(4,5),'0.8'],[Q(1,2),'0.5',Q(2),'2.0']].filter(([k,a,t])=>{ const v=qsub_r09nav(qa(q.v,k),t); return nice(v)&&F_r09nav(v)>=3&&F_r09nav(q.v)<=5000; })); return c?{k:c[0],a:c[1],t:c[2],b:c[3]}:null; },
  p=>'that is a true depth below an echo sounder that hangs '+p.a+' m below the surface, at a moment when the tide stands '+p.b+' m above the chart’s zero: find the depth below the chart’s zero in metres',
  (p,x)=>qsub_r09nav(qa(x,p.k),p.t),
  (p,x)=>V_r09nav(qsub_r09nav(qa(x,p.k),p.t),[[qa(qa(x,p.k),p.t),'the tide is added, not taken away'],[qsub_r09nav(x,p.t),'the sounder’s depth is left out'],[qa(x,p.k),'the tide is not taken out'],[qsub_r09nav(qsub_r09nav(x,p.k),p.t),'the sounder’s depth is taken off, not added']]),{par:1});
/* tide-fill: a basin's area to the water through its mouth each tide, area times range */
T('9·nav.fill','9·nav','square metres','cubic metres','the tide-fill technique',
  q=>{ const c=pk([['1.5',Q(3,2)],['2',Q(2)],['3',Q(3)],['0.5',Q(1,2)],['4',Q(4)]].filter(([t,R])=>{ const v=qm(q.v,R); return nice(v)&&F_r09nav(q.v)>=100&&F_r09nav(v)<=90000; })); return c?{t:c[0],R:c[1],D:pk([5,6,8,10])}:null; },
  p=>'that is the area of a steep-sided basin joined to the sea by one mouth; its tide rises and falls '+p.t+' m, and it is '+p.D+' m deep at high water: find the water that passes its mouth each tide, in cubic metres',
  (p,x)=>qm(x,p.R),
  (p,x)=>V_r09nav(qm(x,p.R),[[qm(x,Q(p.D)),'the area is multiplied by the depth, not the range'],[qm(x,qm(p.R,Q(2))),'the water is counted in and out'],[qd(x,p.R),'the area is divided by the range'],[qm(x,qd(p.R,Q(2))),'only half the range is counted']]));
/* sea-level: a gauge's rise against the land to the sea's own rise, plus the land's rise, signed */
T('9·nav.sea','9·nav','millimetres a year','millimetres a year','the sea-level technique',
  q=>{ const c=pk([[Q(-3,2),'sinking 1.5'],[Q(-2),'sinking 2'],[Q(-1),'sinking 1'],[Q(1),'rising 1'],[Q(4),'rising 4'],[Q(2),'rising 2']].filter(([l])=>{ const v=qa(q.v,l); return nice(v)&&F_r09nav(v)>0&&F_r09nav(q.v)<=100; })); return c?{l:c[0],t:c[1]}:null; },
  p=>'that is the rise of the sea read against a gauge’s pier, and a satellite receiver shows the pier itself '+p.t+' mm a year: find the sea’s own rise, in millimetres a year',
  (p,x)=>qa(x,p.l),
  (p,x)=>V_r09nav(qa(x,p.l),[[qsub_r09nav(x,p.l),'the land’s rise is taken off, not added'],[x,'the gauge is taken to show the world’s rise'],[qa(x,qm(p.l,Q(2))),'the land’s rise is counted twice'],[F_r09nav(p.l)>0?p.l:qn(p.l),'the land’s rise is given as the sea’s']]),{par:1});
/* sea-level: a steady rise a year to the rise over n years, steps that add */
T('9·nav.years','9·nav','millimetres a year','millimetres','the sea-level technique',
  q=>{ const n=pk([5,10,20,25,50,100].filter(n=>nice(qm(q.v,Q(n)))&&F_r09nav(q.v)*n<=5000)); return n?{n}:null; },
  p=>'that is a steady rise of the sea, the same each year; it carries forward by steps that add: find the rise over '+p.n+' years, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r09nav(qm(x,Q(p.n)),[[qa(x,Q(p.n)),'the years are added, not multiplied'],[qm(x,Q(p.n+1)),'one year too many is counted'],[qm(x,Q(p.n-1)),'the first year is not counted'],[qd(Q(p.n),x),'the years are divided by the rise']]));
/* sea-level: cubic kilometres of melt spread over 361 million km² of ocean to a rise in millimetres (x ÷ 361) */
T('9·nav.melt','9·nav','cubic kilometres','millimetres','the sea-level technique',
  q=>{ const v=qd(q.v,Q(361)); return nice(v)&&F_r09nav(v)<=1000?{}:null; },
  ()=>'that is a volume of land ice melted into water and spread over the ocean, about 361 million square kilometres; the rise is the volume over the area, and a kilometre is a million millimetres: find the rise in millimetres',
  (p,x)=>qd(x,Q(361)),
  (p,x)=>V_r09nav(qd(x,Q(361)),[[qm(x,Q(361)),'the volume is multiplied by the area'],[qd(x,Q(361000)),'the rise is left in metres'],[qd(x,Q(3610)),'the rise is given in centimetres'],[qd(x,Q(361000000)),'the rise is left in kilometres']]));
//@src
S('9·nav.s_high','9·nav','metres','high water at a big harbour',()=>{ const m=pk([['4.6',Q(23,5)],['4.8',Q(24,5)],['5',Q(5)],['5.2',Q(26,5)],['5.6',Q(28,5)],['3.5',Q(7,2)],['2.5',Q(5,2)],['4.5',Q(9,2)]]), w=pk(WHO); return {v:m[1],story:w+' reads today’s tide table at '+AT()+': high water at the big harbour is '+m[0]+' m above the chart’s zero.'}; });
S('9·nav.s_sound','9·nav','metres','an echo sounder’s reading',()=>{ const n=pk([5,10,15,20,25,30,50]), w=pk(WHO); return {v:Q(n),story:w+' surveys a bay from a launch at '+AT()+', and the echo sounder shows '+n+' m.'}; });
S('9·nav.s_gauge','9·nav','millimetres a year','a tide gauge’s yearly means',()=>{ const m=pk([['2',Q(2)],['3',Q(3)],['3.5',Q(7,2)],['4',Q(4)],['5',Q(5)],['6',Q(6)]]), w=pk(WHO); return {v:m[1],story:w+' reads the yearly means of a tide gauge at '+AT()+': the sea has risen about '+m[0]+' mm a year against the pier.'}; });
S('9·nav.s_melt','9·nav','cubic kilometres','land ice melted in a year',()=>{ const m=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(361*m),story:w+' reads at '+AT()+' that the land ice lost in a year came to about '+(361*m).toLocaleString('en-US')+' cubic kilometres of water.'}; });
S('9·nav.s_moon','9·nav','days','days since a full Moon rose',()=>{ const n=pk([1,2,3,4,5,6,7,10,14]), w=pk(WHO); return {v:Q(n),story:w+' watched the full Moon rise over the sea at '+AT()+' '+n+' day'+(n===1?'':'s')+' ago.'}; });
