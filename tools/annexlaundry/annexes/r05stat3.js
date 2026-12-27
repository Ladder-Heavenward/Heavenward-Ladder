/* 5·stat3 What Are the Odds of a Full House? (statistics, rung 5). Techniques: hand-count, draw-count, cover-count, return, seat,
   fold, take, chance-tree. Numbers only from the page: a pack of 13 ranks and 4 suits, full houses 13 · 4 · 12 · 6, not halved;
   a ship of 3 on a 5 by 5 grid, 2 · 5 · 3 = 30 places; a slot machine handing back (1000 + 1620 + 4800) ÷ 8000 per coin, about 0.93;
   a top’s spin at a pot of p gains 0, p, half of p rounded down, or −1, its mean (0 + 4 + 2 − 1) ÷ 4 = 5/4; a bet of the pot that is
   folded to half the time and wins 1 time in 4 when called, worth 3.75 on a pot of 10; a chance level backs up the mean
   (½ · 8 + ½ · 0 = 4). Packs of fewer ranks, other grids, machines and fold chances are made-up cases.
   No link: the draw-count technique’s chance of none is a product of fractions whose denominators run far past what a card can
   show; the take technique compares a value with −1 and gives a yes or no, not an amount. */
//@nl
const W_r05stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hand-count: full houses in a pack of r ranks and 4 suits: r · C(4,3) · (r − 1) · C(4,2) */
nl('5·stat3.full',{cite:'the hand-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a small pack has '+nm+' ranks in each of 4 suits; give how many five-card hands are a full house, three of one rank and two of another',
  f:x=>{ const r=wh(x); return r!==null&&r>=2&&r<=6?Q(24*r*(r-1)):null; },
  w:x=>{ const r=wh(x); return W_r05stat3(Q(24*r*(r-1)),[['the two ranks are halved, as if their roles were the same',12*r*(r-1)],['the pair is allowed the same rank as the three',24*r*r],['the suits are left out',r*(r-1)],['the suits are chosen as 4 and 4, not C(4, 3) and C(4, 2)',16*r*(r-1)]]); },
  ln:(x,p,r)=>qs(x)+' · 4 · '+(wh(x)-1)+' · 6 = '+r});
/* cover-count: a ship of 3 on an n by n grid lies across or down, n lines each way, n − 2 starts a line */
nl('5·stat3.places',{cite:'the cover-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship 3 cells long hides on a square grid '+nm+' cells each way, across or down; give how many places it can lie',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=22?Q(2*n*(n-2)):null; },
  w:x=>{ const n=wh(x); return W_r05stat3(Q(2*n*(n-2)),[['only the places across are counted',n*(n-2)],['every cell is taken as a start in a line',2*n*n],['the starts in a line are taken as the cells less 3',2*n*(n-3)],['the cells of the grid are counted',n*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' lines · '+(wh(x)-2)+' starts = '+r});
/* seat: a spin at a pot of p gains 0, p, half of p rounded down, or loses 1, each a quarter of the time */
nl('5·stat3.spin',{cite:'the seat technique',mk:()=>({}),
  say:(p,x,nm)=>'a spinning top of four equally likely faces, nothing, take all, take half rounded down and put one in, is spun at a pot of '+nm+' coins; give the spinner’s expected gain',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=99?Q(n+Math.floor(n/2)-1,4):null; },
  w:x=>{ const n=wh(x); return W_r05stat3(Q(n+Math.floor(n/2)-1,4),[['the coin put in is left out',Q(n+Math.floor(n/2),4)],['the half is not rounded down',n%2?Q(2*n+n-2,8):null],['the coin put in is counted as a gain',Q(n+Math.floor(n/2)+1,4)],['the four gains are added, not averaged',Q(n+Math.floor(n/2)-1)],['only three faces are averaged',Q(n+Math.floor(n/2)-1,3)]]); },
  ln:(x,p,r)=>'(0 + '+qs(x)+' + '+Math.floor(wh(x)/2)+' − 1) ÷ 4 = '+r});
/* chance-tree: at a chance level, the chance-weighted mean of the branches */
nl('5·stat3.mean',{cite:'the chance-tree technique',mk:()=>({t:pick([0,1,2,3,4,5,6])}),
  say:(p,x,nm)=>'at a chance level of a game tree a fair coin decides: heads leads to a backed-up score of '+nm+' and tails to '+p.t+'; give the score backed up to the chance level',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=99&&n!==p.t?Q(n+p.t,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05stat3(Q(n+p.t,2),[['the coin is treated as an opponent and the worse score taken',Math.min(n,p.t)],['the better score is taken',Math.max(n,p.t)],['the two scores are added, not weighted by their chances',n+p.t],['the two scores are differenced',Math.abs(n-p.t)]]); },
  ln:(x,p,r)=>'½ · '+qs(x)+' + ½ · '+p.t+' = '+r});
sd('5·stat3.counts','5·stat3','ranks, grid sizes, pots and scores',()=>pick([pick([2,3,4,5,6]),pick([4,5,6,8,10]),pick([2,3,4,5,7,9]),pick([3,4,8,9])]));
//@st
const V_r05stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r05stat3=(a,b)=>qa(a,qn(b));
/* return: coins played to coins handed back, by the machine's return per coin */
T('5·stat3.ret','5·stat3','coins','coins','the return technique',
  q=>{ const c=pk([[Q(9,10),Q(1,4)],[Q(19,20),Q(1,5)],[Q(4,5),Q(1,3)],[Q(24,25),Q(1,6)]].filter(([r])=>nice(qm(q.v,r)))); return c?{r:c[0],h:c[1]}:null; },
  p=>'those are the coins played into a slot machine whose prizes, each times its chance, add to '+qs(p.r)+' of a coin for each coin played, and which pays some prize on '+qs(p.h)+' of its plays: find the coins it hands back on average',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r05stat3(qm(x,p.r),[[qm(x,qsub_r05stat3(Q(1),p.r)),'the keep is given, not the return'],[qm(x,p.h),'the chance of winning anything is taken as the return'],[x,'every coin is taken to come back'],[qd(x,p.r),'the coins are divided by the return']]));
/* fold: a bet of the pot is worth the fold chance times the pot, plus the call chance times the value when called */
T('5·stat3.bet','5·stat3','coins','coins','the fold technique',
  (q,c)=>{ const k=pk([[Q(1,2),Q(1,4)],[Q(2,3),Q(1,4)],[Q(1,2),Q(1,2)],[Q(2,3),Q(1,2)]].filter(([F,w])=>nice(qm(q.v,qa(F,qm(qa(Q(1),qn(F)),qa(qm(Q(3),w),Q(-1)))))))); return k?{F:k[0],w:k[1]}:null; },
  p=>'that is the pot in a card game, and a player bets as much again; the other player folds '+qs(p.F)+' of the time, giving up the pot, and when the bet is called the bettor wins the pot and the caller’s stake '+qs(p.w)+' of the time and otherwise loses the stake: find what the bet is worth on average, in coins',
  (p,x)=>qm(x,qa(p.F,qm(qa(Q(1),qn(p.F)),qa(qm(Q(3),p.w),Q(-1))))),
  (p,x)=>V_r05stat3(qm(x,qa(p.F,qm(qa(Q(1),qn(p.F)),qa(qm(Q(3),p.w),Q(-1))))),[[qm(x,p.F),'the called hands are left out'],[qm(x,qa(p.F,qm(qa(Q(1),qn(p.F)),qm(Q(2),p.w)))),'the stake lost when called is forgotten'],[qm(x,p.w),'the value without a bet is given: the pot times the chance of winning at the end'],[qm(x,qm(qa(Q(1),qn(p.F)),qa(qm(Q(3),p.w),Q(-1)))),'the folds are left out']]));
//@src
S('5·stat3.s_play','5·stat3','coins','coins for a slot machine',()=>{ const n=pk([100,200,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' changes money for coins to play a slot machine at '+AT()+': '+n+' coins.'}; });
S('5·stat3.s_pot','5·stat3','coins','a pot in a card game',()=>{ const n=pk([8,10,12,16,20,24,40]), w=pk(WHO); return {v:Q(n),story:w+' sits at a card game at '+AT()+' with a pot of '+n+' coins on the table.'}; });
