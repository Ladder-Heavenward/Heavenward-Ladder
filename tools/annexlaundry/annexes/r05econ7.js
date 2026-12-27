/* 5·econ7 How Far Back Can You Reason From the End? (economics, rung 5). Techniques: smallest-crew, repeated-game, self-knowledge,
   strike-out. Numbers only from the page: 100 coins, five pirates, an offer passes when at least half vote yes, the proposer's own vote
   counted, each vote bought for one coin from those who would get nothing in the crew one smaller (98 kept); twenty towns, stay out
   0 and 5, share 2 each, fight −1 and 0, so 20 · 2 = 40, not 20 · 5 = 100; opening worth 2(1 − p) + (−1)p = 2 − 3p, open only for
   p below 2/3; claims 2 to 100 dollars, both paid the lower, the lower claimer 2 more. Other chests and crews are stated cases.
   No link: the self-knowledge technique works on what a reasoner can know on a given evening, not on amounts. */
//@nl
const W_r05econ7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* smallest-crew: a crew of n needs half of n rounded up votes, her own among them; the rest are bought at one coin each */
nl('5·econ7.crew',{cite:'the smallest-crew technique',mk:()=>({}),
  say:(p,x,nm)=>'a crew of '+nm+' shares coins by voting on the most senior member’s offer, which passes when at least half vote yes, her own vote counted; each vote she needs is bought for one coin from those who would get nothing in the crew one smaller; give how many coins she pays out',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=60?Q(Math.ceil(n/2)-1):null; },
  w:x=>{ const n=wh(x), k=Math.ceil(n/2); return W_r05econ7(Q(k-1),[['every other member is bought',n-1],['her own vote is not counted among the half',k],['each vote is taken to cost two coins',2*(k-1)],['every member, the proposer too, is paid a coin',n]]); },
  ln:(x,p,r)=>'votes needed: half of '+qs(x)+', rounded up, = '+Math.ceil(wh(x)/2)+', her own among them, so bought at one coin each = '+r});
/* repeated-game: from the known last town back, every rival opens and the chain shares, 2 a town */
nl('5·econ7.towns',{cite:'the repeated-game technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of shops faces a rival in each of '+nm+' towns in turn; a rival who stays out leaves the chain 5, a shared town gives each 2, and a fight leaves the chain 0; reasoning from the known last town, give what the chain gets in all',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r05econ7(Q(2*n),[['the threat to fight is believed, so every rival is taken to stay out',5*n],['the rival’s 2 is counted with the chain’s',4*n],['only the last town is settled from the end',2]]); },
  ln:(x,p,r)=>'every rival opens and the chain shares: '+qs(x)+' · 2 = '+r});
/* repeated-game: a rival who thinks the chain the stubborn kind with chance p finds opening worth 2(1 − p) + (−1)p = 2 − 3p */
nl('5·econ7.worth',{cite:'the repeated-game technique',mk:()=>({}),
  say:(p,x,nm)=>'a rival thinks there is a chance of '+nm+' that the chain is the stubborn kind that always fights; opening gives her 2 if the chain shares and −1 if it fights; give what opening is worth to her',
  f:x=>qpos(x)&&x.q<=12&&qlt(x,Q(2,3))?qsub(Q(2),qm(Q(3),x)):null,
  w:x=>W_r05econ7(qsub(Q(2),qm(Q(3),x)),[['the fight’s −1 is left out',qsub(Q(2),qm(Q(2),x))],['the share’s 2 is not weighed by its chance 1 − p',qsub(Q(2),x)],['the doubt is ignored and the share taken as sure',Q(2)],['the 2 and the −1 are simply added',Q(1)]]),
  ln:(x,p,r)=>'2(1 − '+qs(x)+') + (−1) · '+qs(x)+' = 2 − 3 · '+qs(x)+' = '+r});
sd('5·econ7.counts','5·econ7','crews, towns and chances',()=>pick([4,5,6,7,8,10,20,Q(1,3),Q(1,2),Q(1,4),Q(1,5),Q(1,6)]));
//@st
const V_r05econ7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05econ7=(a,b)=>qa(a,qn(b));
/* smallest-crew: coins in a chest to the coins the most senior of n keeps, paying one coin for each vote she needs beside her own */
T('5·econ7.chest','5·econ7','coins','coins','the smallest-crew technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<20||q.v.p>60000) return null; return {n:pk([5,6,7,9])}; },
  p=>'that is a chest shared by vote among a crew of '+p.n+'; an offer passes when at least half vote yes, the proposer’s own vote counted, and the most senior buys each vote she needs for one coin from those who would get nothing in the crew one smaller: find the coins she keeps',
  (p,x)=>sub_r05econ7(x,Q(Math.ceil(p.n/2)-1)),
  (p,x)=>{ const k=Math.ceil(p.n/2); return V_r05econ7(sub_r05econ7(x,Q(k-1)),[[sub_r05econ7(x,Q(p.n-1)),'every other member is bought'],[sub_r05econ7(x,Q(k)),'her own vote is not counted among the half'],[sub_r05econ7(x,Q(2*(k-1))),'each vote is taken to cost two coins'],[x,'she is taken to keep the whole chest']]); },{par:1});
/* strike-out: one traveller's claim to what the other is paid for claiming one dollar less, the lower claim plus 2 */
T('5·econ7.claim','5·econ7','dollars','dollars','the strike-out technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=100?{}:null,
  ()=>'that is what one traveller claims for a lost vase, the claims running from 2 to 100 dollars; the other claims one dollar less; both are paid the lower claim, the lower claimer 2 dollars more and the higher 2 less: find what the lower claimer is paid, in dollars',
  (p,x)=>qa(x,Q(1)),
  (p,x)=>V_r05econ7(qa(x,Q(1)),[[sub_r05econ7(x,Q(1)),'the 2 dollars more is forgotten'],[qa(x,Q(2)),'the 2 is added to the higher claim, not the lower'],[sub_r05econ7(x,Q(3)),'the lower claimer is given 2 less, not 2 more']]),{par:1});
//@src
S('5·econ7.s_chest','5·econ7','coins','a chest to share by vote',()=>{ const n=pk([20,50,100,200,500]), w=pk(WHO); return {v:Q(n),story:w+' counts a chest of play coins for a voting game at '+AT()+': '+n+' coins.'}; });
S('5·econ7.s_claim','5·econ7','dollars','a claim for a broken vase',()=>{ const n=pk([50,80,90,99,100]), w=pk(WHO); return {v:Q(n),story:w+' writes a claim at '+AT()+' for a vase an airline broke: '+n+' dollars.'}; });
