/* 5·math7 How Fast If Two Work Together? (arithmetic, rung 5). Techniques: rates-add, alligation, closing-speed, moving-frame,
   round-track, total-time, same-day, kept-amount, fixed-gap, false-position, two-guess, unit-chain. Numbers only from the page:
   taps of 3 and 6 hours fill together in 2, a 4-hour leak; juices of 20% and 50% to 30%, 2 : 1; trains 300 km apart at 70 and
   80 km/h meet in 2 h, a 30 km lead closed at 10 km/h; a boat of 6 km/h on a river of 2 km/h; clock hands gain 55 marks an hour,
   11 meetings in 12 hours; a fly at 75 km/h between trains 100 km apart, each at 50 km/h; 100 tea and a spoon of 10 milk,
   100/11 back; three times as old, twice as old in ten years; a bag and a quarter of it make 15; 5 to join and 3 a visit, 41 in
   all; a drip label of 0.6 litres an hour, 20 drops a millilitre, 200 drops a minute; a pot of 3 litres takes 5 hours.
   Stations on the hours, kilometres, speeds, millilitres and years; number links on strengths, guesses and laps.
   No link: the same-day technique shows that two trips share a place, with no amount to find. */
//@nl
const W_r05math7=(r,c)=>{ const R=typeof r==='number'?Q(r):r, o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(R&&qe(q,R))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* alligation: weak p and strong q to a target t, weak : strong = (q − t) : (t − p) */
nl('5·math7.mix',{cite:'the alligation technique',mk:()=>pick([{p:20,q:50},{p:10,q:40},{p:20,q:80},{p:30,q:60}]),
  say:(p,x,nm)=>'juice that is '+p.p+'% fruit is mixed with juice that is '+p.q+'% fruit to make juice that is '+nm+'% fruit; give the cups of the weak juice for each cup of the strong',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>p.p&&t<p.q?Q(p.q-t,t-p.p):null; },
  w:(x,p)=>{ const t=wh(x); return W_r05math7(Q(p.q-t,t-p.p),[['the distances are not crossed over',Q(t-p.p,p.q-t)],['the strong juice’s distance alone is given',p.q-t],['the weak share of the whole mix is given',Q(p.q-t,p.q-p.p)],['the strengths themselves are taken as the ratio',Q(p.q,p.p)],['the distances are added',p.q-p.p]]); },
  ln:(x,p,r)=>'weak : strong = ('+p.q+' − '+qs(x)+') : ('+qs(x)+' − '+p.p+') = '+r+' : 1'});
/* round-track: clock hands meet each time the minute hand gains a lap, 11 times in 12 hours */
nl('5·math7.hands',{cite:'the round-track technique',mk:()=>({}),
  say:(p,x,nm)=>'both hands of a clock point up at noon; the minute hand goes 60 marks an hour and the hour hand 5; give how many times they meet again in the hours after noon, the hours being '+nm,
  f:x=>{ const h=wh(x); return h!==null&&h>=3&&h<=60&&(11*h)%12!==0?Q(Math.floor(11*h/12)):null; },
  w:x=>{ const h=wh(x), r=Math.floor(11*h/12); return W_r05math7(r,[['the hands are taken to meet once an hour',h],['the meeting at noon is counted too',r+1],['the meetings are not rounded down to whole ones',Q(11*h,12)],['the last meeting is left out',r-1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 12/11 = '+qs(Q(11*wh(x),12))+', so '+r});
/* false-position: a quantity and a k-th of it again make the target; guess k, get k + 1, scale */
nl('5·math7.guess',{cite:'the false-position technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a bag of apples and a '+['','','half','third','quarter','fifth','sixth'][p.k]+' of it again make '+nm+'; guess '+p.k+', see what it gives, and scale: give the apples in the bag',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>=p.k+1&&t<=150&&t%(p.k+1)===0?qm(x,Q(p.k,p.k+1)):null; },
  w:(x,p)=>W_r05math7(qm(x,Q(p.k,p.k+1)),[['the guess is scaled the wrong way',qm(x,Q(p.k+1,p.k))],['the extra part is given',qd(x,Q(p.k+1))],['the extra part is worked out on the target and taken off',qsub(x,qd(x,Q(p.k)))],['the guess is not scaled',Q(p.k)]]),
  ln:(x,p,r)=>p.k+' gives '+(p.k+1)+'; '+p.k+' · '+qs(x)+' ÷ '+(p.k+1)+' = '+r});
/* two-guess: a fee and a price a visit; even steps put the answer at (total − fee) ÷ price */
nl('5·math7.visits',{cite:'the two-guess technique',mk:()=>pick([{F:5,c:3},{F:10,c:4},{F:6,c:2},{F:12,c:5}]),
  say:(p,x,nm)=>'a club charges '+p.F+' coins to join and '+p.c+' coins a visit, and a year cost '+nm+' coins; join two guesses by their errors and give the visits',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>p.F+p.c&&(t-p.F)%p.c===0?Q((t-p.F)/p.c):null; },
  w:(x,p)=>{ const t=wh(x); return W_r05math7((t-p.F)/p.c,[['one guess is scaled, the fee ignored',Q(t,p.c)],['the fee is added, not taken off',Q(t+p.F,p.c)],['the fee and price are added',Q(t,p.F+p.c)],['the fee is taken off but not divided',t-p.F]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.F+') ÷ '+p.c+' = '+r});
sd('5·math7.counts','5·math7','targets, strengths and hours',()=>pick([pick([25,30,35,40,45]),pick([15,20,24,41,50]),pick([3,5,6,7,13,18])]));
//@st
SING['drops a minute']='drop a minute';
const F_r05math7=a=>a.p/a.q;
/* rates-add: a tap’s hours alone, with another tap of h hours, to the hours together */
T('5·math7.together','5·math7','hours','hours','the rates-add technique',
  (q,c)=>{ if(F_r05math7(q.v)>60) return null; const h=pk([2,3,4,6,12].filter(h=>!qe(Q(h),q.v)&&nice(qd(qm(q.v,Q(h)),qa(q.v,Q(h)))))); return h?{h}:null; },
  p=>'that is how long one tap takes to fill a tank alone; a second tap fills it in '+p.h+' hours, and with both open their rates, the shares of a tank an hour, add: find the hours the two take together',
  (p,x)=>qd(qm(x,Q(p.h)),qa(x,Q(p.h))),
  (p,x)=>{ const s=qa(x,Q(p.h)), d=x.p*1>p.h*x.q?qa(x,qn(Q(p.h))):qa(Q(p.h),qn(x)); return [[qm(s,Q(1,2)),'the times are averaged'],[s,'the times are added'],[qd(qm(x,Q(p.h)),d),'the rates are taken away, as for a leak']]; });
/* closing-speed: kilometres of gap to hours to meet, at the sum or difference of the speeds */
T('5·math7.meet','5·math7','kilometres','hours','the closing-speed technique',
  q=>{ const c=pk([['toward',70,80],['toward',50,50],['toward',40,60],['same',80,70],['same',60,40],['same',90,60]].filter(([k,a,b])=>{ const v=qd(q.v,Q(k==='toward'?a+b:a-b)); return nice(v)&&F_r05math7(v)<=30; })); return c?{k:c[0],a:c[1],b:c[2],s:c[0]==='toward'?c[1]+c[2]:c[1]-c[2]}:null; },
  p=>p.k==='toward'?'that is the gap between two trains heading toward each other on one line at '+p.a+' and '+p.b+' km/h, and they close the gap at the sum of their speeds: find the hours until they meet':'that is the lead of a train at '+p.b+' km/h chased along the same line by one at '+p.a+' km/h, and the chaser closes it at the difference of their speeds: find the hours until it catches up',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>{ const o=p.k==='toward'?Math.abs(p.a-p.b):p.a+p.b; return [[o?qd(x,Q(o)):qd(x,Q(p.a)),p.k==='toward'?(o?'the speeds are taken away, as for a chase':'one train’s speed alone is used'):'the speeds are added, as for trains heading toward each other'],[qd(x,Q(p.a+p.b+p.s)),'the closing speed is counted twice'],[qm(x,Q(p.s)),'the gap is multiplied by the closing speed']].filter((v,i,a)=>!qe(v[0],qd(x,Q(p.s)))&&a.findIndex(z=>qe(z[0],v[0]))===i); });
/* moving-frame: a boat’s speed in still water to its speed from the bank, with or against the river (added, not multiplied) */
T('5·math7.river','5·math7','kilometres an hour','kilometres an hour','the moving-frame technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<3||q.v.p>60) return null; const r=pk([1,2,3]), up=pk([0,1]); return {r,up}; },
  p=>'that is how fast a boat goes in still water; it is rowed '+(p.up?'upstream':'downstream')+' on a river flowing at '+p.r+' km/h, and from the bank its speed is its own speed '+(p.up?'less':'plus')+' the river’s: find its speed from the bank in km/h',
  (p,x)=>qa(x,Q(p.up?-p.r:p.r)),
  (p,x)=>[[qa(x,Q(p.up?p.r:-p.r)),p.up?'the river is taken to carry the boat upstream':'the river is taken to hold the boat back downstream'],[x,'the river is left out'],[qa(x,Q(p.up?-2*p.r:2*p.r)),'the river’s speed is counted twice']],{par:1});
/* total-time: hours that a mover keeps one speed, over many legs, to kilometres */
T('5·math7.fly','5·math7','hours','kilometres','the total-time technique',
  q=>{ const v=pk([75,60,40,30].filter(v=>nice(qm(q.v,Q(v)))&&F_r05math7(q.v)<=12)); return v?{v}:null; },
  p=>'that is how long a fly keeps flying back and forth between two trains until they meet, always at '+p.v+' km/h, turning at once at each end; its distance is its speed times the whole time, however many legs: find it in kilometres',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>[[qd(Q(p.v),x),'the speed is divided by the time'],[qm(qm(x,Q(p.v)),Q(1,2)),'only the first leg, half the way, is counted'],[qa(x,Q(p.v)),'the time is added to the speed']]);
/* kept-amount: a spoonful of millilitres of milk into 100 mL of tea and a spoon of mix back, to the tea now in the milk cup */
T('5·math7.tea','5·math7','millilitres','millilitres','the kept-amount technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<5||q.v.p>60) return null; const C=pk([100,200,250,300].filter(C=>2*q.v.p<=C&&nice(qd(qm(q.v,Q(C)),qa(q.v,Q(C)))))); return C?{C}:null; },
  p=>'that is a measure of milk moved into a cup of '+p.C+' mL of tea and stirred, and the same measure of the mix is moved back; each cup ends as full as it began, so the tea in the milk cup is the milk left in the tea: find it in millilitres',
  (p,x)=>qd(qm(x,Q(p.C)),qa(x,Q(p.C))),
  (p,x)=>[[x,'the whole measure moved back is taken as tea'],[qd(qm(x,x),qa(x,Q(p.C))),'the milk in the measure moved back is given'],[qm(x,Q(1,2)),'the measure moved back is taken as half tea and half milk']]);
/* fixed-gap: years until an elder is b times as old as a younger now a times younger, to the elder’s age now */
T('5·math7.ages','5·math7','years','years of age','the fixed-gap technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>40) return null; const k=pk([[3,2],[4,2],[5,3],[4,3],[5,2]].filter(([a,b])=>{ const m=qd(qm(q.v,Q(b-1)),Q(a-b)); return m.q===1&&m.p*a<=99; })); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is how many years from now an elder will be '+(p.b===2?'twice':p.b+' times')+' as old as a younger, who is now a '+['','','half','third','quarter','fifth'][p.a]+' of the elder’s age; the gap between their ages never changes: find the elder’s age now in years',
  (p,x)=>qm(qd(qm(x,Q(p.b-1)),Q(p.a-p.b)),Q(p.a)),
  (p,x)=>{ const m=qd(qm(x,Q(p.b-1)),Q(p.a-p.b)); return [[m,'the younger’s age is given'],[qa(qm(m,Q(p.a)),x),'the elder’s age then is given'],[qm(x,Q(p.a)),'the years ahead are taken as the younger’s age now']].filter(v=>!qe(v[0],qm(m,Q(p.a)))); });
/* unit-chain: millilitres an hour to drops a minute, at 20 drops a millilitre */
T('5·math7.drip','5·math7','millilitres an hour','drops a minute','the unit-chain technique',
  q=>{ const v=qd(q.v,Q(3)); return nice(v)&&F_r05math7(v)<=600?{}:null; },
  ()=>'that is the rate of a dripper on a drip line, whose drops, counted into a spoon, make 20 a millilitre; multiply by fractions each worth one, 20 drops over 1 mL and 1 h over 60 min: find the rate in drops a minute',
  (p,x)=>qd(qm(x,Q(20)),Q(60)),
  (p,x)=>[[qm(x,Q(20)),'the hours are not turned into minutes'],[qd(x,Q(60)),'the drops a millilitre are left out'],[qd(qm(x,Q(60)),Q(20)),'every fraction is set upside down']]);
/* rates-add on a drip line: litres a pot needs to hours, k drippers of 0.6 litres an hour each */
T('5·math7.pot','5·math7','litres','hours','the unit-chain technique',
  q=>{ const k=pk([1,2,5,10].filter(k=>{ const v=qd(q.v,Q(3*k,5)); return nice(v)&&F_r05math7(v)<=48; })); return k?{k}:null; },
  p=>'that is the water a bed of pots needs, fed by '+(p.k===1?'one dripper':p.k+' drippers')+' on one line, each labelled 0.6 litres an hour, and the rates of drippers add: find the hours it takes',
  (p,x)=>qd(x,Q(3*p.k,5)),
  (p,x)=>[[qm(x,Q(3*p.k,5)),'the litres are multiplied by the rate'],[qd(x,Q(3,5)),p.k===1?'the rate is taken as 6 litres an hour':'one dripper’s rate is used for the whole line'],[qd(x,Q(p.k)),'the dripper rate is left out']].map(v=>p.k===1&&v[1].startsWith('the rate is taken')?[qd(x,Q(6)),v[1]]:v));
//@src
S('5·math7.s_tap','5·math7','hours','a tap timed alone',()=>{ const n=pk([2,3,4,6,12]), w=pk(WHO); return {v:Q(n),story:w+' times one tap filling a garden tank alone at '+AT()+': it takes '+n+' hours.'}; });
S('5·math7.s_gap','5·math7','kilometres','two towns on one line',()=>{ const n=pk([100,150,200,300,450]), w=pk(WHO); return {v:Q(n),story:w+' reads off a rail map at '+AT()+' that two towns on one line are '+n+' km apart.'}; });
S('5·math7.s_drip','5·math7','millilitres an hour','a dripper’s label',()=>{ const n=pk([300,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the label on a dripper at '+AT()+': '+n.toLocaleString('en-US')+' millilitres an hour.'}; });
