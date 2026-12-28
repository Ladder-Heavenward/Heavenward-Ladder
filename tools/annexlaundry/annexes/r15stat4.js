/* 15·stat4 When Does the Average Mislead? (statistics, rung 15). Techniques: fixed-letter, filled-how, no-fair-price, taming,
   many-plays, mixed-games, uncertain-lever. Numbers only from the page: envelopes a and 2a; pairs from 10, 20, 40, 80 each with chance
   one quarter, the rule gaining 10; a head on toss k pays 2 to the power k − 1; a bank of 2 to the power 20 gives a price of 11;
   1,024 plays bring 5 a game; a 30 cm rise, 5 cm a turn on average with a spread of 2, best turns 30m/(m² + s²). Other pairs, banks,
   plays and levers are made-up cases.
   No link: the mixed-games technique needs the long-run shares of three states from three balance equations (5/13, 245/709), no step
   on one number in hand. */
//@nl
const W_r15stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fixed-letter: two envelopes hold a and 2a; the average a picked one holds, written from the fixed pair */
nl('15·stat4.pair',{cite:'the fixed-letter technique',mk:()=>({}),
  say:(p,x,nm)=>'two envelopes hold '+nm+' and twice that, and one is picked at random; writing each case from the fixed pair, give the average amount in the one picked',
  f:x=>qpos(x)&&qlt(x,Q(600))?qm(x,Q(3,2)):null,
  w:x=>W_r15stat4(qm(x,Q(3,2)),[['the amount held is called A in both cases, so the other is taken as 1.25 times it',qm(x,Q(5,4))],['the larger is taken as always picked',qm(x,Q(2))],['the two amounts are added, not averaged',qm(x,Q(3))]]),
  ln:(x,p,r)=>'½ · '+qs(x)+' + ½ · 2 · '+qs(x)+' = '+r});
/* filled-how: k pairs from a smallest amount, each doubling, each chosen with chance 1/k; the rule "swap unless you see the top"
   gains half of (the mean gain when holding the smaller less the mean loss when holding the larger) = top ÷ (2k) */
nl('15·stat4.rule',{cite:'the filled-how technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'the smaller amount of a pair is picked from '+nm+' and '+(p.k===2?'its double':'the next '+(p.k-1)+' doublings of it')+', each with chance one in '+p.k+', and the other envelope holds twice it; give the average gain of the rule “swap unless you see the largest amount there can be”',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?qd(Q(n*Math.pow(2,p.k-1)),Q(2*p.k)):null; },
  w:(x,p)=>{ const n=wh(x), t=n*Math.pow(2,p.k-1), all=n*(Math.pow(2,p.k)-1); return W_r15stat4(qd(Q(t),Q(2*p.k)),[['the losses when holding the larger are forgotten',qd(Q(all),Q(2*p.k))],['the chance one half of holding the smaller is left off',qd(Q(t),Q(p.k))],['the largest amount is not shared over the '+p.k+' pairs',qd(Q(t),Q(2))]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=n*Math.pow(2,p.k-1); return '½ × (largest smaller amount ÷ '+p.k+') = ½ × '+t+' ÷ '+p.k+' = '+r; }});
/* no-fair-price: a first head on toss k pays 2 to the power k − 1 */
nl('15·stat4.pay',{cite:'the no-fair-price technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin is tossed until the first head, and a head on toss k pays 2 to the power k − 1; the head comes on toss '+nm+': give the payout',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=10?Q(Math.pow(2,k-1)):null; },
  w:x=>{ const k=wh(x); return W_r15stat4(Q(Math.pow(2,k-1)),[['the power is taken as k, not k − 1',Math.pow(2,k)],['the payout is taken to grow by 2 a toss',2*k],['the tails before the head are doubled as 2 × (k − 1)',2*(k-1)]]); },
  ln:(x,p,r)=>'2^('+qs(x)+' − 1) = '+r});
/* taming: a bank of 2 to the power m caps the doubling game; its fair price is (m + 1) halves for the tosses that pay in full,
   and one half more for every later game, which pays the bank */
nl('15·stat4.cap',{cite:'the taming technique',mk:()=>({}),
  say:(p,x,nm)=>'a doubling game pays 2 to the power k − 1 for a first head on toss k, but the payer can pay at most 2 to the power '+nm+'; give the fair price of the capped game',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=60?Q(m+2,2):null; },
  w:x=>{ const m=wh(x); return W_r15stat4(Q(m+2,2),[['the games that pay the whole bank are left out',Q(m+1,2)],['the halves are counted as wholes',m+2],['the price is taken as half the bank',m<=10?Math.pow(2,m-1):null],['the tosses are counted from 1 to '+m+' only',Q(m,2)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) · ½ + ½ = '+r});
/* many-plays: n = 2 to the power m plays typically bring m ÷ 2 a game */
nl('15·stat4.plays',{cite:'the many-plays technique',mk:()=>({}),
  say:(p,x,nm)=>'a doubling game is played 2 to the power '+nm+' times; each band of payout that so many games are likely to reach brings about the same total, half a play’s worth a game: give what the run typically brings a game',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=40?Q(m,2):null; },
  w:x=>{ const m=wh(x); return W_r15stat4(Q(m,2),[['the bands are counted, not halved',m],['the plays are halved',m<=10?Math.pow(2,m-1):null],['one more band is counted than the plays reach',Q(m+1,2)],['the power is doubled, not halved',2*m]]); },
  ln:(x,p,r)=>qs(x)+' bands of ½ = '+r});
sd('15·stat4.counts','15·stat4','amounts, tosses and plays',()=>pick([pick([10,20,5,40]),pick([3,4,5,6,8,10,20]),pick([16,64,256,1024,32])]));
//@st
const V_r15stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* uncertain-lever: centimetres of target to turns of a wheel, d = T·m ÷ (m² + s²) */
T('15·stat4.lever','15·stat4','centimetres','turns','the uncertain-lever technique',
  (q,c)=>{ if(qf(q.v)>600) return null; const k=pk([[5,2],[4,2],[2,1],[3,1],[4,3],[6,2],[3,2]].filter(([m,s])=>{ const v=qm(q.v,Q(m,m*m+s*s)); return nice(v)&&qf(v)>=1&&qf(v)<=60; })); return k?{m:k[0],s:k[1]}:null; },
  p=>'that is the rise a canal must make, and each turn of the sluice wheel raises it by an uncertain amount, '+p.m+' cm on average with a spread of '+p.s+' cm; a miss costs by its square, so the best number of turns is the target times '+p.m+' over '+p.m+'² + '+p.s+'²: find it',
  (p,x)=>qm(x,Q(p.m,p.m*p.m+p.s*p.s)),
  (p,x)=>V_r15stat4(qm(x,Q(p.m,p.m*p.m+p.s*p.s)),[[qd(x,Q(p.m)),'the doubt is ignored, so the target is divided by the mean rise'],[p.m>p.s?qm(x,Q(p.m,p.m*p.m-p.s*p.s)):null,'the spread squared is taken off, not added'],[qm(x,Q(p.m,p.m*p.m+p.s)),'the spread is added unsquared']]));
//@src
S('15·stat4.s_canal','15·stat4','centimetres','a canal lock to raise',()=>{ const n=pk([30,40,50,20,60,58]), w=pk(WHO); return {v:Q(n),story:w+' must raise the water in a canal lock at '+AT()+' by '+n+' cm.'}; });
