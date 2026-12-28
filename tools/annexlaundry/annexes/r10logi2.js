/* 10·logi2 How Long Does a Part Sit in the Shop? (logistics, rung 10). Techniques: days-of-cover, ladder, card, cap, wait-rule,
   who-waits, seat-filling.
   Numbers only from the page: 600 tins at 40 a day (15 days), 900 at 90 (10 days), a year of 300 selling days; piles of 1,500, 300,
   200 and 500 frames at 100 a day, 20 minutes of work, a day of 24 × 60 minutes; 60 brackets an hour, a 4-hour round trip, bins of 40,
   a margin of a tenth, rounded up; steps of 2, 3 and 1 hours; the wait rule with gaps and services of 1 to 5 minutes; services of
   2 minutes, 5 skipped; cars of 4 seats every minute, groups of 3. Other rates, bins and steps are made-up cases. No new units.
   All techniques linked. */
//@nl
const W_r10logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* card: use an hour × hours round the loop, plus a tenth, over a bin, rounded up */
nl('10·logi2.cards',{cite:'the card technique',mk:()=>pick([{T:4,B:40},{T:2,B:40},{T:3,B:20},{T:2,B:30},{T:5,B:50}]),
  say:(p,x,nm)=>'a station uses '+nm+' parts an hour from a loop whose round trip takes '+p.T+' hours, in bins of '+p.B+', with a margin of a tenth for a slow trip; give the refill cards the loop needs',
  f:(x,p)=>{ const n=wh(x); if(!n||n<5||n>500) return null; const u=n*p.T*11; return Q(Math.ceil(u/(10*p.B))); },
  w:(x,p)=>{ const n=x.p, u=n*p.T*11, r=Math.ceil(u/(10*p.B)); return W_r10logi2(Q(r),[['the cards are rounded down, so the station runs dry before a bin returns',Q(Math.floor(u/(10*p.B)))],['the margin for a slow trip is left out',Q(Math.ceil(n*p.T/p.B))],['the round trip is left out, one hour’s use over a bin',Q(Math.ceil(n*11/(10*p.B)))],['the parts are counted, not the bins',Q(Math.ceil(u/10))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.T+' = '+(x.p*p.T)+', plus a tenth = '+qs(Q(x.p*p.T*11,10))+', over '+p.B+' and rounded up = '+r});
/* cap: with a cap of N jobs, each stays the bare time until N reaches slowest rate × bare time, then N × the slowest step */
nl('10·logi2.cap',{cite:'the cap technique',mk:()=>pick([{a:2,b:3,c:1},{a:1,b:4,c:1},{a:2,b:2,c:4},{a:1,b:2,c:3},{a:3,b:1,c:2}]),
  say:(p,x,nm)=>'a shop has three steps of one machine each, taking '+p.a+', '+p.b+' and '+p.c+' hours, and a cap of '+nm+' jobs; give how many hours each job stays in the shop',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>40) return null; const T=p.a+p.b+p.c, s=Math.max(p.a,p.b,p.c); return Q(Math.max(T,n*s)); },
  w:(x,p)=>{ const n=x.p, T=p.a+p.b+p.c, s=Math.max(p.a,p.b,p.c), r=Math.max(T,n*s); return W_r10logi2(Q(r),[['each job is taken to stay the bare work time, whatever the cap',Q(T)],['each job is taken to wait behind every other job at every step',Q(n*T)],['the cap is taken as the jobs leaving an hour',Q(n)],['the slowest step alone is taken as the stay',Q(s)]]); },
  ln:(x,p,r)=>{ const T=p.a+p.b+p.c, s=Math.max(p.a,p.b,p.c); return 'bare time '+T+', slowest step '+s+': stay = '+qs(x)+' ÷ min('+qs(x)+'/'+T+', 1/'+s+') = '+r; }});
/* wait-rule: the next wait is the greater of 0 and this wait + this service − the gap */
nl('10·logi2.wait',{cite:'the wait-rule technique',mk:()=>pick([{s:3,g:2},{s:4,g:1},{s:2,g:1},{s:5,g:3},{s:3,g:1},{s:6,g:4}]),
  say:(p,x,nm)=>'a customer at a one-server cart waits '+nm+' minutes and takes '+p.s+' minutes to serve, and the next arrives '+p.g+' minute'+(p.g===1?'':'s')+' after; give the next customer’s wait in minutes',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qa(x,Q(p.s-p.g)):null,
  w:(x,p)=>W_r10logi2(qa(x,Q(p.s-p.g)),[['the gap is added instead of taken away',qa(x,Q(p.s+p.g))],['the last wait is left out',Q(p.s-p.g)],['the gap is forgotten',qa(x,Q(p.s))],['the last service is forgotten',qa(x,Q(-p.g))]]),
  ln:(x,p,r)=>'max(0, '+qs(x)+' + '+p.s+' − '+p.g+') = '+r});
/* who-waits: one who cuts in ahead of n people saves n services, and each of them loses one */
nl('10·logi2.cut',{cite:'the who-waits technique',mk:()=>({s:pick([2,3,4,5])}),
  say:(p,x,nm)=>'someone cuts into a line ahead of '+nm+' people, and every service takes '+p.s+' minutes; give the minutes the one who cut in saves, which the people behind lose between them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=100?Q(n*p.s):null; },
  w:(x,p)=>W_r10logi2(Q(x.p*p.s),[['one service is taken as the saving',Q(p.s)],['the saving and the loss are added, as if the line lost both',Q(2*x.p*p.s)],['the people are counted, not their services',x],['the one who cut in is counted among the services skipped',Q((x.p+1)*p.s)]]),
  ln:(x,p,r)=>'services skipped = '+qs(x)+' × '+p.s+' = '+r});
/* days-of-cover, turned over: a year's sales over the stock count the turns */
nl('10·logi2.turns',{cite:'the days-of-cover technique',mk:()=>({r:pick([20,40,60,90,100])}),
  say:(p,x,nm)=>'a shop keeps about '+nm+' of one line of goods and sells '+p.r+' a day over a year of 300 selling days; give the turns, how many times a year the shelf is emptied and filled',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(Q(300*p.r),x); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r10logi2(qd(Q(300*p.r),x),[['the days of cover are given, not the turns',qd(x,Q(p.r))],['one day’s sales are used, not the year’s',qd(Q(p.r),x)],['every day of the year is counted as a selling day',qd(Q(365*p.r),x)],['the stock is put over the year’s sales',qd(x,Q(300*p.r))]]),
  ln:(x,p,r)=>'turns = 300 × '+p.r+' ÷ '+qs(x)+' = '+r});
sd('10·logi2.counts','10·logi2','parts an hour, caps and people in a line',()=>pick([pick([20,30,40,60,90,100,120,600,900,1200]),pick([1,2,3,4,5,6]),pick([2,3,5,8,10])]));
//@st
const F_r10logi2=a=>a.p/a.q;
const V_r10logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r10logi2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* days-of-cover: items in stock to days, the stock over the sales a day */
T('10·logi2.cover','10·logi2','items','days','the days-of-cover technique',
  q=>{ if(!(q.v.p>0)||F_r10logi2(q.v)>50000) return null; const r=pk([40,90,100,20,50,60,120].filter(r=>nice(qd(q.v,Q(r)))&&F_r10logi2(q.v)>=r/4)); return r?{r}:null; },
  p=>'that is the stock of one line of goods on a shop’s shelves, which sell about '+p.r+' a day; an item sits on average for the stock over the rate it leaves at: find the days of cover',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r10logi2(qd(x,Q(p.r)),[[qd(Q(p.r),x),'the sales are put over the stock, the turns in a day'],[qm(x,Q(p.r)),'the stock is multiplied by the rate'],[qd(Q(300*p.r),x),'the turns in a year are given, not the days'],[qd(x,Q(300*p.r)),'a year’s sales are used for the rate']]));
/* ladder: a pile along a line, with the other piles, to the lead time in days, all piles over the buyer's daily rate */
T('10·logi2.ladder','10·logi2','items','days','the ladder technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r10logi2(q.v)>20000) return null; const k=pk([[100,1500,200,500],[100,300,200,500],[50,400,100,250],[40,200,120,80],[20,60,40,100]].filter(([r,a,b,d])=>nice(qd(qa(q.v,Q(a+b+d)),Q(r)))&&F_r10logi2(q.v)>=r/4)); return k?{r:k[0],a:k[1],b:k[2],d:k[3]}:null; },
  p=>'that is one pile of part-made goods along a line whose buyer takes '+p.r+' a day; the other piles hold '+p.a.toLocaleString('en-US')+', '+p.b+' and '+p.d+'; a lead-time ladder turns every pile into days by the daily rate and adds them: find the lead time in days',
  (p,x)=>qd(qa(x,Q(p.a+p.b+p.d)),Q(p.r)),
  (p,x)=>V_r10logi2(qd(qa(x,Q(p.a+p.b+p.d)),Q(p.r)),[[qd(x,Q(p.r)),'only this pile is turned into days'],[qd(Q(p.a+p.b+p.d),Q(p.r)),'this pile is left out'],[qm(qa(x,Q(p.a+p.b+p.d)),Q(p.r)),'the piles are multiplied by the rate'],[qd(qa(x,Q(p.a+p.b+p.d)),Q(4*p.r)),'the piles are shared among the four piles as if each had its own buyer']]),{par:1});
/* seat-filling: people in a line to minutes of wait, the line over the rate the ride takes them */
T('10·logi2.line','10·logi2','people','minutes','the seat-filling technique',
  q=>{ if(!(q.v.p>0)||F_r10logi2(q.v)>5000) return null; const c=pk([[1,4,4],[1,4,3],[2,4,4],[2,4,3],[1,6,6],[1,6,4]].filter(([k,s,f])=>nice(qd(q.v,Q(k*f))))); return c?{k:c[0],s:c[1],f:c[2]}:null; },
  p=>'that is the line at a ride that sends off '+p.k+' car'+(p.k===1?'':'s')+' of '+p.s+' seats a minute, with '+(p.f===p.s?'every seat filled from a singles line':'groups of '+p.f+' each taking a car to itself')+'; people leave the line at the rate the ride takes them: find the wait in minutes',
  (p,x)=>qd(x,Q(p.k*p.f)),
  (p,x)=>V_r10logi2(qd(x,Q(p.k*p.f)),[[qd(x,Q(p.k*p.s)),p.f===p.s?'the empty seats are counted again':'every seat is taken as filled, though groups leave seats empty'],[qd(x,Q(p.k*(p.f===p.s?p.s-1:p.f+1))),p.f===p.s?'the seat a group leaves empty is still counted empty':'one seat too many is counted filled'],[qm(x,Q(p.k*p.f)),'the line is multiplied by the rate'],[qd(x,Q(60*p.k*p.f)),'the rate is taken an hour while the answer stays in minutes']]));
//@src
S('10·logi2.s_shelf','10·logi2','items','a stock on the shelves',()=>{ const n=pk([300,400,600,900,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' counts the tins of white paint on the shelves at '+AT()+': '+n.toLocaleString('en-US')+' tins.'}; });
S('10·logi2.s_pile','10·logi2','items','a pile on a line',()=>{ const n=pk([100,200,300,400,500,800]), w=pk(WHO); return {v:Q(n),story:w+' walks a workshop’s line at '+AT()+' and counts the cut frames waiting before welding: '+n+'.'}; });
