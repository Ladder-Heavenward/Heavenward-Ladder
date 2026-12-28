/* 14·meas8 How Is the Sea Measured? (measuring instruments, rung 14). Techniques: lowered-probe, conductivity-salt, drifting-float,
   anchored-line, satellite-height. Numbers only from the page: a tenth of a bar, ten kilopascals, is almost exactly a metre of sea
   water; a thermometer 0.05 s behind the cell through water changing 2 °C a second is 0.1 °C out; a float rises at about 0.1 m/s;
   a change in pitch over the pitch sent is about twice the speed over the speed of sound, 1500 m/s (300 kHz at 0.5 m/s gives 200 Hz);
   a drift of 0.012 over 365 days taken off as 0.012 × t/365; an echo's time halved times the speed of light; the charged air's delay
   k/f², found from the two frequencies; a hectopascal more presses the sea down about a centimetre. Other sounder pitches, frequency
   pairs, lags and days are cases.
   No link: conductivity-salt (its agreed formula is a six-term sum of powers of a square root, and its slope at the standard is a
   rounded 39.16, so no step from it stays exact). */
//@nl
/* lowered-probe: a thermometer that lags the cell by x hundredths of a second, through water changing 2 °C a second */
nl('14·meas8.lag',{cite:'the lowered-probe technique',mk:()=>({r:pick([1,2,3])}),
  say:(p,x,nm)=>'a lowered probe’s thermometer reads '+nm+' hundredths of a second behind its conductivity cell, as it passes water whose temperature changes '+p.r+' °C a second; give the false temperature, in hundredths of a degree, until the records are lined up',
  f:(x,p)=>qpos(x)&&x.q<=4?qm(x,Q(p.r)):null,
  w:(x,p)=>[['the lag is divided by the rate',qd(x,Q(p.r))],['the lag is taken as the error itself',x],['the lag and rate are added',qa(x,Q(p.r))]].filter(z=>!qe(z[1],qm(x,Q(p.r)))).concat([['the rate is doubled, as if the record were shifted the wrong way',qm(x,Q(2*p.r))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.r+' = '+r});
/* anchored-line: a drift of x thousandths over 365 days, taken off as a straight line in time, on day t */
nl('14·meas8.drift',{cite:'the anchored-line technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a salt sensor on an anchored line read '+nm+' thousandths high against the bath after 365 days and none before, and the drift is taken as a straight line in time; give the thousandths to take off on day '+(73*p.k),
  f:(x,p)=>qpos(x)&&x.q<=2?qd(qm(x,Q(p.k)),Q(5)):null,
  w:(x,p)=>[['the whole year’s drift is taken off',x],['the days still to come are counted',qd(qm(x,Q(5-p.k)),Q(5))],['the share of the year is turned upside down',qd(qm(x,Q(5)),Q(p.k))]],
  ln:(x,p,r)=>qs(x)+' × '+(73*p.k)+'/365 = '+qs(x)+' × '+p.k+'/5 = '+r});
sd('14·meas8.small','14·meas8','lags and drifts',()=>pick([2,3,4,5,6,8,10,12,15]));
//@st
const SI_r14meas8=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isFinite(n)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14meas8=(v,u)=>u?SI_r14meas8(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14meas8=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14meas8=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14meas8=(a,b)=>qa(a,qn(b)), lt_r14meas8=(a,b)=>a.p*b.q<b.p*a.q, F_r14meas8=a=>a.p/a.q;
const M_r14meas8=[0,-9,3], KM_r14meas8=[3,-9,3], MM_r14meas8=[-3,-9,3], HZ_r14meas8=[0,0,9];
/* lowered-probe: sea pressure in kilopascals to depth, ten kilopascals counted as a metre of sea water */
T('14·meas8.depth','14·meas8','kilopascals','metres','the lowered-probe technique',
  q=>OK_r14meas8(qd(q.v,Q(10)),M_r14meas8)&&F_r14meas8(q.v)<=70000?{}:null,
  ()=>'that is the pressure of the sea water above a lowered probe, and oceanographers count each tenth of a bar, ten kilopascals, as a metre of sea water, the water’s density times g times its depth: find the probe’s depth, in metres',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V3_r14meas8(qd(x,Q(10)),[[qm(x,Q(10)),'the kilopascals are multiplied by ten'],[qd(x,Q(100)),'a bar is taken as ten kilopascals'],[x,'the kilopascals are read as metres']],M_r14meas8));
/* drifting-float: depth in metres to the minutes to rise, at about a tenth of a metre a second */
T('14·meas8.rise','14·meas8','metres','minutes','the drifting-float technique',
  q=>F_r14meas8(q.v)>=10&&F_r14meas8(q.v)<=2000&&OK_r14meas8(qd(q.v,Q(6)))?{}:null,
  ()=>'that is the depth a drifting float starts up from, once it has pumped oil out into its bladder, and it rises at about a tenth of a metre a second against the water’s drag; a minute is 60 seconds: find how long it takes to reach the surface, in minutes',
  (p,x)=>qd(x,Q(6)),
  (p,x)=>V3_r14meas8(qd(x,Q(6)),[[qm(x,Q(10)),'the seconds are given as minutes'],[qd(x,Q(60)),'the speed is taken as a metre a second'],[qd(x,Q(600)),'the depth is multiplied by the speed instead of divided']]));
/* anchored-line: a current in metres a second to the change in pitch of the echoes, about f × 2v ÷ 1500 */
T('14·meas8.pitch','14·meas8','metres a second','hertz','the anchored-line technique',
  q=>{ const f=pk([75000,150000,300000,600000].filter(f=>F_r14meas8(q.v)<=5&&OK_r14meas8(qd(qm(q.v,Q(2*f)),Q(1500)),HZ_r14meas8))); return f?{f}:null; },
  p=>'that is the speed of a current, carrying tiny particles away from a sounder on an anchored line that sends pulses at '+(p.f/1000)+' kilohertz; the change in pitch over the pitch sent is about twice the speed over the speed of sound, 1500 metres a second: find the change in pitch, in hertz',
  (p,x)=>qd(qm(x,Q(2*p.f)),Q(1500)),
  (p,x)=>V3_r14meas8(qd(qm(x,Q(2*p.f)),Q(1500)),[[qd(qm(x,Q(p.f)),Q(1500)),'the echo’s trip there and back is forgotten'],[qd(qm(x,Q(4*p.f)),Q(1500)),'the two is counted twice'],[qd(qm(x,Q(2*p.f)),Q(340)),'the speed of sound in air is used']],HZ_r14meas8));
/* satellite-height: an echo's time in milliseconds to the distance down, halved and times the speed of light */
T('14·meas8.echo','14·meas8','milliseconds','kilometres','the satellite-height technique',
  q=>OK_r14meas8(qm(q.v,Q(150)),KM_r14meas8)&&F_r14meas8(q.v)<=20?{}:null,
  ()=>'that is the time a radar pulse takes from a satellite down to the sea and back, and light goes 300 kilometres a millisecond: find the distance down, in kilometres',
  (p,x)=>qm(x,Q(150)),
  (p,x)=>V3_r14meas8(qm(x,Q(150)),[[qm(x,Q(300)),'the time is not halved'],[qm(x,Q(75)),'the time is halved twice'],[qm(x,Q(3,20)),'the speed of light is taken as 300 kilometres a second']],KM_r14meas8));
/* satellite-height: the difference of the ranges at two frequencies, in millimetres, to the charged air's delay at the higher, k/f² */
T('14·meas8.iono','14·meas8','millimetres','millimetres','the satellite-height technique',
  (q,c)=>{ const s=pk([[12,6],[15,5],[10,6],[13,5]].filter(([a,b])=>F_r14meas8(q.v)<=2000&&OK_r14meas8(qm(q.v,Q(b*b,a*a-b*b)),MM_r14meas8))); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is how much longer a satellite’s range reads at '+p.b+' gigahertz than at '+p.a+'; the charged air high up delays each frequency by one constant over the frequency squared: find the delay in the range at '+p.a+' gigahertz, in millimetres',
  (p,x)=>qm(x,Q(p.b*p.b,p.a*p.a-p.b*p.b)),
  (p,x)=>V3_r14meas8(qm(x,Q(p.b*p.b,p.a*p.a-p.b*p.b)),[[qm(x,Q(p.a*p.a,p.a*p.a-p.b*p.b)),'the delay at the lower frequency is given'],[qm(x,Q(p.b,p.a-p.b)),'the frequencies are not squared'],[x,'the whole difference is taken as the delay']],MM_r14meas8));
/* satellite-height: air pressure above its usual value to how far it presses the sea down, a centimetre a hectopascal */
T('14·meas8.press','14·meas8','kilopascals','millimetres','the satellite-height technique',
  q=>F_r14meas8(q.v)<=10&&OK_r14meas8(qm(q.v,Q(100)),MM_r14meas8)?{}:null,
  ()=>'that is how far the air’s pressure over the sea stands above its usual value, and a hectopascal, a tenth of a kilopascal, more presses the sea down about a centimetre, which is taken off a satellite’s height: find how far the sea is pressed down, in millimetres',
  (p,x)=>qm(x,Q(100)),
  (p,x)=>V3_r14meas8(qm(x,Q(100)),[[qm(x,Q(10)),'the kilopascals are read as hectopascals'],[qd(x,Q(10)),'the pressure is divided, not multiplied'],[qm(x,Q(1000)),'a centimetre is taken as a hundred millimetres']],MM_r14meas8));
//@src
S('14·meas8.s_probe','14·meas8','kilopascals','a lowered probe',()=>{ const n=pk([500,1000,2000,3000,5000,8000]), w=pk(WHO); return {v:Q(n),story:w+' lowers a probe over a research ship’s side at '+AT()+': its pressure sensor reads '+n.toLocaleString('en-US')+' kilopascals of sea water above it.'}; });
S('14·meas8.s_air','14·meas8','kilopascals','air pressing on the sea',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3,10),Q(4,5)]), w=pk(WHO); return {v:n,story:w+' reads a barometer by the sea at '+AT()+': the air stands '+String(n.p/n.q)+' kilopascals above its usual pressure.'}; });
S('14·meas8.s_current','14·meas8','metres a second','a deep current',()=>{ const n=pk([Q(1,10),Q(1,5),Q(1,2),Q(3,10),Q(1)]), w=pk(WHO); return {v:n,story:w+' reads a current on an anchored line at '+AT()+': '+String(n.p/n.q)+' metres a second.'}; });
