/* 46·crypt2 How Does a Shared Ledger Stay Cheap and Honest? (cryptography). Techniques: ceiling, channel, fixed-name, ticket, median,
   cluster. Numbers only from the page: blocks of a million bytes every ten minutes, payments of 250 bytes (4000 a block); 2 × 10⁹ watts,
   1.2 × 10¹² joules a block, 3 × 10⁸ joules (about 83 kWh) a payment; ten coins locked, 0.2 a coffee; n = 3233, e = 17, signature 1027
   and 1027 + 3233; signature bytes counted at a quarter; a prize of 100 cents with chance 1 in 100; seven reporters, a hundred coins
   each, 4 of 7 to set the median (400 coins). Block intervals other than ten minutes, payments a block, small clocks and prizes in the
   links and stations are made-up cases.
   No link: the cluster technique joins addresses in a graph, its pieces are read off the graph, not one amount in and one out. */
//@nl
const W_r46crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r46crypt2=v=>!!v&&v.p>0&&v.q<=12&&v.p<=999;
/* ceiling: a block of x thousand bytes holds 1000x/s payments of s bytes */
nl('46·crypt2.perblock',{cite:'the ceiling technique',mk:()=>({s:pick([250,200,500,400])}),
  say:(p,x,nm)=>'a chain’s blocks may hold '+nm+' thousand bytes, and a plain payment takes '+p.s+' bytes; give how many payments a block can hold',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qd(qm(x,Q(1000)),Q(p.s)); return v.q===1&&G_r46crypt2(v)?v:null; },
  w:(x,p)=>{ const r=qd(qm(x,Q(1000)),Q(p.s)); return W_r46crypt2(r,[['the payment size is taken in bits, eight to a byte',qd(r,Q(8))],['one payment is taken for each thousand bytes',x],['the thousand is left off',qd(x,Q(p.s))],['each payment is taken as half its size',qm(r,Q(2))]]); },
  ln:(x,p,r)=>qs(x)+' · 1000 ÷ '+p.s+' = '+r});
/* ceiling: x payments a block, one block every ten minutes, is x/10 a minute */
nl('46·crypt2.rate',{cite:'the ceiling technique',mk:()=>({m:pick([10,10,5,2])}),
  say:(p,x,nm)=>'a chain’s block holds at most '+nm+' payments and a block is found about once every '+p.m+' minutes, however much work is done; give the ceiling in payments a minute',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.m) return null; const v=Q(n,p.m); return G_r46crypt2(v)?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r46crypt2(Q(n,p.m),[['the payments are multiplied by the interval',n*p.m],['the payments a block are given as the rate',n],['an hour is taken as the interval',Q(n,60)],['the interval is counted in seconds',Q(n,60*p.m)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+r});
/* channel: after x coffees at a fifth of a coin from ten coins locked, the payer's part of the latest split */
nl('46·crypt2.split',{cite:'the channel technique',mk:()=>({}),
  say:(p,x,nm)=>'a buyer locks ten coins in a channel with a café and pays a fifth of a coin for each coffee by signing a new split; the coffees bought so far number '+nm+': give the buyer’s part of the latest split, in coins',
  f:x=>{ const n=wh(x); return n&&n<50?qsub(Q(10),Q(n,5)):null; },
  w:x=>{ const n=wh(x); return W_r46crypt2(qsub(Q(10),Q(n,5)),[['the café’s part is given',Q(n,5)],['the ten coins are taken to stay whole until the channel closes',10],['each coffee is taken as a whole coin',10-n],['the first split, before any coffee, is posted',Q(49,5)]]); },
  ln:(x,p,r)=>'10 − '+qs(x)+' · 1/5 = '+r});
/* fixed-name: a check that raises the written number to e on the clock of n passes for s and for s + n */
nl('46·crypt2.form',{cite:'the fixed-name technique',mk:()=>({n:pick([143,187,221,247,299,323,391,437])}),
  say:(p,x,nm)=>'a signature checked by raising the written number to a power on a clock of '+p.n+' is written as '+nm+'; give a second written form, above '+p.n+', that passes the same check',
  f:(x,p)=>{ const s=wh(x); return s&&s<p.n&&s+p.n<=999?Q(s+p.n):null; },
  w:(x,p)=>{ const s=wh(x); return W_r46crypt2(Q(s+p.n),[['the negative on the clock is taken',p.n-s],['the signature is taken to have only one form',s],['the size of the clock is given',p.n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.n+' = '+r});
/* fixed-name: signature bytes counted at a quarter */
nl('46·crypt2.weigh',{cite:'the fixed-name technique',mk:()=>({b:pick([100,120,150,200,250])}),
  say:(p,x,nm)=>'a payment has '+p.b+' bytes outside its signatures and '+nm+' bytes of signatures, kept apart from the name and counted at a quarter; give the bytes it is counted as taking in a block',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4) return null; const v=qa(Q(p.b),Q(n,4)); return G_r46crypt2(v)?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r46crypt2(qa(Q(p.b),Q(n,4)),[['the signatures are counted whole',p.b+n],['the bytes outside the signatures are left out',Q(n,4)],['everything is counted at a quarter',Q(p.b+n,4)]]); },
  ln:(x,p,r)=>p.b+' + '+qs(x)+'/4 = '+r});
/* ticket: n tickets winning with chance 1 in k put about n/k payments on the chain */
nl('46·crypt2.posted',{cite:'the ticket technique',mk:()=>({k:pick([2,4,5,10,20,50,100])}),
  say:(p,x,nm)=>'a reader signs '+nm+' lottery tickets for articles, each winning with chance 1 in '+p.k+'; give about how many payments reach the chain',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.k===0&&n/p.k>=2?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46crypt2(Q(n/p.k),[['every ticket is posted',n],['the odds are taken as the count',p.k],['a single winner is expected',1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* median: more than half the reporters must lie to set it */
nl('46·crypt2.needed',{cite:'the median technique',mk:()=>({}),
  say:(p,x,nm)=>'a ledger takes the median of the readings of '+nm+' reporters; give the fewest lying reporters that can put it anywhere they like',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(Math.floor(n/2)+1):null; },
  w:x=>{ const n=wh(x); return W_r46crypt2(Q(Math.floor(n/2)+1),[['half is taken, not more than half',Math.floor(n/2)],['one liar is taken to drag it, as it drags a mean',1],['every reporter is taken to be needed',n]]); },
  ln:(x,p,r)=>'more than half of '+qs(x)+': '+r});
sd('46·crypt2.counts','46·crypt2','reporters, tickets, payments and bytes',()=>pick([pick([3,5,7,9,11]),pick([100,200,500,1000]),pick([40,80,120,160,200])]));
//@st
const OK_r46crypt2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; if(e===null) return nice(v)&&v.p/v.q<=60000&&(v.q===1||v.q===2||v.q===4||v.q===5||v.q===10); for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V_r46crypt2=(r,c,e,lo,hi)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46crypt2(v,e,lo,hi)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ceiling: the network's power to the energy of one block, power times the interval, in kilowatt-hours */
T('46·crypt2.energy','46·crypt2','watts','kilowatt-hours','the ceiling technique',
  q=>{ const m=pk([10,10,5,15,20,30,60].filter(m=>{ const v=qd(qm(q.v,Q(m)),Q(60000)); return OK_r46crypt2(v,3,0,9)&&V_r46crypt2(v,[[qd(qm(q.v,Q(m)),Q(1000)),''],[qd(qm(q.v,Q(60*m)),Q(1000)),''],[qd(q.v,Q(60000)),'']],3,0,9).length===3; })); return m?{m}:null; },
  p=>'that is the power drawn by all the work on a chain whose blocks come about every '+p.m+' minutes, a watt being a joule each second; the energy of one block is that power times the interval, and a kilowatt-hour is a thousand watts for an hour: find the energy of a block in kilowatt-hours',
  (p,x)=>qd(qm(x,Q(p.m)),Q(60000)),
  (p,x)=>V_r46crypt2(qd(qm(x,Q(p.m)),Q(60000)),[[qd(qm(x,Q(p.m)),Q(1000)),'the minutes are taken as hours'],[qd(qm(x,Q(60*p.m)),Q(1000)),'watt-seconds are taken as watt-hours'],[qd(x,Q(60000)),'one minute is taken as the interval']],3,0,9));
/* ceiling: a block's energy to the energy charged to each payment, over the payments a block holds */
T('46·crypt2.perpay','46·crypt2','kilowatt-hours','kilowatt-hours','the ceiling technique',
  q=>{ const k=pk([1000,2000,2500,4000,5000].filter(k=>{ const v=qd(q.v,Q(k)); return OK_r46crypt2(v,3,0,9)&&V_r46crypt2(v,[[qm(q.v,Q(k)),''],[qd(q.v,Q(k*10)),''],[qm(q.v,Q(1000,k)),'']],3,0,9).length===3; })); return k?{k}:null; },
  p=>'that is the energy spent on the work of one block, and a full block holds '+p.k.toLocaleString('en-US')+' payments; the energy charged to each payment is the block’s energy over the payments it holds: find it in kilowatt-hours',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r46crypt2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the energy is multiplied by the payments'],[qd(x,Q(p.k*10)),'the ten minutes of the interval are divided out again'],[qm(x,Q(1000,p.k)),'the payments are counted in thousands']],3,0,9));
/* ticket: a prize in dollars to the average a ticket pays, in cents, prize times chance */
T('46·crypt2.ticket','46·crypt2','dollars','cents','the ticket technique',
  q=>{ const n=pk([10,20,50,100,200,1000].filter(n=>{ const v=qd(qm(q.v,Q(100)),Q(n)); return OK_r46crypt2(v,null)&&V_r46crypt2(v,[[qd(q.v,Q(n)),''],[qm(q.v,Q(100)),''],[qd(q.v,Q(n*100)),'']],null).length===3; })); return n?{n}:null; },
  p=>'that is the prize on a signed lottery ticket that wins with chance 1 in '+p.n+', given in place of a payment too small for the chain; the average paid is the prize times the chance: find the average each ticket pays, in cents',
  (p,x)=>qd(qm(x,Q(100)),Q(p.n)),
  (p,x)=>V_r46crypt2(qd(qm(x,Q(100)),Q(p.n)),[[qd(x,Q(p.n)),'the dollars are taken as cents'],[qm(x,Q(100)),'the chance is left out'],[qd(x,Q(p.n*100)),'the hundred cents to a dollar are divided, not multiplied']],null));
/* median: one reporter's stake to the coins a group able to set the median must put at risk */
T('46·crypt2.stake','46·crypt2','coins','coins','the median technique',
  q=>{ const n=pk([3,5,7,9,11].filter(n=>{ const v=qm(q.v,Q(Math.floor(n/2)+1)); return OK_r46crypt2(v,null)&&V_r46crypt2(v,[[qm(q.v,Q(n)),''],[qm(q.v,Q(Math.floor(n/2))),''],[q.v,'']],null).length===3; })); return n?{n}:null; },
  p=>'that is the stake each of '+p.n+' reporters locks, lost for a reading far from the median of their readings; to put the median where they like, more than half must lie: find the coins such a group puts at risk',
  (p,x)=>qm(x,Q(Math.floor(p.n/2)+1)),
  (p,x)=>V_r46crypt2(qm(x,Q(Math.floor(p.n/2)+1)),[[qm(x,Q(p.n)),'every reporter is taken to be needed'],[qm(x,Q(Math.floor(p.n/2))),'half is taken, not more than half'],[x,'one liar is taken to be enough, as with a mean']],null));
//@src
S('46·crypt2.s_prize','46·crypt2','dollars','a ticket’s prize',()=>{ const n=pk([1,2,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the terms of a news site that sells articles for lottery tickets at '+AT()+': a winning ticket pays '+n+(n===1?' dollar.':' dollars.')}; });
S('46·crypt2.s_stake','46·crypt2','coins','a reporter’s stake',()=>{ const n=pk([50,100,100,200,250]), w=pk(WHO); return {v:Q(n),story:w+' signs up as a reporter of rainfall for a crop-cover agreement at '+AT()+': each reporter locks a stake of '+n+' coins.'}; });
