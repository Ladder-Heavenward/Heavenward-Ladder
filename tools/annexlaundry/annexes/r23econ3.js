/* 23·econ3 Why Can a Fair-Looking Bet Shrink Your Money? (economics, rung 23). Techniques: endless-prize, capped-bank, log-worth,
   path-growth, swing-drag, rebalancing, best-stake, stepwise-stake. Numbers only from the page: the doubling game, a bank of 2 to the L
   paying an expected L + 1; Σ k xᵏ = x/(1 − x)²; up by half or down by two fifths (one of each leaves 0.9); the drag μ − σ²/2; half in a
   share that doubles or halves, half in cash, giving 1.5 and 0.75 a round, and a share f giving (1 + f) and (1 − f/2); the best stake
   p − q/b (0.6 − 0.4 = 0.2); a first stake of a quarter at 2 to 1 on an even chance, then (0.75b − 1.5)/(2b) more. Other pairs of
   rises and falls, other mixes, chances and odds, spreads and pots are made-up cases, pots in dollars.
   No link: the endless prize has no total to give; mean logs and e to them (−0.053, 0.059) are not exact. */
//@nl
const W_r23econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* capped-bank: a bank that can pay at most 2 to the L makes the doubling game's expected prize L + 1 */
nl('23·econ3.cap',{cite:'the capped-bank technique',mk:()=>({}),
  say:(p,x,nm)=>'in the doubling game a fair coin is tossed, each head doubles a pot that starts at 2 and the first tail ends it; the payer can pay at most 2 to the power '+nm+', so longer runs pay that; give the expected prize',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=80?Q(n+1):null; },
  w:x=>W_r23econ3(Q(x.p+1),[['the capped runs are left out',x],['the capped part is taken as 2, not 1',Q(x.p+2)],['each toss is taken to add a half, not 1',Q(x.p/2+1)]]),
  ln:(x,p,r)=>qs(x)+' outcomes worth 1 each, plus the capped part, 1: '+r});
/* log-worth: the slopes of the geometric sum, Σ k xᵏ = x/(1 − x)², at x = 1/n */
nl('23·econ3.ksum',{cite:'the log-worth technique',mk:()=>({}),
  say:(p,x,nm)=>'the expected log of the doubling game’s prize needs the sum of k xᵏ over every whole k from 1, which is x/(1 − x)², here with x one over '+nm+'; give the sum',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n,(n-1)*(n-1)):null; },
  w:x=>{ const n=x.p; return W_r23econ3(Q(n,(n-1)*(n-1)),[['the k is dropped, giving the plain geometric sum',Q(1,n-1)],['the x in front is left off',Q(n*n,(n-1)*(n-1))],['the bottom is not squared',Q(n,n-1)]]); },
  ln:(x,p,r)=>'(1/'+qs(x)+')/(1 − 1/'+qs(x)+')² = '+r});
/* swing-drag: path growth about the mean return less half the square of the spread, in per cent */
nl('23·econ3.drag',{cite:'the swing-drag technique',mk:()=>({m:pick([5,6,8,10])}),
  say:(p,x,nm)=>'a fund reports a mean return of '+p.m+' per cent a year and a spread of returns of '+nm+' per cent; give its path growth rate by the swing-drag rule, in per cent a year',
  f:(x,p)=>{ const s=wh(x); if(!s||s<1||s>60) return null; const r=Q(200*p.m-s*s,200); return qpos(r)?r:null; },
  w:(x,p)=>{ const s=x.p; return W_r23econ3(Q(200*p.m-s*s,200),[['the whole square is taken off, not half',Q(100*p.m-s*s,100)],['half the spread is taken off, not half its square',Q(2*p.m-s,2)],['the mean return is taken as the growth',Q(p.m)]]); },
  ln:(x,p,r)=>p.m+' − ½ × '+qs(x)+'²/100 = '+r});
/* stepwise-stake: a quarter staked at 2 to 1 on an even chance, then the best further stake at b to 1; the total */
nl('23·econ3.step',{cite:'the stepwise-stake technique',mk:()=>({}),
  say:(p,x,nm)=>'a bettor who gives an event an even chance has staked a quarter of the pot at 2 to 1, as the best-stake rule says; a second offer pays '+nm+' to 1, and the further stake that makes the mean log largest is (0.75b − 1.5)/(2b); give the total share of the pot at stake',
  f:x=>{ const b=wh(x); return b&&b>=3&&b<=60?qsub(Q(5,8),Q(3,4*b)):null; },
  w:x=>{ const b=x.p; return W_r23econ3(qsub(Q(5,8),Q(3,4*b)),[['only the second offer is staked by the rule, ½ − ½/b',Q(b-1,2*b)],['the first stake is left out of the total',qsub(Q(3,8),Q(3,4*b))],['each offer is staked by the rule as if it stood alone',qa(Q(1,4),Q(b-1,2*b))]]); },
  ln:(x,p,r)=>'1/4 + (0.75 × '+qs(x)+' − 1.5)/(2 × '+qs(x)+') = '+r});
sd('23·econ3.counts','23·econ3','banks, odds and spreads',()=>pick([pick([10,20,30,40,50]),pick([2,3,4,6]),pick([10,20,30,40])]));
//@st
const SI_r23econ3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23econ3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23econ3(v);
const qsub_r23econ3=(a,b)=>qa(a,qn(b));
const V_r23econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23econ3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* path-growth: a pot after one rise and one fall, the factors multiplied */
T('23·econ3.path','23·econ3','dollars','dollars','the path-growth technique',
  q=>{ const c=pk([[Q(1,2),Q(2,5),'by half','by two fifths'],[Q(1,2),Q(1,2),'by half','by half'],[Q(1,5),Q(1,3),'by a fifth','by a third'],[Q(1,3),Q(1,2),'by a third','by half']].filter(c=>OK_r23econ3(qm(q.v,qm(qa(Q(1),c[0]),qa(Q(1),qn(c[1])))))));
    return c?{u:c[0],d:c[1],us:c[2],ds:c[3]}:null; },
  p=>'that is a pot staked in a fund that each year rises '+p.us+' or falls '+p.ds+'; over two years it has one rise and one fall, and the growth factors multiply: find the pot at the end in dollars',
  (p,x)=>qm(x,qm(qa(Q(1),p.u),qa(Q(1),qn(p.d)))),
  (p,x)=>V_r23econ3(qm(x,qm(qa(Q(1),p.u),qa(Q(1),qn(p.d)))),[[x,'the rise and the fall are taken to cancel'],[qm(x,qa(Q(1),qa(p.u,qn(p.d)))),'the rise and the fall are added, not multiplied'],[qm(x,qm(qa(Q(1),qm(qa(p.u,qn(p.d)),Q(1,2))),qa(Q(1),qm(qa(p.u,qn(p.d)),Q(1,2))))),'the mean return is taken as each year’s growth']]));
/* rebalancing: a pot with a share f in a holding that doubles, then halves, rebalanced after each round */
T('23·econ3.rebal','23·econ3','dollars','dollars','the rebalancing technique',
  q=>{ const f=pk([Q(1,2),Q(1,3),Q(1,4)].filter(f=>OK_r23econ3(qm(q.v,qm(qa(Q(1),f),qa(Q(1),qn(qm(f,Q(1,2))))))))); return f?{f}:null; },
  p=>'that is a pot with '+qs(p.f)+' of it in a share and the rest in cash that earns nothing; the share doubles one round and halves the next, and after each round money is moved back to '+qs(p.f)+' in the share: find the pot after the two rounds in dollars',
  (p,x)=>qm(x,qm(qa(Q(1),p.f),qa(Q(1),qn(qm(p.f,Q(1,2)))))),
  (p,x)=>V_r23econ3(qm(x,qm(qa(Q(1),p.f),qa(Q(1),qn(qm(p.f,Q(1,2)))))),[[x,'the pot is taken to end where it began, as the share alone does'],[qm(x,qa(Q(1),p.f)),'only the doubling round is counted'],[qm(x,qm(qa(Q(1),p.f),qa(Q(1),qn(p.f)))),'the halving is taken to lose the whole share']]));
/* best-stake: a pot to the stake that makes path growth greatest, a share p − q/b */
T('23·econ3.stake','23·econ3','dollars','dollars','the best-stake technique',
  (q,c)=>{ const k=pk([[Q(3,5),1],[Q(1,2),2],[Q(2,3),1],[Q(1,2),3],[Q(3,5),2]].filter(([pp,b])=>OK_r23econ3(qm(q.v,qsub_r23econ3(pp,qd(qsub_r23econ3(Q(1),pp),Q(b))))))); return k?{pp:k[0],b:k[1]}:null; },
  p=>'that is a pot to be staked again and again on a bet that wins with chance '+qs(p.pp)+' and pays '+p.b+' for each unit staked, the stake lost otherwise; find the stake in dollars that makes the pot’s path growth greatest',
  (p,x)=>qm(x,qsub_r23econ3(p.pp,qd(qsub_r23econ3(Q(1),p.pp),Q(p.b)))),
  (p,x)=>V_r23econ3(qm(x,qsub_r23econ3(p.pp,qd(qsub_r23econ3(Q(1),p.pp),Q(p.b)))),[[qm(x,qsub_r23econ3(p.pp,qsub_r23econ3(Q(1),p.pp))),'the odds are left out'],[qm(x,p.pp),'the chance of winning is staked'],[qm(x,qm(Q(2),qsub_r23econ3(p.pp,qd(qsub_r23econ3(Q(1),p.pp),Q(p.b))))),'twice the best stake is taken, where growth is about gone'],[x,'the whole pot is staked']]));
//@src
S('23·econ3.s_pot','23·econ3','dollars','a pot to stake',()=>{ const n=pk([100,200,400,600,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' sets aside a pot for a repeated bet at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
