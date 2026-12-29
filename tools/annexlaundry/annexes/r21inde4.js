/* 21·inde4 How Does a Recycling Plant Sort a Mixed Stream? (industrial engineering, rung 21). Techniques: shares (catch and purity),
   flat-or-round, air-jet, lifting-magnet, eddy-throw. Numbers only from the page: 20 tonnes an hour, aluminium 0.01 of it, 0.95 kept
   past the paper, the drum's catch 0.9, recovered 85.5%; a belt at 3 m/s, the valves fire after camera-to-nozzle distance over belt
   speed; a 30 g bottle needs 0.045 N s for 1.5 m/s (push over mass); a magnet pulls 60 N a kilogram at 150 mm, halving each further
   60 mm (logs, rung 17; other charts' starting pulls are cases); a drum of radius 0.15 m at 2 m/s needs v²/r of about 27 m/s². Other shares and sizes are cases.
   No link: flat-or-round compares tan θ with a grip (a judgement); the thrown paths to the splitter need a root or a quadratic. */
//@nl
const W_r21inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const K_r21inde4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* shares: what one sorter takes of the line's feed, the shares multiplying */
nl('21·inde4.both',{cite:'the shares technique',mk:()=>({k:pick([95,90,80,75,50])}),
  say:(p,x,nm)=>'a sorter catches '+nm+' percent of the aluminium that reaches it, and the machines before it let '+p.k+' percent of the aluminium through to it; give the percent of the feed’s aluminium it recovers',
  f:(x,p)=>qpos(x)&&qlt(x,Q(101))?K_r21inde4(qd(qm(x,Q(p.k)),Q(100))):null,
  w:(x,p)=>W_r21inde4(qd(qm(x,Q(p.k)),Q(100)),[['the two losses are added, not the shares multiplied',qsub(x,Q(100-p.k))],['the two shares are averaged',qd(qa(x,Q(p.k)),Q(2))],['the sorter’s own catch is taken as the recovery',x],['the share let through is taken as the recovery',Q(p.k)]]),
  ln:(x,p,r)=>qs(x)+'% × '+p.k+'% = '+r+'%'});
/* lifting-magnet: the highest gap at which the pull per kilogram still reaches a set value, by halvings */
nl('21·inde4.gap',{cite:'the lifting-magnet technique',mk:()=>({P:pick([60,60,80,120,48,40])}),
  say:(p,x,nm)=>'a magnet’s chart gives a pull of '+p.P+' newtons on each kilogram of can at 150 mm from its face, halving for each further 60 mm, and the pull must be at least '+nm+' newtons a kilogram; give the highest gap, in mm',
  f:(x,p)=>{ if(!qpos(x)) return null; for(let k=1;k<=5;k++) if(qe(x,Q(p.P,Math.pow(2,k)))) return Q(150+60*k); return null; },
  w:(x,p)=>{ let k=1; for(;k<=5;k++) if(qe(x,Q(p.P,Math.pow(2,k)))) break; return W_r21inde4(Q(150+60*k),[['the 150 mm the chart starts from is left out',Q(60*k)],['each halving is taken as 30 mm',Q(150+30*k)],['the gap is taken nearer the face, not further',k<3?Q(150-60*k):null],['the ratio of the pulls is taken as the count of halvings',Q(150+60*Math.pow(2,k))]].filter(a=>a[1])); },
  ln:(x,p,r)=>{ const k=qd(Q(p.P),x).p.toString(2).length-1; return p.P+' ÷ '+qs(x)+' = 2 to the power '+k+', so 150 + 60 × '+k+' = '+r; }});
/* air-jet: the speed a puff adds is its push over the item's mass */
nl('21·inde4.puff',{cite:'the air-jet technique',mk:()=>({j:pick([15,30,45,60,90])}),
  say:(p,x,nm)=>'a puff of air gives an item of '+nm+' grams a push of '+p.j+' thousandths of a newton second; give the upward speed it adds, in metres a second',
  f:(x,p)=>{ const g=wh(x); if(!g||g<5||g>1000) return null; const v=qd(Q(p.j),x); return qlt(v,Q(11))?K_r21inde4(v):null; },
  w:(x,p)=>W_r21inde4(qd(Q(p.j),x),[['the mass is divided by the push',qd(x,Q(p.j))],['the push of one nozzle of three is used, though all three fire',qd(Q(p.j),qm(x,Q(3)))],['the push is multiplied by the mass',qm(Q(p.j),x)],['the push is taken as the speed',Q(p.j)]]),
  ln:(x,p,r)=>'speed = push ÷ mass = '+p.j+' ÷ '+qs(x)+' = '+r});
/* eddy-throw: the pull a turn round the drum needs, v²/r */
nl('21·inde4.turn',{cite:'the eddy-throw technique',mk:()=>({r:pick([[Q(3,20),'0.15'],[Q(1,5),'0.2'],[Q(1,10),'0.1'],[Q(1,4),'0.25']])}),
  say:(p,x,nm)=>'a belt runs at '+nm+' m/s round a drum of radius '+p.r[1]+' m; give the pull toward the centre an item needs to follow the drum, in m/s², which only g can supply',
  f:(x,p)=>qpos(x)&&qlt(x,Q(11))?K_r21inde4(qd(qm(x,x),p.r[0])):null,
  w:(x,p)=>W_r21inde4(qd(qm(x,x),p.r[0]),[['the speed is not squared',qd(x,p.r[0])],['the square is multiplied by the radius',qm(qm(x,x),p.r[0])],['the drum’s width is used, not its radius',qd(qm(x,x),qm(Q(2),p.r[0]))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ '+p.r[1]+' = '+r});
sd('21·inde4.shares','21·inde4','shares, masses and speeds',()=>pick([15,30,60,Q(15,2),50,75,80,90,95,2,3,10,20]));
//@st
const D4_r21inde4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21inde4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D4_r21inde4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shares: tonnes of mixed feed to kilograms of one material in it */
T('21·inde4.feed','21·inde4','tonnes','kilograms','the shares technique',
  q=>{ const c=pk([[Q(1,100),'one part in a hundred','aluminium'],[Q(1,20),'one part in twenty','steel'],[Q(1,10),'one part in ten','glass']].filter(([s])=>qf(q.v)<=500&&D4_r21inde4(qm(q.v,qm(s,Q(1000)))))); return c?{s:c[0],t:c[1],m:c[2]}:null; },
  p=>'that is the mixed recycling reaching a plant in an hour, and in this case '+p.m+' is '+p.t+' of it: find the kilograms of '+p.m+' in it',
  (p,x)=>qm(x,qm(p.s,Q(1000))),
  (p,x)=>{ const n=p.s.q; return V_r21inde4(qm(x,qm(p.s,Q(1000))),[[qm(x,p.s),'the tonnes are not turned into kilograms'],[qm(x,Q(1000)),'the share is left out'],[qm(x,qm(Q(n-1,n),Q(1000))),'the rest of the stream is found instead']]); });
/* shares: kilograms of a material reaching a sorter to the kilograms it catches */
T('21·inde4.catch','21·inde4','kilograms','kilograms','the shares technique',
  q=>{ const c=pk([[Q(9,10),'0.9'],[Q(19,20),'0.95'],[Q(4,5),'0.8'],[Q(3,4),'0.75']].filter(([s])=>qf(q.v)<=50000&&D4_r21inde4(qm(q.v,s)))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the mass of the target material reaching a sorter, and the sorter’s catch, the share of its target it takes from what reaches it, is '+p.t+': find the kilograms it catches',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21inde4(qm(x,p.s),[[qm(x,Q(p.s.q-p.s.p,p.s.q)),'the share it misses is found instead'],[x,'the sorter is taken to catch all of its kind'],[qd(x,p.s),'the mass is divided by the catch']]));
/* air-jet: the camera-to-nozzle distance to the valves' delay, distance over belt speed */
T('21·inde4.delay','21·inde4','millimetres','milliseconds','the air-jet technique',
  q=>{ const c=pk([[Q(3),'3'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(4),'4']].filter(([v])=>qf(q.v)>=10&&qf(q.v)<=3000&&D4_r21inde4(qd(q.v,v)))); return c?{v:c[0],s:c[1]}:null; },
  p=>'that is the distance from a sorting camera’s line to the bar of air nozzles, and the belt carries the items at '+p.s+' m/s, which is '+p.s+' mm each millisecond: find the delay before the valves fire, in milliseconds',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r21inde4(qd(x,p.v),[[qm(x,p.v),'the distance is multiplied by the speed'],[x,'the speed is taken as 1 mm each millisecond'],[qd(x,qm(p.v,Q(1000))),'the speed is turned into millimetres twice']]));
//@src
S('21·inde4.s_feed','21·inde4','tonnes','mixed bins in an hour',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' weighs the mixed bins a recycling plant takes in an hour at '+AT()+': '+n+' tonnes.'}; });
S('21·inde4.s_al','21·inde4','kilograms','aluminium reaching a sorter',()=>{ const n=pk([100,190,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' finds that the aluminium reaching the spinning-magnet drum at '+AT()+' comes to '+n+' kilograms an hour.'}; });
