/* 13·stat3 Did the Change Cause the Jump? (statistics, rung 13). Techniques: change-of-changes, fair-draw, rivals, cut-off, bend,
   sites-for-time, three-readings, lift. Numbers only from the page: 200 to 300 and 150 to 210 cyclists a day; the four groups
   44, 36, 40, 32 (course 8, first test 4); lines 27 + 0.6x and 22 + 0.6x read at the cut of 50; soil about 5 cm a century;
   the paper table, 60 at age 20 in 1980, 10 more for each 20 years of age, 10 less for each 20 years later; lifts of 20 and 2
   points per hundred (new and regular customers, buying shares 30 and 60 with the voucher). Line pairs with unequal slopes,
   rises and groups of customers are cases.
   No link: the fair-draw technique is about who chooses the treated cases (its sum is the same difference of means the
   change-of-changes link already takes); the bend technique searches candidate bends for the least squared misses, a fit
   over a whole list, not a step on one number. */
//@nl
const W_r13stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* change-of-changes: the treated street's rise less the untreated one's over the same year */
nl('13·stat3.dd',{cite:'the change-of-changes technique',mk:()=>({c:pick([15,20,30,40,60])}),
  say:(p,x,nm)=>'a street given a cycle lane rose by '+nm+' cyclists a day over a year, and a street much like it with no lane rose by '+p.c+' over the same year; give the change of changes, the lane’s share',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n<=900?Q(n-p.c):null; },
  w:(x,p)=>W_r13stat3(Q(x.p-p.c),[['the treated street’s rise is credited whole to the lane',x],['the untreated street’s rise is added',Q(x.p+p.c)],['the untreated street’s rise is taken as the lane’s share',Q(p.c)],['the changes are halved, as if averaged',Q((x.p-p.c)/2)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.c+' = '+r});
/* rivals: four groups by a fair draw; the group with neither scores x; the course adds c and the first test t */
nl('13·stat3.four',{cite:'the rivals technique',mk:()=>pick([{c:8,t:4},{c:5,t:2},{c:6,t:3},{c:10,t:5},{c:4,t:1}]),
  say:(p,x,nm)=>'in a four-group design chosen by a fair draw, the group that took neither the first test nor the course scores '+nm+' on the final test; the course adds '+p.c+' in either row and the first test '+p.t+' in either column; give the mean of the group that took both',
  f:(x,p)=>{ const n=wh(x); return n&&n<=900?Q(n+p.c+p.t):null; },
  w:(x,p)=>W_r13stat3(Q(x.p+p.c+p.t),[['the first test’s own lift is forgotten',Q(x.p+p.c)],['the course is left out',Q(x.p+p.t)],['the first test is taken to cancel part of the course',Q(x.p+p.c-p.t)]]),
  ln:(x,p,r)=>qs(x)+' + '+p.c+' + '+p.t+' = '+r});
/* cut-off: two lines, one each side of a cut-off, read at the cut; the jump is their difference there */
nl('13·stat3.jump',{cite:'the cut-off technique',mk:()=>pick([{a:24,m:Q(3,5),b:20,n:Q(1,2)},{a:30,m:Q(1,2),b:20,n:Q(3,5)},{a:27,m:Q(3,5),b:20,n:Q(1,2)},{a:15,m:Q(4,5),b:10,n:Q(3,4)}]),
  say:(p,x,nm)=>'a treatment switches on below a cut-off score of '+nm+'; the treated side’s best line is '+p.a+' + '+qs(p.m)+' × score and the other side’s is '+p.b+' + '+qs(p.n)+' × score; give the jump between the two lines at the cut',
  f:(x,p)=>{ const s=wh(x); if(!s||s<20||s>90) return null; const r=qsub(qa(Q(p.a),qm(p.m,x)),qa(Q(p.b),qm(p.n,x))); return qpos(r)?r:null; },
  w:(x,p)=>{ const r=qsub(qa(Q(p.a),qm(p.m,x)),qa(Q(p.b),qm(p.n,x))); return W_r13stat3(r,[['the two lines’ starts are compared, as if the slopes were equal',Q(p.a-p.b)],['the treated line’s height at the cut is given',qa(Q(p.a),qm(p.m,x))],['the slopes’ gap is taken the wrong way round',qa(Q(p.a-p.b),qm(qsub(p.n,p.m),x))],['the lines are read at 0, not at the cut',Q(p.a-p.b)]]); },
  ln:(x,p,r)=>'('+p.a+' + '+qs(p.m)+' · '+qs(x)+') − ('+p.b+' + '+qs(p.n)+' · '+qs(x)+') = '+r});
/* three-readings: the table's share from its age and year trends, 60 + 10(age − 20)/20 − 10(year − 1980)/20 */
nl('13·stat3.cohort',{cite:'the three-readings technique',mk:()=>({y:pick([1980,2000,2020])}),
  say:(p,x,nm)=>'a table of the share who read a daily paper starts at 60 for age 20 in 1980, rises 10 for every 20 years older and falls 10 for every 20 years later; give the share it gives for age '+nm+' in '+p.y,
  f:(x,p)=>{ const a=wh(x); return a&&a>=20&&a<=80?qsub(qa(Q(60),qd(qsub(x,Q(20)),Q(2))),Q((p.y-1980)/2)):null; },
  w:(x,p)=>{ const r=qsub(qa(Q(60),qd(qsub(x,Q(20)),Q(2))),Q((p.y-1980)/2)); return W_r13stat3(r,[['the fall over the years is left out',qa(Q(60),qd(qsub(x,Q(20)),Q(2)))],['the rise with age is left out',Q(60-(p.y-1980)/2)],['the years are taken to add, not take away',qa(Q(60+(p.y-1980)/2),qd(qsub(x,Q(20)),Q(2)))],['the age is used whole, not counted from 20',qsub(qa(Q(60),qd(x,Q(2))),Q((p.y-1980)/2))]]); },
  ln:(x,p,r)=>'60 + 10 · ('+qs(x)+' − 20)/20 − 10 · ('+p.y+' − 1980)/20 = '+r});
sd('13·stat3.counts','13·stat3','rises, scores, cut-offs and ages',()=>pick([pick([100,60,90,120]),pick([32,30,36,40]),pick([40,50,60,70]),pick([20,30,40,50,60,80])]));
//@st
const OK_r13stat3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r13stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13stat3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sites-for-time: a site's age to the soil built on it, at the fitted slope of 5 cm a century */
T('13·stat3.soil','13·stat3','years','centimetres','the sites-for-time technique',
  q=>OK_r13stat3(qd(q.v,Q(20)))&&q.v.p<=2000*q.v.q?{}:null,
  ()=>'that is how long ago a stretch of valley came out from under a melting glacier; sites of different known ages, lined up as one site through time, give a fitted slope of about 5 cm of soil a century: take that slope and find the soil it gives this site, in centimetres',
  (p,x)=>qd(x,Q(20)),
  (p,x)=>V_r13stat3(qd(x,Q(20)),[[qm(x,Q(5)),'5 cm is taken as each year’s'],[qd(x,Q(2)),'5 cm is taken as each ten years’'],[qd(x,Q(200)),'a century is taken as a thousand years'],[qd(Q(20),x),'the slope is turned over']]));
/* lift: customers mailed to the buyers the voucher really adds, the kind's lift in points per hundred */
T('13·stat3.lift','13·stat3','people','people','the lift technique',
  q=>{ if(q.v.q!==1) return null; const c=pk([['new',20,30],['regular',2,60]].filter(c=>OK_r13stat3(qm(q.v,Q(c[1],100))))); return c?{k:c[0],l:c[1],s:c[2]}:null; },
  p=>'that is the number of '+p.k+' customers a shop mails a voucher; a fair draw showed '+p.s+' in 100 of that kind buy with the voucher, a lift of '+p.l+' points per hundred over those left without: find how many extra buyers the voucher brings',
  (p,x)=>qm(x,Q(p.l,100)),
  (p,x)=>V_r13stat3(qm(x,Q(p.l,100)),[[qm(x,Q(p.s,100)),'the share who buy with the voucher is taken as the lift'],[qm(x,Q(p.l,10)),'the lift is read per ten, not per hundred'],[qm(x,Q(p.s-p.l,100)),'those who would buy anyway are counted']]));
//@src
S('13·stat3.s_site','13·stat3','years','a site freed from the ice',()=>{ const n=pk([10,20,50,100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' reads in old records at '+AT()+' that a stretch of valley came out from under the ice '+n+' years ago.'}; });
S('13·stat3.s_mail','13·stat3','people','customers to mail',()=>{ const n=pk([100,200,500,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' picks the customers to mail a voucher at '+AT()+': '+n.toLocaleString('en-US')+' people.'}; });
