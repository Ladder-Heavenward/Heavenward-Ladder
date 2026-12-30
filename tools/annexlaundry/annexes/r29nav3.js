/* 29·nav3 Where on the Horizon Will the Sun Rise? (navigation). Techniques: rising-hour, rising-bearing, street-sunset,
   alignment-test, standstill, sun-outage. Numbers only from the page: 15° an hour, so 4 minutes a degree; sunset at 360° less the
   rising bearing; Manhattan streets at 299°, setting bearing 61°; compass error 3.7° west, variation 2.0° west, deviation 1.7° west;
   chance count 20 bearings × 6 events × 4° ÷ 360°; outage 2 × 0.87° at 0.25° a minute, about 7 minutes.
   No link: the bearing, the overhead latitude, the path angle and the day count come from sines and cosines that are not exact,
   and the standstill's 28.58° and 18.30° are hundredths that no rational case keeps nice. */
//@nl
/* alignment-test: the chance count is the bearings (two for each line) times the share of the circle the event windows cover */
nl('29·nav3.chance',{cite:'the alignment-test technique',mk:()=>({k:pick([4,6]),w:pick([2,4,6])}),
  say:(p,x,nm)=>'a site has '+nm+' straight lines of stones, each pointing two ways; '+p.k+' sky events count, and a match is a bearing within '+(p.w/2)+'° of one, so each event owns a window '+p.w+'° wide; give the chance count, the bearings times the share of the circle the windows cover',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(2*n*p.k*p.w,360):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const r=Q(2*n*p.k*p.w,360), o=[]; [['each line is counted as one bearing, not two',Q(n*p.k*p.w,360)],['the window is taken as '+(p.w/2)+'°, its half-width',Q(n*p.k*p.w,360)],['only one sky event is counted',Q(2*n*p.w,360)],['the windows are put over 180° instead of the whole circle',Q(2*n*p.k*p.w,180)]].forEach(([why,v])=>{ if(v.p>0&&!qe(v,r)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'2 × '+qs(x)+' bearings × '+p.k+' × '+p.w+'° ÷ 360° = '+r});
sd('29·nav3.lines','29·nav3','lines of stones at a site',()=>pick([3,5,6,9,10,12,15,20,30]));
//@st
const D1_r29nav3=v=>{ if(!v||!(v.p>0)||v.q<1) return false; const f=v.p/v.q; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-9; };
const V_r29nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D1_r29nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rising-hour: the hour turn at sunrise to the hours from sunrise to noon, at 15° an hour */
T('29·nav3.hour','29·nav3','degrees of angle','hours','the rising-hour technique',
  q=>{ const v=qd(q.v,Q(15)); return qf(q.v)>=30&&qf(q.v)<=170&&D1_r29nav3(v)?{}:null; },
  ()=>'that is the hour turn H at which the sun’s centre stands 0.83° below the horizon, the disc’s half-width and the air’s lift; sunrise is noon less H, and the sky turns 15° an hour: find how many hours before noon, in sun time, the sun rises',
  (p,x)=>qd(x,Q(15)),
  (p,x)=>V_r29nav3(qd(x,Q(15)),[[qd(x,Q(4)),'the 4 minutes a degree are read as 4 degrees an hour'],[qd(x,Q(30)),'the hour turn is halved again, as if it were the whole day'],[qd(x,Q(15,2)),'H is taken as the whole night, not half the day'],[qd(x,Q(60)),'a degree is taken as one minute of time']]));
/* rising-bearing: the compass error at sunrise to the deviation, by taking off the chart's variation (both west) */
T('29·nav3.dev','29·nav3','degrees of angle','degrees of angle','the rising-bearing technique',
  (q,c)=>{ const v=pk([1,2,3].filter(v=>{ const r=qa(q.v,Q(-v)); return qf(q.v)<=20&&D1_r29nav3(r); })); return v?{v}:null; },
  p=>'that is the compass error at sunrise, west, the compass bearing less the true rising bearing from cos A = sin δ / cos φ; the chart gives the variation as '+p.v+'° west: find the deviation the ship’s own iron adds on this heading, in degrees of angle west',
  (p,x)=>qa(x,Q(-p.v)),
  (p,x)=>V_r29nav3(qa(x,Q(-p.v)),[[qa(x,Q(p.v)),'the variation is added to the error, not taken off'],[x,'the whole error is put down to the ship’s iron'],[Q(p.v),'the variation is taken as the deviation']]),{par:1});
/* street-sunset: a street's far-end bearing to the setting bearing counted from north toward west, A = 360° − B */
T('29·nav3.street','29·nav3','degrees of angle','degrees of angle','the street-sunset technique',
  (q,c)=>{ const r=qa(Q(360),qn(q.v)); return qf(q.v)>=245&&qf(q.v)<=310&&D1_r29nav3(r)?{}:null; },
  ()=>'that is the bearing from true north of the far end of a long street, pointing toward the north-west; the sun sets down it on the evenings its setting bearing 360° − A matches, so A counted from north toward west is 360° less the street’s bearing: find A in degrees of angle',
  (p,x)=>qa(Q(360),qn(x)),
  (p,x)=>V_r29nav3(qa(Q(360),qn(x)),[[qa(x,Q(-270)),'the angle is counted from due west, not from north'],[qa(x,Q(-180)),'the street’s other end, its back bearing, is used'],[qa(Q(450),qn(x)),'90° is added, as if counted from the east']]),{par:1});
/* sun-outage: half the beam plus the sun's half-width to the minutes of outage, twice the angle at a quarter degree a minute */
T('29·nav3.outage','29·nav3','degrees of angle','minutes','the sun-outage technique',
  q=>{ const v=qm(q.v,Q(8)); return qf(q.v)<=4&&D1_r29nav3(v)?{}:null; },
  ()=>'that is half a dish’s beam plus the sun’s own half-width, the angle the sun’s centre may stand from the satellite on either side; the sun crosses at 15° an hour, a quarter of a degree a minute: find how long the outage lasts each day, in minutes',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>V_r29nav3(qm(x,Q(8)),[[qm(x,Q(4)),'only one side of the satellite is counted'],[qm(x,Q(30)),'twice the angle is multiplied by 15 instead of shared at 15° an hour'],[qm(x,Q(1,2)),'the 4 minutes a degree are turned upside down']]));
//@src
S('29·nav3.s_street','29·nav3','degrees of angle','a street’s bearing',()=>{ const n=pk([285,290,295,299,300,303]), w=pk(WHO); return {v:Q(n),story:w+' takes the bearing of a long straight street toward its north-west end at '+AT()+': '+n+' degrees from true north.'}; });
S('29·nav3.s_turn','29·nav3','degrees of angle','the hour turn at sunrise',()=>{ const n=pk([96,99,105,111,114,120]), w=pk(WHO); return {v:Q(n),story:w+' works the hour turn of sunrise for a day at '+AT()+': '+n+' degrees.'}; });
