/* 42·inde3 Which Server Should Take the Next Customer, and Which Lift Should Come? (industrial engineering: service systems).
   Techniques: arrival, matched-dispatch, group, routing, order, felt-wait, return. Numbers only from the page: a car runs a floor in
   about 1.5 s and each stop costs about 10 s (8 × 1.5 + 2 × 10 = 32 s); a car of 10 riders carries 10 × 300 ÷ 85 ≈ 35 in five
   minutes; jobs served shortest first (0 + 1 + 2 = 3 min against 0 + 6 + 7 = 13); 1200 riders an hour, 70 in 100 kept for
   returns: 840 an hour, 210 a quarter-hour window, 210 ÷ 0.9 tickets, 360 an hour standby, the standby wait three times longer.
   Other rates, shares kept, no-show shares and round trips are made-up cases.
   No link: matched-dispatch and routing choose a matching on a table of times or skills, not an amount from one number; the
   felt-wait technique changes how a wait seems, not the clock. */
//@nl
const W_r42inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r42inde3=(x,lo,hi)=>{ const n=x?wh(x):null; return n!==null&&n>=lo&&n<=hi?n:null; };
/* return: seats kept a window to the tickets issued for it, raised by the share of holders who do not come */
nl('42·inde3.tickets',{cite:'the return technique',mk:()=>pick([{a:1,b:10},{a:1,b:5},{a:1,b:4},{a:1,b:6}]),
  say:(p,x,nm)=>'a ride keeps '+nm+' seats in a quarter-hour window for return-time holders, and '+p.a+' holder in '+p.b+' does not come back; give how many tickets to issue for the window',
  f:(x,p)=>{ const n=N_r42inde3(x,1,999); if(n===null) return null; const v=Q(n*p.b,p.b-p.a); return v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x), r=Q(n*p.b,p.b-p.a); return W_r42inde3(r,[['the holders who do not come are forgotten',n],['the no-show share is added on top, not divided out',Q(n*(p.b+p.a),p.b)],['the no-show share is taken off',Q(n*(p.b-p.a),p.b)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+p.a+'/'+p.b+') = '+r});
/* return: seats kept an hour to seats kept in one quarter-hour window */
nl('42·inde3.window',{cite:'the return technique',mk:()=>({}),
  say:(p,x,nm)=>'a ride keeps '+nm+' seats an hour for return-time holders, handed out in windows of a quarter of an hour; give the seats kept in one window',
  f:x=>{ const n=N_r42inde3(x,4,999); return n===null||n%4?null:Q(n/4); },
  w:x=>{ const n=wh(x); return W_r42inde3(Q(n/4),[['the hour is multiplied, not shared',4*n],['a window is taken as half an hour',Q(n,2)],['a window is taken as twenty minutes',Q(n,3)],['the whole hour’s seats go to one window',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 = '+r});
/* order: the total wait when jobs of 1 minute are served before a long one, or after it */
nl('42·inde3.order',{cite:'the order technique',mk:()=>pick([{k:2},{k:3},{k:4}]),
  say:(p,x,nm)=>'one counter has '+p.k+' short jobs of 1 minute each and one long job of '+nm+' minutes waiting; served longest first, give the total of the waits before each job starts, in minutes',
  f:(x,p)=>{ const L=N_r42inde3(x,2,200); if(L===null) return null; let t=0; for(let i=0;i<p.k;i++) t+=L+i; return Q(t); },
  w:(x,p)=>{ const L=wh(x); let t=0, s=0; for(let i=0;i<p.k;i++){ t+=L+i; s+=i; } return W_r42inde3(Q(t),[['the shortest jobs are served first',s+p.k],['only the next job is taken to wait',L],['each job’s own time is counted as a wait',t+L+p.k]]); },
  ln:(x,p,r)=>{ const L=x&&wh(x); const parts=[0]; if(L) for(let i=0;i<p.k;i++) parts.push(L+i); return (L?parts.join(' + '):'0 + L + (L + 1) + …')+' = '+r; }});
sd('42·inde3.counts','42·inde3','seats kept, and job lengths',()=>pick([pick([840,600,360,480,720]),pick([90,180,210,120,60]),pick([3,5,6,8,10])]));
//@st
const D_r42inde3=v=>{ if(!v||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1) return false; while(f>=1000) f/=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r42inde3=a=>a.every(v=>D_r42inde3(v)&&nice(v))&&a.every((v,i)=>a.findIndex(u=>qe(u,v))===i);
/* arrival: floors along a car's booked path to its time to a hall call */
T('42·inde3.arrive','42·inde3','floors','seconds','the arrival technique',
  (q,c)=>{ if(!(q.v.q===1&&q.v.p>=1&&q.v.p<=60)) return null; const s=pk([0,1,2,3].filter(s=>OK_r42inde3([qa(qm(q.v,Q(3,2)),Q(10*s)),s?qm(q.v,Q(3,2)):q.v,qm(q.v,Q(10)),qa(qm(q.v,Q(3,2)),Q(10*s+10))]))); return s===undefined||s===null?null:{s}; },
  p=>'that is how many floors a lift car must run along its booked path to reach a hall call, with '+(p.s===0?'no stop':p.s===1?'1 booked stop':p.s+' booked stops')+' before it; it runs a floor in 1.5 s and each stop costs 10 s: find the car’s time to the call, in seconds',
  (p,x)=>qa(qm(x,Q(3,2)),Q(10*p.s)),
  (p,x)=>[[p.s?qm(x,Q(3,2)):x,p.s?'the booked stops on the way are left out':'each floor is taken as one second'],[qm(x,Q(10)),'every floor is counted as a stop'],[qa(qm(x,Q(3,2)),Q(10*p.s+10)),'a stop is counted at the call as well']]);
/* group: a car's round trip to the riders it carries in five minutes, ten riders a trip */
T('42·inde3.carry','42·inde3','seconds','people','the group technique',
  (q,c)=>{ const v=q.v; if(!(qf(v)>=20&&qf(v)<=300)) return null; const r=qd(Q(3000),v); return r.q===1&&OK_r42inde3([r,Q(10),qd(Q(600),v),qd(Q(5000),v)])?{}:null; },
  p=>'that is a lift car’s round trip in the morning rush; it carries 10 riders each trip: find how many people it carries in five minutes',
  (p,x)=>qd(Q(3000),x),
  (p,x)=>[[Q(10),'one trip is counted, not the trips in five minutes'],[qd(Q(600),x),'one minute is counted, not five'],[qd(Q(5000),x),'five minutes are taken as 500 seconds']]);
/* order: a long job served first to the minutes of waiting it adds for those behind it */
T('42·inde3.ahead','42·inde3','minutes','minutes of waiting in line','the order technique',
  q=>{ const n=pk([2,3,4,5,6].filter(n=>qf(q.v)<=60&&OK_r42inde3([qm(q.v,Q(n)),q.v,qm(q.v,Q(n+1)),qa(q.v,Q(n))]))); return n?{n}:null; },
  p=>'that is the service time of a long job served first at one counter, with '+p.n+' people waiting behind it, and each job’s time is waited by everyone behind it: find the waiting it adds in all',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>[[x,'only the next person is taken to wait'],[qm(x,Q(p.n+1)),'the long job’s own time is counted as a wait'],[qa(x,Q(p.n)),'the people are added to the time, not multiplied']]);
/* return: a ride's whole rate to the standby rate once a share is kept for return windows */
T('42·inde3.standby','42·inde3','people a minute','people a minute','the return technique',
  q=>{ const k=pk([[7,10],[1,2],[3,5],[3,4],[4,5],[2,3]].filter(([a,b])=>{ const v=qm(q.v,Q(b-a,b)); return OK_r42inde3([v,qm(q.v,Q(a,b)),q.v,qd(q.v,Q(b-a,b))]); })); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is the rate a ride boards its riders, and '+p.a+' seats in '+p.b+' are kept for holders of return times; the standby line is served at what remains: find the standby rate in people a minute',
  (p,x)=>qm(x,Q(p.b-p.a,p.b)),
  (p,x)=>[[qm(x,Q(p.a,p.b)),'the kept share is given to the standby line'],[x,'the kept seats are taken as extra seats, so standby keeps the whole rate'],[qd(x,Q(p.b-p.a,p.b)),'the remaining share is divided by, not multiplied']]);
/* return: the people in the standby line to their wait at the standby rate */
T('42·inde3.wait','42·inde3','people','minutes of waiting in line','the return technique',
  q=>{ if(!(q.v.q===1&&q.v.p>=1)) return null; const c=pk([[20,7,10],[20,1,2],[30,2,3],[10,1,2],[40,3,4],[25,3,5],[12,2,3]].filter(([R,a,b])=>{ const s=Q(R*(b-a),b), v=qd(q.v,s); return qf(v)<=999&&OK_r42inde3([v,qd(q.v,Q(R)),qd(q.v,Q(R*a,b)),qm(q.v,s)]); })); return c?{R:c[0],a:c[1],b:c[2]}:null; },
  p=>'those are the people in the standby line of a ride that boards '+p.R+' people a minute, with '+p.a+' seats in '+p.b+' kept for return-time holders; the line is served at the '+qs(Q(p.R*(p.b-p.a),p.b))+' a minute that remain: find the wait at the end of the line, in minutes',
  (p,x)=>qd(x,Q(p.R*(p.b-p.a),p.b)),
  (p,x)=>[[qd(x,Q(p.R)),'the ride’s whole rate is used'],[qd(x,Q(p.R*p.a,p.b)),'the kept share is used as the standby rate'],[qm(x,Q(p.R*(p.b-p.a),p.b)),'the line is multiplied by the rate']]);
//@src
S('42·inde3.s_ride','42·inde3','people a minute','a ride’s boarding rate',()=>{ const n=pk([10,15,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the boarding rate of a water ride at '+AT()+': '+n+' people a minute.'}; });
S('42·inde3.s_call','42·inde3','floors','a lift car and a hall call',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' presses a lift button at '+AT()+'; the car the controller weighs must run '+n+' floors along its booked path to get there.'}; });
