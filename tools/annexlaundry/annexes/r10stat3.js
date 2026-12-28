/* 10·stat3 How Do You Get More From the Same Sample? (statistics, rung 10). Techniques: ratio, catch-up, cycling, unit, cube,
   count-only.
   Numbers only from the page: 4 farms of 2, 4, 6 and 8 hectares, 20 in all, 2 weighed (pairs of 6 to 14 hectares); half the town
   under 40, 60 and 40 in a sample of 100, weights 5/6 and 5/4; misses shrinking by about a sixth a round; 10 fish a tank, 2 tanks and
   then 6; 10 kg at 1 cm, 640 kg at 4 cm, the cube of the piece size, riffled in halves; harmless means 1.60 and 1.95, 35%.
   Other co-ops, shares, tanks, sizes and means are made-up cases. No new units.
   All techniques linked. */
//@nl
const W_r10stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* catch-up: a group's weight is its population share over its sample share */
nl('10·stat3.weight',{cite:'the catch-up technique',mk:()=>({P:pick([50,60,40,30,25])}),
  say:(p,x,nm)=>'a group makes up '+nm+' of a finished poll of 100, and '+p.P+' of every 100 in the whole population; give the catch-up weight of each member of the group',
  f:(x,p)=>{ const n=wh(x); if(!n||n<5||n>95) return null; const r=Q(p.P,n); return r.q<=12?r:null; },
  w:(x,p)=>W_r10stat3(Q(p.P,x.p),[['the sample share is put over the population share',Q(x.p,p.P)],['the population share is given as the weight',Q(p.P,100)],['the group’s count is weighted by the rest of the population',Q(100-p.P,x.p)],['the share of the sample outside the group is used',Q(p.P,100-x.p)]]),
  ln:(x,p,r)=>'weight = '+p.P+'/100 ÷ '+qs(x)+'/100 = '+r});
/* cycling: the misses shrink by about a sixth each round, so after k more rounds the miss is m ÷ 6ᵏ */
nl('10·stat3.cycle',{cite:'the cycling technique',mk:()=>({k:pick([1,1,2])}),
  say:(p,x,nm)=>'weighting a poll to two traits in turn leaves the young row '+nm+' off its target after one round, and each round leaves about a sixth of the last miss; give the miss after '+p.k+' more round'+(p.k===1?'':'s'),
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(101))) return null; const r=qd(x,Q(p.k===1?6:36)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r10stat3(qd(x,Q(p.k===1?6:36)),[['a sixth is taken off the miss, not left',qm(x,Q(p.k===1?5:25,p.k===1?6:36))],['the miss is multiplied by six',qm(x,Q(p.k===1?6:36))],['the sixths are added round by round, not multiplied',qd(qm(x,Q(p.k)),Q(6))],['a sixth for each of two rounds is added, a third in all',p.k===2?qd(x,Q(3)):null],['the sixth itself is given as the miss',Q(1,6)],['a sixth of the miss is taken off it as a number',qa(x,Q(-1,6))]]),
  ln:(x,p,r)=>'miss = '+qs(x)+' × (1/6)'+(p.k===1?'':'²')+' = '+r});
/* unit: the units given a treatment separately are the tanks, not the fish */
const T_r10stat3=x=>{ const n=wh(x); return n?[12,10,8,6,5,4,3].find(f=>n%f===0&&n/f>=3)||null:null; };
nl('10·stat3.units',{cite:'the unit technique',mk:()=>({}),
  say:(p,x,nm)=>'a trial gives each tank its food by a fair draw, and '+nm+' fish in all are kept '+T_r10stat3(x)+' to a tank; give how many separate units the trial has',
  f:(x,p)=>{ const n=wh(x), f=T_r10stat3(x); return n&&f&&n<=600?Q(n/f):null; },
  w:(x,p0)=>{ const p={f:T_r10stat3(x)}; return W_r10stat3(Q(x.p/p.f),[['every fish is counted as a unit',x],['one unit is counted for each food',Q(2)],['the fish in one tank are counted as the units',Q(p.f)],['the tanks are counted for one food only',(x.p/p.f)%2===0?Q(x.p/p.f/2):null]]); },
  ln:(x,p,r)=>'units = tanks = '+qs(x)+' ÷ '+T_r10stat3(x)+' = '+r});
/* count-only: the difference of the two halves' mean counts is the touchy statement's share */
nl('10·stat3.count',{cite:'the count-only technique',mk:()=>pick([{m:Q(8,5),t:'1.6'},{m:Q(6,5),t:'1.2'},{m:Q(3,2),t:'1.5'},{m:Q(1),t:'1'},{m:Q(7,4),t:'1.75'}]),
  say:(p,x,nm)=>'in a count-only survey, the half given three harmless statements says '+p.t+' are true on average, and the half given those and one touchy statement says '+nm+'; give the share for the touchy statement, in percent',
  f:(x,p)=>{ if(!qpos(x)||!qlt(p.m,x)) return null; const r=qm(qa(x,qn(p.m)),Q(100)); return qlt(r,Q(101))&&r.q<=12?r:null; },
  w:(x,p)=>W_r10stat3(qm(qa(x,qn(p.m)),Q(100)),[['the difference is not turned into percent',qa(x,qn(p.m))],['the second half’s mean is taken over four statements',qm(x,Q(25))],['the two means are added',qm(qa(x,p.m),Q(100))],['the difference is shared among the four statements',qm(qa(x,qn(p.m)),Q(25))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+qs(p.m)+') × 100 = '+r});
sd('10·stat3.counts','10·stat3','sample counts and mean counts',()=>pick([pick([20,30,40,50,60,75]),pick([Q(39,20),Q(19,10),Q(2),Q(9,4),Q(5,2),Q(17,10)]),pick([12,24,40,60,96])]));
//@st
const F_r10stat3=a=>a.p/a.q;
const V_r10stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r10stat3(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ratio: the tonnes of the farms weighed to the co-op's total, the sample's tonnes a hectare times the known hectares */
T('10·stat3.ratio','10·stat3','tonnes','tonnes','the ratio technique',
  q=>{ if(!(q.v.p>0)||F_r10stat3(q.v)>5000) return null; const c=pk([[6,20],[8,20],[10,20],[12,20],[14,20],[5,30],[15,60],[9,36]].filter(([h,H])=>nice(qm(q.v,Q(H,h))))); return c?{h:c[0],H:c[1]}:null; },
  p=>'that is the harvest weighed on 2 of a co-op’s 4 farms, which have '+p.h+' hectares between them, and the land records give all 4 farms '+p.H+' hectares; the ratio estimate is the sample’s tonnes over its hectares, times the known hectares: find the co-op’s tonnes',
  (p,x)=>qm(x,Q(p.H,p.h)),
  (p,x)=>V_r10stat3(qm(x,Q(p.H,p.h)),[[qm(x,Q(2)),'the plain way is used, the mean of the 2 farms times 4'],[qm(x,Q(p.h,p.H)),'the ratio of hectares is turned upside down'],[qm(x,Q(p.H,2*p.h)),'the ratio is taken a farm, as if only one farm’s hectares counted'],[x,'the sample’s tonnes are taken as the total']]));
/* cube: the sample mass needed at one largest piece to the mass at another, as the cube of the sizes */
T('10·stat3.cube','10·stat3','kilograms','kilograms','the cube technique',
  q=>{ if(!(q.v.p>0)||F_r10stat3(q.v)>5000) return null; const c=pk([[4,1,'cm'],[2,1,'cm'],[3,1,'cm'],[1,2,'cm'],[6,3,'mm'],[10,5,'mm'],[1,3,'cm']].filter(([a,b])=>{ const v=qm(q.v,Q(b*b*b,a*a*a)); return nice(v)&&F_r10stat3(v)<=20000; })); return c?{a:c[0],b:c[1],u:c[2]}:null; },
  p=>'that is the mass of broken ore a lab needs for a set spread when its largest pieces are '+p.a+' '+p.u+'; the needed mass goes as the cube of the largest piece, and the ore is '+(p.b<p.a?'crushed':'left coarser')+' to '+p.b+' '+p.u+': find the mass needed then, in kilograms',
  (p,x)=>qm(x,Q(p.b*p.b*p.b,p.a*p.a*p.a)),
  (p,x)=>V_r10stat3(qm(x,Q(p.b*p.b*p.b,p.a*p.a*p.a)),[[qm(x,Q(p.b,p.a)),'the mass is taken to go as the size, not its cube'],[qm(x,Q(p.b*p.b,p.a*p.a)),'the size is squared, not cubed'],[qm(x,Q(p.a*p.a*p.a,p.b*p.b*p.b)),'the sizes are turned upside down'],[x,'the mass needed is taken not to change with the size']]));
/* cube: a mass riffled in halves m times to the grams kept, every piece with the same chance */
T('10·stat3.riffle','10·stat3','kilograms','grams','the cube technique',
  q=>{ if(!(q.v.p>0)||F_r10stat3(q.v)>1000) return null; const m=pk([1,2,3,4,5,6].filter(m=>nice(qm(q.v,Q(1000,Math.pow(2,m)))))); return m?{m}:null; },
  p=>'that is a mass of crushed ore, cut down with a riffle that sends alternate slices to two pans and keeps one, '+p.m+' time'+(p.m===1?'':'s')+' over: find the mass kept, in grams',
  (p,x)=>qm(x,Q(1000,Math.pow(2,p.m))),
  (p,x)=>V_r10stat3(qm(x,Q(1000,Math.pow(2,p.m))),[[qm(x,Q(1000,2*p.m)),'the halvings are counted as steps that add, twice the times'],[qm(x,Q(1000,p.m+1)),'each cut is taken to keep one part more of the whole'],[qm(x,Q(1000)),'the cuts are left out'],[qm(x,Q(1000*Math.pow(2,p.m))),'the mass is doubled at each cut, not halved']]));
//@src
S('10·stat3.s_farms','10·stat3','tonnes','a harvest weighed on two farms',()=>{ const n=pk([18,26,30,34,42,24,36]), w=pk(WHO); return {v:Q(n),story:w+' weighs the grain of the two farms drawn for weighing at '+AT()+': '+n+' tonnes.'}; });
S('10·stat3.s_ore','10·stat3','kilograms','a heap of broken ore',()=>{ const n=pk([10,20,40,80,160,640]), w=pk(WHO); return {v:Q(n),story:w+' works out the mass of broken ore a lab must take for a set spread at '+AT()+': '+n+' kilograms.'}; });
