/* 15·stat6 How Unevenly Is Something Shared? (statistics, rung 15). Techniques: running-share, sag-score, unevenness, own-group,
   rank-gradient. Numbers only from the page: pay 1, 2, 3, 4 and 10 hundreds, total 20; area under the curve 0.30, score 2 · (0.5 − 0.30)
   = 0.40; L(p) = p², area one third, score one third; gaps 0.2, 0.4, 0.15, 0.05 adding to 0.8, D = 0.4; renters 0.2 and 0.6 of their
   group in districts where they are 100/500 and 300/500 of the households; places 0.1 to 0.9, mean 27 at 0.5, slope −30, ends 42 and 12.
   Other totals, shares and curves are made-up cases. Pay "in hundreds" names no currency, so number links only. */
//@nl
const W_r15stat6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* running-share: the share of the total held by the least paid */
nl('15·stat6.least',{cite:'the running-share technique',mk:()=>({a:pick([3,6,4,10,2]),k:pick([2,3,4])}),
  say:(p,x,nm)=>'a workshop’s weekly pay adds to '+nm+' hundreds, and its '+p.k+' lowest-paid workers, counted first, get '+p.a+' hundreds between them; give the share of the pay they hold, a point on the running-share curve',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=200?Q(p.a,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat6(Q(p.a,n),[['the rest of the pay is taken',Q(n-p.a,n)],['the total is put over their pay',Q(n,p.a)],['their pay is put over the pay of the others',Q(p.a,n-p.a)]]); },
  ln:(x,p,r)=>p.a+' ÷ '+qs(x)+' = '+r});
/* sag-score: twice the area between the even line and the curve, from the area under the curve */
nl('15·stat6.sag',{cite:'the sag-score technique',mk:()=>({}),
  say:(p,x,nm)=>'the area under a running-share curve, added in strips, is '+nm+'; give the sag score',
  f:x=>qpos(x)&&qlt(x,Q(1,2))?qsub(Q(1),qm(Q(2),x)):null,
  w:x=>W_r15stat6(qsub(Q(1),qm(Q(2),x)),[['the area between is not doubled',qsub(Q(1,2),x)],['the area under the curve is doubled instead',qm(Q(2),x)],['the area between is taken from 1, not from one half',qm(Q(2),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'2 × (½ − '+qs(x)+') = '+r});
/* sag-score: a smooth curve L(p) = pᵏ has area 1/(k + 1) beneath it, so a score of (k − 1)/(k + 1) */
nl('15·stat6.curve',{cite:'the sag-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a smooth running-share curve is L(p) = p to the power '+nm+'; integrate for the area beneath it and give the sag score',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=11?Q(k-1,k+1):null; },
  w:x=>{ const k=wh(x); return W_r15stat6(Q(k-1,k+1),[['the area under the curve is given',Q(1,k+1)],['the area between is not doubled',Q(k-1,2*(k+1))],['the area is taken as 1/k',Q(k-2,k)]]); },
  ln:(x,p,r)=>'area = 1/('+qs(x)+' + 1); 2 × (½ − 1/'+(wh(x)+1)+') = '+r});
/* unevenness: D is half the sum of the gap sizes between the two groups' shares */
nl('15·stat6.dindex',{cite:'the unevenness technique',mk:()=>({}),
  say:(p,x,nm)=>'two groups spread over a town’s districts, and the sizes of the gaps between their shares in each district add to '+nm+'; give the unevenness score',
  f:x=>qpos(x)&&!qlt(Q(2),x)?qm(x,Q(1,2)):null,
  w:x=>W_r15stat6(qm(x,Q(1,2)),[['the sum is not halved, so every move is counted twice',x],['the sum is taken from 1',qlt(x,Q(1))?qsub(Q(1),x):null],['the sum is quartered, one share for each district',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'D = ½ × '+qs(x)+' = '+r});
/* own-group: a group in two districts; each district's share of the group weights the group's share of the district */
nl('15·stat6.own',{cite:'the own-group technique',mk:()=>({b:pick([[50,25],[60,20],[40,10],[75,25],[30,10],[70,20]])}),
  say:(p,x,nm)=>'a group has '+nm+' percent of its households in one district, where it makes up '+p.b[0]+' percent of the households, and the rest in another, where it makes up '+p.b[1]+' percent; give the percent of their own group in the district of an average member',
  f:(x,p)=>{ const n=wh(x); return n&&n<100?Q(n*p.b[0]+(100-n)*p.b[1],100):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat6(Q(n*p.b[0]+(100-n)*p.b[1],100),[['the two districts’ percents are averaged unweighted',Q(p.b[0]+p.b[1],2)],['the weights are swapped between the districts',Q(n*p.b[1]+(100-n)*p.b[0],100)],['only the first district is counted',Q(n*p.b[0],100)]]); },
  ln:(x,p,r)=>qs(x)+'% × '+p.b[0]+' + '+(100-wh(x))+'% × '+p.b[1]+' = '+r});
/* rank-gradient: a group's place is the middle of its stretch of the running share */
nl('15·stat6.place',{cite:'the rank-gradient technique',mk:()=>({w:pick([10,20,30,15,25,40])}),
  say:(p,x,nm)=>'the poorer groups hold '+nm+' percent of the people, and the next group holds '+p.w+' percent; give that group’s place on the ranks, in percent of the way from the poorest',
  f:(x,p)=>{ const n=wh(x); return n&&n+p.w<=100?Q(2*n+p.w,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat6(Q(2*n+p.w,2),[['the group is placed at the end of its stretch',n+p.w],['the group is placed at its start',n],['the group’s own share is halved and the groups below left out',Q(p.w,2)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.w+' ÷ 2 = '+r});
/* rank-gradient: the fitted line read at place 0, from its value at ½ and its fall across the ranks */
nl('15·stat6.ends',{cite:'the rank-gradient technique',mk:()=>({g:pick([30,20,10,12,16,24])}),
  say:(p,x,nm)=>'a line fitted to a rate across ranked groups gives '+nm+' at place ½ and falls by '+p.g+' from place 0 to place 1; give the rate it reads at the very poorest, place 0',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.g/2&&n<=300?Q(n+p.g/2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat6(Q(n+p.g/2),[['the whole fall is added',n+p.g],['half the fall is taken off, reading the richest end',n-p.g/2],['the rate at ½ is taken as the end',n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.g+' ÷ 2 = '+r});
sd('15·stat6.counts','15·stat6','totals, areas and rates',()=>pick([pick([20,12,30,24,40]),pick([Q(3,10),Q(1,3),Q(1,4),Q(2,5)]),pick([2,3,4]),pick([Q(4,5),Q(1,2),Q(6,5)]),pick([27,30,40,25]),pick([150,200,300,500])]));
