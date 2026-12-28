/* 10·nav How Far Apart Must Aircraft Stay? (navigation, rung 10). Techniques: height, side, time-gap, wake, stay-within,
   lowest-height.
   Numbers only from the page: a band of 12,000 feet, height gaps of 2,000 and 1,000 feet; side gaps of 60, 50 and 30 nautical miles,
   offsets of 1 or 2, a nautical mile about 1.85 km; 10 minutes at 480 knots is 80 NM, 12 minutes 96, a follower 20 knots faster over
   5 hours; wake spacings 4, 5, 6, 5 and 3 NM, 150 knots, averages of 5 and 4; 389 of 400 minutes within 4 NM, at least 95%;
   a mast of 1,240 ft, 1,000 ft above it, radio reach 1.23 × √(height in feet), heights rounded up to a hundred.
   Other speeds, times, masts and radio needs are made-up cases. No new units.
   All techniques linked. */
//@nl
const W_r10nav=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* height: the levels in a band are its height over the gap, plus one */
nl('10·nav.levels',{cite:'the height technique',mk:()=>({g:pick([1,2,1,2])}),
  say:(p,x,nm)=>'a band of sky '+nm+' thousand feet high, bottom to top, is split into cruising levels a height gap of '+p.g+',000 feet apart; give how many levels it holds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.g&&n%p.g===0&&n<=200?Q(n/p.g+1):null; },
  w:(x,p)=>{ const k=x.p/p.g; return W_r10nav(Q(k+1),[['the bottom level is not counted',Q(k)],['the levels are counted as the gaps less one',Q(k-1)],['the gap is taken as twice as wide',Q(Math.floor(k/2)+1)],['the levels are doubled for the two directions',Q(2*k+2)]]); },
  ln:(x,p,r)=>'levels = '+qs(x)+',000 ÷ '+p.g+',000 + 1 = '+r});
/* wake: at one approach speed the aircraft landed an hour are the speed over the average spacing */
nl('10·nav.land',{cite:'the wake technique',mk:()=>({s:pick([3,4,5,6])}),
  say:(p,x,nm)=>'aircraft come in to land at '+nm+' knots, spaced by their wake classes '+p.s+' nautical miles apart on average; give how many land an hour',
  f:(x,p)=>{ const n=wh(x); return n&&n>=60&&n<=300?Q(n,p.s):null; },
  w:(x,p)=>W_r10nav(Q(x.p,p.s),[['the speed is multiplied by the spacing',Q(x.p*p.s)],['the speed is taken as a nautical mile a minute',Q(60,p.s)],['each spacing is counted before and behind an aircraft',Q(x.p,2*p.s)],['the spacing is taken off the speed',Q(x.p-p.s)]]),
  ln:(x,p,r)=>'landings an hour = speed ÷ spacing = '+qs(x)+' ÷ '+p.s+' = '+r});
/* wake: a line alternating heavy and light, heavy first; heavy then light 6 NM, light then heavy 3 */
nl('10·nav.stream',{cite:'the wake technique',mk:()=>({}),
  say:(p,x,nm)=>'a landing line of '+nm+' aircraft alternates heavy and light, a heavy first; a light behind a heavy needs 6 nautical miles and a heavy behind a light 3; give the stream length in nautical miles',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(6*Math.ceil((n-1)/2)+3*Math.floor((n-1)/2)):null; },
  w:x=>{ const n=x.p; return W_r10nav(Q(6*Math.ceil((n-1)/2)+3*Math.floor((n-1)/2)),[['every gap is given the heavy-then-light spacing',Q(6*(n-1))],['every gap is given the 3 of any other pair',Q(3*(n-1))],['a gap is counted for each aircraft, not between them',Q(6*Math.ceil(n/2)+3*Math.floor(n/2))],['the line is taken as grouped, heavies first, though it alternates',Q(4*(Math.ceil(n/2)-1)+6+3*(Math.floor(n/2)-1))]]); },
  ln:(x,p,r)=>{ const n=x.p; return Math.ceil((n-1)/2)+' × 6 + '+Math.floor((n-1)/2)+' × 3 = '+r; }});
/* stay-within: the minutes inside the figure over the minutes logged, in percent */
nl('10·nav.within',{cite:'the stay-within technique',mk:()=>({T:pick([400,200,100,100])}),
  say:(p,x,nm)=>'an aircraft’s distance from its route’s centre line is logged once a minute for '+p.T+' minutes, and '+nm+' of them are within the route’s navigation figure; give the share of the time inside, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n<p.T?Q(100*n,p.T):null; },
  w:(x,p)=>W_r10nav(Q(100*x.p,p.T),[['the minutes outside are counted',Q(100*(p.T-x.p),p.T)],['the count is taken as the percent',x],['the share is not turned into percent',Q(x.p,p.T)],['the minutes are put over a hundred',Q(x.p,100)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' × 100 = '+r+'%'});
/* lowest-height: the radio reach of a height in feet is 1.23 × its square root, in nautical miles */
nl('10·nav.reach',{cite:'the lowest-height technique',mk:()=>({}),
  say:(p,x,nm)=>'an aircraft flies '+nm+' hundred feet up, and the working rule gives its radio reach as 1.23 times the square root of its height in feet; give the reach in nautical miles',
  f:x=>{ const n=wh(x); if(!n) return null; const r=Math.round(Math.sqrt(n)); return r*r===n&&r>=1&&r<=8?Q(1230*r,100):null; },
  w:x=>{ const r=Math.round(Math.sqrt(x.p)); return W_r10nav(Q(1230*r,100),[['the 1.23 is left out',Q(10*r)],['the reach is counted twice, as if the beacon were as high',Q(2460*r,100)],['the hundreds are left off before the root is taken',Q(123*r,100)],['the 1.23 is added, not multiplied',qa(Q(10*r),Q(123,100))]]); },
  ln:(x,p,r)=>'1.23 × √'+(100*x.p)+' = 1.23 × '+(10*Math.round(Math.sqrt(x.p)))+' = '+r});
sd('10·nav.counts','10·nav','heights, speeds and counts of aircraft and minutes',()=>pick([pick([8,12,6,4,10,16,25,36]),pick([120,150,180,240]),pick([4,5,6,7,8]),pick([380,389,390,392,396]),pick([25,100,400,900,1600,2500])]));
//@st
const F_r10nav=a=>a.p/a.q;
const V_r10nav=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r10nav(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* time-gap: a ground speed to the miles a time gap is worth, speed × minutes ÷ 60 */
T('10·nav.gap','10·nav','knots','nautical miles','the time-gap technique',
  q=>{ if(!(q.v.p>0)||F_r10nav(q.v)>700) return null; const t=pk([10,12,15,20,5,30].filter(t=>nice(qm(q.v,Q(t,60))))); return t?{t}:null; },
  p=>'that is the ground speed of an airliner on an ocean track, and the one behind it is kept '+p.t+' minutes back; a time gap is a distance of speed times time: find the gap in nautical miles',
  (p,x)=>qm(x,Q(p.t,60)),
  (p,x)=>V_r10nav(qm(x,Q(p.t,60)),[[qm(x,Q(p.t)),'the minutes are not turned into hours'],[qm(x,Q(60,p.t)),'the speed is divided by the time'],[Q(8*p.t),'480 knots’ miles are used at any speed'],[qd(x,Q(p.t)),'the speed is divided by the minutes']]));
/* time-gap: the gap at the first point to the gap at the end, less the closing speed × the hours */
T('10·nav.close','10·nav','nautical miles','nautical miles','the time-gap technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r10nav(q.v)>400) return null; const k=pk([[20,5],[20,2],[10,3],[10,5],[30,2],[15,4]].filter(([d,T])=>F_r10nav(q.v)>d*T&&nice(qa(q.v,Q(-d*T))))); return k?{d:k[0],T:k[1]}:null; },
  p=>'that is the gap between two airliners on one track and one level as the first passes the first point; the follower is '+p.d+' knots faster, and the crossing lasts '+p.T+' hours more; the gap is least at the end: find it there, in nautical miles',
  (p,x)=>qa(x,Q(-p.d*p.T)),
  (p,x)=>V_r10nav(qa(x,Q(-p.d*p.T)),[[qa(x,Q(p.d*p.T)),'the faster follower is taken to open the gap'],[qa(x,Q(-p.d)),'one hour of closing is taken off'],[Q(p.d*p.T),'the closing alone is given'],[x,'the gap at the first point is taken to hold']]),{par:1});
/* side: an offset in nautical miles to metres, a nautical mile about 1.85 km */
T('10·nav.offset','10·nav','nautical miles','metres','the side technique',
  q=>q.v.p>0&&F_r10nav(q.v)<=5&&nice(qm(q.v,Q(1850)))?{}:null,
  ()=>'that is a deliberate step to the right of an ocean track’s centre line, tiny against the side gap between tracks; a nautical mile is about 1.85 kilometres: find the step in metres, to set beside a navigation error of a few metres',
  (p,x)=>qm(x,Q(1850)),
  (p,x)=>V_r10nav(qm(x,Q(1850)),[[qm(x,Q(1000)),'a nautical mile is taken as a kilometre'],[qm(x,Q(185)),'a place is lost turning kilometres into metres'],[qm(x,Q(3700)),'the step is doubled, as if both aircraft stepped aside'],[qd(Q(1850),x),'a nautical mile’s metres are divided by the step']]));
/* lowest-height: the tallest obstacle to the leg’s lowest height, the greater of it + 1,000 and the radio’s need, rounded up to a hundred */
T('10·nav.floor','10·nav','feet','feet','the lowest-height technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p>6000) return null; const R=pk([1600,2500,3000,1200,2000,4000]); return {R}; },
  p=>'that is the tallest thing near a leg flown by a radio beacon, which must be cleared by 1,000 feet, and the radio needs the aircraft at least '+p.R.toLocaleString('en-US')+' feet up to hear the beacon at the leg’s far end; the leg must meet both, rounded up to the next hundred feet: find its lowest height in feet',
  (p,x)=>Q(Math.ceil(Math.max(x.p+1000,p.R)/100)*100),
  (p,x)=>{ const up=v=>Math.ceil(v/100)*100; return V_r10nav(Q(up(Math.max(x.p+1000,p.R))),[[Q(x.p+1000),x.p+1000>=p.R?'the height is not rounded up':'the radio’s need is left out'],[Q(up(p.R)),'the obstacle is left out'],[Q(up(Math.min(x.p+1000,p.R))),'the lesser need is taken, not the greater'],[Q(up(x.p+2000)),'the clearance is counted twice'],[Q(up(x.p+p.R)),'the two needs are added']]); },{par:1});
//@src
S('10·nav.s_speed','10·nav','knots','an airliner’s ground speed',()=>{ const n=pk([420,450,480,500,510,540]), w=pk(WHO); return {v:Q(n),story:w+' reads an airliner’s ground speed over the ocean at '+AT()+': '+n+' knots.'}; });
S('10·nav.s_mast','10·nav','feet','a mast near a leg',()=>{ const n=pk([620,880,1240,1450,1800,2050]), w=pk(WHO); return {v:Q(n),story:w+' finds the tallest thing near a planned leg on a chart at '+AT()+': a mast '+n.toLocaleString('en-US')+' feet high.'}; });
