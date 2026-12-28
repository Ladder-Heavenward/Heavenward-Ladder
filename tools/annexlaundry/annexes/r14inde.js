/* 14·inde How Many Cavities Should a Mould Have? (industrial engineering, rung 14). Techniques: balance, hot-runner, cavity-count, blower,
   parison, carousel. Numbers only from the page: eight caps of 3 g and a cold runner of 12 g, a third of each shot; a mould of 20 000 plus
   2500 a cavity, machine time 333 333 over n, zero slope where n² is the machine cost over the cost a cavity, and there the two parts are
   equal (28 900 each); 36 000 bottles an hour, a 1.8 s round, 2000 an hour a mould, 18 moulds; holders 40 mm apart, 10 a second,
   0.4 m/s, 20 s of warming, 8 m; a parison of 0.35 m at 0.05 m/s, 7 s, blow and cool 12 s, two moulds; load 15, oven 18, cool 24.
   Other costs, rates, spacings and times are made-up cases.
   No link: the balance technique lays out runner paths (2, 4, 8, 16 by branching in twos) and counts nothing that changes. */
//@nl
const W_r14inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cavity-count: the slope of mould plus machine cost is zero where n² is the machine cost of the order over the cost a cavity, so the
   machine cost that makes n cavities the cheapest is the cost a cavity times n² */
nl('14·inde.count',{cite:'the cavity-count technique',mk:()=>({c:pick([Q(2),Q(5,2),Q(3),Q(3,2),Q(1,2),Q(4)])}),
  say:(p,x,nm)=>'each cavity adds '+qs(p.c)+' thousand to a mould, and the order’s machine time costs some amount divided by the cavities n; the slope of the order’s cost is zero where n² is that amount over the cost a cavity: give the amount, in thousands, that makes '+nm+' cavities the cheapest',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?qm(Q(n*n),p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r14inde(qm(Q(n*n),p.c),[['n is not squared',qm(x,p.c)],['n² is divided by the cost a cavity',qd(Q(n*n),p.c)],['the 2 of the order-size rule is put in',qm(Q(n*n),qd(p.c,Q(2)))],['the cost a cavity is squared too',qm(Q(n*n),qm(p.c,p.c))]]); },
  ln:(x,p,r)=>qs(x)+'² × '+qs(p.c)+' = '+r});
/* cavity-count: at the cheapest count the cavities' cost equals the machine cost, so the two together are twice c·n */
nl('14·inde.even',{cite:'the cavity-count technique',mk:()=>({c:pick([Q(1),Q(2),Q(5,2),Q(3),Q(3,2)])}),
  say:(p,x,nm)=>'at the cheapest count of '+nm+' cavities, each adding '+qs(p.c)+' thousand to the mould, the cavities’ cost equals the machine time’s cost: give the two parts together, in thousands',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=150?qm(Q(2*n),p.c):null; },
  w:(x,p)=>W_r14inde(qm(Q(2*wh(x)),p.c),[['only the cavities’ part is given',qm(x,p.c)],['the cost a cavity is doubled, not the part',qm(Q(2),p.c)],['the cavities are squared',qm(qm(x,x),p.c)],['the machine part is taken as half the cavities’',qm(qm(x,p.c),Q(3,2))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × '+qs(p.c)+' = '+r});
/* hot-runner: the share of each shot that is cold runner, runner over parts plus runner */
nl('14·inde.share',{cite:'the hot-runner technique',mk:()=>pick([{m:3,r:12},{m:2,r:8},{m:5,r:10},{m:4,r:16},{m:3,r:6},{m:6,r:12}]),
  say:(p,x,nm)=>'a cold-runner mould has '+nm+' cavities, each part '+p.m+' g, and its runner weighs '+p.r+' g a shot, thrown out and ground with the parts; give the share of each shot’s plastic that is runner',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>96) return null; const v=Q(p.r,n*p.m+p.r); return v.q<=12?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r14inde(Q(p.r,n*p.m+p.r),[['the runner is compared with the parts, not the whole shot',Q(p.r,n*p.m)],['one cavity is counted for the shot',Q(p.r,p.m+p.r)],['the parts’ share is given',Q(n*p.m,n*p.m+p.r)]]); },
  ln:(x,p,r)=>p.r+' ÷ ('+qs(x)+' × '+p.m+' + '+p.r+') = '+r});
/* blower: the moulds on a wheel, the line's rate over one mould's rate (3600 over its round), rounded up */
nl('14·inde.moulds',{cite:'the blower technique',mk:()=>({t:pick([Q(9,5),Q(2),Q(12,5),Q(3),Q(3,2)])}),
  say:(p,x,nm)=>'a bottle line runs at '+nm+' thousand bottles an hour, and each mould on its blowing wheel needs '+qs(p.t)+' seconds for its round, one bottle a turn; give the fewest moulds the wheel needs',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(200),x)) return null; const m=qm(qm(x,Q(5,18)),p.t), n=Math.ceil(m.p/m.q); return n>=2&&n<=999?Q(n):null; },
  w:(x,p)=>{ const m=qm(qm(x,Q(5,18)),p.t), n=Math.ceil(m.p/m.q); return W_r14inde(Q(n),[['the count is rounded down, leaving the line short',Q(Math.floor(m.p/m.q))],['one mould’s bottles an hour are given',qd(Q(3600),p.t)],['the preforms a second are given',qm(x,Q(5,18))],['a spare mould is added',Q(n+1)]]); },
  ln:(x,p,r)=>qs(x)+' 000 ÷ (3600 ÷ '+qs(p.t)+'), rounded up = '+r});
/* parison: moulds take turns, so each has the parison time times the moulds to blow, cool and return */
nl('14·inde.turns',{cite:'the parison technique',mk:()=>({c:pick([12,15,20,24,30])}),
  say:(p,x,nm)=>'a parison grows in '+nm+' seconds, and a mould needs '+p.c+' seconds to blow, cool and come back; the moulds take turns, so each has the parison time times the moulds: give the fewest moulds that keep up',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(p.c),x)||qlt(x,Q(1))) return null; const n=Math.ceil(p.c*x.q/x.p); return n>=2?Q(n):null; },
  w:(x,p)=>{ const n=Math.ceil(p.c*x.q/x.p); return W_r14inde(Q(n),[['the count is rounded down, so the last mould comes back late',Q(Math.floor(p.c*x.q/x.p))],['the cooling time over the parison time is left as it is',qd(Q(p.c),x)],['one mould is taken to keep up whatever its cooling',Q(1)],['a spare mould is added',Q(n+1)]]); },
  ln:(x,p,r)=>p.c+' ÷ '+qs(x)+', rounded up = '+r});
/* carousel: arms move on together, so the slowest station sets the index; tanks an hour are 60 over it times the moulds an arm */
nl('14·inde.index',{cite:'the carousel technique',mk:()=>pick([{L:15,O:18,k:1},{L:15,O:18,k:2},{L:10,O:20,k:2},{L:12,O:16,k:3},{L:12,O:20,k:1}]),
  say:(p,x,nm)=>'a tumble-moulding carousel’s arms move on together; loading takes '+p.L+' minutes, the oven '+p.O+' and cooling '+nm+', and each arm carries '+p.k+' mould'+(p.k===1?'':'s')+'; give the tanks it makes an hour',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.O),x)||qlt(Q(120),x)) return null; return qd(Q(60*p.k),x); },
  w:(x,p)=>W_r14inde(qd(Q(60*p.k),x),[['the oven is taken to set the pace',Q(60*p.k,p.O)],['the three stations’ times are added, as if one arm went round alone',qd(Q(60*p.k),qa(x,Q(p.L+p.O)))],['every arm is counted at each index',qd(Q(180*p.k),x)],p.k>1?['the moulds on an arm are forgotten',qd(Q(60),x)]:['the slowest time is turned over',qd(x,Q(60))]]),
  ln:(x,p,r)=>'index every '+qs(x)+' min: 60 ÷ '+qs(x)+' × '+p.k+' = '+r});
sd('14·inde.counts','14·inde','cavities, rates and times',()=>pick([pick([4,8,12,16,24]),pick([18,24,30,36,72]),pick([100,144,360,400,250,36]),pick([5,6,7,8,10]),pick([20,24,30,36])]));
//@st
const D_r14inde=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r14inde=a=>a.p/a.q;
const SI_r14inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14inde=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||(si?!SI_r14inde(v):(v.q>12||v.p>60000))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* blower: seconds of warming to metres of oven path, the chain's speed (spacing times rate) times the time */
T('14·inde.oven','14·inde','seconds','metres','the blower technique',
  q=>{ if(!(q.v.p>0)||F_r14inde(q.v)<2||F_r14inde(q.v)>300) return null; const c=pk([[40,10],[50,8],[40,5],[60,10],[50,12],[40,15]].filter(([s,r])=>nice(qm(q.v,Q(s*r,1000))))); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is the warming time preforms need in an oven of lamps; they ride a chain on holders '+p.s+' mm apart, '+p.r+' preforms passing each second, so the chain moves at the spacing times the rate: find the oven path in metres',
  (p,x)=>qm(x,Q(p.s*p.r,1000)),
  (p,x)=>V_r14inde(qm(x,Q(p.s*p.r,1000)),[[qm(x,Q(p.s,1000)),'the rate is left out, as if one preform passed each second'],[qd(x,Q(p.s*p.r,1000)),'the time is divided by the chain’s speed'],[qm(x,Q(p.r*1000,p.s)),'the rate is divided by the spacing, not multiplied'],[qm(x,Q(p.s*p.r,100)),'the spacing is read in centimetres']],1));
/* parison: metres of parison to the seconds it takes to grow, its length over the steady rate */
T('14·inde.grow','14·inde','metres','seconds','the parison technique',
  q=>{ if(!(q.v.p>0)||F_r14inde(q.v)>3) return null; const r=pk([Q(1,20),Q(1,25),Q(1,10),Q(3,50),Q(1,40)].filter(r=>nice(qd(q.v,r)))); return r?{r}:null; },
  p=>'that is the length of a parison, the soft tube an extruder grows steadily downward at '+D_r14inde(p.r)+' metres a second until a mould closes on it: find the seconds one parison takes to grow',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r14inde(qd(x,p.r),[[qm(x,p.r),'the length is multiplied by the rate'],[qd(p.r,x),'the rate is divided by the length'],[qm(qd(x,p.r),Q(2)),'the time is doubled for two moulds, though one parison grows in the same time'],[qd(qm(x,Q(100)),p.r),'the length is taken in centimetres']],1));
//@src
S('14·inde.s_parison','14·inde','metres','a parison for a milk jug',()=>{ const n=pk([Q(7,20),Q(2,5),Q(1,2),Q(3,10)]), w=pk(WHO); return {v:n,story:w+' measures the parison a jug machine grows at '+AT()+': it is '+D_r14inde(n)+' metres long when the mould closes.'}; });
S('14·inde.s_warm','14·inde','seconds','warming for a preform',()=>{ const n=pk([15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' times how long a preform must be warmed before blowing at '+AT()+': '+n+' seconds.'}; });
