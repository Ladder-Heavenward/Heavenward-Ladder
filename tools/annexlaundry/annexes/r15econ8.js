/* 15·econ8 When Is Later Worth Waiting For? (economics, rung 15). Techniques: steady-rate, present-cut, loss-selling,
   worth-to-buyer, switch-point, stock-worth. Numbers only from the page: 120 a week off counted as 120/(1 + kt), k = 0.5 a week, is 80;
   a cut b = 0.7 on anything not now; a loss of 3,000 against gains taxed at 20% saves 600 now, and the 600 falls due later, worth
   600/1.05¹⁰ ≈ 368 now; an oven priced against the next-best at 8,000 plus 700 a year counted over ten years (5,152); way A costs
   7w(1 + r)² and a half-made cask after a year 7w(1 + r).
   Other payments, rates, discounts and prices are cases; a discount over years is said as a premise ("ten years off count at 3/5"),
   since 1.05¹⁰ is no exact rational.
   No link: switch-point (its answers are the roots of a cubic, rates where two costs meet; no amount is carried through). */
//@nl
const W3_r15econ8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* steady-rate (its foil): a payment t weeks off counted as worth it over 1 + kt, k = 1/2 a week */
nl('15·econ8.hyper',{cite:'the steady-rate technique',mk:()=>({P:pick([60,120,240,90,180])}),
  say:(p,x,nm)=>'a chooser counts a payment t weeks off as worth it over 1 + kt, with k = 0.5 a week; give what '+p.P+' dollars due in '+nm+' weeks is worth to the chooser now, in dollars',
  f:(x,p)=>{ const t=wh(x); return t&&t>=2?Q(2*p.P,2+t):null; },
  w:(x,p)=>{ const t=wh(x); return W3_r15econ8(Q(2*p.P,2+t),[['the wait is taken as one week',Q(2*p.P,3)],['k is taken as 1',Q(p.P,1+t)],['the payment is divided by k times the wait alone',Q(2*p.P,t)]]); },
  ln:(x,p,r)=>p.P+' ÷ (1 + 0.5 × '+qs(x)+') = '+r});
/* present-cut: anything not now is cut by one extra factor b (the steady weekly factor taken as 1 over so short a wait) */
nl('15·econ8.cut',{cite:'the present-cut technique',mk:()=>({b:pick([Q(7,10),Q(4,5),Q(1,2),Q(9,10)])}),
  say:(p,x,nm)=>'a chooser cuts every payment not due now by a factor of '+qs(p.b)+', and over one week takes the steady factor as 1; give what '+nm+' dollars due next week is worth to the chooser now, in dollars',
  f:(x,p)=>qpos(x)?qm(x,p.b):null,
  w:(x,p)=>W3_r15econ8(qm(x,p.b),[['the cut is forgotten, as between two later dates',x],['the cut is taken off as a share',qm(x,qsub(Q(1),p.b))],['the payment is divided by the cut',qd(x,p.b)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.b)+' = '+r});
/* stock-worth: goods partly made, at their cost with interest: 7 days' work a year back, 7w(1 + r) */
nl('15·econ8.stock',{cite:'the stock-worth technique',mk:()=>({r:pick([Q(1,2),Q(1,4),Q(1,10),Q(1,5),Q(1)])}),
  say:(p,x,nm)=>'a day of work costs '+nm+' dollars, and a half-made cask took 7 days of work a year ago, borrowed at '+qs(qm(p.r,Q(100)))+'% a year; give its worth in stock now, its cost with interest, in dollars',
  f:(x,p)=>qpos(x)?qm(qm(x,Q(7)),qa(Q(1),p.r)):null,
  w:(x,p)=>W3_r15econ8(qm(qm(x,Q(7)),qa(Q(1),p.r)),[['the interest is left out',qm(x,Q(7))],['the 7 days are forgotten',qm(x,qa(Q(1),p.r))],['only the interest is given',qm(qm(x,Q(7)),p.r)]]),
  ln:(x,p,r)=>'7 × '+qs(x)+' × (1 + '+qs(p.r)+') = '+r});
sd('15·econ8.amounts','15·econ8','waits, payments and wages',()=>pick([2,3,4,6,8,10,22,52,100,120,60,20,40]));
//@st
const OK_r15econ8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p/v.q<1||v.p/v.q>99999) return false; let t=v,k=0; while(t.q!==1&&k<4){ t=qm(t,Q(10)); k++; } return t.q===1&&String(t.p).replace(/0+$/,'').length<=4; };
const V3_r15econ8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* loss-selling: a loss on a holding to the tax it saves now, the loss times the tax rate on gains */
T('15·econ8.saved','15·econ8','dollars','dollars','the loss-selling technique',
  q=>{ const t=pk([20,15,25,30].filter(t=>OK_r15econ8(qm(q.v,Q(t,100))))); return t?{t}:null; },
  p=>'that is the loss on a holding sold below its cost, set against gains elsewhere this year taxed at '+p.t+'%: find the tax it saves now, in dollars',
  (p,x)=>qm(x,Q(p.t,100)),
  (p,x)=>V3_r15econ8(qm(x,Q(p.t,100)),[[x,'the whole loss is taken as saved'],[qm(x,Q(100-p.t,100)),'the loss after tax is taken'],[qm(x,Q(p.t,200)),'half the rate is used, as if only half the loss counted'],[qm(x,Q(p.t,10)),'the percent is moved one place too far']]));
/* loss-selling: the tax saved now to the worth of putting it off: saved now less the same paid later, counted now */
T('15·econ8.putoff','15·econ8','dollars','dollars','the loss-selling technique',
  q=>{ const z=pk([[10,Q(3,5)],[20,Q(2,5)],[5,Q(4,5)],[15,Q(1,2)]].filter(([n,f])=>OK_r15econ8(qm(q.v,qa(Q(1),qn(f)))))); return z?{n:z[0],f:z[1]}:null; },
  p=>'that is tax saved now by selling at a loss, and the same tax falls due when the new holding is sold in '+p.n+' years; take as a premise that money '+p.n+' years off counts at '+qs(p.f)+' of itself now: find the worth of selling at the loss, in dollars',
  (p,x)=>qm(x,qa(Q(1),qn(p.f))),
  (p,x)=>V3_r15econ8(qm(x,qa(Q(1),qn(p.f))),[[x,'the tax is taken as saved, not put off'],[qm(x,p.f),'the later tax counted now is given'],[qm(x,qa(Q(1),p.f)),'the later tax is added instead of taken off'],[qd(x,Q(p.n)),'the saving is spread over the years']]));
/* worth-to-buyer: a product's net gain a year to its most worth: the next-best price plus the gains counted now */
T('15·econ8.worth','15·econ8','dollars a year','dollars','the worth-to-buyer technique',
  (q,c)=>{ const z=pk([[8000,7,10],[5000,8,10],[2000,6,8],[6000,Q(15,2),10],[3000,4,5]].filter(([P,k,n])=>qf(q.v)<=5000&&OK_r15econ8(qa(Q(P),qm(q.v,Q(k)))))); return z?{P:z[0],k:Q(z[1]),n:z[2]}:null; },
  p=>'that is the net gain each year a new machine brings over the buyer’s next-best choice, which costs '+p.P.toLocaleString('en-US')+' dollars and lasts as long, '+p.n+' years; the gains over the '+p.n+' years, counted now, come to '+qs(p.k)+' times one year’s gain: find the most the machine is worth to the buyer, in dollars',
  (p,x)=>qa(Q(p.P),qm(x,p.k)),
  (p,x)=>V3_r15econ8(qa(Q(p.P),qm(x,p.k)),[[qm(x,p.k),'the next-best choice’s price is left out'],[qa(Q(p.P),qm(x,Q(p.n))),'the gains are added without counting them now'],[qa(Q(p.P),x),'only one year’s gain is added'],[qm(qa(Q(p.P),x),p.k),'the price is multiplied along with the gain']]));
//@src
S('15·econ8.s_loss','15·econ8','dollars','a loss on a fund',()=>{ const n=pk([1000,2000,3000,4000,5000,8000]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that shares in a fund bought a while ago are now worth '+n.toLocaleString('en-US')+' dollars less than they cost.'}; });
S('15·econ8.s_gain','15·econ8','dollars a year','a new machine’s gain a year',()=>{ const n=pk([400,500,700,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' reckons at '+AT()+' that a new oven would save '+n+' dollars a year, net, over the usual one.'}; });
