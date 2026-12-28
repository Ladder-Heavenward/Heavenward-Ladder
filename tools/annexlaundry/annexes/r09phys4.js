/* 9·phys4 What Does a Camera Do in a Fraction of a Second? (physics, rung 9). Techniques: drum, interval, flash-plate, slit, lean,
   disc, smear, distance, sensor, squeeze, slice, footprint.
   Numbers only from the page: a clip of 10 s at 24 frames a second over 6 hours (90 s apart, 2,160 times faster); flashes a twentieth
   of a second apart, gaps growing by 2.45 cm (980 cm/s², 9.8 m/s²); a 24 mm frame crossed in 4 ms (6 mm/ms), a 2.4 mm slit; 3,000 rows
   read in a fiftieth of a second; 24 frames a second, an open angle of 180 degrees; 8 m/s, a 250th of a second, 500 pixels to the metre;
   posts at 5 m and 20 m; a shrink ratio of 5.6; 480 rows, 4 by 3 frame, 16 by 9 picture; 8 doubling slices, 255 levels; pixels of
   0.012 mm. Other clip lengths, rates, frames, travel times, angles, exposures, scales, shrink ratios, shapes, heights and lenses are
   made-up cases. New unit: pixels (a length in a picture; nothing in the live web counts picture pixels as a length), led out again by
   the footprint link to metres.
   No link: the drum technique's drift, 1/m − 1/n of a turn, has the product of the counts below it (1/156 on the page), far past the
   twelfths the engine shows. */
//@nl
const W_r09phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* distance: two equal things at d and x metres; the near one's image is x ÷ d times as tall, whatever the lens */
nl('9·phys4.near',{cite:'the distance technique',mk:()=>({d:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'two posts of the same height stand '+p.d+' m and '+nm+' m from a camera; give how many times as tall the nearer looks in the picture, whatever the lens',
  f:(x,p)=>qpos(x)&&qlt(Q(p.d),x)?qd(x,Q(p.d)):null,
  w:(x,p)=>W_r09phys4(qd(x,Q(p.d)),[['the ratio is turned upside down, as if far things looked bigger',qd(Q(p.d),x)],['the gap between the distances is given',qsub(x,Q(p.d))],['the ratio is squared, as for an area',qm(qd(x,Q(p.d)),qd(x,Q(p.d)))],['the distances are added',qa(x,Q(p.d))]]),
  ln:(x,p,r)=>'size ratio = far distance ÷ near distance = '+qs(x)+' ÷ '+p.d+' = '+r});
/* squeeze: rows of a narrower frame used when a wider picture is fitted with bands, rows × (frame shape ÷ picture shape) */
nl('9·phys4.bands',{cite:'the squeeze technique',mk:()=>pick([{f:'4 wide to 3 high',p:'16 wide to 9 high',s:Q(3,4)},{f:'4 wide to 3 high',p:'2 wide to 1 high',s:Q(2,3)},{f:'3 wide to 2 high',p:'2 wide to 1 high',s:Q(3,4)},{f:'16 wide to 9 high',p:'32 wide to 9 high',s:Q(1,2)}]),
  say:(p,x,nm)=>'a frame shaped '+p.f+' holds '+nm+' rows, and a picture shaped '+p.p+' is fitted into it with black bands above and below; give the rows the picture uses',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n<4) return null; const r=qm(x,p.s); return r.q===1?r:null; },
  w:(x,p)=>W_r09phys4(qm(x,p.s),[['the shapes are divided the wrong way round, giving more rows than the frame has',qd(x,p.s)],['the black rows are given, not the rows used',qsub(x,qm(x,p.s))],['the squeeze is taken to apply, which uses every row',x]]),
  ln:(x,p,r)=>'rows used = rows × frame shape ÷ picture shape = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* slice: k doubling slices make the levels 0 to 2ᵏ − 1, that is 2ᵏ levels */
nl('9·phys4.levels',{cite:'the slice technique',mk:()=>({}),
  say:(p,x,nm)=>'a mirror that is only on or off cuts each frame into '+nm+' slices whose lengths double, 1, 2, 4 and so on; give how many grey levels it can show, counting black',
  f:x=>{ const k=wh(x); return k>0&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r09phys4(Q(Math.pow(2,k)),[['the brightest level, one less, is given instead of the count',Math.pow(2,k)-1],['the slices are doubled, not two taken to their power',2*k],['the slice count is squared',k*k],['the longest slice is given',Math.pow(2,k-1)]]); },
  ln:(x,p,r)=>'levels = 2 to the power '+qs(x)+' = '+r});
/* lean: an image moving at x pixels a second across a sensor read top to bottom in 1/t of a second leans by x ÷ t pixels */
nl('9·phys4.lean',{cite:'the lean technique',mk:()=>({t:pick([10,20,25,30,50])}),
  say:(p,x,nm)=>'a moving thing’s image crosses a phone’s sensor at '+nm+' pixels a second, and the phone reads its rows top to bottom in a '+p.t+'th of a second; give how many pixels an upright edge leans, top to bottom',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>=p.t?qd(x,Q(p.t)):null; },
  w:(x,p)=>W_r09phys4(qd(x,Q(p.t)),[['the speed is multiplied by '+p.t+' instead of divided',qm(x,Q(p.t))],['the lean is halved, as if from the middle row',qd(x,Q(2*p.t))],['the speed is given as the lean',x],['the read time is taken as a tenth of a second',qd(x,Q(10))]]),
  ln:(x,p,r)=>'lean = speed × read time = '+qs(x)+' ÷ '+p.t+' = '+r});
sd('9·phys4.counts','9·phys4','distances, rows, slices and image speeds',()=>pick([pick([20,40,30,15]),pick([480,360,720,600]),pick([4,6,8]),pick([3000,4000,1500,2500])]));
//@st
const F_r09phys4=a=>a.p/a.q;
const V_r09phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||F_r09phys4(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['pixels']='pixel';
/* interval: hours an event takes to seconds between frames, event seconds ÷ (clip seconds × frame rate) */
T('9·phys4.interval','9·phys4','hours','seconds','the interval technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[10,24],[5,24],[10,25],[8,30],[12,25],[6,30]].filter(([s,r])=>{ const v=qm(q.v,Q(3600,s*r)); return nice(v)&&F_r09phys4(v)>=1&&F_r09phys4(v)<=3600; })); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is how long an event takes, to be played as a time-lapse clip '+p.s+' seconds long at '+p.r+' frames a second, the frames spread evenly over the event: find the interval between frames in seconds',
  (p,x)=>qm(x,Q(3600,p.s*p.r)),
  (p,x)=>V_r09phys4(qm(x,Q(3600,p.s*p.r)),[[qm(x,Q(3600,p.r)),'the event time is divided by the frame rate, not by the frames in the clip'],[qm(x,Q(60,p.s*p.r)),'the hours are turned into minutes, not seconds'],[qm(x,Q(3600,p.s)),'the event time is divided by the clip length only'],[qm(x,Q(p.s*p.r,3600)),'the frames are divided by the event time']]));
/* interval: the seconds between frames to how many times faster the clip plays, interval × frame rate */
T('9·phys4.faster','9·phys4','seconds','times','the interval technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const r=pk([24,25,30].filter(r=>{ const v=qm(q.v,Q(r)); return nice(v)&&F_r09phys4(v)>=2&&F_r09phys4(v)<=50000; })); return r?{r}:null; },
  p=>'that is the interval between the frames of a time-lapse played back at '+p.r+' frames a second, and the clip speeds the event up by the interval times the frame rate: find how many times faster the event plays',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r09phys4(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the interval is divided by the frame rate'],[x,'the interval alone is taken as the speed-up'],[qd(Q(p.r),x),'the frame rate is divided by the interval'],[qm(x,Q(60*p.r)),'the interval is taken in minutes']]));
/* flash-plate: the gap between two images, in cm, to a mean speed, gap ÷ time between flashes */
T('9·phys4.flash','9·phys4','centimetres','centimetres a second','the flash-plate technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([10,20,25,50].filter(n=>{ const v=qm(q.v,Q(n)); return nice(v)&&F_r09phys4(v)<=20000; })); return n?{n}:null; },
  p=>'that is the gap between two images of a falling ball on one plate, lit by a lamp that flashes every '+p.n+'th of a second: find the ball’s mean speed between the two flashes in centimetres a second',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r09phys4(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the gap is multiplied by the time between flashes'],[x,'the gap is taken as the speed'],[qm(x,Q(p.n*p.n)),'the gap is divided by the time squared, as for the speed gained'],[qm(x,Q(p.n,100)),'the centimetres are turned into metres']]));
/* flash-plate: how much the gap grows each flash, in cm, to the acceleration, growth ÷ time², in metres */
T('9·phys4.accel','9·phys4','centimetres','metres a second each second','the flash-plate technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([10,20,25].filter(n=>{ const v=qm(q.v,Q(n*n,100)); return nice(v)&&F_r09phys4(v)<=500; })); return n?{n}:null; },
  p=>'that is how much the gap between neighbouring images grows at each flash, on a plate lit every '+p.n+'th of a second; the growth over the time squared is the acceleration, and a metre is 100 centimetres: find it in metres a second each second',
  (p,x)=>qm(x,Q(p.n*p.n,100)),
  (p,x)=>V_r09phys4(qm(x,Q(p.n*p.n,100)),[[qm(x,Q(p.n,100)),'the growth is divided by the time once, not squared'],[qm(x,Q(p.n*p.n)),'the centimetres are not turned into metres'],[qm(x,Q(1,100*p.n*p.n)),'the growth is multiplied by the time squared'],[qm(x,Q(2*p.n*p.n,100)),'a 2 is put in, as in the falling distance']]));
/* slit: a slit's width in mm to each row's exposure in ms, width ÷ (frame height ÷ travel time) */
T('9·phys4.slit','9·phys4','millimetres','milliseconds','the slit technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[24,4],[24,3],[24,6],[24,8],[36,6],[36,4]].filter(([h,t])=>{ const v=qm(q.v,Q(t,h)); return F_r09phys4(q.v)<h&&nice(v); })); return c?{h:c[0],t:c[1]}:null; },
  p=>'that is the width of the slit between two curtains that each cross a '+p.h+' mm frame in '+p.t+' milliseconds; each row is open while the slit passes it, the width over the curtain’s speed: find each row’s exposure in milliseconds',
  (p,x)=>qm(x,Q(p.t,p.h)),
  (p,x)=>V_r09phys4(qm(x,Q(p.t,p.h)),[[Q(p.t),'the curtain’s travel time is taken as the exposure'],[qm(x,Q(p.h,p.t)),'the width is multiplied by the curtain’s speed'],[qd(x,Q(p.t)),'the width is divided by the travel time'],[qd(Q(p.h,p.t),x),'the speed is divided by the width']]));
/* disc: the open angle in degrees to each frame's exposure in seconds, angle ÷ 360 × one frame's time */
T('9·phys4.disc','9·phys4','degrees of angle','seconds','the disc technique',
  q=>{ if(!(q.v.p>0)||F_r09phys4(q.v)>=360) return null; const r=pk([24,25,30,48,50,60].filter(r=>nice(qm(q.v,Q(1,360*r))))); return r?{r}:null; },
  p=>'that is the open angle of a spinning disc shutter that turns once a frame in a film camera running at '+p.r+' frames a second; the film is exposed for that share of a turn of 360 degrees: find each frame’s exposure in seconds',
  (p,x)=>qm(x,Q(1,360*p.r)),
  (p,x)=>V_r09phys4(qm(x,Q(1,360*p.r)),[[qm(x,Q(1,360)),'the share of a turn is given, not the time'],[qm(x,Q(p.r,360)),'the share is multiplied by the frame rate, not by one frame’s time'],[Q(1,p.r),'the open angle is left out, as if the film were open the whole frame'],[qm(x,Q(1,180*p.r)),'the angle is taken over half a turn']]));
/* smear: a subject's speed to its smear in pixels, speed × exposure × scale */
T('9·phys4.smear','9·phys4','metres a second','pixels','the smear technique',
  q=>{ if(!(q.v.p>0)) return null; const cs=[]; for(const e of [125,250,500,1000]) for(const s of [250,500,1000]){ const v=qm(q.v,Q(s,e)); if(nice(v)&&F_r09phys4(v)>=1/2&&F_r09phys4(v)<=2000) cs.push({e,s}); } return pk(cs)||null; },
  p=>'that is the speed of a subject crossing a picture taken with an exposure of a '+p.e+'th of a second, at a scale of '+p.s.toLocaleString('en-US')+' pixels to the metre at its distance: find how far its image smears, in pixels',
  (p,x)=>qm(x,Q(p.s,p.e)),
  (p,x)=>V_r09phys4(qm(x,Q(p.s,p.e)),[[qm(x,Q(1,p.e)),'the scale is left out, giving metres run'],[qm(x,Q(p.e,p.s)),'the exposure and the scale are turned upside down'],[qm(x,Q(p.s)),'the exposure is left out'],[qm(x,Q(p.e*p.s)),'the speed is multiplied by the exposure’s number, not divided']]));
/* footprint: pixels across a thing to its size on the ground, pixels × pixel size × height ÷ focal length */
T('9·phys4.foot','9·phys4','pixels','metres','the footprint technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([['0.012',Q(3,250),12,50],['0.01',Q(1,100),10,40],['0.012',Q(3,250),24,100],['0.003',Q(3,1000),15,100],['0.01',Q(1,100),20,60]].filter(([t,s,f,h])=>nice(qm(q.v,qm(s,Q(h,f)))))); return c?{t:c[0],s:c[1],f:c[2],h:c[3]}:null; },
  p=>'that is a count of pixels across a thing on the ground, seen straight down from '+p.h+' m by a camera with pixels '+p.t+' mm across behind a lens of focal length '+p.f+' mm; one pixel covers its size times the height over the focal length: find the thing’s width in metres',
  (p,x)=>qm(x,qm(p.s,Q(p.h,p.f))),
  (p,x)=>V_r09phys4(qm(x,qm(p.s,Q(p.h,p.f))),[[qm(x,qm(p.s,Q(p.f,p.h))),'the height and the focal length are turned upside down'],[qm(x,Q(p.h,p.f)),'the pixel’s size is left out'],[qm(x,p.s),'the pixel’s size is taken as what it covers on the ground'],[qm(qm(p.s,Q(p.h,p.f)),Q(1)),'one pixel’s footprint is given, not the width']]));
/* sensor: a focal length on a small sensor to the full-size lens with the same view, × the shrink ratio */
T('9·phys4.crop','9·phys4','millimetres','millimetres','the sensor technique',
  q=>{ if(!(q.v.p>0)||F_r09phys4(q.v)>200) return null; const c=pk([['5.6',Q(28,5)],['2',Q(2)],['1.5',Q(3,2)],['2.7',Q(27,10)]].filter(([t,k])=>nice(qm(q.v,k)))); return c?{t:c[0],k:c[1]}:null; },
  p=>'that is the focal length of a lens on a small sensor whose shrink ratio, the full-size diagonal over its own, is '+p.t+': find the focal length that takes the same view on a full-size sensor, in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09phys4(qm(x,p.k),[[qd(x,p.k),'the focal length is divided by the shrink ratio'],[qa(x,p.k),'the shrink ratio is added'],[x,'the focal length is taken to give the same view on any sensor'],[qm(x,Q(3,2)),'the inch label’s one and a half is used instead']]));
//@src
S('9·phys4.s_event','9·phys4','hours','an event for a time-lapse',()=>{ const n=pk([2,3,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' sets a camera to film a flower opening at '+AT()+': the opening takes '+n+' hours.'}; });
S('9·phys4.s_run','9·phys4','metres a second','a running dog',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' photographs a dog running past at '+AT()+': it runs at '+n+' metres a second.'}; });
