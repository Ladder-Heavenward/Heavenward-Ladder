/* 46·comp3 How Do Machines Agree and Talk Safely? (computing). Techniques: chart, side-by-side, apart-step, belief, agreement.
   No amount with a unit on the page: number links only, on the counts the page works with. Numbers only from the page: three
   machines of two steps each, 6!/(2!·2!·2!) = 90 orders, 3 · 3 · 3 = 27 states, one order 7 states, nk + 1 for n machines of k steps;
   the checks number the steps of one program times the promises of the other (one step and two promises each: 4 checks);
   nine equally likely cards, a part of a split and the chance of the event on it (1/3, 1/4, 1/2).
   No link: the chart technique finds races and stalls as missing paths and cycles in a picture, not as amounts; the belief
   technique moves between statements by four rules, true or not, with nothing to count. */
//@nl
const W_r46comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FA_r46comp3=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* apart-step: every interleaving of n machines of k steps each, (nk)!/(k!)ⁿ orders */
nl('46·comp3.orders',{cite:'the apart-step technique',mk:()=>({n:pick([2,2,3,4])}),
  say:(p,x,nm)=>p.n+' machines each take '+nm+' steps, each step in its own machine’s order; give how many orders of all the steps a checker that tries every interleaving tries',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1||k>6) return null; const v=FA_r46comp3(p.n*k)/Math.pow(FA_r46comp3(k),p.n); return v>=2&&v<=999?Q(v):null; },
  w:(x,p)=>{ const k=wh(x), n=p.n; return W_r46comp3(Q(FA_r46comp3(n*k)/Math.pow(FA_r46comp3(k),n)),[['the states are counted, not the orders',Math.pow(k+1,n)],['every step is taken as free to come anywhere, so nothing is divided',n*k<=6?FA_r46comp3(n*k):null],['only the orders of the machines are counted',FA_r46comp3(n)],['the steps are counted, not their orders',n*k]]); },
  ln:(x,p,r)=>'('+p.n+' · '+qs(x)+')! ÷ ('+qs(x)+'!)^'+p.n+' = '+r});
/* apart-step: the full search meets (k + 1)ⁿ states */
nl('46·comp3.states',{cite:'the apart-step technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>p.n+' machines each take '+nm+' steps, each step touching only its own machine’s cell; give how many states a checker that tries every order meets',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1) return null; const v=Math.pow(k+1,p.n); return v<=999?Q(v):null; },
  w:(x,p)=>{ const k=wh(x), n=p.n; return W_r46comp3(Q(Math.pow(k+1,n)),[['the starting step 0 is left out of each machine',Math.pow(k,n)],['the states of one order, nk + 1, are given',n*k+1],['the machines’ states are added, not multiplied',n*(k+1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1)^'+p.n+' = '+r});
/* apart-step: with every step apart, one order meets nk + 1 states */
nl('46·comp3.reduced',{cite:'the apart-step technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a design has '+nm+' machines, each taking '+p.k+' steps, all of them apart; give how many states the smaller search, trying one order, meets',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k+1<=999?Q(n*p.k+1):null; },
  w:(x,p)=>{ const n=wh(x), k=p.k; return W_r46comp3(Q(n*k+1),[['the starting state is left out',n*k],['the full count (k + 1)ⁿ is given',n<=12?Math.pow(k+1,n):null],['each machine is given its own starting state',n*(k+1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.k+' + 1 = '+r});
/* side-by-side: every step of each, checked against every promise of the other */
nl('46·comp3.checks',{cite:'the side-by-side technique',mk:()=>({t:pick([1,2,3,4])}),
  say:(p,x,nm)=>'one program has '+nm+' steps and another, beside it, '+(p.t===1?'one step':p.t+' steps')+', each with a promise before and after every step; give how many checks the side-by-side technique makes that neither breaks the other’s promises',
  f:(x,p)=>{ const s=wh(x), t=p.t; return s&&s>=1&&s<=40?Q(s*(t+1)+t*(s+1)):null; },
  w:(x,p)=>{ const s=wh(x), t=p.t, C=(a,b)=>{ let v=1; for(let i=1;i<=b;i++) v=v*(a-b+i)/i; return v; }; return W_r46comp3(Q(s*(t+1)+t*(s+1)),[['the steps are multiplied by the steps, not the promises',s*t],['only one program’s steps are checked against the other',s*(t+1)],['the interleavings are counted instead',C(s+t,t)],['each program is given as many promises as steps',2*s*t]]); },
  ln:(x,p,r)=>qs(x)+' · '+(p.t+1)+' + '+p.t+' · ('+qs(x)+' + 1) = '+r});
/* agreement: the chance of an event given a part of a split, its states in the event over its states */
nl('46·comp3.chance',{cite:'the agreement technique',mk:()=>({e:pick([1,2,3])}),
  say:(p,x,nm)=>'a part of a split holds '+nm+' equally likely states, '+(p.e===1?'one':p.e)+' of them in the event; give the chance of the event given that part',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.e&&n<=12?Q(p.e,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46comp3(Q(p.e,n),[['the fraction is turned over',Q(n,p.e)],['the states in the event are set against those outside it',Q(p.e,n-p.e)],['one state is taken as the whole event',Q(1,n)]]); },
  ln:(x,p,r)=>p.e+' of '+qs(x)+': '+r});
sd('46·comp3.counts','46·comp3','counts of machines, steps and states',()=>pick([1,2,3,4,5,6,8,9,12]));
