/* 17·stat7 How Do You Reward an Honest Forecast? (statistics, rung 17). Techniques: share-miss, first-hit, honesty-paying, skill,
   log-score, staking, crowd-price. Numbers only from the page: share miss = gap over reference (2 cm over 10 cm is 0.2); first-hit
   score = one over the place of the first right answer, averaged over the questions (1, 1/3, 1/2, mean 11/18); under the squared
   miss a forecaster who states a belief p expects p(1 − p) (0.4 × 0.6² + 0.6 × 0.4² = 0.24); skill = 1 − score over the rule's
   score (1 − 0.12/0.24 = 0.5); best stake share p − (1 − p)/b (0.6, b = 1: 0.2); a ticket paying 1 token at price c gains p − c
   for a member who believes p (0.4 − 0.3). Beliefs, payouts and gauge gaps beyond these are cases.
   No link: the log-score technique, since the log of a stated chance (ln 0.8, ln 0.2) is never an exact rational; nor the crowd
   price's log selling rule, whose costs (100 ln 2) are not either. */
//@nl
const W_r17stat7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* first-hit: one over the place of the first right answer */
nl('17·stat7.hit',{cite:'the first-hit technique',mk:()=>({}),
  say:(p,x,nm)=>'a search box’s first right answer to a question comes at place '+nm+' in its list; give the question’s first-hit score',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r17stat7(Q(1,n),[['the place itself is given',n],['the places are counted from 0',n>1?Q(1,n-1):null],['the place after it is used',Q(1,n+1)],['the score is taken as one less one over the place',n>1?Q(n-1,n):null]]); },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
/* first-hit: the mean over the questions */
nl('17·stat7.meanhit',{cite:'the first-hit technique',mk:()=>({n:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a search box is tested with '+p.n+' questions, and their first-hit scores add to '+nm+'; give its first-hit score over all of them',
  f:(x,p)=>qpos(x)&&!qlt(Q(p.n),x)?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r17stat7(qd(x,Q(p.n)),[['the sum is given, not the mean',x],['one question fewer is counted',qd(x,Q(p.n-1))],['the questions are put over the sum',qd(Q(p.n),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* honesty-paying: under the squared miss, stating a belief p, the score expected is p(1 − p)² + (1 − p)p² = p(1 − p) */
nl('17·stat7.expect',{cite:'the honesty-paying technique',mk:()=>({}),
  say:(p,x,nm)=>'a forecaster believes the chance of rain is '+nm+' and states it; scored by the squared miss, give the score that belief expects',
  f:x=>qpos(x)&&qlt(x,Q(1))?qm(x,qsub(Q(1),x)):null,
  w:x=>W_r17stat7(qm(x,qsub(Q(1),x)),[['the plain miss is used, which expects twice as much',qm(Q(2),qm(x,qsub(Q(1),x)))],['only the miss if it rains is counted',qm(qsub(Q(1),x),qsub(Q(1),x))],['only the miss if it stays dry is counted',qm(x,x)],['the chances are not weighted by belief',qa(qm(qsub(Q(1),x),qsub(Q(1),x)),qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(x)+')² + (1 − '+qs(x)+') × '+qs(x)+'² = '+qs(x)+' × (1 − '+qs(x)+') = '+r});
/* skill: one less the forecast's score over the plain rule's */
nl('17·stat7.skill',{cite:'the skill technique',mk:()=>pick([{R:Q(1,4),c:'it rains on 1/2 of days, so the usual-share rule scores 1/4'},{R:Q(2,9),c:'it rains on 1/3 of days, so the usual-share rule scores 2/9'},{R:Q(6,25),c:'it rains on 2/5 of days, so the usual-share rule scores 6/25'},{R:Q(3,5),c:'the weather changes on 3/5 of days, so the same-as-today rule scores 3/5'},{R:Q(1,2),c:'the weather changes on 1/2 of days, so the same-as-today rule scores 1/2'},{R:Q(2,3),c:'the weather changes on 2/3 of days, so the same-as-today rule scores 2/3'}]),
  say:(p,x,nm)=>'a forecaster’s squared misses average '+nm+'; '+p.c+': give the forecaster’s skill over that rule',
  f:(x,p)=>qpos(x)&&qlt(x,p.R)?qsub(Q(1),qd(x,p.R)):null,
  w:(x,p)=>W_r17stat7(qsub(Q(1),qd(x,p.R)),[['the forecaster’s score over the rule’s is given, not one less it',qd(x,p.R)],['the rule’s score is put over the forecaster’s',qd(p.R,x)],['the forecaster’s score is taken off the rule’s',qsub(p.R,x)]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' ÷ '+qs(p.R)+' = '+r});
/* staking: the best share to stake, p − (1 − p)/b */
nl('17·stat7.stake',{cite:'the staking technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a game is played again and again; a stake wins '+(p.b===1?'as much as itself':p.b+' times itself')+' with chance '+nm+' and is lost otherwise; give the share of the tokens to stake each round for the fastest growth',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))&&qlt(qd(qsub(Q(1),x),Q(p.b)),x)?qsub(x,qd(qsub(Q(1),x),Q(p.b))):null,
  w:(x,p)=>W_r17stat7(qsub(x,qd(qsub(Q(1),x),Q(p.b))),[['the chance of a win is staked',x],['every token is staked',1],['the payout is taken as even',qsub(qm(Q(2),x),Q(1))],['the chance of losing is not divided by the payout but multiplied',qsub(x,qm(qsub(Q(1),x),Q(p.b)))]]),
  ln:(x,p,r)=>qs(x)+' − (1 − '+qs(x)+') ÷ '+p.b+' = '+r});
/* crowd-price: a ticket paying 1 token at price c gains p − c for a member who believes p */
nl('17·stat7.gain',{cite:'the crowd-price technique',mk:()=>({b:pick([Q(2,5),Q(1,2),Q(3,5),Q(2,3),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'a ticket pays 1 token if a bridge opens by spring and nothing if not, and it sells at '+nm+' of a token; give the gain a member who believes the chance is '+qs(p.b)+' expects on each ticket bought',
  f:(x,p)=>qpos(x)&&qlt(x,p.b)?qsub(p.b,x):null,
  w:(x,p)=>W_r17stat7(qsub(p.b,x),[['the price is taken as the gain',x],['the belief is taken as the gain, the price forgotten',p.b],['the price is added to the belief',qa(p.b,x)],['the price is taken off the chance it does not open',qsub(qsub(Q(1),p.b),x)]]),
  ln:(x,p,r)=>qs(p.b)+' × 1 − '+qs(x)+' = '+r});
sd('17·stat7.counts','17·stat7','places, scores, beliefs and prices',()=>pick([pick([1,2,3,4,5,6,10]),pick([Q(11,6),Q(3,2),Q(5,4)]),pick([Q(1,2),Q(1,3),Q(2,3),Q(3,5),Q(3,4),Q(3,10),Q(1,4)]),pick([Q(1,8),Q(1,10),Q(1,12)])]));
//@st
const pos_r17stat7=a=>!!a&&a.p>0&&a.q>=1;
const OK_r17stat7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17stat7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17stat7=(a,b)=>qa(a,qn(b));
/* share-miss: a reference reading in centimetres, with the gauge g cm off, to the share miss in percent */
T('17·stat7.share','17·stat7','centimetres','percent','the share-miss technique',
  (q,c)=>{ const g=pk([1,2,3,4,5].filter(g=>pos_r17stat7(q.v)&&qf(q.v)>g&&qf(q.v)<=500&&nice(qd(Q(100*g),q.v)))); return g?{g}:null; },
  p=>'that is a dipstick’s reading of a tank’s level, and the tank’s gauge reads '+p.g+' cm off it: find the gauge’s share miss at that reading, the gap over the reference, in percent',
  (p,x)=>qd(Q(100*p.g),x),
  (p,x)=>V_r17stat7(qd(Q(100*p.g),x),'percent',[[qd(Q(p.g),x),'the share is not turned into percent'],[qd(Q(100*p.g),qa(x,Q(p.g))),'the gap is put over the gauge’s reading, not the reference'],[Q(p.g),'the gap in centimetres is read as the percent'],[qd(qm(Q(100),x),Q(p.g)),'the reference is put over the gap']]));
/* staking: a player's tokens to the tokens to stake for the fastest growth, the share p − (1 − p)/b */
T('17·stat7.stakes','17·stat7','tokens','tokens','the staking technique',
  (q,c)=>{ const C=pk([[Q(3,5),1],[Q(1,2),2],[Q(2,5),2],[Q(1,2),3],[Q(3,4),1],[Q(2,3),1],[Q(2,3),2]].filter(([pp,b])=>pos_r17stat7(q.v)&&q.v.q===1&&qf(q.v)<=5000&&(v=>v.q===1)(qm(q.v,sub_r17stat7(pp,qd(sub_r17stat7(Q(1),pp),Q(b))))))); return C?{p:C[0],b:C[1]}:null; },
  p=>'that is a player’s tokens in a game played again and again, where a stake wins '+(p.b===1?'as much as itself':p.b+' times itself')+' with chance '+qs(p.p)+' and is lost otherwise; the fastest growth comes from staking the share p − (1 − p)/b: find the tokens to stake this round',
  (p,x)=>qm(x,sub_r17stat7(p.p,qd(sub_r17stat7(Q(1),p.p),Q(p.b)))),
  (p,x)=>V_r17stat7(qm(x,sub_r17stat7(p.p,qd(sub_r17stat7(Q(1),p.p),Q(p.b)))),'tokens',[[x,'every token is staked, as the edge is the player’s'],[qm(x,p.p),'the chance of a win is staked as the share'],[qm(x,sub_r17stat7(qm(Q(2),p.p),Q(1))),'the payout is taken as even'],[qm(x,sub_r17stat7(Q(1),p.p)),'the chance of losing is staked as the share'],[qd(x,Q(p.b+1)),'the tokens are shared over the payout and one'],[qm(x,qd(sub_r17stat7(qm(Q(2),p.p),Q(1)),Q(p.b))),'the edge at even odds is divided by the payout']]));
/* crowd-price: tokens spent on tickets at price c to the gain expected by a member who believes p, (p − c)/c of the spend */
T('17·stat7.tickets','17·stat7','tokens','tokens','the crowd-price technique',
  (q,c)=>{ const C=pk([[Q(3,10),Q(2,5)],[Q(1,2),Q(3,5)],[Q(1,4),Q(1,2)],[Q(2,5),Q(1,2)],[Q(1,5),Q(1,4)],[Q(1,2),Q(3,4)]].filter(([cc,pp])=>pos_r17stat7(q.v)&&qf(q.v)<=5000&&(v=>v.q===1&&v.p>=1)(qm(qd(q.v,cc),sub_r17stat7(pp,cc))))); return C?{c:C[0],p:C[1]}:null; },
  p=>'that is what a club member spends on tickets that pay 1 token each if a bridge opens by spring and nothing if not; they sell at '+qs(p.c)+' of a token and the member believes the chance is '+qs(p.p)+': find the gain the member expects, in tokens',
  (p,x)=>qm(qd(x,p.c),sub_r17stat7(p.p,p.c)),
  (p,x)=>V_r17stat7(qm(qd(x,p.c),sub_r17stat7(p.p,p.c)),'tokens',[[qm(x,sub_r17stat7(p.p,p.c)),'the tokens spent are taken as the tickets bought'],[qd(x,p.c),'the payout if it opens is taken as the gain'],[qm(qd(x,p.c),p.p),'the price paid is forgotten'],[sub_r17stat7(qm(qd(x,p.c),p.p),qd(x,Q(2))),'the price is taken as a half']]));
//@src
S('17·stat7.s_dip','17·stat7','centimetres','a dipstick reading',()=>{ const n=pk([10,20,25,40,50,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' dips a stick into a tank at '+AT()+' to check its gauge: the dipstick reads '+n+' cm.'}; });
S('17·stat7.s_tokens','17·stat7','tokens','tokens for a game at a fair',()=>{ const n=pk([20,30,40,60,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' buys tokens for a game at a fair near '+AT()+': '+n+' tokens.'}; });
