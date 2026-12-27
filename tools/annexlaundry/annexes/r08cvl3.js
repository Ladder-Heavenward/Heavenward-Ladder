/* 8·cvl3 How Do You Balance a Water Budget? (civil engineering, rung 8). Techniques: ledger, night-flow, summit, strength, pit,
   emptying. Numbers only from the page: paper loss 800 of 3,800 lost; night flow 18 m³ an hour less 3 still in use, day-hours
   count 20; locks 20 m by 4 with a 2.5 m rise, two lockfuls a boat; charges 0.30, 0.25, 0.40 and 0.20 a cubic metre against
   standards of 500 and 300 milligrams a litre (here in cents); 60 litres a person a year, a 1.2 × 1.5 m pit, an empty top of
   0.5 m; 1.5 litres of urine a person a day; 4 kg of nitrogen and 0.4 of phosphorus a person a year. Other losses, flows, chambers,
   solids, years, pit floors and household sizes are made-up cases. All techniques linked. */
//@nl
const W_r08cvl3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* ledger: pipe loss is what is left of the lost water when paper loss is taken away */
nl('8·cvl3.pipe',{cite:'the ledger technique',mk:()=>({k:pick([5,10,20,50,100,200,500])}),
  say:(p,x,nm)=>'a town’s water ledger shows '+nm+' cubic metres a day of lost water, put in but neither billed nor used with leave, and paper loss is reckoned at '+p.k+'; give the pipe loss, in cubic metres a day',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)?qsub(x,Q(p.k)):null,
  w:(x,p)=>W_r08cvl3(qsub(x,Q(p.k)),[['the paper loss is added, not taken away',qa(x,Q(p.k))],['the paper loss is given, not the pipe loss',Q(p.k)],['all the lost water is called pipe loss',x]]),
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* night-flow: lowest night flow less the use still going on, times the day-hours count */
nl('8·cvl3.night',{cite:'the night-flow technique',mk:()=>pick([{u:3,D:20},{u:2,D:20},{u:4,D:18},{u:5,D:22},{u:3,D:18}]),
  say:(p,x,nm)=>'a district meter’s lowest flow, between three and four in the morning, is '+nm+' cubic metres an hour, of which '+p.u+' is use still going on, and the district’s day-hours count is '+p.D+'; give the day’s pipe loss, in cubic metres',
  f:(x,p)=>qpos(x)&&qlt(Q(p.u),x)?qm(qsub(x,Q(p.u)),Q(p.D)):null,
  w:(x,p)=>W_r08cvl3(qm(qsub(x,Q(p.u)),Q(p.D)),[['the night rate is run for all 24 hours',qm(qsub(x,Q(p.u)),Q(24))],['the use still going on is not taken off',qm(x,Q(p.D))],['the hour’s loss is given, not the day’s',qsub(x,Q(p.u))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.u+') × '+p.D+' = '+r});
/* strength: cents a cubic metre = 30 + 25 + 40 × need/500 + 20 × solids/300 */
nl('8·cvl3.charge',{cite:'the strength technique',mk:()=>({s:pick([150,300,450,600])}),
  say:(p,x,nm)=>'a sewer company charges 30 cents a cubic metre for carrying and 25 for settling, plus 40 times the oxygen need over 500 milligrams a litre and 20 times the solids over 300; a sample’s oxygen need is '+nm+' milligrams a litre and its solids '+p.s+': give the charge, in cents a cubic metre',
  f:(x,p)=>qpos(x)?qa(Q(55+p.s/15),qm(x,Q(2,25))):null,
  w:(x,p)=>W_r08cvl3(qa(Q(55+p.s/15),qm(x,Q(2,25))),[['the plain rate is charged, whatever the strength',Q(115)],['the carrying and settling parts are left out',qa(Q(p.s/15),qm(x,Q(2,25)))],['the strengths are taken over the standards the wrong way up',qa(Q(55),qa(qd(Q(20000),x),Q(6000,p.s)))],['the solids part is charged at the standard',qa(Q(75),qm(x,Q(2,25)))]]),
  ln:(x,p,r)=>'30 + 25 + 40 × '+qs(x)+'/500 + 20 × '+p.s+'/300 = '+r});
sd('8·cvl3.figures','8·cvl3','lost water, night flows and oxygen needs',()=>pick([pick([30,60,250,600,800,950]),pick([12,15,18,20]),pick([250,500,750,1000,1500])]));
//@st
const qsub_r08cvl3=(a,b)=>qa(a,qn(b)), F_r08cvl3=a=>a.p/a.q;
const V_r08cvl3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r08cvl3(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* summit: a lock's rise to the water one boat draws from the summit, two lockfuls of floor area times rise */
T('8·cvl3.lock','8·cvl3','metres','cubic metres','the summit technique',
  q=>{ const c=pk([[20,4],[15,4],[25,5],[30,6]].filter(([L,W])=>nice(qm(q.v,Q(2*L*W)))&&F_r08cvl3(q.v)<=6)); return c?{L:c[0],W:c[1]}:null; },
  p=>'that is the rise of the top locks at each end of a canal’s summit, whose chambers are '+p.L+' metres by '+p.W+'; a boat crossing the summit draws a lockful at each top lock: find the water one boat draws, in cubic metres',
  (p,x)=>qm(x,Q(2*p.L*p.W)),
  (p,x)=>V_r08cvl3(qm(x,Q(2*p.L*p.W)),[[qm(x,Q(p.L*p.W)),'one lockful is counted, not two'],[qm(x,Q(2*p.L)),'the chamber’s width is left out'],[qm(x,Q(2*(p.L+p.W))),'the chamber’s sides are added, not multiplied']]));
/* pit: users to the litres a pit must hold, users × years × 60 litres a person a year */
T('8·cvl3.pit','8·cvl3','people','litres','the pit technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>=2)||q.v.p>100) return null; const Y=pk([5,8,10,15]); return {Y}; },
  p=>'that is how many people use a dry pit latrine, meant to last '+p.Y+' years, and what stays builds up at about 60 litres a person a year: find what the pit must hold, in litres',
  (p,x)=>qm(x,Q(60*p.Y)),
  (p,x)=>V_r08cvl3(qm(x,Q(60*p.Y)),[[qm(x,Q(60)),'the years are left out'],[Q(60*p.Y),'the build-up is taken for the household, not each person'],[qm(x,Q(6*p.Y)),'the litres are slipped by ten']]));
/* pit: litres to hold to the depth to dig, the volume over the floor plus an empty top of half a metre */
T('8·cvl3.depth','8·cvl3','litres','metres','the pit technique',
  q=>{ const A=pk([Q(9,5),Q(3,2),Q(2),Q(6,5),Q(1)].filter(A=>nice(qd(q.v,qm(A,Q(1000))))&&F_r08cvl3(q.v)<=12000&&F_r08cvl3(q.v)>=200)); return A?{A}:null; },
  p=>'that is what a pit must hold, and its floor is '+qs(p.A)+' square metre'+(qe(p.A,Q(1))?'':'s')+'; a cubic metre is 1000 litres, and an empty top of half a metre is left above what it holds: find the depth to dig, in metres',
  (p,x)=>qa(qd(x,qm(p.A,Q(1000))),Q(1,2)),
  (p,x)=>V_r08cvl3(qa(qd(x,qm(p.A,Q(1000))),Q(1,2)),[[qd(x,qm(p.A,Q(1000))),'the empty top is left out'],[qa(qd(qm(x,p.A),Q(1000)),Q(1,2)),'the volume is multiplied by the floor, not divided'],[qa(qd(x,qm(p.A,Q(100))),Q(1,2)),'a cubic metre is taken as 100 litres']]),{par:1});
/* emptying: a container's litres to the days between emptyings, volume over users × 1.5 litres a day */
T('8·cvl3.empty','8·cvl3','litres','days','the emptying technique',
  q=>{ const n=pk([2,3,4,5,6].filter(n=>nice(qd(q.v,Q(3*n,2)))&&F_r08cvl3(q.v)<=200&&F_r08cvl3(qd(q.v,Q(3*n,2)))>=1)); return n?{n}:null; },
  p=>'that is the size of a can that takes the urine of a household of '+p.n+', each passing about 1.5 litres a day: find how often it must be emptied, in days',
  (p,x)=>qd(x,Q(3*p.n,2)),
  (p,x)=>V_r08cvl3(qd(x,Q(3*p.n,2)),[[qd(x,Q(p.n)),'the 1.5 litres a person is left out'],[qd(x,Q(3,2)),'one user is counted, not the household'],[qm(x,Q(3*p.n,2)),'the volume is multiplied by the daily total']]));
/* emptying: users to a year's tally of what the contents carry, users × the amount a person a year */
T('8·cvl3.tally','8·cvl3','people','kilograms','the emptying technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>=1)||q.v.p>2000) return null; const m=pk([['nitrogen',Q(4)],['phosphorus',Q(2,5)]]); return {s:m[0],k:m[1]}; },
  p=>'that is how many people use a toilet that keeps the urine apart, and a person’s urine carries about '+qs(p.k)+' kg of '+p.s+' a year: find what it carries in a year, in kilograms of '+p.s,
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r08cvl3(qm(x,p.k),[[qm(x,p.s==='nitrogen'?Q(2,5):Q(4)),'the other nutrient’s figure is used'],[qd(x,p.k),'the users are divided by the amount'],[qa(x,p.k),'the amount is added, not multiplied']]));
//@src
S('8·cvl3.s_home','8·cvl3','people','a household without a sewer',()=>{ const n=pk([4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' counts the people in a household without a sewer at '+AT()+': '+n+'.'}; });
S('8·cvl3.s_rise','8·cvl3','metres','a lock’s rise',()=>{ const n=pk([Q(2),Q(3),Q(5,2),Q(3,2)]), w=pk(WHO); return {v:n,story:w+' measures the rise of a canal lock at '+AT()+': '+qs(n)+' metres.'}; });
