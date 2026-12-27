/* 5·logi6 When Does the Clock Stop Counting? (logistics, rung 5: fractions allowed). Techniques: drivers'-hours, allowance,
   keep-until, recovery. Numbers only from the page: 1,040 km at 80 km an hour, 13 hours at the wheel; at most 4½ hours of driving
   before a 45-minute break, 9 hours in a day, then 11 hours of rest (24¾ hours door to door); laytime 48 hours, the count starting
   6 hours after ready; late fee 12,000 a day, 500 an hour, early reward half that; invoices 7 years, staff files 6, contracts 12,
   minutes 20; a stop losing 400 an hour against 1,600 that can be borne, 4 hours; the four recovery ways (night copy 24 h / 24 h /
   1,000; hourly copy 8 h / 1 h / 4,000; standby 2 h / 15 min / 9,000; mirrored 15 min / none / 30,000). The page names no currency:
   its money is carried as dollars. Other fees, speeds and hours are stated cases. All techniques linked. */
//@nl
const W_r05logi6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* allowance: hours from "ready" to the end of unloading, less the 6-hour wait and the stopped time inside the allowance */
nl('5·logi6.count',{cite:'the allowance technique',mk:()=>({r:pick([2,3,4,6,8])}),
  say:(p,x,nm)=>'a ship’s unloading ends '+nm+' hours after the captain says it is ready; the count starts 6 hours after ready, and rain stops the work for '+p.r+' hours, all before the allowance is used up; give the hours that count against the allowance',
  f:(x,p)=>{ const n=wh(x); return n&&n>6+p.r&&n<=200?Q(n-6-p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05logi6(Q(n-6-p.r),[['the count is started at “ready”',n-p.r],['the rain is counted',n-6],['the 6 hours are added, not taken off',n+6-p.r],['the rain is counted twice over',n-6-2*p.r]]); },
  ln:(x,p,r)=>qs(x)+' − 6 − '+p.r+' = '+r});
/* keep-until: a box holding two records is kept until the later of their two dates */
nl('5·logi6.box',{cite:'the keep-until technique',mk:()=>({d:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a box holds invoices whose year ended '+nm+' years ago, kept 7 years from then, and a staff file whose person left '+p.d+(p.d===1?' year':' years')+' ago, kept 6 years from leaving; give how many years until the whole box may be destroyed',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>6) return null; const r=Math.max(7-n,6-p.d); return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05logi6(Q(Math.max(7-n,6-p.d)),[['the earlier of the two dates is used',Math.min(7-n,6-p.d)],['only the invoices are looked at',7-n],['only the staff file is looked at',6-p.d],['the two keep-for periods are added',13-n],['the longer keep-for period is counted from now',7],['the years already passed are added, not taken off',Math.max(7+n,6+p.d)]]); },
  ln:(x,p,r)=>'later of 7 − '+qs(x)+' and 6 − '+p.d+' = '+r});
/* recovery: the bearable stop, the loss that can be borne over the loss each hour stopped */
nl('5·logi6.stop',{cite:'the recovery technique',mk:()=>({c:pick([200,400,500,250])}),
  say:(p,x,nm)=>'a business can bear to lose '+nm+' hundred dollars of sales while an activity is stopped, and each hour stopped loses '+p.c+'; give the bearable stop, in hours',
  f:(x,p)=>qpos(x)&&x.q===1?qd(qm(x,Q(100)),Q(p.c)):null,
  w:(x,p)=>W_r05logi6(qd(qm(x,Q(100)),Q(p.c)),[['the hundreds are taken as single dollars',qd(x,Q(p.c))],['the loss an hour is divided by the bearable loss',qd(Q(p.c),qm(x,Q(100)))],['the hours are halved to be safe, though the limit is the limit',qd(qm(x,Q(50)),Q(p.c))]]),
  ln:(x,p,r)=>qs(x)+' × 100 ÷ '+p.c+' = '+r});
sd('5·logi6.hours','5·logi6','hours in a port log, years since a trigger, hundreds that can be lost',()=>pick([pick([30,40,48,56,60,66,70]),pick([1,2,3,4,5,6]),pick([8,10,12,16,20])]));
//@st
const V_r05logi6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* drivers'-hours: hours at the wheel to hours from setting off to arrival, under 4½ h then a 45-minute break, 9 h a day then 11 h rest */
const TRIP_r05logi6=(d,brk,rest,last)=>{ let t=Q(0), r=d; while(r.p>9*r.q){ t=qa(t,qa(Q(9),qa(brk?Q(3,4):Q(0),rest?Q(11):Q(0)))); r=qa(r,Q(-9)); } return qa(t,qa(r,brk&&r.p>9*r.q/2?Q(3,4):Q(0))); };
T('5·logi6.trip','5·logi6','hours','hours','the drivers’-hours technique',
  (q,c)=>{ const d=q.v; return d.p>0&&d.q<=12&&2*d.p>9*d.q&&d.p<=45*d.q&&d.p%(9*d.q)!==0?{}:null; },
  ()=>'that is the driving a lorry trip needs; the rules allow at most 4½ hours of driving before a break of 45 minutes, at most 9 hours of driving in a day, then a rest of 11 hours, a break setting back only the first clock and a rest both: find the hours from setting off to arriving',
  (p,x)=>TRIP_r05logi6(x,1,1),
  (p,x)=>{ const r=TRIP_r05logi6(x,1,1); const n=Math.ceil(qf(x)*2/9)-1; return V_r05logi6(r,[[TRIP_r05logi6(x,0,1),'the 45-minute breaks are left out'],[TRIP_r05logi6(x,1,0),'the daily rests are left out'],[qa(x,Q(3*n,4)),'every stop is taken as a 45-minute break, as if a break also reset the day’s clock'],[x,'only the driving is counted'],[qa(r,Q(11)),'a rest is put in at the end too']]); });
/* drivers'-hours: the trip's distance to its hours at the wheel, at an average speed */
T('5·logi6.wheel','5·logi6','kilometres','hours','the drivers’-hours technique',
  (q,c)=>{ const v=pk([80,80,60,70,90].filter(v=>{ const h=qd(q.v,Q(v)); return nice(h)&&qf(h)>=1&&qf(h)<=30&&(h.q===1||h.q===2||h.q===4); })); return v?{v}:null; },
  p=>'that is the length of a lorry trip, driven at an average of '+p.v+' kilometres an hour: find the hours at the wheel it needs, before any stops are put in',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r05logi6(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the distance is multiplied by the speed'],[qd(x,Q(60)),'the speed is taken as a kilometre a minute'],[qd(x,Q(p.v*9,4)),'the 4½-hour limit is mixed into the speed'],[qa(qd(x,Q(p.v)),Q(11)),'a daily rest is added to the time at the wheel']]));
/* allowance: hours over (or saved) to the fee, at a rate a day shared over 24 hours, the early reward half the late rate */
T('5·logi6.fee','5·logi6','hours','dollars','the allowance technique',
  (q,c)=>{ const m=pk([[12000,1],[12000,0],[9600,1],[9600,0],[24000,1],[7200,0]].filter(m=>{ const v=qm(q.v,Q(m[0],m[1]?24:48)); return q.v.p>0&&qf(q.v)<=120&&nice(v)&&v.q===1; })); return m?{d:m[0],late:m[1]}:null; },
  p=>(p.late?'that is how long unloading ran past the allowance':'that is how long before the allowance ran out the unloading ended')+'; the late fee is '+p.d.toLocaleString('en-US')+' dollars a day of 24 hours, and the reward for time saved is half that rate: find '+(p.late?'the fee':'the reward')+' in dollars',
  (p,x)=>qm(x,Q(p.d,p.late?24:48)),
  (p,x)=>V_r05logi6(qm(x,Q(p.d,p.late?24:48)),[[qm(x,Q(p.d)),'the rate a day is used for each hour'],[qm(x,Q(p.d,p.late?48:24)),p.late?'the late hours are priced at the early rate':'the time saved is priced at the full late rate'],[qm(x,Q(p.d,12)),'a day is taken as 12 hours'],[qd(Q(p.d),x),'the daily rate is divided by the hours']]));
/* recovery: the sales that can be borne to the bearable stop, at a loss each hour */
T('5·logi6.bear','5·logi6','dollars','hours','the recovery technique',
  (q,c)=>{ const k=pk([400,400,200,500,250,300].filter(k=>{ const v=qd(q.v,Q(k)); return nice(v)&&qf(v)>=1/4&&qf(v)<=96; })); return k?{k}:null; },
  p=>'that is the most sales a business can bear to lose while an activity is stopped, and each hour stopped loses about '+p.k+' dollars: find the bearable stop, in hours',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05logi6(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the loss is multiplied by the loss an hour'],[qd(Q(p.k),x),'the loss an hour is divided by the bearable loss'],[qd(x,Q(24*p.k)),'the loss an hour is taken as a loss a day'],[qd(x,Q(60*p.k)),'the loss an hour is taken as a loss a minute']]));
/* recovery: a bearable stop to the yearly price of the cheapest way that meets it and the bearable loss */
const WAYS_r05logi6=[[24,24,1000],[8,1,4000],[2,1/4,9000],[1/4,0,30000]];
const CHEAP_r05logi6=(s,l,useStop,useLoss)=>{ const ok=WAYS_r05logi6.filter(w=>(!useStop||w[0]<=s)&&(!useLoss||w[1]<=l)); return ok.length?ok[0][2]:null; };
T('5·logi6.way','5·logi6','hours','dollars a year','the recovery technique',
  (q,c)=>{ const s=qf(q.v); if(!(s>0)||s>200) return null; const L=pk([[24,'a day’s work'],[1,'an hour’s work'],[1/4,'a quarter of an hour’s work']].filter(([l])=>{ const r=CHEAP_r05logi6(s,l,1,1); return r&&r!==CHEAP_r05logi6(s,l,1,0)||r&&r!==CHEAP_r05logi6(s,l,0,1); })); return L?{l:L[0],lw:L[1]}:null; },
  p=>'that is how long an activity may be down, and it may lose at most '+p.lw+'; the ways on offer are a night copy (back in 24 hours, a copy every 24 hours, 1,000 a year), an hourly copy elsewhere (8 hours, every hour, 4,000), a standby computer (2 hours, every 15 minutes, 9,000) and a mirrored computer (15 minutes, nothing lost, 30,000): find the yearly price of the cheapest way that meets both limits, in dollars a year',
  (p,x)=>Q(CHEAP_r05logi6(qf(x),p.l,1,1)),
  (p,x)=>{ const s=qf(x), r=Q(CHEAP_r05logi6(s,p.l,1,1)), a=CHEAP_r05logi6(s,p.l,1,0), b=CHEAP_r05logi6(s,p.l,0,1); return V_r05logi6(r,[[a&&Q(a),'only the bearable stop is checked'],[b&&Q(b),'only the bearable loss is checked'],[Q(30000),'the fastest way is bought, whatever the activity needs'],[Q(1000),'the cheapest way is taken without checking either limit'],[Q(9000),'the standby computer is taken as right for every activity'],[Q(4000),'the hourly copy is taken as right for every activity']]); });
//@src
S('5·logi6.s_trip','5·logi6','kilometres','a long lorry trip',()=>{ const n=pk([360,480,560,720,800,960,1040,1200]), w=pk(WHO); return {v:Q(n),story:w+' plans a lorry trip from '+AT()+': '+n.toLocaleString('en-US')+' kilometres.'}; });
S('5·logi6.s_bear','5·logi6','dollars','what a stop can cost',()=>{ const n=pk([800,1200,1600,2000,3200,4800]), w=pk(WHO); return {v:Q(n),story:w+' works out what a shop at '+AT()+' can bear to lose in sales while its order computer is down: '+n.toLocaleString('en-US')+' dollars.'}; });
