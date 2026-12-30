/* 44·inde What Stops a Rigidly Linked Line, and How Much Do Buffers Help? (industrial engineering, rung 44). Techniques:
   rigid-segment, rigid-efficiency, store, release-rule.
   Numbers only from the page: a transfer bar every 40 s; a stop anywhere stops all, so the segment's cycle is the slowest station's;
   lost time U (r₁ + … + rₙ), share running 1 / (1 + Σr), loss ratio = mean repair over mean working time between failures;
   a store split in the middle gives each half 1 / (1 + Σr/2) at best; a usual repair of 10 min over a 40 s cycle is 600 ÷ 40 = 15
   pallets; jobs of 40 s or 60 s with even chances: waiting for all runs at 60 − 20 × (1/2)ⁿ. Station times, loss ratios of 1/k and
   other job pairs are made-up cases.
   Stations: rigid-segment (hours to items made), rigid-efficiency (hours of running to hours lost), store (minutes of repair to
   items the store must hold). No link: failing by the clock gives 0.98ⁿ, not exact. */
//@nl
const W_r44inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rigid-efficiency: the summed loss ratios of a rigid segment to its share of time running, 1 / (1 + Σr) */
nl('44·inde.share',{cite:'the rigid-efficiency technique',mk:()=>({}),
  say:(p,x,nm)=>'the stations of a rigid segment fail only while working, and their loss ratios, mean repair over mean working time between failures, add to '+nm+'; give the share of its time the segment runs',
  f:x=>x&&x.p>0&&x.q>=1?qi(qa(Q(1),x)):null,
  w:x=>W_r44inde(qi(qa(Q(1),x)),[['the summed ratio is taken off 1, as if it were a share of the whole time',qsub(Q(1),x)],['the share stopped is given, not the share running',qd(x,qa(Q(1),x))],['the 1 is left out, so the share is one over the sum',qi(x)]]),
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(x)+') = '+r});
/* store: a store in the middle that never fills or empties; each half carries half the summed ratios, so 1 / (1 + Σr/2) */
nl('44·inde.half',{cite:'the store technique',mk:()=>({}),
  say:(p,x,nm)=>'a rigid line whose loss ratios add to '+nm+' gets a store placed to split them evenly, so big that it never fills or empties; give the share of its time the line then runs, the share of its poorer half',
  f:x=>x&&x.p>0&&x.q>=1?qi(qa(Q(1),qm(x,Q(1,2)))):null,
  w:x=>W_r44inde(qi(qa(Q(1),qm(x,Q(1,2)))),[['the store is taken to change nothing, as with no store',qi(qa(Q(1),x))],['the store is taken to win back all the lost time',Q(1)],['the ratios are doubled, not halved',qi(qa(Q(1),qm(x,Q(2))))]]),
  ln:(x,p,r)=>'each half: 1 ÷ (1 + '+qs(x)+' ÷ 2) = '+r});
/* release-rule: a line that waits for all, n stations each a or b seconds with even chances: b − (b − a) × (1/2)ⁿ */
nl('44·inde.wait',{cite:'the release-rule technique',mk:()=>pick([{a:40,b:60},{a:30,b:50},{a:50,b:70},{a:40,b:56}]),
  say:(p,x,nm)=>'a hand line of '+nm+' stations moves its work only when every station is done; at each station the job takes '+p.a+' s or '+p.b+' s with even chances, each station on its own; give the mean seconds a cycle takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=5?qsub(Q(p.b),Q(p.b-p.a,Math.pow(2,n))):null; },
  w:(x,p)=>{ const n=wh(x); if(n===null) return []; return W_r44inde(qsub(Q(p.b),Q(p.b-p.a,Math.pow(2,n))),[['the line is taken to run at the stations’ mean',Q((p.a+p.b)/2)],['every cycle is taken to wait for a slow job',Q(p.b)],['the chance that all are fast is taken as one in 2n, not one in 2ⁿ',qsub(Q(p.b),Q(p.b-p.a,2*n))]]); },
  ln:(x,p,r)=>'all '+qs(x)+' fast with chance 1/2^'+qs(x)+': '+p.b+' − '+(p.b-p.a)+' ÷ 2^'+qs(x)+' = '+r});
sd('44·inde.counts','44·inde','summed loss ratios and station counts',()=>pick([pick([Q(1,5),Q(2,5),Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3),Q(1)]),pick([1,2,3,4,5])]));
//@st
const ok_r44inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r44inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r44inde(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rigid-segment: hours of running to items made, one item each cycle of the slowest station */
T('44·inde.rigid','44·inde','hours','items','the rigid-segment technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1/4||qf(q.v)>24) return null; const s=pk([[30,40,36],[45,50,40],[20,24,30],[40,48,60],[36,30,32]].filter(s=>{ const r=qm(q.v,Q(3600,Math.max(...s))); return nice(r)&&ok_r44inde(r); })); return s?{s,m:Math.max(...s)}:null; },
  p=>'that is how long a rigid segment of three stations runs without a stop; the stations need '+p.s[0]+' s, '+p.s[1]+' s and '+p.s[2]+' s for their work, the transfer bar moves every part one station on at the same instant, and one item leaves at each move: find the items it makes',
  (p,x)=>qm(x,Q(3600,p.m)),
  (p,x)=>V_r44inde(qm(x,Q(3600,p.m)),[[qm(x,Q(3600,Math.min(...p.s))),'the fastest station is taken to set the cycle'],[qm(x,Q(3600,p.s[0]+p.s[1]+p.s[2])),'each item is taken through the stations one after another, the times added'],[qm(x,Q(3*3600,p.s[0]+p.s[1]+p.s[2])),'the stations’ mean time is taken as the cycle'],[qm(x,Q(60,p.m)),'the hours are turned into minutes, not seconds']]));
/* rigid-efficiency: hours of running to hours lost, U (r₁ + … + rₙ) with n stations of loss ratio 1/k */
T('44·inde.down','44·inde','hours of running','hours','the rigid-efficiency technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[10,20],[20,50],[4,40],[5,25],[6,30],[8,40],[12,60]].filter(([n,k])=>{ const r=qm(q.v,Q(n,k)); return nice(r)&&ok_r44inde(r); })); return c?{n:c[0],k:c[1]}:null; },
  p=>'that is how long a rigid segment of '+p.n+' stations runs; each station fails only while working, and its loss ratio, mean repair time over mean working time between failures, is 1/'+p.k+': find the hours lost to repairs over that running',
  (p,x)=>qm(x,Q(p.n,p.k)),
  (p,x)=>V_r44inde(qm(x,Q(p.n,p.k)),[[qd(x,Q(p.k)),'only one station’s ratio is used, not the sum'],[qm(x,Q(p.n,p.k+1)),'the ratio is taken as repair over working and repair together'],[qm(x,qa(Q(1),Q(p.n,p.k))),'the running hours are added to the hours lost']]));
/* store: minutes of a usual repair to the items a store must hold to cover it, 60 m ÷ cycle */
T('44·inde.store','44·inde','minutes','items','the store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>90) return null; const c=pk([20,30,40,45,60].filter(c=>{ const r=qm(q.v,Q(60,c)); return nice(r)&&ok_r44inde(r); })); return c?{c}:null; },
  p=>'that is a usual repair of the second half of a line that makes one part every '+p.c+' s; a store set between the halves should hold the parts the first half makes during one such repair: find how many items it must hold',
  (p,x)=>qm(x,Q(60,p.c)),
  (p,x)=>V_r44inde(qm(x,Q(60,p.c)),[[qd(x,Q(p.c)),'the minutes are taken as seconds'],[qm(x,Q(p.c,60)),'the repair is multiplied by the cycle, not divided'],[qm(x,Q(120,p.c)),'the store is sized for a repair on each side at once']]));
//@src
S('44·inde.s_run','44·inde','hours of running','a shift on a transfer line',()=>{ const n=pk([2,4,6,8,10,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' logs a transfer line machining engine blocks at '+AT()+': it ran for '+n+' hours.'}; });
S('44·inde.s_fix','44·inde','minutes','a usual repair',()=>{ const n=pk([5,6,8,10,12,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the repair log of a line at '+AT()+': a usual repair takes '+n+' minutes.'}; });
