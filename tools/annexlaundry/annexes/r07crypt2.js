/* 7·crypt2 Where Is the Weakest Way In? (cryptography, rung 7). Techniques: weakest-way, roll-up, two-key, every-sending, ticket.
   Numbers only from the page: prices in minutes of work (lock 20, window 10, key 2; bars 8 + latch 3; hinges 4 + 9; digging 30;
   a lock of an hour); a story chance of 1 in 100 for one holder, 1 in 10,000 for two who decide apart.
   No link: the ticket technique narrows what a service may do and for how long; it has no amount to work on. */
//@nl
const W3_r07crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* weakest-way: mending the cheapest way so it is dearer than the rest leaves the next cheapest as the price */
nl('7·crypt2.mend',{cite:'the weakest-way technique',mk:()=>({d:pick([2,3,4,5,8,10])}),
  say:(p,x,nm)=>'the cheapest way in to a goal costs '+nm+' minutes of work, and the next cheapest costs '+p.d+' minutes more; the defender mends the cheapest way so it is dearer than every other: give the goal’s new price in minutes',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p+p.d<=999?qa(x,Q(p.d)):null,
  w:(x,p)=>W3_r07crypt2(qa(x,Q(p.d)),[['the price is taken not to change, as if mending any way left the least where it was',x],['only the gap to the next way is given',Q(p.d)],['the mended way and the next one are added, as for an all-of step',qa(qm(x,Q(2)),Q(p.d))],['the gap is counted twice, once for each way',qa(x,Q(2*p.d))]]),
  ln:(x,p,r)=>'the least of the rest = '+qs(x)+' + '+p.d+' = '+r});
/* roll-up: an all-of step costs the sum of the steps under it */
nl('7·crypt2.allof',{cite:'the roll-up technique',mk:()=>({a:pick([3,4,5,8,9,12])}),
  say:(p,x,nm)=>'an all-of step in a way-in tree has two steps under it, priced '+nm+' and '+p.a+' minutes of work; give the price of the all-of step in minutes',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p+p.a<=999?qa(x,Q(p.a)):null,
  w:(x,p)=>W3_r07crypt2(qa(x,Q(p.a)),[['the least of the two is taken, as for an any-of step',x.p<p.a?x:Q(p.a)],['the larger of the two is taken, as if the dearer step covered both',x.p<p.a?Q(p.a):x],['the two prices are multiplied, as chances would be',qm(x,Q(p.a))],['the other step is counted twice',qa(x,Q(2*p.a))]]),
  ln:(x,p,r)=>'all of: '+qs(x)+' + '+p.a+' = '+r});
/* two-key: two holders who decide apart, each going wrong once in n years: once in n · n */
nl('7·crypt2.twokey',{cite:'the two-key technique',mk:()=>({}),
  say:(p,x,nm)=>'one key holder goes wrong once in '+nm+' years, and a second holder, deciding apart, goes wrong as often; with both keys needed, give the n in “once in n years” for the two going wrong together',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n*n<=999?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r07crypt2(Q(n*n),[['the two chances are added, so the years are halved',n%2===0?Q(n/2):null],['the second key is taken to add nothing',x],['the years are doubled, not multiplied',Q(2*n)],['the two are taken to decide together, so one more year is all',Q(n+1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
/* every-sending: each request that carries the secret is one more way in under the any-of step */
nl('7·crypt2.sends',{cite:'the every-sending technique',mk:()=>({k:pick([2,3,4,5,6,10])}),
  say:(p,x,nm)=>'the goal “learn the password” has '+nm+' ways in under its any-of step, and the browser now sends the password on '+p.k+' more requests, each one more way; give the ways in now',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=900?Q(n+p.k):null; },
  w:(x,p)=>W3_r07crypt2(Q(x.p+p.k),[['the requests are taken to add no way, as if sending were safe',x],['only the requests are counted',Q(p.k)],['each request is taken to multiply the ways',qm(x,Q(p.k))],['each request is counted twice, going and coming back',Q(x.p+2*p.k)]]),
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
sd('7·crypt2.prices','7·crypt2','prices in minutes, counts of ways and years',()=>pick([2,3,4,8,10,11,13,20,30,pick([5,10,20,25,30])]));
//@st
/* roll-up: minutes of work for one step to the all-of step above it, adding the other step under it */
T('7·crypt2.roll','7·crypt2','minutes','minutes','the roll-up technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>600) return null; const a=pk([3,4,8,9,10]); return {a}; },
  p=>'that is the price, in minutes of work, of one step under an all-of step of a way-in tree; the only other step under it is priced at '+p.a+' minutes, and an all-of step needs every step under it: find the all-of step’s price in minutes',
  (p,x)=>qa(x,Q(p.a)),
  (p,x)=>{ const r=qa(x,Q(p.a)), o=[[qf(x)<p.a?x:Q(p.a),'the least of the two is taken, as for an any-of step'],[qm(x,Q(p.a)),'the two prices are multiplied, as chances would be'],[Q(p.a),'the step in hand is dropped and only the other is priced'],[qm(x,Q(2)),'the step in hand is counted twice']]; const out=[]; o.forEach(([v,why])=>{ if(!qe(v,r)&&!out.some(z=>qe(z[0],v))) out.push([v,why]); }); return out.slice(0,3); },{par:1});
//@src
S('7·crypt2.s_shed','7·crypt2','minutes','the cheapest step of a way in',()=>{ const n=pk([2,3,4,5,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' times the cheapest step of one way into a locked store at '+AT()+': '+n+' minutes of work.'}; });
