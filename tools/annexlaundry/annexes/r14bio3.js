/* 14·bio3 Which Behaviour Pays When Others Are Playing Too? (biology, rung 14). Techniques: swamping, look-alike, stable-mix, joiner,
   waiting, costly-signal, even, shared-mates, seed-only, rare-partner, second-mate, raffle, lab-game.
   No amount with a real unit on the page (payoffs, shares, cycles in years as counts), so number links only. Numbers only from the page:
   predator cycles 2, 3, 4, 6 against 12 and 17 years; 100 and 400 butterflies, savings 16 to 1; food 4, hurt 10, share 0.4; flock 10,
   heaps 20, 4 eaten first, 7 join; (n − 1)/(2n); more than twice the seed; k forms at 1/k each; four fifths, r = 4; 10 tokens, offer 1.
   No link: costly-signal (an honest band, not one amount); even (always a half); second-mate (a reading of two drawn curves). */
//@nl
const W_r14bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||q.q<1||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r14bio3=(a,b)=>b?G_r14bio3(b,a%b):a;
/* swamping: a predator of cycle p meets a cycle of c years every lcm(p, c) */
nl('14·bio3.meet',{cite:'the swamping technique',mk:()=>({p:pick([2,3,4,6])}),
  say:(p,x,nm)=>'prey come out together every '+nm+' years and a predator’s numbers peak every '+p.p+' years; give how often, in years, a predator peak meets an emergence',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=5&&n<=60?Q(n*p.p/G_r14bio3(n,p.p)):null; },
  w:(x,p)=>{ const n=wh(x), r=n*p.p/G_r14bio3(n,p.p); return W_r14bio3(Q(r),[['the two cycles are always multiplied',n*p.p],['the prey’s own cycle is taken',n],['the cycles are added',n+p.p],['the largest number dividing both is taken',G_r14bio3(n,p.p)>1?G_r14bio3(n,p.p):null],['one predator cycle short of the product is taken',n*p.p-p.p]]); },
  ln:(x,p,r)=>'the smallest number both '+qs(x)+' and '+p.p+' divide: '+r});
/* look-alike: each kind saves per head in proportion to the square of the other's number */
nl('14·bio3.mimic',{cite:'the look-alike technique',mk:()=>({}),
  say:(p,x,nm)=>'two foul-tasting kinds share one pattern, and the commoner kind is '+nm+' times as many as the rarer; give how many times the commoner’s saving per head the rarer kind saves',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=30?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r14bio3(Q(n*n),[['the saving is taken in proportion to the number, not its square',n],['the ratio is doubled, not squared',2*n],['the cube is taken',n*n*n],['the rarer is taken to save less',Q(1,n*n)]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* stable-mix: the stable share of fighters is V/C */
nl('14·bio3.mix',{cite:'the stable-mix technique',mk:()=>({C:pick([5,6,8,10,12])}),
  say:(p,x,nm)=>'food is worth '+nm+' and the loser of a fight pays '+p.C+'; give the stable share of fighters in a mix of fighters and yielders',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<p.C?Q(n,p.C):null; },
  w:(x,p)=>{ const n=wh(x); return W_r14bio3(Q(n,p.C),[['the share of yielders is given',Q(p.C-n,p.C)],['the prize is halved, as when two fighters each win half',Q(n,2*p.C)],['the prize is put over the prize and the cost together',Q(n,n+p.C)],['the cost is put over the prize',Q(p.C,n)]]); },
  ln:(x,p,r)=>'V/C = '+qs(x)+'/'+p.C+' = '+r});
/* joiner: stable joiners s = G(F − a)/F − 1 */
nl('14·bio3.join',{cite:'the joiner technique',mk:()=>pick([{a:4,F:20},{a:5,F:20},{a:2,F:10},{a:3,F:12},{a:6,F:24},{a:4,F:16}]),
  say:(p,x,nm)=>'in a flock of '+nm+', a finder eats '+p.a+' seeds of a heap of '+p.F+' before joiners arrive and the rest is shared among it and all joiners; give the stable number of joiners',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3||n>200) return null; const v=n*(p.F-p.a)/p.F-1; return Number.isInteger(v)&&v>=1?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), r=n*(p.F-p.a)/p.F-1; return W_r14bio3(Q(r),[['the one taken off is left on',r+1],['the finder’s share is counted, not one less it',n*p.a/p.F],['all but the finder join',n-1],['the one is taken off before the share',Number.isInteger((n-1)*(p.F-p.a)/p.F)?(n-1)*(p.F-p.a)/p.F:null]]); },
  ln:(x,p,r)=>qs(x)+' · (1 − '+p.a+'/'+p.F+') − 1 = '+r});
/* waiting: once the cost of waiting passes half the prize, quitting at once beats it: the time is V/(2c) */
nl('14·bio3.wait',{cite:'the waiting technique',mk:()=>({c:pick([Q(1),Q(2),Q(1,2),Q(4)])}),
  say:(p,x,nm)=>'in a contest won by outlasting, the prize is worth '+nm+' and display costs '+qs(p.c)+' a second; give the waiting time, in seconds, past which quitting at once beats waiting that long',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=400?qd(x,qm(Q(2),p.c)):null,
  w:(x,p)=>W_r14bio3(qd(x,qm(Q(2),p.c)),[['the whole prize is set against the cost, not half',qd(x,p.c)],['the cost is multiplied in instead of divided',qd(qm(x,p.c),Q(2))],['only half the prize is given',qd(x,Q(2))]]),
  ln:(x,p,r)=>'cT = V/2: T = '+qs(x)+' ÷ (2 · '+qs(p.c)+') = '+r});
/* even: with a share x of sons, each son has (1 − x)/x times the young of a daughter */
nl('14·bio3.sons',{cite:'the even technique',mk:()=>({}),
  say:(p,x,nm)=>'a share '+nm+' of the young in a population are sons, and every young has one father and one mother; give how many times as many young each son has as each daughter',
  f:x=>qpos(x)&&x.p<x.q&&x.q<=12?qd(qa(Q(1),qm(x,Q(-1))),x):null,
  w:x=>W_r14bio3(qd(qa(Q(1),qm(x,Q(-1))),x),[['the ratio is turned over',qd(x,qa(Q(1),qm(x,Q(-1))))],['the daughters’ share is given',qa(Q(1),qm(x,Q(-1)))],['one over the share of sons is taken',qd(Q(1),x)]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+') ÷ '+qs(x)+' = '+r});
/* shared-mates: with n mothers in a fig the stable share of sons is (n − 1)/(2n) */
nl('14·bio3.mates',{cite:'the shared-mates technique',mk:()=>({}),
  say:(p,x,nm)=>'sons compete only with brothers and the sons of the other mothers in one fig, and '+nm+' mothers lay in it; give the stable share of sons',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q(n-1,2*n):null; },
  w:x=>{ const n=wh(x); return W_r14bio3(Q(n-1,2*n),[['the 2 below is left out',Q(n-1,n)],['a half is taken, as in a large population',Q(1,2)],['the one mother is left out of the top',Q(1,2*n)],['the share of daughters is given',Q(n+1,2*n)],['one is added to the mothers',Q(n,2*(n+1))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ (2 · '+qs(x)+') = '+r});
/* seed-only: for a gene in the nucleus, a seed-only plant spreads when it bears more than twice the seed */
nl('14·bio3.seed',{cite:'the seed-only technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant with both parts bears '+nm+' seeds and fathers as many through its pollen; give the seeds a seed-only plant must bear before a gene in the nucleus that makes it spreads',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r14bio3(Q(2*n),[['the rule for a gene passed only through seeds is used',n],['the pollen route is counted as worth half a seed each',Q(3*n,2)],['the seeds are halved',Q(n,2)]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* rare-partner: k forms at 1/k each; each plant can mate with the share (k − 1)/k */
nl('14·bio3.forms',{cite:'the rare-partner technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant has '+nm+' flower forms, each fertilised only by the other forms, settled at equal shares; give the share of the stand that is a partner for any one plant',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Q(n-1,n):null; },
  w:x=>{ const n=wh(x); return W_r14bio3(Q(n-1,n),[['its own form’s share is given',Q(1,n)],['a half is taken',Q(1,2)],['every plant is counted a partner',1],['the other forms are counted, not their shares',n-1]]); },
  ln:(x,p,r)=>'1 − 1/'+qs(x)+' = '+r});
/* raffle: with equal amounts the rival wins r/(1 + r) */
nl('14·bio3.raffle',{cite:'the raffle technique',mk:()=>({}),
  say:(p,x,nm)=>'fatherhood is a raffle in which the second male’s tickets count '+nm+' times the first’s; with equal amounts of sperm, give the share of young the second male fathers',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=11?Q(n,n+1):null; },
  w:x=>{ const n=wh(x); return W_r14bio3(Q(n,n+1),[['the first male’s share is given',Q(1,n+1)],['the weighting is ignored, a half',Q(1,2)],['the share is taken as one less the weight’s inverse',n>1?Q(n-1,n):null],['the first male’s tickets are left out of the total',1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* lab-game: reasoning back from the last move, the giver offers 1 and keeps the rest */
nl('14·bio3.offer',{cite:'the lab-game technique',mk:()=>({}),
  say:(p,x,nm)=>'one player splits '+nm+' tokens with another, who may accept or refuse, both getting nothing if refused; reasoning back from the last move, give how many tokens the first player keeps',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=200?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r14bio3(Q(n-1),[['an even split is predicted',n%2?null:n/2],['the first player is taken to keep all',n],['the commonest real offer, four tenths, is taken as the prediction',(3*n)%5?null:3*n/5],['the receiver is taken to need two tokens',n-2]]); },
  ln:(x,p,r)=>'offer 1, keep '+qs(x)+' − 1 = '+r});
sd('14·bio3.counts','14·bio3','cycles, flocks, prizes and counts',()=>pick([pick([12,13,15,16,17,18,20]),pick([10,20,30,40]),pick([2,3,4,5,6]),pick([Q(1,3),Q(1,4),Q(2,5),Q(1,2),Q(3,5)])]));
