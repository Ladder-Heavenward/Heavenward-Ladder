/* 23·elec2 How Does a Gadget Read a Pointer, a Tag or a Digit? (electrical engineering, rung 23). Techniques: scan-timing,
   crossing-share, two-roller, coil-tag, radio-tag, random-slot, read-head, fixed-count, add-distance, focal-stop. Numbers only from the
   page: 250 lines fifty times a second, 80 µs a line, a flash at 6470 µs giving line 80 and 7/8 across, 320 places a line; drops 3, 9, 6
   at columns 5, 6, 7; 36 slots read four ways, 144 counts a turn; field as 1/r³ and a coil tag’s power as 1/r⁶; a radio tag’s power as
   1/r², range as the root of the power; n tags in L slots, n(1/L)(1 − 1/L)ⁿ⁻¹ a slot; ink 1, 1, 3, 3 giving +2; C(6, 2) = 15; the image
   height h(d − f)/f. Other drops, distances, frames, ink amounts, lenses and sizes are made-up cases.
   No link: the add-distance technique asks which strokes lie in which shape, not an amount; counts per millimetre of ball need π. */
//@nl
const W_r23elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* scan-timing: the whole number of 80 µs line times gives the line */
nl('23·elec2.line',{cite:'the scan-timing technique',mk:()=>({}),
  say:(p,x,nm)=>'a screen draws 250 lines fifty times a second, 80 µs a line, and a light pen flashes '+nm+' µs after the top of the frame; give the line it points at, counting the first line as line 0',
  f:x=>{ const n=wh(x); return n&&n>=80&&n<20000?Q(Math.floor(n/80)):null; },
  w:x=>{ const n=x.p; return W_r23elec2(Q(Math.floor(n/80)),[['the lines are counted from 1',Math.floor(n/80)+1],['the remainder is given, not the line',n%80],['the time is divided by the number of lines, not the line time',Math.floor(n/250)]]); },
  ln:(x,p,r)=>qs(x)+' = 80 × '+r+' + '+(wh(x)%80)+', so line '+r});
/* scan-timing: the remainder over the line time gives the place along it */
nl('23·elec2.across',{cite:'the scan-timing technique',mk:()=>({}),
  say:(p,x,nm)=>'a screen draws a line every 80 µs, and a light pen flashes '+nm+' µs after the top of the frame; give how far across its line the pen is, as a share of the line',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<20000&&n%80?Q(n%80,80):null; },
  w:x=>{ const n=x.p, r=n%80; return W_r23elec2(Q(r,80),[['the share left to the end of the line is given',Q(80-r,80)],['the remainder is taken over 100 µs',Q(r,100)],['the time is taken over the whole frame',Q(n,20000)],['the counter’s places along the line, four to a microsecond, are given, not the share',Q(4*r)]]); },
  ln:(x,p,r)=>(wh(x)%80)+'/80 = '+r});
/* scan-timing: the counter's tick for a given number of places along a line */
nl('23·elec2.tick',{cite:'the scan-timing technique',mk:()=>({n:pick([160,320,640])}),
  say:(p,x,nm)=>'a screen spends '+nm+' µs drawing each line, and a light pen must tell '+p.n+' places along it; give how often, in µs, the counter must tick',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r23elec2(qd(x,Q(p.n)),[['the places are taken as ticks a microsecond',qd(Q(p.n),x)],['half the places are counted',qd(x,Q(p.n/2))],['the line time is given',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* crossing-share: the finger's place, the column positions weighted by their drops */
nl('23·elec2.finger',{cite:'the crossing-share technique',mk:()=>pick([{a:3,b:6},{a:2,b:4},{a:1,b:3},{a:4,b:2},{a:6,b:3},{a:2,b:5}]),
  say:(p,x,nm)=>'a finger lowers the coupling at three columns of a phone’s screen, columns 5, 6 and 7, by '+p.a+', '+nm+' and '+p.b+'; give the finger’s place in columns, the positions weighted by the drops',
  f:(x,p)=>{ const n=wh(x); return n&&n>=Math.max(p.a,p.b)&&n<=30?Q(5*p.a+6*n+7*p.b,p.a+n+p.b):null; },
  w:(x,p)=>{ const n=x.p; return W_r23elec2(Q(5*p.a+6*n+7*p.b,p.a+n+p.b),[['the column with the biggest drop is given',6],['the middle drop is left out of the total weight',Q(5*p.a+6*n+7*p.b,p.a+p.b)],['the side drops are swapped',Q(7*p.a+6*n+5*p.b,p.a+n+p.b)],['the sum is shared over the three columns, not the drops',Q(5*p.a+6*n+7*p.b,3)]]); },
  ln:(x,p,r)=>'(5 × '+p.a+' + 6 × '+qs(x)+' + 7 × '+p.b+') ÷ ('+p.a+' + '+qs(x)+' + '+p.b+') = '+r});
/* two-roller: a slotted wheel read by two gates a quarter slot apart gives four counts a slot */
nl('23·elec2.counts',{cite:'the two-roller technique',mk:()=>({}),
  say:(p,x,nm)=>'a mouse’s roller turns a wheel with '+nm+' slots, read by two light gates a quarter of a slot apart, so each slot gives four changes; give the counts a turn',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=240?Q(4*n):null; },
  w:x=>W_r23elec2(Q(4*x.p),[['each slot is counted once',x],['each gate is taken to count once a slot',Q(2*x.p)],['the four states are counted at both gates',Q(8*x.p)]]),
  ln:(x,p,r)=>qs(x)+' × 4 = '+r});
/* coil-tag: the field falls as the cube of the distance and the tag's power as the sixth power */
nl('23·elec2.coil',{cite:'the coil-tag technique',mk:()=>pick([{w:'power',u:'microwatts',k:64,s:[[8,'the power is taken to fall as the cube, like the field'],[4,'the power is taken to fall as the square, like a radio wave'],[2,'the power is taken to go as the distance']]},{w:'voltage',u:'millivolts',k:8,s:[[64,'the voltage is taken to fall as the sixth power, like the power'],[4,'the voltage is taken to fall as the square'],[2,'the voltage is taken to go as the distance']]}]),
  say:(p,x,nm)=>'a library tag with no battery, a few reader-coil sizes away, has a '+p.w+' of '+nm+' '+p.u+' in its coil; it is moved to half the distance, and the field falls as the cube of the distance, the tag’s power as the sixth power: give its new '+p.w+' in '+p.u,
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r23elec2(qm(x,Q(p.k)),p.s.map(([k,why])=>[why,qm(x,Q(k))]).concat([['the change is put the wrong way up',qd(x,Q(p.k))]])),
  ln:(x,p,r)=>qs(x)+' × 2'+(p.k===64?'⁶':'³')+' = '+r});
/* radio-tag: the range at which a tag just wakes goes as the square root of the reader's power */
nl('23·elec2.radio',{cite:'the radio-tag technique',mk:()=>pick([{P:Q(16),k:Q(4),r4:Q(2)},{P:Q(81),k:Q(9),r4:Q(3)},{P:Q(1,16),k:Q(1,4),r4:Q(1,2)}]),
  say:(p,x,nm)=>'a reader wakes a radio tag on a pallet out to '+nm+' m; its sent power is multiplied by '+qs(p.P)+', and the power a tag catches falls as the square of the distance: give the new range in metres',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r23elec2(qm(x,p.k),[['the range is taken to go as the power',qm(x,p.P)],['the echo’s fourth power is used, so the range goes as the fourth root',qm(x,p.r4)],['the root is put the wrong way up',qd(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × √'+qs(p.P)+' = '+r});
/* random-slot: two tags in a frame of L slots; the slots expected to hold exactly one answer */
nl('23·elec2.slots',{cite:'the random-slot technique',mk:()=>({}),
  say:(p,x,nm)=>'a reader calls a frame of '+nm+' slots, and two unread tags each pick a slot at random; give how many slots are expected to hold exactly one answer, 2 × (1 − 1/L) in all',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(2*(n-1),n):null; },
  w:x=>{ const n=x.p; return W_r23elec2(Q(2*(n-1),n),[['clashes are forgotten: both tags read',2],['the chance for one slot is given, not the count',Q(2*(n-1),n*n)],['only one tag is counted',Q(n-1,n)]]); },
  ln:(x,p,r)=>'2 × (1 − 1/'+qs(x)+') = '+r});
/* read-head: the signal is the change of ink amount from one column to the next */
nl('23·elec2.ink',{cite:'the read-head technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a magnetised digit passes a read head at a steady speed, and the amount of ink goes from '+p.k+' in one column to '+nm+' in the next; give the signal there, the change of the ink amount',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>W_r23elec2(Q(x.p-p.k),[['the ink amount is given, not its change',x],['the two amounts are added',Q(x.p+p.k)],['the change is halved over the two columns',Q(x.p-p.k,2)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* fixed-count: characters written as n gaps with exactly k wide, C(n, k) of them */
nl('23·elec2.choose',{cite:'the fixed-count technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a magnetic type writes each character as '+nm+' gaps, each narrow or wide, with exactly '+p.k+' wide; give how many characters it can write',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=14?Q(p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6):null; },
  w:(x,p)=>{ const n=x.p, r=p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6; return W_r23elec2(Q(r),[['the order of the wide gaps is counted',p.k===2?n*(n-1):n*(n-1)*(n-2)],['the gaps are multiplied by the wide ones',n*p.k],['one more wide gap is taken',p.k===2?n*(n-1)*(n-2)/6:n*(n-1)*(n-2)*(n-3)/24],['every gap is taken free, narrow or wide',Math.pow(2,n)]]); },
  ln:(x,p,r)=>'C('+qs(x)+', '+p.k+') = '+r});
sd('23·elec2.times','23·elec2','flash times, slots and gaps',()=>pick([pick([6470,1630,4060,8020,12350,16510,2470,9640]),pick([6,7,8,9,10,12]),pick([9,12,4,6,5,36,80,64])]));
//@st
const SI_r23elec2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23elec2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23elec2(v);
const V_r23elec2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23elec2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* focal-stop: a point's height off the axis to its height on the sensor, h(d − f)/f whatever its distance */
T('23·elec2.focal','23·elec2','millimetres','millimetres','the focal-stop technique',
  q=>{ const c=pk([[50,75],[40,100],[25,100],[60,80],[50,150],[40,60]].filter(([f,d])=>qf(q.v)<=200&&OK_r23elec2(qm(q.v,Q(d-f,f))))); return c?{f:c[0],d:c[1]}:null; },
  p=>'that is how far a point of a washer on a belt sits from a camera lens’s axis; a small stop at the focal point, '+p.f+' mm behind the lens, lets through only rays that came in parallel to the axis, and the sensor is '+p.d+' mm behind the lens: find the point’s height on the sensor in millimetres',
  (p,x)=>qm(x,Q(p.d-p.f,p.f)),
  (p,x)=>V_r23elec2(qm(x,Q(p.d-p.f,p.f)),[[qm(x,Q(p.d,p.f)),'the sensor’s distance is used whole, not past the focus'],[qm(x,Q(p.f,p.d-p.f)),'the ratio is put the wrong way up'],[qm(x,Q(p.d+p.f,p.f)),'the focal length is added to the sensor’s distance']]));
//@src
S('23·elec2.s_washer','23·elec2','millimetres','a washer on a belt',()=>{ const n=pk([4,6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' measures how far the edge of a washer on a belt sits from a camera’s axis at '+AT()+': '+n+' millimetres.'}; });
