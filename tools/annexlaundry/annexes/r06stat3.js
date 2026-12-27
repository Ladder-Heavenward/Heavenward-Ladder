/* 6·stat3 How Do You Pick at Random When Nobody Trusts Anybody? (sampling and surveys). Techniques: throw-again, straws, finger,
   fair-order, swap-after, pick-table, step-pick, shuffle, running-sample. No amount with a unit on the page, so no stations and no
   sources: number links only, on the counts the page works with. Numbers only from the page: three tosses give 0 to 7, keep 1 to 6,
   8 over 6 rounds, four tosses; four straws, each 1/4; fingers 0 to 5 round 3 players; three six-sided dice, 216 rolls, 6 orders,
   36 each; pick tables over 12 versions for 1 to 4 adults; 1,000 members, sample 50, every 20th; 3 × 3 × 3 = 27 against 3 × 2 = 6;
   the n-th caller kept with chance k over n. Other sizes in the links are made-up cases.
   No link: the swap-after rule decides who takes a move, which no count settles. */
//@nl
const W3_r06stat3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isFinite(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06stat3=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
const FAC_r06stat3=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* throw-again: k tosses of a fair coin give 2ᵏ outcomes; keep n of them, toss again on the rest; average tosses k · 2ᵏ ÷ n */
nl('6·stat3.toss',{cite:'the throw-again technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin is to pick evenly among '+nm+' results: toss it the fewest times whose outcomes, read as a number in twos, cover them all, keep that many outcomes and toss again on any other; give the average number of tosses',
  f:x=>{ const n=wh(x); if(!(n>=3&&n<=12)||(n&(n-1))===0) return null; let k=0; while(Math.pow(2,k)<n) k++; return OK_r06stat3(Q(k*Math.pow(2,k),n)); },
  w:x=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<n) k++; const M=Math.pow(2,k); return W3_r06stat3(Q(k*M,n),[['the tosses thrown away are forgotten, as if every round were kept',k],['the rounds are counted, not the tosses in them',Q(M,n)],['the chance a round is kept is turned upside down',Q(k*n,M)],['one toss too many is taken for each round',Q((k+1)*M,n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<n) k++; const M=Math.pow(2,k); return k+' tosses give '+M+' outcomes, '+n+' kept: '+k+' × '+M+' ÷ '+n+' = '+r; }});
/* straws: n straws, one short, drawn unseen one by one: every drawer's chance is 1/n whatever the place */
nl('6·stat3.straw',{cite:'the straws technique',mk:()=>({}),
  say:(p,x,nm)=>'a fist holds '+nm+' straws with the ends level, one of them short, and everyone draws one in turn without seeing the draws before; give the chance that the last to draw gets the short straw',
  f:x=>{ const n=wh(x); return n>=3&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W3_r06stat3(Q(1,n),[['the last drawer is taken to be sure of it',1],['only the drawers before are counted, as if the last were left out',n>2?Q(1,n-1):null],['the chance is taken as one half, short or not',Q(1,2)],['the chance that someone else gets it is given',Q(n-1,n)]]); },
  ln:(x,p,r)=>'every drawer, first or last: 1 ÷ '+qs(x)+' = '+r});
/* finger: the total counted round a circle of n players from the first: the place it stops on */
nl('6·stat3.finger',{cite:'the finger technique',mk:()=>({n:pick([3,4,5])}),
  say:(p,x,nm)=>'in a circle of '+p.n+' players all show fingers together, and their fingers add to '+nm+'; the total is counted round the circle from the first player, who is 1, and whoever the count stops on is picked: give that player’s place in the circle',
  f:(x,p)=>{ const t=wh(x); return t>=1&&t<=60?Q((t-1)%p.n+1):null; },
  w:(x,p)=>{ const t=wh(x), r=(t-1)%p.n+1; return W3_r06stat3(Q(r),[['the count is started at the first player as 0',t%p.n+1],['the remainder is taken, and a remainder of 0 is read as nobody, so the first is picked',t%p.n||1],['the total is divided by the players and the whole part is read',Math.floor(t/p.n)],['the count is made the other way round the circle',(p.n-r+1)%p.n+1]]); },
  ln:(x,p,r)=>qs(x)+' round '+p.n+': remainder of '+qs(x)+' − 1 by '+p.n+', plus 1 = '+r});
/* fair-order: dice of s sides for n players fall in sⁿ ways; each of the n × … × 1 orders must come up in sⁿ ÷ n! of them */
nl('6·stat3.order',{cite:'the fair-order technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'a turn order for '+p.n+' players is settled by each rolling their own die of '+nm+' sides, no number on two faces; give how many of the equally likely rolls each order must come up in for the dice to be fair',
  f:(x,p)=>{ const s=wh(x); if(!(s>=2&&s<=24)) return null; const R=Math.pow(s,p.n), F=FAC_r06stat3(p.n); return R%F===0?OK_r06stat3(Q(R/F)):null; },
  w:(x,p)=>{ const s=wh(x), R=Math.pow(s,p.n), F=FAC_r06stat3(p.n); return W3_r06stat3(Q(R/F),[['the rolls are shared among the players, not among the orders',R%p.n===0?R/p.n:null],['every roll is counted, not shared out',R],['the sides are added, not multiplied',(s*p.n)%F===0?s*p.n/F:null],['the sides of one die are shared among the orders',s%F===0?s/F:null]]); },
  ln:(x,p,r)=>qs(x)+(p.n===2?'²':'³')+' rolls ÷ '+FAC_r06stat3(p.n)+' orders = '+r});
/* pick-table: over V versions of the form, each place in a household of a adults is named on V ÷ a of them */
nl('6·stat3.table',{cite:'the pick-table technique',mk:()=>({V:pick([12,60])}),
  say:(p,x,nm)=>'a survey prints '+p.V+' versions of its pick table and hands them out at random; a home has '+nm+' adults on its list: give on how many versions each place on that list is the one to interview',
  f:(x,p)=>{ const a=wh(x); return a>=2&&a<=6&&p.V%a===0?Q(p.V/a):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r06stat3(Q(p.V/a),[['the adults are taken as the versions',a],['every version is taken to name every place',p.V],['the adults are taken away from the versions, not shared into them',p.V-a],['the versions are shared among one more place than the list holds',p.V%(a+1)===0?p.V/(a+1):null]]); },
  ln:(x,p,r)=>p.V+' versions ÷ '+qs(x)+' places = '+r});
/* pick-table: the fewest versions so that every size of household from 1 to n splits evenly: the least common multiple */
nl('6·stat3.versions',{cite:'the pick-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a survey’s homes hold from 1 up to '+nm+' adults; give the fewest versions of the pick table that let every size of household split evenly over its places',
  f:x=>{ const n=wh(x); if(!(n>=2&&n<=7)) return null; const g=(a,b)=>b?g(b,a%b):a; let l=1; for(let i=2;i<=n;i++) l=l*i/g(l,i); return Q(l); },
  w:x=>{ const n=wh(x), g=(a,b)=>b?g(b,a%b):a; let l=1; for(let i=2;i<=n;i++) l=l*i/g(l,i); return W3_r06stat3(Q(l),[['the sizes are multiplied, not their least common multiple taken',FAC_r06stat3(n)],['the sizes are added',n*(n+1)/2],['only the largest size is used',n],['the largest size is squared',n*n]]); },
  ln:(x,p,r)=>'least common multiple of 1 to '+qs(x)+' = '+r});
/* step-pick: a list of L, a sample of s: the step k = L ÷ s, so each member is in with chance 1 in k */
nl('6·stat3.step',{cite:'the step-pick technique',mk:()=>({s:pick([2,4,5,10,20,50])}),
  say:(p,x,nm)=>'a list holds '+nm+' names and a sample of '+p.s+' is taken by a random start and then every so many names; give the step, the names from one picked to the next',
  f:(x,p)=>{ const L=wh(x); return L>p.s&&L%p.s===0&&L/p.s<=999?Q(L/p.s):null; },
  w:(x,p)=>{ const L=wh(x); return W3_r06stat3(Q(L/p.s),[['the sample is taken off the list, not shared into it',L-p.s],['the sample’s size is used as the step',p.s],['the step is taken one short, as if the start counted as a step',L/p.s-1],['the list is shared among one more than the sample',L%(p.s+1)===0?L/(p.s+1):null]]); },
  ln:(x,p,r)=>'step = '+qs(x)+' ÷ '+p.s+' = '+r});
/* shuffle: n things filled into places one at a time from those not yet placed: n × (n − 1) × … × 1 runs */
nl('6·stat3.shuffle',{cite:'the shuffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a pack of '+nm+' cards is shuffled by filling the places from the last back, each time choosing evenly among the cards not yet placed; give how many equally likely runs the method has',
  f:x=>{ const n=wh(x); return n>=3&&n<=6?Q(FAC_r06stat3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r06stat3(Q(FAC_r06stat3(n)),[['every card is swapped with any place, '+n+' choices each time',Math.pow(n,n)],['the choices are added, not multiplied',n*(n+1)/2],['the last place, with one card left, is counted as a choice of none and the run stops a step early',FAC_r06stat3(n)/2],['only the first choice is counted',n]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=n;i>=1;i--) a.push(i); return a.join(' × ')+' = '+r; }});
/* running-sample: keeping k, the n-th arrival is taken with chance k over n */
nl('6·stat3.keep',{cite:'the running-sample technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a fair sample of '+p.k+' is kept from arrivals whose number nobody knows, and the arrival just come in is number '+nm+'; give the chance it is taken',
  f:(x,p)=>{ const n=wh(x); if(!(n>p.k&&n<=36)) return null; const r=OK_r06stat3(Q(p.k,n)); return r&&W3_r06stat3(r,[['',Q(1,n)],['',Q(p.k,n-1)],['',Q(n-p.k,n)],['',p.k>1?Q(1,p.k):null]]).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06stat3(Q(p.k,n),[['the number kept is forgotten',Q(1,n)],['the arrivals before it are counted, not including it',Q(p.k,n-1)],['the chance it is turned away is given',Q(n-p.k,n)],['the kept number is shared among the kept',p.k>1?Q(1,p.k):null]]); },
  ln:(x,p,r)=>'kept ÷ arrivals = '+p.k+' ÷ '+qs(x)+' = '+r});
sd('6·stat3.counts','6·stat3','counts of players, straws, sides, adults and names',()=>pick([pick([3,4,5,6]),pick([2,3,4,6]),pick([5,6,7,10,12]),pick([20,40,100,200,1000]),pick([7,8,11,13,15,17])]));
