/* 17·bio13 How Do You Read Growth on Log Paper? (plants, rung 17). Techniques: growth-per-gram, two-slope, two-count, halving-time,
   log-rate, ten-degree, canopy, water-pull, index, hedging, copying. Numbers only from the page: 0.40 g to 1.20 g in 7 days; 0.05 to 0.40
   in 90 minutes, 3 doublings of 30 minutes, then 0.40 to 1.60 in 100, 2 doublings of 50; 24 rabbits; a price halving on log paper;
   the ten-degree factor, the ratio of two rates raised to ten over their difference in degrees; the log-average of yearly ratios, a halving
   and a doubling cancelling; a good year of 10 seeds, a dry year of none, sleeping seeds living with chance 0.8, best share
   (G − 2s)/(2(G − s)) = 8.4/18.4. Growth is counted in doublings, so the logs come out exact; other weights, times, counts, prices,
   ratios and seed numbers are made-up cases.
   No link: the log-rate, canopy and copying techniques need ln of a plain ratio or e to a power, which never come out exact; the water-pull
   technique sums signed pulls that are never above 0, and links refuse non-positive amounts. */
//@nl
const W_r17bio13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* growth-per-gram: the change in the log of the weight over the time, counted in doublings a day */
nl('17·bio13.rgr',{cite:'the growth-per-gram technique',mk:()=>({n:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a seedling’s dried weight grows '+Math.pow(2,p.n)+' times over '+nm+' days; give its growth per gram, the change in the log of its weight over the time, in doublings a day',
  f:(x,p)=>{ const d=wh(x); return d&&d>=1&&d<=60?Q(p.n,d):null; },
  w:(x,p)=>{ const d=wh(x); return W_r17bio13(Q(p.n,d),[['the growth factor is used, not its log',Q(Math.pow(2,p.n),d)],['the share is turned over',Q(d,p.n)],['the grams a day are taken as fair, and the factor less 1 is spread over the days',Q(Math.pow(2,p.n)-1,d)],['the time is left out',p.n]]); },
  ln:(x,p,r)=>'log₂ '+Math.pow(2,p.n)+' = '+p.n+' doublings over '+qs(x)+' days = '+r});
/* ten-degree: a measured ratio of two rates raised to ten over their difference in degrees */
const R_r17bio13=(n,k)=>{ const r=Math.round(Math.pow(n,1/k)); return Math.pow(r,k)===n?r:null; };
nl('17·bio13.q10',{cite:'the ten-degree technique',mk:()=>({d:pick([5,20,30,20])}),
  say:(p,x,nm)=>'a rate in a living thing is '+nm+' times as fast after '+p.d+' degrees of warming, multiplying by a steady factor for each degree; give its ten-degree factor',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>999) return null; if(p.d===5) return n<=31?Q(n*n):null; const r=R_r17bio13(n,p.d/10); return r&&r>=2?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=p.d===5?n*n:R_r17bio13(n,p.d/10); return W_r17bio13(Q(r),[['the measured factor is taken as the ten-degree factor',n],['the factor is divided by the steps of ten, not rooted',Q(n*10,p.d)],['the power is turned over',p.d===5?R_r17bio13(n,2):Math.pow(n,p.d/10)],['the steps of ten are multiplied in',Q(n*p.d,10)]]); },
  ln:(x,p,r)=>qs(x)+' to the power 10/'+p.d+' = '+r});
/* index: the log-average of two species' ratios, the square root of their product */
const S_r17bio13=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
nl('17·bio13.index',{cite:'the index technique',mk:()=>({a:pick([Q(2),Q(8),Q(1,2),Q(1,8),Q(9,4),Q(4,9),Q(1,4),Q(4),Q(9)])}),
  say:(p,x,nm)=>'one species’ count this year is '+nm+' times last year’s and another’s is '+qs(p.a)+' times; average the logs of the two ratios and turn the average back: give the log-average of the ratios',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(100),x)) return null; const m=qm(x,p.a), a=S_r17bio13(m.p), b=S_r17bio13(m.q); return a&&b?Q(a,b):null; },
  w:(x,p)=>{ const m=qm(x,p.a); return W_r17bio13(Q(S_r17bio13(m.p),S_r17bio13(m.q)),[['the plain average of the ratios is taken',qd(qa(x,p.a),Q(2))],['the ratios are multiplied, and the product is not rooted',m],['the larger ratio is taken',qlt(x,p.a)?p.a:x]]); },
  ln:(x,p,r)=>'√('+qs(x)+' × '+qs(p.a)+') = '+r});
/* hedging: the best share to sprout where the slope of the log-average is 0, (G − 2s)/(2(G − s)) */
nl('17·bio13.hedge',{cite:'the hedging technique',mk:()=>({s:pick([Q(1,2),Q(1,4),Q(1,3),Q(1,2)])}),
  say:(p,x,nm)=>'an annual weed lives where half the years are good and half dry; in a good year a sprouted seed leaves '+nm+' seeds, in a dry year none, and a seed asleep in the soil lives through the year with chance '+qs(p.s)+'; give the share of seeds that should sprout, where the slope of the log-average is 0',
  f:(x,p)=>{ const G=wh(x); return G&&G>=2&&G<=40&&qlt(qm(Q(2),p.s),x)?qd(qsub(x,qm(Q(2),p.s)),qm(Q(2),qsub(x,p.s))):null; },
  w:(x,p)=>W_r17bio13(qd(qsub(x,qm(Q(2),p.s)),qm(Q(2),qsub(x,p.s))),[['the plain average is followed, so every seed sprouts',1],['half the years are good, so half the seeds are sprouted',Q(1,2)],['the sleeping seeds’ chance is left off the bottom',qd(qsub(x,qm(Q(2),p.s)),qm(Q(2),x))],['the 2 on the top is forgotten',qd(qsub(x,p.s),qm(Q(2),qsub(x,p.s)))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 2 × '+qs(p.s)+') ÷ (2 × ('+qs(x)+' − '+qs(p.s)+')) = '+r});
sd('17·bio13.counts','17·bio13','days, ratios and seed counts',()=>pick([pick([2,3,4,5,6,8,10,12]),pick([4,8,9,16,27,64,2,3]),pick([Q(1,2),Q(9,4),Q(8),Q(4,9)])]));
//@st
const F_r17bio13=a=>a.p/a.q;
const SI_r17bio13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17bio13=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17bio13(v);
const V_r17bio13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17bio13(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17bio13=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17bio13(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* two-slope: the length of one straight stretch on semi-log paper to that phase's doubling time */
T('17·bio13.phase','17·bio13','minutes','minutes','the two-slope technique',
  (q,c)=>{ if(!OK_r17bio13(q.v)||F_r17bio13(q.v)>600) return null; const m=pk([['0.05',2],['0.05',3],['0.1',2],['0.1',3],['0.02',4],['0.4',2]].filter(([a,n])=>OK_r17bio13(qd(q.v,Q(n))))); return m?{a:m[0],n:m[1]}:null; },
  p=>'that is the length of one straight stretch of a flask’s growth curve on semi-log paper, over which the cloudiness climbs from '+p.a+' to '+String(Math.round(parseFloat(p.a)*Math.pow(2,p.n)*100)/100)+': find that phase’s doubling time, in minutes',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r17bio13(qd(x,Q(p.n)),[[qd(x,Q(Math.pow(2,p.n))),'the growth factor is used, not the doublings'],[qm(x,Q(p.n)),'the time is multiplied by the doublings'],[qd(x,Q(p.n-1)),'the doublings are counted one short'],[qd(x,Q(p.n+1)),'the doublings are counted one over']]));
/* two-count: the years between two counts to the average doubling time, the time over log₂ of their ratio */
T('17·bio13.count','17·bio13','years','years','the two-count technique',
  (q,c)=>{ if(!OK_r17bio13(q.v)||F_r17bio13(q.v)>200) return null; const m=pk([[24,3],[24,5],[24,10],[12,6],[30,4],[50,8],[20,9],[24,2],[10,7],[100,2]].filter(([a,n])=>OK_r17bio13(qd(q.v,Q(n))))); return m?{a:m[0],n:m[1],b:m[0]*Math.pow(2,m[1])}:null; },
  p=>'that is the time between two counts of a growing population, '+p.a+' animals at the first and '+p.b.toLocaleString('en-US')+' at the second; two counts fix the average growth rate as the log of their ratio over the time: find the average doubling time, in years',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r17bio13(qd(x,Q(p.n)),[[qd(x,Q(Math.pow(2,p.n))),'the ratio itself is used, not its log'],[qd(x,Q(p.b-p.a)),'the gain in animals is used, not the ratio'],[qm(x,Q(p.n)),'the time is multiplied by the doublings'],[qd(Q(p.n),x),'the rate in doublings a year is given, not the doubling time']]));
/* halving-time: a price now to the price after n halvings, a straight line on log paper */
T('17·bio13.price','17·bio13','dollars','dollars','the halving-time technique',
  (q,c)=>{ if(!OK_r17bio13(q.v)||F_r17bio13(q.v)>60000) return null; const m=pk([[2,2],[2,3],[1,3],[3,2],[1,4],[2,4]].filter(([h,n])=>OK_r17bio13(qd(q.v,Q(Math.pow(2,n)))))); return m?{h:m[0],n:m[1],y:m[0]*m[1]}:null; },
  p=>'that is the price of reading a million letters of DNA in one year; it falls on a straight line on log paper, halving every '+(p.h===1?'year':p.h+' years')+': find the price '+p.y+' years later, in dollars, if the line holds',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r17bio13(qd(x,Q(Math.pow(2,p.n))),[[qd(x,Q(2*p.n)),'the halvings are doubled, not 2 raised to them'],[qd(x,Q(Math.pow(2,p.y))),'every year is taken as a halving'],[qd(x,Q(2)),'the price is halved once only'],[qd(x,Q(Math.pow(2,p.n+1))),'one halving too many is counted']]));
}
//@src
S('17·bio13.s_flask','17·bio13','minutes','a stretch of a growth curve',()=>{ const n=pk([60,90,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' reads a flask’s growth curve on semi-log paper at '+AT()+': one straight stretch lasts '+n+' minutes.'}; });
S('17·bio13.s_price','17·bio13','dollars','a price for reading DNA',()=>{ const n=pk([400,800,1600,3200,4000,5000]), w=pk(WHO); return {v:Q(n),story:w+' looks up the price of reading a million letters of DNA at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
