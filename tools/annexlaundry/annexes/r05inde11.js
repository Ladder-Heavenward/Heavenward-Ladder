/* 5·inde11 How Many Bottles a Minute Can a Filling Line Fill and Cap? (industrial engineering, rung 5: fractions allowed).
   Techniques: rotary-filler, capping, seaming, speed-profile. Numbers only from the page: 60 valves, a fill share of 3/4, 4 seconds
   to run in, 16/3 s a turn, 11.25 turns and 675 bottles a minute; an 18-head capper at 37.5 turns; caps 28 mm across at 1.4 N·m,
   100 N at the rim; a seamer of 18 heads at 1,800 cans a minute, teardowns every four hours, 24,000 a head; overlap 1.2 over an
   inside length of 2.5 mm, 48%; a filler of 600 a minute, machines at 110% to 130%, a 2-minute stop, 1,200 bottles, cleared at 60
   a minute in 20 minutes (10 at 120%). Other heads, fill times, cap widths and seamers are stated cases.
   All techniques linked. */
//@nl
const W_r05inde11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rotary-filler: heads times turns a minute, the turns capped by the fill share over the fill time */
nl('5·inde11.rate',{cite:'the rotary-filler technique',mk:()=>({t:pick([3,4,4,5,6])}),
  say:(p,x,nm)=>'a rotary filler has '+nm+' heads, each able to fill only in 3/4 of a turn, and the drink takes '+p.t+' seconds to run in; give the most bottles a minute it can fill',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=200?qm(Q(n),Q(45,p.t)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05inde11(qm(Q(n),Q(45,p.t)),[['the whole turn is taken as filling time',qm(Q(n),Q(60,p.t))],['the fill time is multiplied by the fill share, not divided',qm(Q(n),Q(80,p.t))],['the turns a minute are given, not the bottles',Q(45,p.t)],['the bottles a second are given',qm(Q(n),Q(3,4*p.t))]]); },
  ln:(x,p,r)=>'heads × fill share ÷ fill time × 60 = '+qs(x)+' × 3/4 ÷ '+p.t+' × 60 = '+r});
/* rotary-filler: a capper keeping up with a filler turns at the filler's rate over its heads */
nl('5·inde11.capper',{cite:'the rotary-filler technique',mk:()=>({h:pick([12,18,18,24])}),
  say:(p,x,nm)=>'a capper of '+p.h+' heads, each closing one bottle a turn, must keep up with a filler of '+nm+' bottles a minute; give the turns a minute its carousel must make',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(p.h))?qd(x,Q(p.h)):null,
  w:(x,p)=>W_r05inde11(qd(x,Q(p.h)),[['the bottles are multiplied by the heads',qm(x,Q(p.h))],['the heads are divided by the bottles',qd(Q(p.h),x)],['the turns a second are given',qd(x,Q(60*p.h))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+r});
/* speed-profile: a machine beside the key machine is rated at a share above it */
nl('5·inde11.rated',{cite:'the speed-profile technique',mk:()=>({c:pick([110,115,120,130])}),
  say:(p,x,nm)=>'a filling line is built around a key machine of '+nm+' bottles a minute, and a machine beside it is rated at '+p.c+'% of the key machine’s speed; give that machine’s rated speed, in bottles a minute',
  f:(x,p)=>qpos(x)?qm(x,Q(p.c,100)):null,
  w:(x,p)=>W_r05inde11(qm(x,Q(p.c,100)),[['every machine is rated at the key machine’s speed',x],['only the spare speed is given',qm(x,Q(p.c-100,100))],['the percent is added as bottles',qa(x,Q(p.c))],['the key machine’s speed is divided by the share',qd(x,Q(p.c,100))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.c+'/100 = '+r});
sd('5·inde11.counts','5·inde11','heads and bottles a minute',()=>pick([pick([24,36,48,60,72]),pick([600,675,720,360,540,240])]));
//@st
const V_r05inde11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['cans']='can';
const qlt0_r05inde11=v=>v.p*2<5*v.q;
/* rotary-filler: seconds a drink takes to run in to the most turns a minute, the fill share 3/4 of a turn */
T('5·inde11.turns','5·inde11','seconds','turns a minute','the rotary-filler technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=60&&nice(qd(Q(45),q.v))?{}:null,
  ()=>'that is how long a drink takes to run into a bottle on a rotary filler, and a head can fill only in the 3/4 of each turn left after the bottle is put on and taken off: find the most turns a minute the carousel can make',
  (p,x)=>qd(Q(45),x),
  (p,x)=>V_r05inde11(qd(Q(45),x),[[qd(Q(60),x),'the whole turn is taken as filling time'],[qd(Q(80),x),'the fill time is multiplied by 3/4, not divided'],[qd(Q(3,4),x),'the turns a second are given, not a minute']]));
/* capping: the twist on a cap to the push at its rim, a twist being a push times its distance from the centre */
T('5·inde11.rim','5·inde11','newton metres of turning push','newtons','the capping technique',
  q=>{ const d=pk([20,28,28,40,50].filter(d=>qf(q.v)<=50&&nice(qm(q.v,Q(2000,d))))); return d?{d}:null; },
  p=>'that is the twist a capper puts on a screw cap '+p.d+' mm across, and a twist is a push times its distance from the turning centre: find the push round the cap’s rim, in newtons',
  (p,x)=>qm(x,Q(2000,p.d)),
  (p,x)=>V_r05inde11(qm(x,Q(2000,p.d)),[[qm(x,Q(1000,p.d)),'the whole width is used, not the distance from the centre'],[qm(x,Q(2,p.d)),'the millimetres are not turned into metres'],[qm(x,Q(p.d,2000)),'the twist is multiplied by the distance, not divided']]));
/* seaming: minutes between teardowns to the cans each head closes, a seamer of H heads closing R cans a minute */
T('5·inde11.teardown','5·inde11','minutes','cans','the seaming technique',
  (q,c)=>{ const m=pk([[1800,18],[1800,18],[1200,12],[600,10],[900,6]].filter(m=>qf(q.v)<=600&&nice(qm(q.v,Q(m[0],m[1])))&&qf(q.v)*m[0]/m[1]<=99999)); return m?{R:m[0],H:m[1]}:null; },
  p=>'that is the time between teardown checks on a can seamer of '+p.H+' heads that closes '+p.R.toLocaleString('en-US')+' cans a minute: find the cans each head closes before the next check',
  (p,x)=>qm(x,Q(p.R,p.H)),
  (p,x)=>V_r05inde11(qm(x,Q(p.R,p.H)),[[qm(x,Q(p.R)),'every head’s cans are counted, not one head’s'],[qm(x,Q(p.H)),'the minutes are multiplied by the heads'],[Q(p.R,p.H),'one minute’s cans a head are given']]));
/* seaming: millimetres of hook overlap to the overlap share of a 2.5 mm inside seam length, in percent */
T('5·inde11.overlap','5·inde11','millimetres','percent','the seaming technique',
  (q,c)=>q.v.p>0&&qlt0_r05inde11(q.v)&&nice(qm(q.v,Q(40)))?{}:null,
  ()=>'that is how far a can’s hook and its lid’s hook run side by side inside a double seam whose inside length is 2.5 mm: find the overlap share, in percent',
  (p,x)=>qm(x,Q(40)),
  (p,x)=>V_r05inde11(qm(x,Q(40)),[[qm(x,Q(2,5)),'the share is not turned into percent'],[qd(Q(250),x),'the share is turned upside down'],[qm(x,Q(100)),'the seam’s inside length is left out']]));
/* speed-profile: minutes a machine beside the key machine stops to the minutes it takes to clear the store, at its spare speed */
T('5·inde11.catchup','5·inde11','minutes','minutes','the speed-profile technique',
  q=>{ const c=pk([110,110,120,115,130].filter(c=>qf(q.v)<=30&&nice(qm(q.v,Q(100,c-100))))); return c?{c}:null; },
  p=>'that is how long a machine beside a filling line’s key machine stands stopped while the key machine runs on into the conveyor store; the stopped machine is rated at '+p.c+'% of the key machine’s speed: find how long it takes to clear the store after it restarts, in minutes',
  (p,x)=>qm(x,Q(100,p.c-100)),
  (p,x)=>V_r05inde11(qm(x,Q(100,p.c-100)),[[x,'the store is taken to clear in the time it filled'],[qm(x,Q(100,p.c)),'the store is taken to clear at the machine’s full rate'],[qm(x,Q(p.c-100,100)),'the stop is multiplied by the spare share, not divided']]));
//@src
S('5·inde11.s_fill','5·inde11','seconds','a drink running into a bottle',()=>{ const n=pk([3,4,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' times a soft drink running into a bottle on a filler at '+AT()+': '+n+' seconds.'}; });
S('5·inde11.s_stop','5·inde11','minutes','a labeller’s stop',()=>{ const n=pk([1,2,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' logs a stop of the labeller on a bottling line at '+AT()+': '+n+' minute'+(n===1?'':'s')+'.'}; });
S('5·inde11.s_cap','5·inde11','newton metres of turning push','a capper’s setting',()=>{ const n=pk([[Q(7,5),'1.4'],[Q(2),'2'],[Q(1),'1']]), w=pk(WHO); return {v:n[0],story:w+' reads a capper’s clutch setting at '+AT()+': each cap is tightened to '+n[1]+' newton metre'+(n[1]==='1'?'':'s')+'.'}; });
