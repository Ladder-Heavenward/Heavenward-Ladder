/* 22·econ2 How Do Spending, Money and Policy Rules Settle the Economy? (macroeconomics). Techniques: two-line, line-shift, open-economy,
   wealth-in-cash, counting, gap-and-rule, money-rule, rule. Numbers only from the page's made-up country (amounts in billions a year):
   spending line Y = 750 − 50r, money wanted 0.5Y − 25r, money out 300 (cross at 675) or 320 (695); demand line Y = 375 + 300/P;
   buying 10 more lifts output 25 of the multiplier's 50 (5 when the currency is fixed); world rate 1.5, so Y = 600 + 75 floating;
   wealth shift 0.25 (300/P − 300); outside balance 50e − 0.2A + 70, full employment 0.8A + 50e + 70 = 700; gap −2 a point of
   unemployment over 5; rule i = 2 + π + 0.5(π − 2) + 0.5y; base growth 5 − 1 + 0.5 (5 − 3); index Δi + Δq/3; best reply (πᵉ + 2)/2.
   Amounts in billions of a made-up model have no unit to carry, so they are number links; the rate rule (percent to percent) and the
   line shift (dollars of buying to dollars of output) are stations. All techniques linked. */
//@nl
const W_r22econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-line: money out M, spending line Y = 750 − 50r, money line 0.5Y − 25r = M: they cross at Y = 375 + M */
nl('22·econ2.cross',{cite:'the two-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a made-up economy has the spending line Y = 750 − 50r, people want 0.5Y − 25r of cash, and the central bank puts '+nm+' out; give output Y where the two lines cross',
  f:x=>qpos(x)&&qlt(x,Q(375))?qa(Q(375),x):null,
  w:x=>W_r22econ2(qa(Q(375),x),[['the money line is read at a rate of 0',qm(x,Q(2))],['the spending line is read at a rate of 0',Q(750)],['the money line is taken as Y = M + 50r',qa(Q(375),qm(x,Q(1,2)))],['the 0.5 is left off the cash wanted',qa(Q(250),qm(x,Q(2,3)))],['the two lines are added, not set equal',qa(Q(750),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'750 − 50r = 2 × '+qs(x)+' + 50r, so 2Y = 750 + 2 × '+qs(x)+' and Y = 375 + '+qs(x)+' = '+r});
/* line-shift: the demand line Y = 375 + 300/P at price level P */
nl('22·econ2.demand',{cite:'the line-shift technique',mk:()=>({}),
  say:(p,x,nm)=>'in the same made-up economy the crosses for each price level P make the demand line Y = 375 + 300/P; prices stand at P = '+nm+'; give the output on the demand line',
  f:x=>qpos(x)&&!qlt(x,Q(1,2))?qa(Q(375),qd(Q(300),x)):null,
  w:x=>W_r22econ2(qa(Q(375),qd(Q(300),x)),[['the cash is multiplied by the price level, not divided',qa(Q(375),qm(Q(300),x))],['prices are left out, as if P were 1',Q(675)],['the 375 is left off',qd(Q(300),x)],['the cash is halved as on the money line',qa(Q(375),qd(Q(150),x))]]),
  ln:(x,p,r)=>'375 + 300 ÷ '+qs(x)+' = '+r});
/* open-economy: floating, rate pinned at the world's 1.5, money line alone: Y = 2M + 75 */
nl('22·econ2.float',{cite:'the open-economy technique',mk:()=>({}),
  say:(p,x,nm)=>'the made-up economy is opened to the world under a floating currency, its rate pinned at the world’s 1.5; people want 0.5Y − 25r of cash and the central bank puts '+nm+' out; give output, from the money line alone',
  f:x=>qpos(x)&&qlt(x,Q(450))?qa(qm(x,Q(2)),Q(75)):null,
  w:x=>W_r22econ2(qa(qm(x,Q(2)),Q(75)),[['the closed economy’s cross is used',qa(Q(375),x)],['the rate is left out of the money line',qm(x,Q(2))],['the rate’s 25 is not doubled',qa(qm(x,Q(2)),Q(75,2))],['the money is not doubled',qa(x,Q(75))]]),
  ln:(x,p,r)=>'Y = 2 × '+qs(x)+' + 50 × 1.5 = '+r});
/* wealth-in-cash: the spending line moves 0.25 (300/P − 300) when prices fall to P */
nl('22·econ2.wealth',{cite:'the wealth-in-cash technique',mk:()=>({}),
  say:(p,x,nm)=>'in the made-up economy spending rises 0.05 for each unit that what the cash buys, 300/P, climbs above 300, and the multiplier is 5; prices fall to P = '+nm+'; give how far the spending line moves right',
  f:x=>qpos(x)&&qlt(x,Q(1))&&!qlt(x,Q(1,4))?qm(Q(1,4),qsub(qd(Q(300),x),Q(300))):null,
  w:x=>{ const d=qsub(qd(Q(300),x),Q(300)); return W_r22econ2(qm(Q(1,4),d),[['the multiplier is left out',qm(Q(1,20),d)],['the 300 the cash bought before is not taken off',qm(Q(1,4),qd(Q(300),x))],['the whole rise in what the cash buys is taken as the shift',d],['the multiplier is used twice',qm(Q(5,4),d)]]); },
  ln:(x,p,r)=>'0.25 × (300 ÷ '+qs(x)+' − 300) = '+r});
/* counting: with the currency stuck at e, full employment needs home spending A = (630 − 50e) ÷ 0.8 */
nl('22·econ2.lever',{cite:'the counting technique',mk:()=>({}),
  say:(p,x,nm)=>'a made-up country’s output is 0.8A + 50e + 70 for home spending A and exchange rate e, and full employment needs 700; with the currency stuck at e = '+nm+', give the home spending that meets full employment, the one target one lever can meet',
  f:x=>qpos(x)&&qlt(x,Q(12))?qd(qsub(Q(630),qm(Q(50),x)),Q(4,5)):null,
  w:x=>W_r22econ2(qd(qsub(Q(630),qm(Q(50),x)),Q(4,5)),[['outside balance is met instead, 250e + 350',qa(qm(Q(250),x),Q(350))],['the 0.8 is left off',qsub(Q(630),qm(Q(50),x))],['the 70 is left out',qd(qsub(Q(700),qm(Q(50),x)),Q(4,5))],['the target is taken as the home spending',Q(700)]]),
  ln:(x,p,r)=>'(700 − 70 − 50 × '+qs(x)+') ÷ 0.8 = '+r});
/* gap-and-rule: unemployment u over a steady 5 leaves output short by about 2(u − 5) percent */
nl('22·econ2.gap',{cite:'the gap-and-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'unemployment is '+nm+' percent where 5 percent is the level that holds steady; give about how many percent output falls short, at about 2 for each point of excess',
  f:x=>qlt(Q(5),x)&&qlt(x,Q(15))?qm(Q(2),qsub(x,Q(5))):null,
  w:x=>W_r22econ2(qm(Q(2),qsub(x,Q(5))),[['the excess is not doubled',qsub(x,Q(5))],['the steady level is not taken off',qm(Q(2),x)],['the excess is halved, not doubled',qm(Q(1,2),qsub(x,Q(5)))],['2 is taken off instead of doubling',qsub(x,Q(2))]]),
  ln:(x,p,r)=>'2 × ('+qs(x)+' − 5) = '+r});
/* money-rule: base growth = target − speed-up + half last year's shortfall */
nl('22·econ2.base',{cite:'the money-rule technique',mk:()=>({t:pick([4,5,6]),s:pick([1,2])}),
  say:(p,x,nm)=>'a central bank aims for spending in money terms to grow '+p.t+' percent a year, money has been spent '+p.s+' percent more often each year, and last year spending grew '+nm+' percent; half the shortfall is added back: give this year’s growth of base money in percent',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.t))) return null; return qa(Q(p.t-p.s),qm(Q(1,2),qsub(Q(p.t),x))); },
  w:(x,p)=>{ const g=qsub(Q(p.t),x); return W_r22econ2(qa(Q(p.t-p.s),qm(Q(1,2),g)),[['the catch-up is left out',Q(p.t-p.s)],['the speed-up is added, not taken off',qa(Q(p.t+p.s),qm(Q(1,2),g))],['the whole shortfall is added back',qa(Q(p.t-p.s),g)],['last year’s growth is used in place of the target',qa(qsub(x,Q(p.s)),qm(Q(1,2),g))]]); },
  ln:(x,p,r)=>p.t+' − '+p.s+' + 0.5 × ('+p.t+' − '+qs(x)+') = '+r});
/* money-rule: one index of rate and currency, Δi + Δq/3 */
nl('22·econ2.index',{cite:'the money-rule technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'a rate goes up '+qs(p.a)+' of a point and the currency goes up '+nm+' percent, with a point of currency rise counting a third of a point of rate; give the index, the rate rise that tightens as much',
  f:(x,p)=>qpos(x)?qa(p.a,qm(x,Q(1,3))):null,
  w:(x,p)=>W_r22econ2(qa(p.a,qm(x,Q(1,3))),[['the weight is put on the rate, not the currency',qa(qm(p.a,Q(1,3)),x)],['the currency is counted in full',qa(p.a,x)],['the currency is counted three times over',qa(p.a,qm(x,Q(3)))],['the rate rise is left out',qm(x,Q(1,3))]]),
  ln:(x,p,r)=>qs(p.a)+' + '+qs(x)+' ÷ 3 = '+r});
/* rule: the free bank's best reply to expected inflation, π = (πᵉ + 2)/2 */
nl('22·econ2.reply',{cite:'the rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a central bank’s loss is π² + (π − πᵉ − 2)², and people expect inflation πᵉ = '+nm+'; give the inflation it picks where the loss has zero slope',
  f:x=>qpos(x)?qm(qa(x,Q(2)),Q(1,2)):null,
  w:x=>W_r22econ2(qm(qa(x,Q(2)),Q(1,2)),[['the halving is forgotten',qa(x,Q(2))],['the bank is taken to do as expected',x],['the settled value 2 is given, as if people already expected it',Q(2)],['the 2 is taken off, not added',qpos(qsub(x,Q(2)))?qm(qsub(x,Q(2)),Q(1,2)):null]]),
  ln:(x,p,r)=>'2π + 2(π − '+qs(x)+' − 2) = 0, so π = ('+qs(x)+' + 2) ÷ 2 = '+r});
sd('22·econ2.amounts','22·econ2','money put out, prices, rates and percents',()=>pick([pick([200,250,300,320,350]),pick([Q(1,2),Q(2,3),Q(3,4),Q(1),Q(3,2),Q(2),Q(3)]),pick([1,2,3,4,6]),pick([Q(11,2),6,7,8])]));
//@st
const V_r22econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* line-shift: dollars of extra government buying to dollars of extra output; half the multiplier when the rate rises, all of it when
   a fixed currency makes the money follow */
T('22·econ2.shift','22·econ2','dollars','dollars','the line-shift technique',
  q=>{ const k=pk([[Q(5,2),'closed, with the money line rising as steeply as the spending line falls, so the rate climbs and pushes out half the multiplier'],[Q(5),'open, with money free to cross the border and the currency fixed, so the money there is follows what is wanted and the rate does not climb']]); return k&&nice(qm(q.v,k[0]))?{k:k[0],c:k[1]}:null; },
  p=>'that is how much more a government buys in an economy where households spend 0.8 of each dollar they keep, a multiplier of 5; the economy is '+p.c+': find the rise in output in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r22econ2(qm(x,p.k),[[qm(x,Q(5)),'the multiplier is counted in full, as if the rate could not move'],[qm(x,Q(5,2)),'half the multiplier is pushed out though the rate stays put'],[x,'output is taken to rise by the buying alone'],[qm(x,Q(4,5)),'the households’ 0.8 is used as the multiplier'],[qm(x,Q(10)),'the multiplier is doubled']]));
/* gap-and-rule: inflation in percent to the central bank's rate in percent, i = 2 + π + 0.5(π − 2) + 0.5y; not walked back */
T('22·econ2.rule','22·econ2','percent','percent','the gap-and-rule technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>12) return null; const y=pk([-1,0,1,-2,2].filter(y=>{ const i=qa(qm(q.v,Q(3,2)),Q(2+y,2)); return i.p>0&&nice(i); })); return y==null?null:{y}; },
  p=>'that is the inflation rate, in percent a year; a central bank sets its rate at 2 plus inflation plus half of inflation’s excess over a target of 2 plus half the output gap, and the gap is '+(p.y<0?'minus '+(-p.y):p.y)+' percent: find the rate in percent',
  (p,x)=>qa(qm(x,Q(3,2)),Q(2+p.y,2)),
  (p,x)=>V_r22econ2(qa(qm(x,Q(3,2)),Q(2+p.y,2)),[[qa(x,Q(4+p.y,2)),'the rate goes up only with inflation, its excess left out'],[qa(qm(x,Q(3,2)),Q(-2+p.y,2)),'the resting real rate of 2 is left out'],[qa(qm(x,Q(3,2)),Q(2-p.y,2)),'the gap’s sign is turned round'],[qa(qm(x,Q(3,2)),Q(4+p.y,2)),'the target is not taken off inflation']]));
//@src
S('22·econ2.s_infl','22·econ2','percent','a year’s inflation',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' reads the year’s figures at '+AT()+': prices rose '+n+' percent.'}; });
