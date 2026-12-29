/* 28·econ5 Should You Spend Now or Later? (economics, rung 28). Techniques: now-or-later, separation, lasting-income, two-generation,
   planner’s-path, compounding-wedge. Numbers from the page: a worth now of 105 split in shares 1 to 0.75 (patience β = 0.75), so 60 this
   year; a harvest of 20√I at 25% is planted to √I = 8, I = 64; the young save 0.6/1.6 = 3/8 of the wage, the wage is 2/3 of output k^⅓,
   machines next span ¼k^⅓, the rest k* = 1/8; the planner’s rest return is impatience 4% plus wear 6%; the tax wedge
   ((1 + r)/(1 + (1 − τ)r))^t − 1. Other patience weights, rates and dates are made-up cases.
   No link: the lasting-income technique needs the even payment rW/(1 − (1 + r)^−T), which is not exact at the page’s 5% over 40 years. */
//@nl
const W_r28econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const C_r28econ5=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.cbrt(v.p)), b=Math.round(Math.cbrt(v.q)); return a*a*a===v.p&&b*b*b===v.q?Q(a,b):null; };
/* separation: plant until the last unit planted returns 1 + r; a harvest a√I gives a/(2√I) = 1 + r */
nl('28·econ5.invest',{cite:'the separation technique',mk:()=>{ const c=pick([[Q(1,4),25],[Q(1,10),10],[Q(1,2),50]]); return {r:c[0],pc:c[1]}; },
  say:(p,x,nm)=>'a farm’s owners can borrow or lend at '+p.pc+' percent, and planting I of their seed and cash brings '+nm+' times the root of I next year; the farm plants until the last unit planted returns 1 + r, whatever the owners’ patience: give how much it plants',
  f:(x,p)=>x.p>0?qd(qm(x,x),qm(Q(4),qm(qa(Q(1),p.r),qa(Q(1),p.r)))):null,
  w:(x,p)=>{ const g=qa(Q(1),p.r), r=qd(qm(x,x),qm(Q(4),qm(g,g))); return W_r28econ5(r,[['1 + r is not squared along with the root',qd(qm(x,x),qm(Q(4),g))],['the root of the amount is given, not the amount',qd(x,qm(Q(2),g))],['the rate is left out, so planting goes on until the last unit returns only itself',qd(qm(x,x),Q(4))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (2√I) = '+qs(qa(Q(1),p.r))+': √I = '+qs(qd(x,qm(Q(2),qa(Q(1),p.r))))+', I = '+r});
/* two-generation: machines next span = 3/8 × 2/3 × k^⅓ = ¼ k^⅓ */
nl('28·econ5.next',{cite:'the two-generation technique',mk:()=>({}),
  say:(p,x,nm)=>'in an economy of young and old side by side, output per worker is the cube root of the machines per worker, pay is 2/3 of output, and each young generation saves 3/8 of its pay as the next span’s machines; this span has '+nm+' machines per worker: give the machines per worker next span',
  f:x=>{ const c=C_r28econ5(x); return c?qm(c,Q(1,4)):null; },
  w:x=>{ const c=C_r28econ5(x); return W_r28econ5(qm(c,Q(1,4)),[['the cube root is forgotten',qm(x,Q(1,4))],['the pay share is left out, so 3/8 of output is saved',qm(c,Q(3,8))],['the saving share is left out, so all the pay is saved',qm(c,Q(2,3))],['the shares are left out, so all of output becomes machines',c]]); },
  ln:(x,p,r)=>'k next = 3/8 · 2/3 · ∛'+qs(x)+' = ¼ · '+qs(C_r28econ5(x))+' = '+r});
/* planner’s-path: at the rest the machines’ return is impatience plus wear */
nl('28·econ5.rest',{cite:'the planner’s-path technique',mk:()=>({i:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a planner weights each year 1 over 1 + '+p.i+'/100 of the year before, and '+nm+' percent of the machines wear out each year; at the rest β(1 + f′ − δ) = 1: give the machines’ return f′ at the rest, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=60?Q(n+p.i):null; },
  w:(x,p)=>{ const n=wh(x); return W_r28econ5(Q(n+p.i),[['the impatience is left out, which gives the most steady spending instead',Q(n)],['the wear is left out',Q(p.i)],['the impatience is taken off, not added',Q(n-p.i)],['the 1 of 1/β is kept, so the return is counted from 100',Q(100+n+p.i)]]); },
  ln:(x,p,r)=>'f′(k*) = 1/β − 1 + δ = '+p.i+' + '+qs(x)+' = '+r+' percent'});
/* compounding-wedge: an untaxed saver ends with x times the taxed saver’s pot after one period; after t periods the wedge is xᵗ − 1 */
nl('28·econ5.wedge',{cite:'the compounding-wedge technique',mk:()=>({t:pick([2,3])}),
  say:(p,x,nm)=>'a steady tax on interest leaves a saver, after one span, with 1 over '+nm+' of what an untaxed saver would have; give the tax it acts as on spending '+p.t+' spans ahead, as a share',
  f:(x,p)=>x.p>x.q&&x.p<=2*x.q&&x.q<=3?qa(qpow(x,p.t),Q(-1)):null,
  w:(x,p)=>W_r28econ5(qa(qpow(x,p.t),Q(-1)),[['the one-span wedge is added up span by span, not compounded',qm(Q(p.t),qa(x,Q(-1)))],['the 1 is not taken off, so the ratio is given, not the tax',qpow(x,p.t)],['the one-span wedge is kept for every date',qa(x,Q(-1))]]),
  ln:(x,p,r)=>'wedge = '+qs(x)+'^'+p.t+' − 1 = '+r});
sd('28·econ5.counts','28·econ5','harvest numbers, machines and wear',()=>pick([pick([10,20,22,30,40,44]),pick([1,8,27,64,Q(1,8),125]),pick([4,5,6,8,10]),pick([Q(4,3),Q(3,2),Q(5,3),2])]));
//@st
const V_r28econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r28econ5=v=>nice(v)&&(v.q===1||v.q===2||v.q===4)&&qf(v)<=99999;
const B_r28econ5=[[Q(3,4),'0.75'],[Q(1,2),'0.5'],[Q(4,5),'0.8'],[Q(3,5),'0.6']];
/* now-or-later: the worth now of all pay, split in shares 1 to β, to this year’s spending */
T('28·econ5.share','28·econ5','dollars','dollars','the now-or-later technique',
  q=>{ const b=pk(B_r28econ5.filter(b=>OK_r28econ5(qd(q.v,qa(Q(1),b[0]))))); return b?{b:b[0],s:b[1]}:null; },
  p=>'that is the worth now of all of a shopper’s pay for this year and next; the shopper sets next year’s satisfaction at '+p.s+' of this year’s, so the best plan spends the worth now in shares 1 to '+p.s+': find this year’s spending in dollars',
  (p,x)=>qd(x,qa(Q(1),p.b)),
  (p,x)=>V_r28econ5(qd(x,qa(Q(1),p.b)),[[qm(qd(x,qa(Q(1),p.b)),p.b),'next year’s share, counted now, is given'],[qd(x,Q(2)),'the worth is split evenly, as if patience did not matter'],[qm(x,p.b),'the patience weight is taken as this year’s share'],[qd(x,p.b),'the worth is divided by the patience weight alone']]));
/* two-generation: a young generation’s wage to what it saves, the second of the shares 1 to β */
T('28·econ5.save','28·econ5','dollars','dollars','the two-generation technique',
  q=>{ const b=pk(B_r28econ5.filter(b=>OK_r28econ5(qm(q.v,qd(b[0],qa(Q(1),b[0])))))); return b?{b:b[0],s:b[1]}:null; },
  p=>'that is the wage a young generation earns; it lives on its savings when old, sets old age’s satisfaction at '+p.s+' of youth’s, and splits its wage in shares 1 to '+p.s+', saving the second share: find what it saves in dollars',
  (p,x)=>qm(x,qd(p.b,qa(Q(1),p.b))),
  (p,x)=>V_r28econ5(qm(x,qd(p.b,qa(Q(1),p.b))),[[qd(x,qa(Q(1),p.b)),'the share spent young is given, not the share saved'],[qm(x,p.b),'the patience weight is taken as the share saved'],[qd(x,Q(2)),'half is taken to be saved, whatever the patience'],[qm(x,qa(Q(1),qn(p.b))),'one less the patience weight is taken as the share saved']]));
//@src
S('28·econ5.s_pay','28·econ5','dollars','pay for two years, counted now',()=>{ const n=pk([105,210,350,700,1400,2100,3500,7000]), w=pk(WHO); return {v:Q(n),story:w+' adds up this year’s pay and next year’s, counting next year’s now, at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('28·econ5.s_wage','28·econ5','dollars','a young worker’s wage',()=>{ const n=pk([800,1200,1600,2400,4000]), w=pk(WHO); return {v:Q(n),story:w+' is paid for a long stretch of work as a young worker at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
