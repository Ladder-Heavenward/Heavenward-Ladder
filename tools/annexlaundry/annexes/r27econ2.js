/* 27·econ2 Can a Grid of Numbers Say What Everything Is Really Worth? (economics, rung 27). Techniques: pairwise-weight,
   back-and-forth, even-rate, cheaper-method, ray, model.
   Numbers from the page: sun twice water and water three times reach make six, not five; the disagreement (λ − n) over (n − 1);
   the back-and-forth gaps shrinking by a quarter each two rounds; iron and corn, the even-rate prices p = (1, 2/3) with λ = 0.8
   and r = 1/λ − 1 = 0.25, the hours v in the ratio 8 to 5 (4.21 and 2.63); the model C = 20 + 0.6Y, I = 10 when income is
   steady, G = 30 resting at 150 and G = 34 at 160.
   No link: the cheaper-method technique is a proof that the rate cannot fall, and its new rate 0.286 is not exact; the ray
   technique's growth (1.5)^20 and the share 1.1/1.5 are not small exact amounts. */
//@nl
const W_r27econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27econ2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* pairwise-weight: judgements that agree multiply along a chain, a_ik = a_ij · a_jk */
nl('27·econ2.chain',{cite:'the pairwise-weight technique',mk:()=>({k:pick([2,3,4,5,Q(1,2),Q(3,2)])}),
  say:(p,x,nm)=>'in a comparison grid, item 1 outweighs item 2 by '+nm+' times and item 2 outweighs item 3 by '+qs(Q(p.k))+' times; give how many times item 1 outweighs item 3 if the judgements agree',
  f:(x,p)=>x.p>0?G_r27econ2(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r27econ2(qm(x,Q(p.k)),[['the two judgements are added, not multiplied',qa(x,Q(p.k))],['one judgement is divided by the other',qd(x,Q(p.k))],['the flip across the middle is given, item 3 over item 1',qd(Q(1),qm(x,Q(p.k)))]]),
  ln:(x,p,r)=>'a₁₃ = a₁₂ · a₂₃ = '+qs(x)+' · '+qs(Q(p.k))+' = '+r});
/* pairwise-weight: the disagreement of a comparison grid is (λ − n) over (n − 1) */
nl('27·econ2.disagree',{cite:'the pairwise-weight technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a comparison grid of '+p.n+' items has largest stretch '+nm+', no less than the number of items; give its measure of disagreement, the stretch less the items, shared over one fewer than the items',
  f:(x,p)=>qlt(Q(p.n),x)?G_r27econ2(qd(qsub(x,Q(p.n)),Q(p.n-1))):null,
  w:(x,p)=>W_r27econ2(qd(qsub(x,Q(p.n)),Q(p.n-1)),[['the excess is shared over the items, not one fewer',qd(qsub(x,Q(p.n)),Q(p.n))],['the excess is not shared at all',p.n>2?qsub(x,Q(p.n)):null],['the stretch is shared over one fewer than the items, the items not taken off',qd(x,Q(p.n-1))],['one item too few is taken off',qd(qsub(x,Q(p.n-1)),Q(p.n-1))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.n+') ÷ '+(p.n-1)+' = '+r});
/* back-and-forth: each two rounds the gaps between countries shrink to a quarter */
nl('27·econ2.rounds',{cite:'the back-and-forth technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'averaging countries over products and back, the gap between two countries’ numbers is '+nm+', and each two rounds shrink the gaps to a quarter; give the gap after '+(2*p.k)+' more rounds',
  f:(x,p)=>x.p>0?G_r27econ2(qm(x,p.k===1?Q(1,4):Q(1,16))):null,
  w:(x,p)=>{ const r=qm(x,p.k===1?Q(1,4):Q(1,16)); return W_r27econ2(r,[['the quarter is taken for each round, not each two',qm(x,p.k===1?Q(1,16):Q(1,256))],['the gap is taken to shrink by a half each two rounds',qm(x,p.k===1?Q(1,2):Q(1,4))],['the gap is taken to stay, since the order holds',x],['a quarter is taken off, not three quarters',qm(x,p.k===1?Q(3,4):Q(9,16))]]); },
  ln:(x,p,r)=>qs(x)+' × '+(p.k===1?'1/4':'(1/4)²')+' = '+r});
/* even-rate: prices are the row vector M only stretches, by λ, and the even rate is r = 1/λ − 1 */
nl('27·econ2.rate',{cite:'the even-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'the grid of inputs with the wage goods folded in has largest stretch '+nm+', below 1, and the prices that give every industry one rate obey p = (1 + r)pM; give the even rate r',
  f:x=>x.p>0&&x.p<x.q?G_r27econ2(qsub(qd(Q(1),x),Q(1))):null,
  w:x=>W_r27econ2(qsub(qd(Q(1),x),Q(1)),[['the stretch is taken from 1, not turned over',qsub(Q(1),x)],['the stretch is turned over and 1 not taken off',qd(Q(1),x)],['the stretch itself is given as the rate',x],['the rate is taken as λ over 1 − λ',qd(x,qsub(Q(1),x))]]),
  ln:(x,p,r)=>'r = 1 ÷ '+qs(x)+' − 1 = '+r});
/* model: with income steady, Y = C + I + G and C = 20 + 0.6Y, I = 10, so Y = (30 + G)/0.4 */
nl('27·econ2.rest',{cite:'the model technique',mk:()=>({}),
  say:(p,x,nm)=>'a small model has household spending 20 plus 0.6 of income, investment 10 when income is steady, and income equal to spending plus investment plus government spending, here '+nm+'; give the income at which it rests',
  f:x=>x.p>0?G_r27econ2(qd(qa(Q(30),x),Q(2,5))):null,
  w:x=>W_r27econ2(qd(qa(Q(30),x),Q(2,5)),[['the sum is divided by 0.6, the share spent, not 0.4',qd(qa(Q(30),x),Q(3,5))],['the 20 and the 10 are left out',qd(x,Q(2,5))],['the sum is multiplied by 0.4, not divided',qm(qa(Q(30),x),Q(2,5))],['the sum is taken as the income, no multiplying',qa(Q(30),x)]]),
  ln:(x,p,r)=>'Y = (30 + '+qs(x)+') ÷ 0.4 = '+r});
sd('27·econ2.figures','27·econ2','judgements, stretches, gaps and spending',()=>pick([Q(2),Q(3),Q(4),Q(4,5),Q(1,2),Q(2,3),Q(30),Q(34),Q(10),Q(13,4),Q(7,2),Q(5),Q(1)]));
//@st
const SI_r27econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27econ2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27econ2(v);
const V_r27econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r27econ2=v=>v.p/v.q;
/* even-rate: at the even-rate prices (1, 2/3), a tonne of iron trades for 3/2 tonnes of corn */
const WT_r27econ2=x=>V_r27econ2(qm(x,Q(3,2)),[[qm(x,Q(8,5)),'the goods are traded at their hours, 4.21 to 2.63, which is 8 to 5'],[qm(x,Q(2,3)),'the price of corn is read as the tonnes of corn for a tonne of iron'],[x,'a tonne is taken to trade for a tonne'],[qm(x,Q(5,8)),'the goods are traded at their hours, the ratio the wrong way up']]);
T('27·econ2.trade','27·econ2','tonnes','tonnes','the even-rate technique',
  q=>{ const v=F_r27econ2(q.v); if(v<0.5||v>5000) return null; return OK_r27econ2(qm(q.v,Q(3,2)))&&WT_r27econ2(q.v).length===3?{}:null; },
  ()=>'those are tonnes of iron in the made-up economy of iron and corn, where the prices that give both industries one rate are 1 for iron and 2/3 for corn: find the tonnes of corn they trade for',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>WT_r27econ2(x));
//@src
S('27·econ2.s_iron','27·econ2','tonnes','a season’s iron',()=>{ const n=pk([2,4,6,10,20,40,60]), w=pk(WHO); return {v:Q(n),story:w+' tallies a season’s iron in a classroom model economy at '+AT()+': '+n+' tonnes.'}; });
