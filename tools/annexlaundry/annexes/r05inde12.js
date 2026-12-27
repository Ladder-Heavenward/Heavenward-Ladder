/* 5·inde12 How Many Moulds an Hour Can a Foundry Line Make? (industrial engineering, rung 5: fractions allowed).
   Techniques: green-sand, mould-rate, cooling-line, sand-loop, core, ladle, pouring. Numbers only from the page: clay 8 and water
   3 parts in 100 of the sand; a mould every 10 seconds, 360 an hour, 4 discs a mould, 95 in 100 good; 40 minutes of cooling, blocks
   0.3 m thick, 240 standing, 72 m; 130 kg of sand and 40 kg of iron a mould; 4 cores a 45 s shot, 320 an hour a machine, 4.5 rounded
   up to 5; 2 tonne ladles; 3 degrees lost a minute on an 8 minute trip, 1420 wanted, margin 16, tapped at 1460; a pouring furnace
   of 6 tonnes, 25 minutes of a 14,400 kg hour. Other beats, block sizes, loads, trips and shots are stated cases.
   All techniques linked. */
//@nl
const W_r05inde12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* mould-rate: good castings an hour are the mould rate times the castings a mould times the share that is good */
nl('5·inde12.good',{cite:'the mould-rate technique',mk:()=>pick([{c:4,g:Q(19,20),t:'95 in 100'},{c:2,g:Q(9,10),t:'9 in 10'},{c:4,g:Q(9,10),t:'9 in 10'},{c:2,g:Q(19,20),t:'95 in 100'}]),
  say:(p,x,nm)=>'a moulding line makes '+nm+' moulds an hour, each mould holds '+p.c+' castings, and '+p.t+' castings are good; give the good castings an hour',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qm(Q(n*p.c),p.g):null; },
  w:(x,p)=>{ const n=wh(x), r=qm(Q(n*p.c),p.g); return W_r05inde12(r,[['the castings in each mould are left out',qm(x,p.g)],['every casting poured is counted as good',n*p.c],['the scrapped share is kept instead of the good share',qm(Q(n*p.c),qsub(Q(1),p.g))],['the moulds are counted, not the castings',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.c+' × '+qs(p.g)+' = '+r});
/* cooling-line: the moulds standing on the line are the mould rate times the cooling time, in hours */
nl('5·inde12.standing',{cite:'the cooling-line technique',mk:()=>({t:pick([20,30,40,45,60])}),
  say:(p,x,nm)=>'a moulding line makes '+nm+' moulds an hour, and each must cool '+p.t+' minutes in its sand before it is broken; give how many moulds stand on the cooling line',
  f:(x,p)=>{ const n=wh(x); return n&&n>=6?qm(Q(n),Q(p.t,60)):null; },
  w:(x,p)=>{ const n=wh(x), r=qm(Q(n),Q(p.t,60)); return W_r05inde12(r,[['the minutes are not turned into hours',n*p.t],['the rate is divided by the cooling time',Q(n,p.t)],['the hour is divided by the cooling time',Q(60,p.t)],['the moulds made in one hour are given',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.t+'/60 = '+r});
/* core: machines needed are the cores an hour over what one machine makes in an hour, rounded up, so there is a little spare */
nl('5·inde12.cores',{cite:'the core technique',mk:()=>pick([{s:45,k:4},{s:60,k:4},{s:30,k:2},{s:40,k:2},{s:36,k:3}]),
  say:(p,x,nm)=>'a line needs '+nm+' cores an hour, and one core machine makes '+p.k+' cores a shot of '+p.s+' seconds; give how many core machines it needs',
  f:(x,p)=>{ const n=wh(x), m=3600/p.s*p.k; return n&&n>m&&n%m!==0?Q(Math.ceil(n/m)):null; },
  w:(x,p)=>{ const n=wh(x), m=3600/p.s*p.k, r=Math.ceil(n/m); return W_r05inde12(Q(r),[['the count is rounded down, leaving the line short of cores',Math.floor(n/m)],['the cores in each shot are left out',Math.ceil(n/(3600/p.s))],['one machine too many is added on top of rounding up',r+1],['the shots a minute are used in place of the shots an hour',Math.ceil(n/(60/p.s*p.k))]]); },
  ln:(x,p,r)=>'3600 ÷ '+p.s+' × '+p.k+' = '+(3600/p.s*p.k)+' a machine; '+qs(x)+' ÷ '+(3600/p.s*p.k)+', rounded up = '+r});
/* ladle: ladle trips an hour are the iron an hour over one ladle's load */
nl('5·inde12.ladles',{cite:'the ladle technique',mk:()=>pick([{m:40,l:2000},{m:40,l:2000},{m:25,l:1000},{m:30,l:1500},{m:50,l:2000}]),
  say:(p,x,nm)=>'a foundry line makes '+nm+' moulds an hour, each taking '+p.m+' kg of iron, carried from the furnace in ladles of '+p.l.toLocaleString('en-US')+' kg; give the ladle trips an hour',
  f:(x,p)=>{ const n=wh(x); return n&&n*p.m>=p.l?Q(n*p.m,p.l):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(n*p.m,p.l); return W_r05inde12(r,[['the iron a mould is left out, the moulds put over the ladle’s load',Q(n,p.l)],['the trips are rounded down to whole ladles',Math.floor(n*p.m/p.l)],['the minutes a ladle are given, not the trips',qm(Q(60),Q(p.l,n*p.m))],['the ladle’s load is divided by the iron an hour',Q(p.l,n*p.m)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.m+' ÷ '+p.l+' = '+r});
sd('5·inde12.counts','5·inde12','moulds an hour, cores an hour and kilograms of iron an hour',()=>pick([pick([120,180,240,360,300,200]),pick([1000,1440,700,900,500]),pick([14400,9600,7200,12000,6000])]));
//@st
const V_r05inde12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['moulds an hour']='mould an hour';
/* mould-rate: the seconds between moulds to the moulds an hour */
T('5·inde12.rate','5·inde12','seconds','moulds an hour','the mould-rate technique',
  (q,c)=>q.v.q===1&&q.v.p>=5&&q.v.p<=60&&3600%q.v.p===0?{}:null,
  ()=>'that is how often a moulding machine squeezes a new sand mould, one mould each time, and an hour is 3600 seconds: find the mould rate, in moulds an hour',
  (p,x)=>qd(Q(3600),x),
  (p,x)=>V_r05inde12(qd(Q(3600),x),[[qd(Q(60),x),'the moulds a minute are given, not an hour'],[qm(Q(60),x),'the seconds are multiplied by the minutes in an hour'],[qd(Q(1000),x),'an hour is taken as 1000 seconds']]));
/* sand-loop: the mould rate to the sand the sand plant handles an hour, by the sand in each mould */
T('5·inde12.sand','5·inde12','moulds an hour','kilograms','the sand-loop technique',
  q=>{ const s=pk([130,130,120,150,200].filter(s=>q.v.q===1&&q.v.p<=700&&q.v.p*s<=99999)); return s?{s}:null; },
  p=>'that is the mould rate of a foundry line, and each block of green sand weighs about '+p.s+' kg; all of it comes back round the loop: find the sand the sand plant must handle each hour, in kilograms',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r05inde12(qm(x,Q(p.s)),[[qm(x,Q(40)),'the plant is sized by the iron poured, 40 kg a mould, not the sand'],[Q(p.s),'one mould’s sand is given, not an hour’s'],[qd(Q(p.s*60),x),'the sand is divided by the rate']]));
/* ladle: the mould rate to the iron poured an hour, by the iron in each mould */
T('5·inde12.iron','5·inde12','moulds an hour','kilograms','the ladle technique',
  q=>{ const m=pk([40,40,30,25,60].filter(m=>q.v.q===1&&q.v.p<=700&&q.v.p*m<=99999)); return m?{m}:null; },
  p=>'that is the mould rate of a foundry line, and each mould takes '+p.m+' kg of iron, the castings and the channels that feed them: find the iron the ladles must bring each hour, in kilograms',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>V_r05inde12(qm(x,Q(p.m)),[[qm(x,Q(130)),'the sand in each mould, 130 kg, is used for the iron'],[qm(x,Q(p.m*60)),'the mould rate is taken as a rate a minute'],[qd(x,Q(p.m)),'the rate is divided by the iron a mould']]));
/* green-sand: kilograms of mixed sand to the clay or the water in it, 8 or 3 parts in 100 */
T('5·inde12.clay','5·inde12','kilograms','kilograms','the green-sand technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m=pk([['clay',8],['clay',8],['water',3]].filter(m=>nice(qm(q.v,Q(m[1],100))))); return m?{s:m[0],k:m[1]}:null; },
  p=>'that is a batch of green sand for moulds, silica sand mixed with about 8 parts in 100 of a swelling clay and 3 parts in 100 of water: find the '+p.s+' in it, in kilograms',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>V_r05inde12(qm(x,Q(p.k,100)),[[qm(x,Q(11,100)),'the clay and the water are taken together'],[qm(x,Q(p.k===8?3:8,100)),'the other part’s share is used'],[qm(x,Q(100-p.k,100)),'everything but the '+p.s+' is found']]));
/* cooling-line: minutes of cooling to the length of the cooling line, from the machine's beat and the block's thickness */
T('5·inde12.cool','5·inde12','minutes','metres','the cooling-line technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<5||qf(q.v)>90) return null; const m=pk([[10,Q(3,10)],[10,Q(3,10)],[12,Q(3,10)],[15,Q(1,4)],[10,Q(1,4)]].filter(m=>nice(qm(q.v,qm(Q(60,m[0]),m[1]))))); return m?{b:m[0],t:m[1]}:null; },
  p=>'that is how long each block must cool in its sand before it is broken; the machine makes a block every '+p.b+' seconds and each block is '+qs(p.t)+' m thick, and the blocks stand in one string: find the length of the cooling line, in metres',
  (p,x)=>qm(x,qm(Q(60,p.b),p.t)),
  (p,x)=>V_r05inde12(qm(x,qm(Q(60,p.b),p.t)),[[qm(x,Q(60,p.b)),'the blocks standing are counted, not the metres they fill'],[qm(x,p.t),'the minutes are multiplied by the thickness, leaving out the rate'],[qm(x,qm(Q(3600,p.b),p.t)),'the cooling time is taken as hours']]));
/* ladle: a ladle trip's minutes to the furnace's tapping heat, the pouring heat plus the loss on the trip plus a margin */
T('5·inde12.tap','5·inde12','minutes','degrees','the ladle technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>20) return null; return pk([{l:3,T:1420,m:16},{l:3,T:1420,m:20},{l:2,T:1400,m:15},{l:4,T:1380,m:10},{l:3,T:1440,m:16}]); },
  p=>'that is how long a ladle of iron takes from the furnace to the pourer, waiting included; the ladle loses about '+p.l+' degrees a minute, the pourer wants the iron at '+p.T.toLocaleString('en-US')+' degrees, and the furnace taps a margin of '+p.m+' degrees hotter still for a late crane: find the tapping heat, in degrees',
  (p,x)=>qa(Q(p.T+p.m),qm(x,Q(p.l))),
  (p,x)=>V_r05inde12(qa(Q(p.T+p.m),qm(x,Q(p.l))),[[qa(Q(p.T),qm(x,Q(p.l))),'the margin for a late crane is left out'],[Q(p.T+p.m+p.l),'the loss a minute is added, not multiplied by the minutes'],[qa(Q(p.T+p.m),qm(x,Q(-p.l))),'the loss on the trip is taken off, not added'],[Q(p.T+p.m),'the loss on the trip is left out']]),{par:1});
/* pouring: the iron a pouring furnace holds to the minutes of pouring it bridges, at the line's iron an hour */
T('5·inde12.store','5·inde12','kilograms','minutes','the pouring technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30000) return null; const h=pk([14400,9600,12000,7200].filter(h=>nice(qm(q.v,Q(60,h)))&&qf(q.v)*60/h>=1)); return h?{h}:null; },
  p=>'that is the iron a pouring furnace holds, and the line pours '+p.h.toLocaleString('en-US')+' kg of iron an hour: find how many minutes of pouring the store bridges between ladles',
  (p,x)=>qm(x,Q(60,p.h)),
  (p,x)=>V_r05inde12(qm(x,Q(60,p.h)),[[qd(x,Q(p.h)),'the hours are given, not the minutes'],[qm(x,Q(3600,p.h)),'the seconds are given, not the minutes'],[qd(Q(p.h*60),x),'the iron an hour is divided by the store']]));
//@src
S('5·inde12.s_beat','5·inde12','seconds','a moulding machine’s beat',()=>{ const n=pk([8,9,10,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' times a moulding machine at '+AT()+': it squeezes a new sand mould every '+n+' seconds.'}; });
S('5·inde12.s_hold','5·inde12','kilograms','iron in a pouring furnace',()=>{ const n=pk([2400,3600,4800,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads the scale on a pouring furnace at '+AT()+': it holds '+n.toLocaleString('en-US')+' kg of iron.'}; });
