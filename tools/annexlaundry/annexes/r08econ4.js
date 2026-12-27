/* 8·econ4 Can a Price Leave Room for a Sure Win? (economics, rung 8). Techniques: odds, sure-bet, pool, outcome-price, copying,
   roll-back, real-option. The page's money has no unit (stakes of 1, a share at 100, a café in thousands), so number links only.
   Numbers only from the page: odds 1.80, 2.00, 2.20, 1.70; a pool of 10,000, 2,000 on the winner, a 15% take; outcome prices
   0.3 and 0.2 or 0.6; a share at 100 going to 120 or 90; the bank at 5%, so copying weights of one half each and a bank factor
   of 1.05; a café costing 100 thousand now or 105 a year on. Other odds, pools, takes, payoffs and costs are made-up cases.
   All techniques linked. */
//@nl
const W_r08econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* odds: an outcome's quoted chance is one over its odds */
nl('8·econ4.chance',{cite:'the odds technique',mk:()=>({}),
  say:(p,x,nm)=>'a bookmaker quotes odds of '+nm+' on an outcome, what a stake of 1 brings back in all if it happens; give its quoted chance',
  f:x=>qlt(Q(1),x)&&qlt(x,Q(13))?qi(x):null,
  w:x=>W_r08econ4(qi(x),[['the stake is taken off the odds and kept as the chance',qsub(x,Q(1))],['the stake is taken off before turning over',qi(qsub(x,Q(1)))],['the odds are halved, as if two outcomes shared them',qd(x,Q(2))],['the chance is taken as what is left over one over the odds',qsub(Q(1),qi(x))],['the odds themselves are taken as the chance',x],['the odds are read as so many tenths',qd(x,Q(10))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
/* sure-bet: stakes in proportion to quoted chances adding to less than 1 bring back the total over that sum */
nl('8·econ4.sure',{cite:'the sure-bet technique',mk:()=>({T:pick([60,90,100,120])}),
  say:(p,x,nm)=>'the best odds on each outcome of a race, taken from several books, have quoted chances adding to '+nm+'; '+p.T+' is staked in all, on each outcome in proportion to its quoted chance: give what every outcome brings back',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qd(Q(p.T),x):null,
  w:(x,p)=>W_r08econ4(qd(Q(p.T),x),[['the total is multiplied by the sum, not divided',qm(Q(p.T),x)],['the total staked is all that comes back',Q(p.T)],['the gap under 1 is taken as the share brought back',qm(Q(p.T),qsub(Q(1),x))]]),
  ln:(x,p,r)=>p.T+' ÷ '+qs(x)+' = '+r});
/* pool: each unit on the winner brings back the pool less the take over the stakes on the winner */
nl('8·econ4.pool',{cite:'the pool technique',mk:()=>pick([{P:10,t:15},{P:12,t:25},{P:20,t:20},{P:10,t:20},{P:12,t:15}]),
  say:(p,x,nm)=>'a betting pool holds '+p.P+' thousand in stakes, the organiser takes '+p.t+' per cent, and '+nm+' thousand of the stakes are on the winner; give what each 1 staked on the winner brings back',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.P))?qd(Q(p.P*(100-p.t),100),x):null,
  w:(x,p)=>W_r08econ4(qd(Q(p.P*(100-p.t),100),x),[['the organiser’s take is forgotten',qd(Q(p.P),x)],['the take is shared out, not the rest',qd(Q(p.P*p.t,100),x)],['the winners’ own stakes are left out of the pool',qd(qm(qsub(Q(p.P),x),Q(100-p.t,100)),x)],['the stakes on the winner are put over the pool less the take',qd(x,Q(p.P*(100-p.t),100))]]),
  ln:(x,p,r)=>p.P+' × '+qs(Q(100-p.t,100))+' ÷ '+qs(x)+' = '+r});
/* pool: the quoted chances in one pool add to one over one less the take */
nl('8·econ4.sum',{cite:'the pool technique',mk:()=>({}),
  say:(p,x,nm)=>'the organiser of a betting pool takes '+nm+' per cent of all the stakes; give what the quoted chances of all the outcomes add to',
  f:x=>qpos(x)&&qlt(x,Q(100))?qi(qsub(Q(1),qd(x,Q(100)))):null,
  w:x=>W_r08econ4(qi(qsub(Q(1),qd(x,Q(100)))),[['the take is added to 1',qa(Q(1),qd(x,Q(100)))],['one less the take is given',qsub(Q(1),qd(x,Q(100)))],['the take is taken to leave the sum at 1',Q(1)]]),
  ln:(x,p,r)=>'1 ÷ (1 − '+qs(x)+'/100) = '+r});
/* outcome-price: a ticket's price is its payoffs times the outcome prices, added */
nl('8·econ4.price',{cite:'the outcome-price technique',mk:()=>pick([{w:Q(3,10),d:Q(1,5),b:1},{w:Q(3,10),d:Q(1,5),b:3},{w:Q(3,10),d:Q(3,5),b:2},{w:Q(1,4),d:Q(1,2),b:2}]),
  say:(p,x,nm)=>'the wet outcome price is '+qs(p.w)+' and the dry one '+qs(p.d)+'; a ticket pays '+nm+' if wet and '+p.b+' if dry: give the price that leaves no sure win',
  f:(x,p)=>qpos(x)?qa(qm(x,p.w),qm(Q(p.b),p.d)):null,
  w:(x,p)=>W_r08econ4(qa(qm(x,p.w),qm(Q(p.b),p.d)),[['the two outcome prices are swapped',qa(qm(x,p.d),qm(Q(p.b),p.w))],['only the wet payoff is priced',qm(x,p.w)],['the payoffs are added and the prices left out',qa(x,Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.w)+' + '+p.b+' × '+qs(p.d)+' = '+r});
/* copying: shares held to copy the right to buy, (up payoff − down payoff) ÷ (up − down) */
nl('8·econ4.hedge',{cite:'the copying technique',mk:()=>pick([{S:100,U:120,D:90},{S:50,U:60,D:40},{S:25,U:30,D:20},{S:10,U:12,D:9},{S:200,U:240,D:180},{S:4,U:5,D:3},{S:8,U:10,D:6},{S:20,U:24,D:18},{S:6,U:8,D:5}]),
  say:(p,x,nm)=>'a share worth '+p.S+' today will be worth '+p.U+' or '+p.D+' in a year, and a right to buy it then for '+nm+' is to be copied with shares and the bank; give how many shares the copy holds',
  f:(x,p)=>qlt(Q(p.D),x)&&qlt(x,Q(p.U))?qd(qsub(Q(p.U),x),Q(p.U-p.D)):null,
  w:(x,p)=>W_r08econ4(qd(qsub(Q(p.U),x),Q(p.U-p.D)),[['the down branch’s gap is used',qd(qsub(x,Q(p.D)),Q(p.U-p.D))],['the up payoff is put over the share’s up value',qd(qsub(Q(p.U),x),Q(p.U))],['the up payoff is put over the share’s price today',qd(qsub(Q(p.U),x),Q(p.S))],['the up payoff is given, not divided by the gap between the branches',qsub(Q(p.U),x)],['the copy is taken to hold one whole share',Q(1)]]),
  ln:(x,p,r)=>'('+p.U+' − '+qs(x)+' − 0) ÷ ('+p.U+' − '+p.D+') = '+r});
/* roll-back: holding at a fork is worth the copying-weighted payoffs, one half each, over the bank factor 1.05 */
nl('8·econ4.hold',{cite:'the roll-back technique',mk:()=>({}),
  say:(p,x,nm)=>'at a fork of a price tree, one branch pays nothing and the other '+nm+'; the copying weights are one half each and the bank factor is 1.05: give what holding is worth at the fork',
  f:x=>qpos(x)?qm(x,Q(10,21)):null,
  w:x=>W_r08econ4(qm(x,Q(10,21)),[['the bank factor is left out',qd(x,Q(2))],['the payoff is multiplied by the bank factor',qm(x,Q(21,40))],['the weights are left out',qm(x,Q(20,21))],['the weights and the bank factor are both left out',x]]),
  ln:(x,p,r)=>'(½ × 0 + ½ × '+qs(x)+') ÷ 1.05 = '+r});
/* real-option: the right to wait, (½ × (good − cost × 1.05) + ½ × 0) ÷ 1.05 */
nl('8·econ4.wait',{cite:'the real-option technique',mk:()=>({G:pick([126,147,168,210])}),
  say:(p,x,nm)=>'a project costs '+nm+' thousand now, or 1.05 times that a year on, and once open will be worth '+p.G+' thousand if trade is good and less than its cost if poor; the copying weights are one half each and the bank factor is 1.05: give the worth today of waiting to build only if trade is good, in thousands',
  f:(x,p)=>qpos(x)&&qlt(qm(x,Q(21,20)),Q(p.G))?qm(qsub(Q(p.G),qm(x,Q(21,20))),Q(10,21)):null,
  w:(x,p)=>W_r08econ4(qm(qsub(Q(p.G),qm(x,Q(21,20))),Q(10,21)),[['the cost is not grown by the bank factor',qm(qsub(Q(p.G),x),Q(10,21))],['the bank factor is left out of the roll back',qd(qsub(Q(p.G),qm(x,Q(21,20))),Q(2))],['the weights are left out',qm(qsub(Q(p.G),qm(x,Q(21,20))),Q(20,21))],['the roll back is left out',qsub(Q(p.G),qm(x,Q(21,20)))],['the cost is left out',qm(Q(p.G),Q(10,21))]]),
  ln:(x,p,r)=>'(½ × ('+p.G+' − 1.05 × '+qs(x)+') + ½ × 0) ÷ 1.05 = '+r});
sd('8·econ4.prices','8·econ4','odds, shares, payoffs and worths',()=>pick([pick([Q(9,5),Q(2),Q(11,5),Q(3,2),Q(5,2),Q(3),Q(4)]),pick([Q(9,10),Q(5,6),Q(11,12),Q(3,4)]),pick([96,100,105,110,114]),pick([21,42,63,84,105]),pick([40,60,80,100]),pick([10,20,25,50]),pick([2,4,5,6])]));
