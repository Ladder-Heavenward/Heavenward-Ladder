/* 5·auto2 How Do Gears Trade Speed for Pull in a Car? (car, rung 5: inputs and answers kept whole; the page's own ratios 3.5, 2.25,
   1.5, 0.75 and 3.9 and grip shares 0.8 and 0.4 are stated as the page writes them). Techniques: gearbox, final-drive, speed, pull.
   Numbers only from the page: always-meshed pair 24 driving 36 (1.5); first 18 driving 42 (3.5), second 24 driving 36 (2.25), third 30
   driving 30 (1.5), fifth 40 driving 20 (0.75); every pair adds to 60 teeth; pinion 10, crown wheel 39 (3.9), 10 and 40 meeting the same
   four teeth (the axle station also takes that even 4 to 1 pair as a case); tyres make 500 turns a kilometre, 2 m a turn, km/h = wheel turns a minute × 2 × 60 ÷ 1000; 80 kW, pull = power ÷ speed;
   7 kN on the driving wheels, grip share about 0.8 dry and 0.4 wet. Engine speeds, powers and road speeds in sources and cases are
   made-up teaching numbers. All techniques linked. */
//@nl
const W_r05auto2=(r,c)=>{ const o=[]; for(const [why,v] of c.concat([['one too many is counted at the end',r+1],['one too few is counted',r-1],['the count is doubled',2*r],['two too many are counted',r+2]])){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>99999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* gearbox: every pair spans the same gap between the shafts, so its teeth add to 60 */
nl('5·auto2.mate',{cite:'the gearbox technique',mk:()=>({}),
  say:(p,x,nm)=>'in a layshaft gearbox every pair of gears spans the same gap between the two shafts, so each pair’s teeth add to 60; one gear of a pair has '+nm+' teeth: give the teeth of the other',
  f:x=>{ const n=wh(x); return n!==null&&n>=12&&n<=48?Q(60-n):null; },
  w:x=>{ const n=wh(x); return W_r05auto2(60-n,[['the two gears are taken as the same size',n],['the 60 is shared out evenly',30],['the teeth are added to 60, not taken from it',60+n],['the gap is taken as 50 teeth',50-n]]); },
  ln:(x,p,r)=>'60 − '+qs(x)+' = '+r});
/* final-drive: a pinion of p teeth on a crown wheel of c; each pinion tooth meets c ÷ gcd(p, c) crown wheel teeth */
const G_r05auto2=(a,b)=>b?G_r05auto2(b,a%b):a;
nl('5·auto2.hunt',{cite:'the final-drive technique',mk:()=>({p:pick([9,10,11,12])}),
  say:(p,x,nm)=>'an axle pair has a pinion of '+p.p+' teeth turning a crown wheel of '+nm+' teeth; give how many different crown wheel teeth each pinion tooth meets as they run',
  f:(x,p)=>{ const c=wh(x); return c!==null&&c>=p.p+2&&c<=120?Q(c/G_r05auto2(p.p,c)):null; },
  w:(x,p)=>{ const c=wh(x), g=G_r05auto2(p.p,c), r=c/g; return W_r05auto2(r,[['each pinion tooth is taken to meet every crown wheel tooth',c],['the shared factor of the two counts is given',g],['the pinion’s own teeth are counted',p.p],['the crown wheel’s teeth are divided by the pinion’s, any part dropped',Math.floor(c/p.p)],['the two counts are multiplied',p.p*c]]); },
  ln:(x,p,r)=>{ const g=G_r05auto2(p.p,wh(x)); return 'the counts '+p.p+' and '+qs(x)+' share '+g+'; '+qs(x)+' ÷ '+g+' = '+r; }});
/* speed: road speed is in direct proportion to engine speed in one gear */
nl('5·auto2.per',{cite:'the speed technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a car gives '+nm+' km/h in one gear for each thousand turns a minute of its engine; give its road speed in that gear at '+(p.k*1000).toLocaleString('en-US')+' turns a minute',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=5&&s<=60?Q(s*p.k):null; },
  w:(x,p)=>{ const s=wh(x), k=p.k; return W_r05auto2(s*k,[['the thousands are added, not multiplied',s+k],['one thousand too few is counted',s*(k-1)],['one thousand too many is counted',s*(k+1)],['the speed is kept as at a thousand',s]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
sd('5·auto2.counts','5·auto2','teeth and speeds',()=>pick([pick([18,20,24,30,36,40,42]),pick([8,9,10,12,15,20]),pick([39,40,45,50])]));
//@st
/* gearbox: engine turns a minute to output shaft turns a minute, through the always-meshed pair and the chosen pair */
const GB_r05auto2=[['first',18,42,Q(7,2),'3.5'],['second',24,36,Q(9,4),'2.25'],['third',30,30,Q(3,2),'1.5'],['fifth',40,20,Q(3,4),'0.75']];
const V_r05auto2=(r,c)=>{ const o=[]; for(const [v,why] of c.concat([[qm(r,Q(2)),'the answer is doubled at the end'],[qd(r,Q(2)),'the answer is halved at the end'],[qm(r,Q(10)),'a place is slipped']])){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
T('5·auto2.box','5·auto2','turns a minute','turns a minute','the gearbox technique',
  (q,c)=>{ if(q.v.q!==1) return null; const g=pk(GB_r05auto2.filter(g=>{ const v=qd(q.v,g[3]); return v.q===1&&v.p>=100&&v.p<=12000; })); return g?{g:g[0],a:g[1],b:g[2],k:g[3],s:g[4]}:null; },
  p=>'that is how fast an engine turns, driving a layshaft gearbox in '+p.g+' gear: the always-meshed pair has 24 teeth driving 36, the chosen pair '+p.a+' driving '+p.b+', and the two multiply to a ratio of '+p.s+' engine turns for one turn of the output shaft: find how fast the output shaft turns, in turns a minute',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r05auto2(qd(x,p.k),[[qm(x,p.k),'the engine’s turns are multiplied by the ratio, not divided'],[qd(x,Q(p.b,p.a)),'only the chosen pair is used, the always-meshed pair left out'],[qd(x,Q(3,2)),'only the always-meshed pair is used'],[x,'the box is taken as locked straight through, as in fourth'],[qm(x,Q(2)),'the shaft is taken to turn twice as fast as the engine']]));
/* final-drive: output shaft turns a minute to wheel turns a minute, a pinion of 10 on a crown wheel of 39 */
T('5·auto2.axle','5·auto2','turns a minute','turns a minute','the final-drive technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<100||q.v.p>12000) return null; const c2=pk([39,40].filter(c=>(q.v.p*10)%c===0)); return c2?{c:c2,s:c2===39?'3.9':'4'}:null; },
  p=>'that is how fast a gearbox’s output shaft turns, driving the axle pair: a pinion of 10 teeth turning a crown wheel of '+p.c+', a ratio of '+p.s+': find how fast the driving wheels turn, in turns a minute',
  (p,x)=>qm(x,Q(10,p.c)),
  (p,x)=>V_r05auto2(qm(x,Q(10,p.c)),[[qm(x,Q(p.c,10)),'the shaft’s turns are multiplied by the ratio'],[x,'the axle pair is left out'],[qd(x,Q(p.c)),'the pinion’s 10 teeth are left out'],[qd(x,Q(p.c===39?3:5)),p.c===39?'the ratio is rounded down to 3':'the ratio is taken as 5'],[qd(x,Q(2)),'the ratio is taken as 2']]));
/* speed: wheel turns a minute to road speed, 2 m a turn, 60 minutes an hour, 1000 m a kilometre */
T('5·auto2.roll','5·auto2','turns a minute','kilometres an hour','the speed technique',
  (q,c)=>q.v.q===1&&q.v.p%25===0&&q.v.p>=25&&q.v.p<=2000?{}:null,
  ()=>'that is how fast a car’s driving wheels turn, on tyres listed at 500 turns a kilometre, so each turn rolls 2 m; there are 60 minutes in an hour and 1000 m in a kilometre: find the road speed in kilometres an hour',
  (p,x)=>qm(x,Q(3,25)),
  (p,x)=>V_r05auto2(qm(x,Q(3,25)),[[qm(x,Q(2)),'the metres a minute are given'],[qm(x,Q(120)),'the metres are not turned into kilometres'],[qd(x,Q(5)),'the hour is taken as 100 minutes'],[qm(x,Q(3,50)),'a turn is taken to roll 1 m, half the listed roll']]));
/* pull: power at one engine speed over road speed, kilowatts over metres a second giving kilonewtons */
T('5·auto2.pull','5·auto2','kilowatts','kilonewtons','the pull technique',
  (q,c)=>{ if(q.v.q!==1) return null; const v=pk([4,5,8,10,15,20,25,30,40].filter(v=>q.v.p%v===0&&q.v.p/v>=1&&q.v.p/v<=40)); return v?{v}:null; },
  p=>'that is the power a car’s engine sends to its driving wheels, rubbing in the gears left out, while the car runs at '+p.v+' metres a second; power is pull times speed: find the pull at the tyres in kilonewtons',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r05auto2(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the power is multiplied by the speed'],[x,'the power is read as the pull'],[qd(qm(x,Q(1000)),Q(p.v)),'the kilowatts are turned into watts but the answer is still read in kilonewtons'],[qd(x,Q(2*p.v)),'the speed is counted twice']]));
/* pull: the most pull the driving wheels pass is the weight on them times the grip share */
T('5·auto2.grip','5·auto2','kilonewtons','kilonewtons','the pull technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<5||q.v.p%5!==0||q.v.p>200) return null; const g=pk([['dry',Q(4,5),'0.8'],['wet',Q(2,5),'0.4']]); return {road:g[0],k:g[1],s:g[2]}; },
  p=>'that is the weight pressing a car’s driving wheels onto a '+p.road+' road, where the grip share is about '+p.s+'; the most pull the tyres pass is that weight times the grip share: find the most pull in kilonewtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05auto2(qm(x,p.k),[[x,'the whole weight is taken as the pull'],[qm(x,p.road==='dry'?Q(2,5):Q(4,5)),'the grip share for a '+(p.road==='dry'?'wet':'dry')+' road is used'],[qd(qm(x,Q(5)),Q(4)),'the weight is divided by the share 0.8'],[qd(qm(x,Q(5)),Q(2)),'the weight is divided by the share 0.4'],[qm(x,Q(1,5)),'the share is taken off the whole, leaving a fifth']]));
//@src
S('5·auto2.s_engine','5·auto2','turns a minute','an engine in gear',()=>{ const n=pk([2730,2925,3510,5850,3900,4680]), w=pk(WHO); return {v:Q(n),story:w+' holds a car’s engine steady in gear at '+AT()+': the rev counter reads '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('5·auto2.s_power','5·auto2','kilowatts','an engine’s power',()=>{ const n=pk([40,60,80,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads off a test sheet at '+AT()+' that a car’s engine gives '+n+' kilowatts at the wheels.'}; });
S('5·auto2.s_load','5·auto2','kilonewtons','weight on the driving wheels',()=>{ const n=pk([5,6,7,8,10]), w=pk(WHO); return {v:Q(n),story:w+' weighs the front of a car on a pad scale at '+AT()+': its driving wheels press down with '+n+' kilonewtons.'}; });
