/* 46·comp2 What Do Switches, Hubs and Routers Do? (computing). Techniques: learning-switch, flight-and-queue; the hub, the tree of
   switches and the router's shortest path are told plainly. The live web already holds 46·comp2.flood and 46·comp2.unlearnt (the
   learning switch), so this file adds the hub, the tree, and the flight-and-queue technique, the one with real units.
   Numbers only from the page: a hub copies every signal to every other port; a tree has exactly one path between any two points
   (42b), so one link fewer than switches; speed times round-trip time in flight (10⁹ bits a second × 0.08 s = 10 MB); average wait
   t₀/(1 − ρ), ρ = 1/2 gives 2t₀, 9/10 gives 10t₀. Link speeds and busy shares in the stations are made-up cases.
   No link: the router's choice of the next hop is the shortest-path method of 42m, a path, not an amount. */
//@nl
const W_r46comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hub: every message is copied out of every other port */
nl('46·comp2.hub',{cite:'the hub technique',mk:()=>({}),
  say:(p,x,nm)=>'a hub has '+nm+' ports, one machine on each, and each machine sends one message in turn; give the copies the hub puts out in all, since it repeats every signal out of every other port',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=32?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r46comp2(Q(n*(n-1)),[['each message is taken to go out of one port, as through a switch that has learnt',n],['each message is sent back out of its own port too',n*n],['the copies of one message are given',n-1]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) = '+r});
/* learning-switch: switches in a loop agree on a tree, which keeps one link fewer than switches */
nl('46·comp2.tree',{cite:'the learning-switch technique',mk:()=>({k:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>p.k+' switches are joined by '+nm+' links, every switch reachable from every other; give how many links they switch off when they agree on a tree',
  f:(x,p)=>{ const L=wh(x), k=p.k; return L&&L>=k&&L<=k*(k-1)/2?Q(L-k+1):null; },
  w:(x,p)=>{ const L=wh(x), k=p.k; return W_r46comp2(Q(L-k+1),[['the tree is taken to keep as many links as switches',L-k],['the links kept are given',k-1],['one link is taken off for each loop drawn, as if a loop were all there is',1]]); },
  ln:(x,p,r)=>'a tree on '+p.k+' switches keeps '+(p.k-1)+' links: '+qs(x)+' − '+(p.k-1)+' = '+r});
sd('46·comp2.counts','46·comp2','counts of ports, switches and links',()=>pick([3,4,5,6,8,10,12]));
//@st
const OK_r46comp2=(v,raw)=>{ if(!v||!(v.p>0)||!nice(v)) return false; let f=qf(v); if(!isFinite(f)) return false; if(raw) return f<=99999&&Math.abs(f*10-Math.round(f*10))<1e-9; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-9; };
const V_r46comp2=(r,c,raw)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46comp2(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flight-and-queue: a switch's own time to send one message to the average wait there, t₀/(1 − ρ) */
T('46·comp2.queue','46·comp2','milliseconds','milliseconds','the flight-and-queue technique',
  q=>{ const c=pk([[1,2,2],[3,4,4],[4,5,5],[9,10,10]].filter(([a,b,k])=>{ const v=qm(q.v,Q(k)); return OK_r46comp2(v)&&qf(v)<=999&&V_r46comp2(v,[[qm(q.v,Q(a,b)),''],[qd(q.v,Q(a,b)),''],[qm(q.v,Q(a+b,b)),''],[q.v,'']]).length===3; })); return c?{a:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the time a switch takes to send one message on; messages arrive at random and it is busy '+p.a+'/'+p.b+' of the time, and the average wait goes as that time over one less the busy share: find the average wait in milliseconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r46comp2(qm(x,Q(p.k)),[[qm(x,Q(p.a,p.b)),'the time is multiplied by the busy share'],[qd(x,Q(p.a,p.b)),'the time is divided by the busy share, not by one less it'],[qm(x,Q(p.a+p.b,p.b)),'the time is multiplied by one more the busy share'],[x,'the busy share is taken to add no wait']]));
/* flight-and-queue: a round-trip time to the data that must be in flight, speed times round trip */
T('46·comp2.flight','46·comp2','milliseconds','kilobits','the flight-and-queue technique',
  q=>{ const s=pk([1,2,5,10,20,50,100].filter(s=>{ const v=qm(q.v,Q(s)); return OK_r46comp2(v,1)&&qf(v)<=999; })); return s?{s}:null; },
  p=>'that is the round-trip time of a link that runs at '+p.s+(p.s===1?' megabit':' megabits')+' a second, and to keep it full the data sent but not yet confirmed must be its speed times its round trip; a megabit a second for a millisecond is a kilobit: find the data in flight, in kilobits',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r46comp2(qm(x,Q(p.s)),[[qm(x,Q(p.s,2)),'the one-way time is used, not the round trip'],[qd(x,Q(p.s)),'the time is divided by the speed'],[qm(x,Q(8*p.s)),'the bits are multiplied by 8 as if they were bytes']],1));
//@src
S('46·comp2.s_ping','46·comp2','milliseconds','a ping across a long link',()=>{ const n=pk([4,5,8,10,20,40,50,80]), w=pk(WHO); return {v:Q(n),story:w+' times a ping across a long link at '+AT()+': the round trip takes '+n+' milliseconds.'}; });
