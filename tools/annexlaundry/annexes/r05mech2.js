/* 5·mech2 How Can Gears Add, Subtract and Divide? (gears and drives, rung 5). Techniques: gear-size, ride-along, averaging, heading,
   near-match, two-thread, hole-circle, creeping-plate, rolling-cut.
   Numbers only from the page: a 27 inch wheel, chainrings 50 and 34, cogs 11, 12, 28 and 32; 90 pedal turns a minute becoming 90 · 12/11
   after a shift; a sun of 24, planets of 24 and a ring of 72, the carrier a quarter of the sun (the 30 and 60, 12 and 60 sets are
   made-up cases that fit the same way); a differential carrier at 10 with wheels at 11 and 9 or 20 and 0; a heading pointer turning half
   the difference of the wheels; a flexing ring of 200 in 202 (a hundredth), a wobbling disc of 9 lobes in 10 pins (a ninth), a worm on a
   40-tooth wheel; threads of 1.0 and 0.9 mm (1.25 and 1.0 a made-up case); a 40 to 1 dividing head; a hob turning the blank a
   twenty-fourth times the change gears.
   No link: the creeping-plate technique needs two counts and a signed plate rate, 40 · (M − N) over M, beyond one number in hand. */
//@nl
const W_r05mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gear-size: a wheel's diameter in inches times the chainring over the cog */
nl('5·mech2.size',{cite:'the gear-size technique',mk:()=>({f:pick([50,34]),c:pick([11,12,16,28,32])}),
  say:(p,x,nm)=>'a bicycle has a chainring of '+p.f+' teeth, a cog of '+p.c+' teeth and a wheel '+nm+' inches across; give the gear’s big-wheel size in inches',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<10||n>60) return null; const v=Q(n*p.f,p.c); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r05mech2(Q(n*p.f,p.c),[['the cog is put over the chainring',Q(n*p.c,p.f)],['the wheel’s own size is given',Q(n)],['the wheel is taken as its radius, half across',Q(n*p.f,2*p.c)],['the teeth are added to the wheel',Q(n+p.f-p.c)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.f+'/'+p.c+' = '+r});
/* averaging: the carrier turns the mean of the two side shafts, so the other side is twice the carrier less this side */
nl('5·mech2.diff',{cite:'the averaging technique',mk:()=>({c:pick([10,10,12,15,20])}),
  say:(p,x,nm)=>'a differential’s carrier, between two equal side gears, makes '+p.c+' turns while one side shaft makes '+nm+'; give the turns of the other side shaft',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<2*p.c&&n!==p.c?Q(2*p.c-n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05mech2(Q(2*p.c-n),[['the carrier is taken as the sum, not the mean',p.c-n],['the two sides are taken to turn alike',n],['the other side is taken to turn as the carrier',p.c],['the mean of this side and the carrier is taken',Q(n+p.c,2)]]); },
  ln:(x,p,r)=>'2 · '+p.c+' − '+qs(x)+' = '+r});
/* heading: the pointer turns half the difference of the two road wheels' turns */
nl('5·mech2.head',{cite:'the heading technique',mk:()=>({}),
  say:(p,x,nm)=>'on a chariot with wheels as wide as they are apart, the right road wheel has made '+nm+(x&&x.p===1&&x.q===1?' turn':' turns')+' more than the left; give the turns the pointer makes back',
  f:x=>qpos(x)&&x.q<=6&&x.p<=400?qm(x,Q(1,2)):null,
  w:x=>W_r05mech2(qm(x,Q(1,2)),[['the whole difference is taken, not half',x],['the difference is doubled',qm(x,Q(2))],['the difference is halved twice',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'half the difference: '+qs(x)+' ÷ 2 = '+r});
/* hole-circle: to divide a circle into N parts with a 40 to 1 worm, turn the crank 40 over N turns */
nl('5·mech2.crank',{cite:'the hole-circle technique',mk:()=>({}),
  say:(p,x,nm)=>'a dividing head turns its blank by a worm and wheel of 40 to 1, and the blank is to be divided into '+nm+' equal parts; give the crank turns between cuts',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>60||40%n===0) return null; const v=Q(40,n); return v.q<=12?v:null; },
  w:x=>{ const n=wh(x), fl=Math.floor(40/n); return W_r05mech2(Q(40,n),[['the 40 over the parts is turned upside down',Q(n,40)],['one crank turn is taken for each part',Q(1)],['the part of a turn is left out',fl],['the part of a turn is rounded up to a whole turn',fl+1]]); },
  ln:(x,p,r)=>'40 ÷ '+qs(x)+' = '+r});
/* rolling-cut: a one-thread hob turns the blank on one tooth a turn; the change gears are that, 1 over N, divided by the machine's 1/24 */
nl('5·mech2.hob',{cite:'the rolling-cut technique',mk:()=>({h:pick([1,1,2])}),
  say:(p,x,nm)=>'a hobbing machine’s fixed gears turn the blank a twenty-fourth of a turn for each turn of '+(p.h===1?'a one-thread hob':'a two-thread hob')+', times the change gears’ fraction, and the gear to be cut has '+nm+' teeth; give the change gears’ fraction',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<12||n>99) return null; const v=Q(24*p.h,n); return v.q<=12?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r05mech2(Q(24*p.h,n),[['the fraction is turned upside down',Q(n,24*p.h)],[p.h===1?'the hob is taken to have two threads':'the second thread is forgotten',Q(p.h===1?48:24,n)],['the 24 is taken as a twelfth',Q(12*p.h,n)]]); },
  ln:(x,p,r)=>(p.h===1?'':'2 · ')+'24/'+qs(x)+' = '+r});
sd('5·mech2.counts','5·mech2','cogs, wheel turns and parts of a circle',()=>pick([pick([26,27,28,24,20]),pick([2,4,6,9,11]),pick([6,16,24,30,36,40,48]),pick([30,36,40,60])]));
//@st
const F_r05mech2=a=>a.p/a.q;
/* gear-size: pedal turns for a stretch of road, after a shift from cog a to cog b: the big-wheel size changes by a over b, the turns inversely */
T('5·mech2.shift','5·mech2','turns','turns','the gear-size technique',
  (q,_c)=>{ const c=pk([[11,12],[12,11],[28,32],[32,28],[16,12],[12,16],[11,16],[16,11],[12,28],[28,12]].filter(([a,b])=>nice(qm(q.v,Q(b,a)))&&F_r05mech2(q.v)>=2&&F_r05mech2(q.v)<=2000)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that many pedal turns carry a bicycle along a stretch of road with its chain on a cog of '+p.a+' teeth; after a shift to a cog of '+p.b+' teeth the big-wheel size changes by '+p.a+' over '+p.b+': find the pedal turns for the same stretch',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>[[qm(x,Q(p.a,p.b)),'the cogs are taken the wrong way up'],[x,'the pedal turns are kept as they were'],[qa(x,Q(p.b-p.a)),'the difference of the teeth is added to the turns']]);
/* ride-along: a sun's rate to the carrier's with the ring held, sun over sun plus ring */
T('5·mech2.ride','5·mech2','turns a minute','turns a minute','the ride-along technique',
  q=>{ const c=pk([[24,72],[24,72],[30,60],[12,60]].filter(([s,r])=>nice(qm(q.v,Q(s,s+r))))); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is how fast the sun gear turns in a gear set with a sun of '+p.s+' teeth, planets of '+((p.r-p.s)/2)+' riding on a carrier, and a ring of '+p.r+' inside teeth held still: find the carrier’s turning rate',
  (p,x)=>qm(x,Q(p.s,p.s+p.r)),
  (p,x)=>[[qm(x,Q(p.s,p.r)),'the ring over the sun is taken as a plain pair'],[qm(x,Q(p.r,p.s+p.r)),'the share for a held sun is used'],[qm(x,Q(p.s+p.r,p.s)),'the fraction is turned upside down']]);
/* near-match: a motor's rate to the output's, by the difference of two counts over the output's teeth, or one tooth a worm turn */
T('5·mech2.near','5·mech2','turns a minute','turns a minute','the near-match technique',
  q=>{ const c=pk([['flex',100],['wobble',9],['worm',40]].filter(([k,d])=>nice(qd(q.v,Q(d)))&&F_r05mech2(q.v)>=d/2)); return c?{k:c[0],d:c[1]}:null; },
  p=>'that is how fast the motor turns '+(p.k==='flex'?'the oval cam of a flexing drive, a thin ring of 200 outside teeth inside a held ring of 202 inside teeth':p.k==='wobble'?'the wobble of a disc with 9 lobes rolling inside a held ring of 10 pins':'a worm with one thread meshing a wheel of 40 teeth')+': find the '+(p.k==='worm'?'wheel’s turning rate':'output’s turning rate, the other way'),
  (p,x)=>qd(x,Q(p.d)),
  (p,x)=>p.k==='flex'?[[qm(x,Q(100,101)),'the ratio is taken as 200 over 202'],[qd(x,Q(200)),'the difference of 2 is left out'],[qd(x,Q(202)),'the held ring’s teeth are used']]
    :p.k==='wobble'?[[qm(x,Q(9,10)),'the lobes over the pins are taken as a plain pair'],[qd(x,Q(10)),'the pins are counted, not the lobes'],[qm(x,Q(10,9)),'the drive is taken to speed up']]
    :[[qm(x,Q(40)),'the wheel is taken to turn faster'],[qd(x,Q(20)),'two teeth are taken to pass at each turn'],[x,'a tooth a turn is taken as a turn a turn']]);
/* two-thread: turns of a spindle carrying two threads of the same hand to millimetres the nut moves, the difference of the advances */
T('5·mech2.thread','5·mech2','turns','millimetres','the two-thread technique',
  q=>{ const c=pk([[Q(1),Q(9,10)],[Q(1),Q(9,10)],[Q(5,4),Q(1)]].filter(([a,b])=>nice(qm(q.v,qa(a,qn(b))))&&F_r05mech2(q.v)<=400)); return c?{a:c[0],b:c[1]}:null; },
  p=>'a spindle carries two threads of the same hand, one in the frame advancing '+(p.a.q===4?'1.25':'1.0')+' mm a turn and one in a nut that cannot turn advancing '+(p.b.q===10?'0.9':'1.0')+' mm a turn back, and the spindle is turned that far: find how far the nut moves against the frame, in millimetres',
  (p,x)=>qm(x,qa(p.a,qn(p.b))),
  (p,x)=>[[qm(x,qa(p.a,p.b)),'the advances are added, as for threads of opposite hands'],[qm(x,p.a),'only the frame’s thread is counted'],[qm(x,p.b),'only the nut’s thread is counted']]);
//@src
S('5·mech2.s_pedal','5·mech2','turns','pedal turns along a road',()=>{ const n=pk([66,77,84,88,90,96,99,132]), w=pk(WHO); return {v:Q(n),story:w+' counts the pedal turns along a stretch of road at '+AT()+': '+n+' turns.'}; });
S('5·mech2.s_motor','5·mech2','turns a minute','a motor’s rate',()=>{ const n=pk([600,1200,1800,3000,3600]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on a small motor for a robot arm at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('5·mech2.s_screw','5·mech2','turns','turns of a fine adjusting screw',()=>{ const n=pk([1,2,3,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' turns the adjusting knob of a mirror mount at '+AT()+' by '+n+' turn'+(n===1?'':'s')+'.'}; });
