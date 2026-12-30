/* 46·comp5 How Does the Internet Share a Crowded Line? (computing). Techniques: token-bucket, bound-gap, fair-queueing, fairest-first,
   add-and-halve, early-drop, window-law, hold, pool. Numbers only from the page: a bucket of half a million tokens dripping at one
   million a second on a ten-million line, a burst lasting b/(C − r); queue at most b + rT and wait at most T + b/R (2 ms, 10 Mbit/s:
   52 ms), two switches joined as one with the holds added and the slower rate (105 ms, not 155); packets of 1500 and 500 bytes, 3/4 by
   packet turns; the fairest split 2, 7, 3, 3 and the score (Σx)²/(nΣx²); the saw from W/2 to W, 3W²/8 packets a tooth; early drop
   with marks 20 and 60 and top chance 0.1 (40 gives one in twenty); packets waiting (W/base − W/now) × base (30, 0.1 s, 0.12 s: 5);
   the cubic's cut to 0.7 of W; the running spread moved one sixteenth of the way; load = requests a second × seconds held (7.5).
   Line speeds, bucket sizes, holds and wants in the stations are made-up cases.
   No link: the hold technique reads a percentile off a sorted list of delays, a list, not one amount in and one out (its running
   spread is linked). */
//@nl
const W_r46comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const S_r46comp5=v=>!!v&&v.p>0&&v.q<=12&&v.p<=999;
/* fair-queueing: one packet from each of two flows in turn, the first's packets k times as long, gives it k/(k + 1) of the bytes */
nl('46·comp5.turns',{cite:'the fair-queueing technique',mk:()=>({}),
  say:(p,x,nm)=>'a router takes one packet in turn from each of two flows, and the first flow’s packets are '+nm+' times as long as the second’s; give the share of the bytes sent that go to the first flow',
  f:x=>{ if(!x||!(x.p>0)||(x.p===x.q)) return null; const v=qd(x,qa(x,Q(1))); return S_r46comp5(v)?v:null; },
  w:x=>{ const r=qd(x,qa(x,Q(1))); return W_r46comp5(r,[['packet turns are taken as fair, half each',Q(1,2)],['the second flow’s share is given',qd(Q(1),qa(x,Q(1)))],['the first flow’s bytes are set against the second’s, not the total',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* fairest-first: the evenness score (Σx)²/(nΣx²) of a split between two flows */
nl('46·comp5.even',{cite:'the fairest-first technique',mk:()=>({b:pick([1,2,3,4,5,6,7])}),
  say:(p,x,nm)=>'two flows share a line, one at '+nm+' megabits a second and the other at '+p.b+'; give the evenness score, the square of the total over 2 times the total of squares',
  f:(x,p)=>{ const a=wh(x); if(!a||a===p.b||a>99) return null; const v=Q((a+p.b)*(a+p.b),2*(a*a+p.b*p.b)); return S_r46comp5(v)?v:null; },
  w:(x,p)=>{ const a=wh(x), b=p.b; return W_r46comp5(Q((a+b)*(a+b),2*(a*a+b*b)),[['the n below is left out',Q((a+b)*(a+b),a*a+b*b)],['the shares are taken as equal, so 1',1],['the score of one flow taking all is given',Q(1,2)],['the total is not squared',Q(a+b,2*(a*a+b*b))]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.b+')² ÷ (2 · ('+qs(x)+'² + '+p.b+'²)) = '+r});
/* add-and-halve: a saw from W/2 to W lasts W/2 round trips at an average of 3W/4, 3W²/8 packets a tooth */
nl('46·comp5.saw',{cite:'the add-and-halve technique',mk:()=>({}),
  say:(p,x,nm)=>'a lone add-and-halve sender halves its window at '+nm+' packets on each loss and climbs back one packet a round trip; give the packets sent in one tooth of the saw, between two losses',
  f:x=>{ const W=wh(x); return W&&W>=4&&W%2===0&&3*W*W/8<=999?Q(3*W*W,8):null; },
  w:x=>{ const W=wh(x); return W_r46comp5(Q(3*W*W,8),[['the window is taken as W all the tooth long',Q(W*W,2)],['the average window is given, not the packets',Q(3*W,4)],['the window is taken to average W/2',Q(W*W,4)]]); },
  ln:(x,p,r)=>qs(x)+'/2 round trips at an average of 3 · '+qs(x)+'/4: '+qs(x)+'/2 · 3 · '+qs(x)+'/4 = '+r});
/* window-law: the cubic sender cuts to 0.7 of the window where the loss came */
nl('46·comp5.cut',{cite:'the window-law technique',mk:()=>({}),
  say:(p,x,nm)=>'a cubic sender loses a packet at a window of '+nm+' packets; give the window it cuts to, before its cubic climb begins',
  f:x=>{ const W=wh(x); if(!W||W<4) return null; const v=Q(7*W,10); return S_r46comp5(v)?v:null; },
  w:x=>{ const W=wh(x); return W_r46comp5(Q(7*W,10),[['the window is halved, as by add-and-halve',Q(W,2)],['the 0.3 is taken as the window kept',Q(3*W,10)],['the window is kept, as at the flat point',W]]); },
  ln:(x,p,r)=>'0.7 · '+qs(x)+' = '+r});
/* window-law: the delay sender's packets waiting in lines, (W/base − W/now) × base */
nl('46·comp5.queued',{cite:'the window-law technique',mk:()=>pick([{a:100,b:120},{a:50,b:60},{a:40,b:50},{a:100,b:125},{a:80,b:100},{a:30,b:40}]),
  say:(p,x,nm)=>'a delay-led sender has a window of '+nm+' packets, a least round-trip time of '+p.a+' ms and a round-trip time now of '+p.b+' ms; give the packets it keeps waiting in lines',
  f:(x,p)=>{ const W=wh(x); if(!W||W<2) return null; const v=Q(W*(p.b-p.a),p.b); return S_r46comp5(v)?v:null; },
  w:(x,p)=>{ const W=wh(x); return W_r46comp5(Q(W*(p.b-p.a),p.b),[['the rate gap is multiplied by the time now, not the least time',Q(W*(p.b-p.a),p.a)],['the rate got is multiplied by the least time',Q(W*p.a,p.b)],['the whole window is taken to wait',W]]); },
  ln:(x,p,r)=>'('+qs(x)+'/'+p.a+' − '+qs(x)+'/'+p.b+') · '+p.a+' = '+r});
/* early-drop: between the marks the chance rises in a straight line to the top chance; on average one packet in 1/chance */
nl('46·comp5.drop',{cite:'the early-drop technique',mk:()=>pick([{l:20,h:60,t:10},{l:10,h:50,t:10},{l:20,h:80,t:20},{l:30,h:90,t:10},{l:10,h:30,t:5}]),
  say:(p,x,nm)=>'a router drops early with a low mark of '+p.l+' packets, a high mark of '+p.h+' and a top chance of 1 in '+p.t+', and the moving average of its line is '+nm+' packets; give one in how many arriving packets it drops',
  f:(x,p)=>{ const q=wh(x); if(!q||q<=p.l||q>=p.h) return null; const v=Q(p.t*(p.h-p.l),q-p.l); return S_r46comp5(v)?v:null; },
  w:(x,p)=>{ const q=wh(x); return W_r46comp5(Q(p.t*(p.h-p.l),q-p.l),[['the top chance is left out',Q(p.h-p.l,q-p.l)],['the top chance is used whatever the average',p.t],['the line is measured from the high mark down',Q(p.t*(p.h-p.l),p.h-q)]]); },
  ln:(x,p,r)=>'chance = (1/'+p.t+') · ('+qs(x)+' − '+p.l+')/('+p.h+' − '+p.l+'), one in '+r});
/* hold: the running spread moves one sixteenth of the way toward the latest change in delay */
nl('46·comp5.spread',{cite:'the hold technique',mk:()=>({j:pick([4,8,12,16,20,24,32])}),
  say:(p,x,nm)=>'a phone’s running estimate of the delay spread is '+p.j+' ms, and the latest change in delay between packets is '+nm+' ms; give the new estimate, moved one sixteenth of the way toward the latest change',
  f:(x,p)=>{ const D=wh(x); if(!D||D<1||D===p.j) return null; const v=qa(Q(p.j),Q(D-p.j,16)); return S_r46comp5(v)?v:null; },
  w:(x,p)=>{ const D=wh(x), j=p.j; return W_r46comp5(qa(Q(j),Q(D-j,16)),[['the latest change is taken whole',D],['the estimate is moved half way',Q(D+j,2)],['a sixteenth of the latest change is added, not of the gap',qa(Q(j),Q(D,16))]]); },
  ln:(x,p,r)=>p.j+' + ('+qs(x)+' − '+p.j+')/16 = '+r});
/* pool: the load is requests a second times the seconds each holds a link */
nl('46·comp5.load',{cite:'the pool technique',mk:()=>({r:pick([20,40,50,100,150,200,250])}),
  say:(p,x,nm)=>'requests reach a server at random, '+p.r+' a second, and each holds an open link for '+nm+' ms on average; give the load, in links’ worth of work',
  f:(x,p)=>{ const t=wh(x); if(!t||t<1) return null; const v=Q(p.r*t,1000); return S_r46comp5(v)?v:null; },
  w:(x,p)=>{ const t=wh(x); return W_r46comp5(Q(p.r*t,1000),[['a second is taken as a hundred milliseconds',Q(p.r*t,100)],['the requests are divided by the milliseconds',Q(p.r,t)],['the smallest pool that keeps up is given, not the load',Math.floor(p.r*t/1000)+1]]); },
  ln:(x,p,r)=>p.r+' · '+qs(x)+'/1000 = '+r});
/* pool: the fewest links that keep up, the whole number just above the load */
nl('46·comp5.least',{cite:'the pool technique',mk:()=>({}),
  say:(p,x,nm)=>'a pool of open links carries a load of '+nm+' links’ worth of work; give the fewest links that keep up, just above the load',
  f:x=>{ if(!x||!(x.p>0)) return null; const v=Math.floor(x.p/x.q)+1; return v>=2&&v<=999?Q(v):null; },
  w:x=>{ const v=Math.floor(x.p/x.q)+1; return W_r46comp5(Q(v),[['the load is rounded down',v-1],['the load is rounded up, though a whole load leaves no room',Math.ceil(x.p/x.q)],['a spare is added on top',v+1]]); },
  ln:(x,p,r)=>'just above '+qs(x)+': '+r});
sd('46·comp5.counts','46·comp5','windows, flows and lines in packets',()=>pick([2,4,6,8,10,12,15,20,30,40,50]));
//@st
const OK_r46comp5=(v,raw)=>{ if(!v||!(v.p>0)||!nice(v)) return false; let f=qf(v); if(!isFinite(f)) return false; if(raw) return f<=99999&&Math.abs(f*10-Math.round(f*10))<1e-9; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-9; };
const V_r46comp5=(r,c,raw)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46comp5(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r46comp5=(a,b)=>qa(a,qn(b));
/* token-bucket: a full bucket's size to how long a burst at the line's full speed lasts, b/(C − r) */
T('46·comp5.burst','46·comp5','kilobits','milliseconds','the token-bucket technique',
  q=>{ const c=pk([[10,2],[10,5],[12,2],[6,2],[5,1],[3,1],[20,4]].filter(([C,r])=>{ const v=qd(q.v,Q(C-r)); return OK_r46comp5(v)&&qf(v)<=999&&V_r46comp5(v,[[qd(q.v,Q(C)),''],[qd(q.v,Q(r)),''],[qd(q.v,Q(C+r)),'']]).length===3; })); return c?{C:c[0],r:c[1]}:null; },
  p=>'that is the size of a full bucket of tokens, which drip in at '+p.r+(p.r===1?' megabit':' megabits')+' a second, on a line that runs at '+p.C+' megabits a second; a burst at full speed lasts until the bucket is empty, the size over the line speed less the drip, and a kilobit over a megabit a second is a millisecond: find the burst’s length in milliseconds',
  (p,x)=>qd(x,Q(p.C-p.r)),
  (p,x)=>V_r46comp5(qd(x,Q(p.C-p.r)),[[qd(x,Q(p.C)),'the drip during the burst is forgotten'],[qd(x,Q(p.r)),'the drip rate is taken as the line speed'],[qd(x,Q(p.C+p.r)),'the drip is added to the line speed']]));
/* bound-gap: a sender's burst to the bound on its wait, T + b/R, or for two switches joined, the holds added and the slower rate */
T('46·comp5.wait','46·comp5','kilobits','milliseconds','the bound-gap technique',
  (q,c)=>{ const cs=[[2,10],[1,4],[3,5],[2,5],[5,10],[2,10,3,5],[1,10,2,4],[2,8,2,5]].filter(k=>{ const T0=k.length>2?k[0]+k[2]:k[0], R=k.length>2?Math.min(k[1],k[3]):k[1], v=qa(Q(T0),qd(q.v,Q(R))); return OK_r46comp5(v)&&qf(v)<=999; }); const k=pk(cs); return k?{k}:null; },
  p=>{ const k=p.k; return k.length>2?'that is the burst of a sender held to a token bucket, through two switches in a row, one that may hold a packet up to '+k[0]+' ms and then serves at '+k[1]+' megabits a second, and one that holds up to '+k[2]+' ms and serves at '+k[3]+'; joined, they act as one switch with the holds added and the slower rate, and the wait is at most the hold plus the burst over the rate: find the bound on the wait in milliseconds'
    :'that is the burst of a sender held to a token bucket, through a switch that may hold a packet up to '+k[0]+' ms and then serves at '+k[1]+' megabits a second, no slower than the sender’s rate; the wait is at most the hold plus the burst over the rate: find the bound on the wait in milliseconds'; },
  (p,x)=>{ const k=p.k; return k.length>2?qa(Q(k[0]+k[2]),qd(x,Q(Math.min(k[1],k[3])))):qa(Q(k[0]),qd(x,Q(k[1]))); },
  (p,x)=>{ const k=p.k; if(k.length>2){ const r=qa(Q(k[0]+k[2]),qd(x,Q(Math.min(k[1],k[3])))); return V_r46comp5(r,[[qa(qa(Q(k[0]+k[2]),qd(x,Q(k[1]))),qd(x,Q(k[3]))),'each switch’s bound is added, so the burst is paid twice'],[qa(Q(k[0]+k[2]),qd(x,Q(Math.max(k[1],k[3])))),'the faster rate is taken'],[qd(x,Q(Math.min(k[1],k[3]))),'the holds are left out'],[qa(Q(Math.max(k[0],k[2])),qd(x,Q(Math.min(k[1],k[3])))),'only the longer hold is counted']]); }
    const r=qa(Q(k[0]),qd(x,Q(k[1]))); return V_r46comp5(r,[[qd(x,Q(k[1])),'the hold is left out'],[Q(k[0]),'the burst is left out'],[qd(qa(x,Q(k[0])),Q(k[1])),'the hold is divided by the rate too'],[qa(Q(2*k[0]),qd(x,Q(k[1]))),'the hold is counted twice']]); },{par:1});
/* bound-gap: a switch's hold to the bound on the queue, b + rT */
T('46·comp5.queue','46·comp5','milliseconds','kilobits','the bound-gap technique',
  (q,c)=>{ const k=pk([[1,500],[2,500],[2,100],[4,200],[5,250],[10,100]].filter(([r,b])=>{ const v=qa(Q(b),qm(q.v,Q(r))); return OK_r46comp5(v,1)&&qf(v)<=999&&qf(q.v)<=100; })); return k?{r:k[0],b:k[1]}:null; },
  p=>'that is the longest a switch may hold a packet before it starts to serve, and the sender is held to a token bucket of '+p.b+' kilobits dripping at '+p.r+(p.r===1?' megabit':' megabits')+' a second; the queue is at most the bucket plus the drip over the hold, a megabit a second for a millisecond being a kilobit: find the bound on the queue in kilobits',
  (p,x)=>qa(Q(p.b),qm(x,Q(p.r))),
  (p,x)=>V_r46comp5(qa(Q(p.b),qm(x,Q(p.r))),[[Q(p.b),'the drip over the hold is left out'],[qm(x,Q(p.r)),'the bucket is left out'],[qa(Q(p.b),x),'the drip rate is left out, so the hold is added as it is'],[qa(Q(p.b),qm(x,Q(2*p.r))),'the hold is counted twice']],1),{par:1});
/* fairest-first: a line's speed to the share of each other flow once one small flow has its want, (C − a)/(n − 1) */
T('46·comp5.fair','46·comp5','kilobits a second','kilobits a second','the fairest-first technique',
  (q,c)=>{ const k=pk([[3,64],[3,100],[4,100],[4,128],[2,64],[5,200]].filter(([n,a])=>{ if(!(qf(q.v)>n*a)) return false; const v=qd(sub_r46comp5(q.v,Q(a)),Q(n-1)); return OK_r46comp5(v,1)&&V_r46comp5(v,[[qd(q.v,Q(n)),''],[qd(sub_r46comp5(q.v,Q(a)),Q(n)),''],[sub_r46comp5(q.v,Q(a)),'']],1).length===3; })); return k?{n:k[0],a:k[1]}:null; },
  p=>'that is the speed of one line shared by '+p.n+' flows, one of which wants only '+p.a+' kilobits a second, less than an equal share; raising every flow together, that one freezes at its want and the rest share what is left: find each other flow’s rate in kilobits a second',
  (p,x)=>qd(sub_r46comp5(x,Q(p.a)),Q(p.n-1)),
  (p,x)=>V_r46comp5(qd(sub_r46comp5(x,Q(p.a)),Q(p.n-1)),[[qd(x,Q(p.n)),'the want is ignored and the line split equally'],[qd(sub_r46comp5(x,Q(p.a)),Q(p.n)),'the small flow is counted again in the split'],[sub_r46comp5(x,Q(p.a)),'what is left is given to one flow']],1),{par:1});
//@src
S('46·comp5.s_bucket','46·comp5','kilobits','a provider’s bucket of tokens',()=>{ const n=pk([100,200,250,400,500,800]), w=pk(WHO); return {v:Q(n),story:w+' reads a provider’s terms at '+AT()+': the bucket of tokens holds '+n+' kilobits.'}; });
S('46·comp5.s_line','46·comp5','kilobits a second','a shared line',()=>{ const n=pk([600,800,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' measures a shared line at '+AT()+': it carries '+n.toLocaleString('en-US')+' kilobits a second.'}; });
