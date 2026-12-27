/* 5·inde14 How Big a Maintenance Crew, and How Often Should Machines Be Greased? (industrial engineering, rung 5: fractions allowed).
   Techniques: crew, waiting-work, record, grease-amount, interval, method. Numbers only from the page: 120 machines, a breakdown
   every two months at 3 hours, 4 planned hours a machine a month, 100 hours of improvements, 760 hours; 160 paid hours, an eighth
   off, half of the rest on the tools, 70 hours, 11 technicians; 8 technicians at 20 hours a week, 160 a week, 480 waiting, 200 in,
   band 2 to 4 weeks; 4000 running hours and 8 breakdowns, 500 hours; 24 repair hours over 8, 3; G = 0.005 D B, D 170, B 39, about
   33 g, 1.5 g a stroke, 22 strokes; 10,000 hours at 70 degrees, halved every 15 degrees, 5000 at 85, about 208 days round the clock.
   Other plants, crews, bearings and guns are stated cases.
   No link: the method technique chooses gun, cartridge, central pump or oil by reach and number of points, not by an amount
   (its one sum, grease a year over a cartridge, is the grease-amount and interval links put together). */
//@nl
const W_r05inde14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* crew: the work a month from the machines, breakdowns every two months of 3 hours, planned hours a machine and improvement hours */
nl('5·inde14.work',{cite:'the crew technique',mk:()=>pick([{h:4,i:100},{h:4,i:50},{h:2,i:100},{h:3,i:60}]),
  say:(p,x,nm)=>'a plant has '+nm+' machines; each breaks down about once every two months and a breakdown takes 3 hours to mend; planned servicing takes '+p.h+' hours a machine a month and improvements '+p.i+' hours a month; give the hours of work a month',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?qa(qm(Q(n),qa(Q(3,2),Q(p.h))),Q(p.i)):null; },
  w:(x,p)=>{ const n=wh(x), r=qa(qm(Q(n),qa(Q(3,2),Q(p.h))),Q(p.i)); return W_r05inde14(r,[['each machine is taken to break down every month',qa(qm(Q(n),Q(3+p.h)),Q(p.i))],['the improvement hours are left out',qm(Q(n),qa(Q(3,2),Q(p.h)))],['the planned servicing is left out',qa(qm(Q(n),Q(3,2)),Q(p.i))],['the breakdowns are counted but not their hours',qa(qm(Q(n),qa(Q(1,2),Q(p.h))),Q(p.i))]]); },
  ln:(x,p,r)=>qs(x)+' × 1/2 × 3 + '+qs(x)+' × '+p.h+' + '+p.i+' = '+r});
/* record: the average running hours between breakdowns, from the closed work orders */
nl('5·inde14.between',{cite:'the record technique',mk:()=>({k:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'the closed work orders of a machine show '+nm+' running hours and '+p.k+' breakdowns; give the running hours between breakdowns, on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k?Q(n,p.k):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(n,p.k); return W_r05inde14(r,[['the breakdowns are divided by the hours',Q(p.k,n)],['one breakdown too few is counted',p.k>1?Q(n,p.k-1):null],['the hours are multiplied by the breakdowns',n*p.k]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* waiting-work: the waiting work after some weeks, growing each week by the new work less the work done */
nl('5·inde14.grow',{cite:'the waiting-work technique',mk:()=>pick([{i:200,d:160,k:5},{i:200,d:160,k:3},{i:180,d:160,k:4},{i:150,d:120,k:2}]),
  say:(p,x,nm)=>'a crew has '+nm+' hours of approved jobs waiting; new work arrives at '+p.i+' hours a week and the crew does '+p.d+'; give the hours waiting after '+p.k+' weeks',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(n+p.k*(p.i-p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05inde14(Q(n+p.k*(p.i-p.d)),[['one week’s growth is added, not '+p.k+' weeks’',n+p.i-p.d],['the new work is added but the work done is not taken off',n+p.k*p.i],['the growth is taken off, as if the crew were catching up',n-p.k*(p.i-p.d)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' × ('+p.i+' − '+p.d+') = '+r});
/* grease-amount: strokes of a gun from the grams to add and the gun's weighed output a stroke */
nl('5·inde14.strokes',{cite:'the grease-amount technique',mk:()=>pick([{g:Q(3,2),t:'1.5'},{g:Q(1),t:'1'},{g:Q(2),t:'2'}]),
  say:(p,x,nm)=>'a bearing is to be given '+nm+' g of grease, and the gun, weighed over ten strokes, gives '+p.t+' g a stroke; give the strokes',
  f:(x,p)=>{ const r=qd(x,p.g); return qpos(x)&&r.q===1?r:null; },
  w:(x,p)=>W_r05inde14(qd(x,p.g),[['the grams are multiplied by the stroke',qm(x,p.g)],['each stroke is taken as one gram',x],['the ten strokes of the weighing are added',qa(qd(x,p.g),Q(10))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
sd('5·inde14.counts','5·inde14','machines, running hours, waiting hours and grams of grease',()=>pick([pick([20,40,60,80,100,120]),pick([400,480,600,300]),pick([4000,2000,3000,1000]),pick([12,18,24,30,33,36])]));
//@st
const V_r05inde14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* crew: hours of work a month to the technicians, over one person's tool time a month, rounded up */
T('5·inde14.crew','5·inde14','hours','people','the crew technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<100||qf(q.v)>3000) return null; const m=pk([[70,'half'],[70,'half'],[84,'three fifths']]); const n=qf(q.v)/m[0]; return Number.isInteger(n)?null:{t:m[0],s:m[1]}; },
  p=>'that is the work a plant’s machines make in a month; a technician is paid for 160 hours a month, an eighth of it goes on leave and training, and '+p.s+' of the rest is tool time, '+p.t+' hours: find the technicians needed, rounded up',
  (p,x)=>Q(Math.ceil(qf(x)/p.t)),
  (p,x)=>V_r05inde14(Q(Math.ceil(qf(x)/p.t)),[[Q(Math.ceil(qf(x)/160)),'the work is divided by the paid hours, not the tool time'],[Q(Math.floor(qf(x)/p.t)),'the count is rounded down'],[Q(Math.ceil(qf(x)/140)),'all the hours at work are taken as tool time']]));
/* waiting-work: hours of waiting work to weeks, over the crew's tool time a week */
T('5·inde14.weeks','5·inde14','hours','weeks','the waiting-work technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const m=pk([[8,20],[8,20],[6,20],[10,24],[5,16]].filter(m=>nice(qd(q.v,Q(m[0]*m[1]))))); return m?{n:m[0],h:m[1]}:null; },
  p=>'that is the work in all the jobs approved and not yet done; the crew is '+p.n+' technicians with '+p.h+' hours of tool time each a week: find how long the waiting work is, in weeks',
  (p,x)=>qd(x,Q(p.n*p.h)),
  (p,x)=>V_r05inde14(qd(x,Q(p.n*p.h)),[[qd(x,Q(p.h)),'one technician’s tool time is used for the whole crew'],[qd(x,Q(p.n*40)),'the paid hours of 40 a week are used, not the tool time'],[qd(x,Q(p.n)),'the hours are shared over the technicians, giving hours each']]));
/* grease-amount: a bearing's outside diameter to the grams to add, 0.005 times D times B, B its width in millimetres */
T('5·inde14.grease','5·inde14','millimetres','grams','the grease-amount technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<20||qf(q.v)>600) return null; const b=pk([20,24,30,39,40,50].filter(b=>nice(qm(q.v,Q(b,200))))); return b?{b}:null; },
  p=>'that is the outside diameter of a rolling bearing '+p.b+' mm wide, and the maker’s rule gives the grease to add each time, fed from the side, as 0.005 times the outside diameter times the width, both in millimetres: find the grease, in grams',
  (p,x)=>qm(x,Q(p.b,200)),
  (p,x)=>V_r05inde14(qm(x,Q(p.b,200)),[[qm(x,Q(p.b,20)),'0.005 is read as 0.05'],[qm(x,Q(p.b)),'0.005 is left out'],[qm(x,Q(1,200)),'the width is left out']]));
/* interval: a bearing's running heat to its regreasing time, the chart's hours at 70 degrees halved for every 15 degrees above */
T('5·inde14.interval','5·inde14','degrees','hours of running','the interval technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<85||q.v.p>115||(q.v.p-70)%15) return null; return pk([{h:10000},{h:8000},{h:12000},{h:6000}]); },
  p=>'that is the heat a ball bearing runs at; the maker’s chart gives it '+p.h.toLocaleString('en-US')+' running hours between greasings at 70 degrees, and for every 15 degrees above 70 the time halves: find its regreasing time, in running hours',
  (p,x)=>Q(p.h/Math.pow(2,(x.p-70)/15)),
  (p,x)=>{ const k=(x.p-70)/15, r=Q(p.h/Math.pow(2,k)); return V_r05inde14(r,[k>1?[Q(p.h/2),'the time is halved only once']:[Q(p.h/4),'the time is halved twice for one step of 15 degrees'],[Q(p.h),'the warmth is left out'],[Q(p.h*Math.pow(2,k)),'the time is doubled for each 15 degrees, not halved'],[Q(p.h-(x.p-70)*100),'100 hours are taken off for each degree']]); });
/* interval: running hours to calendar days, by the hours the machine runs a day */
T('5·inde14.calendar','5·inde14','hours of running','days','the interval technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30000) return null; const h=pk([24,16,8].filter(h=>nice(qd(q.v,Q(h))))); return h?{h}:null; },
  p=>'that is the running time between greasings of a bearing on a machine that runs '+p.h+' hours a day: find how many days of the calendar that is',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r05inde14(qd(x,Q(p.h)),[[qd(x,Q(24)),p.h===24?null:'the machine is taken to run round the clock'],[qm(x,Q(p.h)),'the hours are multiplied by the hours a day'],[qd(x,Q(p.h*7)),'the weeks are given, not the days'],[qd(x,Q(60)),'the hours are divided by 60']].filter(a=>a[1])));
//@src
S('5·inde14.s_work','5·inde14','hours','a plant’s month of maintenance work',()=>{ const n=pk([760,480,620,950,1100]), w=pk(WHO); return {v:Q(n),story:w+' adds up the maintenance work of a plant for next month at '+AT()+': '+n.toLocaleString('en-US')+' hours.'}; });
S('5·inde14.s_bearing','5·inde14','millimetres','a motor bearing',()=>{ const n=pk([170,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' measures a motor bearing at '+AT()+': it is '+n+' mm across the outside.'}; });
S('5·inde14.s_warm','5·inde14','degrees','a bearing’s running heat',()=>{ const n=pk([85,85,100,115]), w=pk(WHO); return {v:Q(n),story:w+' reads the heat of a pump’s motor bearing at '+AT()+': it runs at '+n+' degrees.'}; });
