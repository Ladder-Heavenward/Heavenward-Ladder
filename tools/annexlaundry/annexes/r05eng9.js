/* 5·eng9 How Is One Part Kept From Disturbing Another? (engineering, rung 5: fractions allowed). Techniques: path, mount, break,
   buffer. Numbers only from the page: a frame jumping 20 mm, a rigid seat moving 20 mm (share 1), a cushioned one 5 mm (share 1/4,
   25%); steel 500 and wool 5 units of heat an hour for each degree, a bolt beside the wool 20, side by side 5 + 20 = 25; a sander
   drawing 4 boards a minute behind a stop of 5 minutes, a bin of 20. Other shares, bolts, rates and stops are stated cases.
   No link: the path technique names the links a disturbance passes through and picks one to break, a judgement with nothing to
   count; the in-a-row half of the break technique gives only "a little under" the weakest link, not an exact amount. */
//@nl
const W_r05eng9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* mount: the share passed is what reaches the protected part over what the source sends */
nl('5·eng9.share',{cite:'the mount technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a machine frame jumps by '+nm+' mm, and a part on a soft mount above it moves '+p.k+' mm for the same jolt; give the share the mount passes',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)?qd(Q(p.k),x):null,
  w:(x,p)=>W_r05eng9(qd(Q(p.k),x),[['the share is turned upside down, source over protected part',qd(x,Q(p.k))],['the share the mount stops is given, not the share it passes',qsub(Q(1),qd(Q(p.k),x))],['the part’s movement is given, not the share',Q(p.k)],['the movement stopped is given in millimetres',qsub(x,Q(p.k))]]),
  ln:(x,p,r)=>'share = protected ÷ source = '+p.k+' ÷ '+qs(x)+' = '+r});
/* break: side paths round a break add to what it passes */
nl('5·eng9.side',{cite:'the break technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a blanket of wool passes '+nm+' units of heat an hour for each degree across it, and '+p.b+' steel bolt'+(p.b===1?' runs':'s run')+' straight through it, each passing 20 units beside the wool; give what now passes in all',
  f:(x,p)=>qpos(x)?qa(x,Q(20*p.b)):null,
  w:(x,p)=>W_r05eng9(qa(x,Q(20*p.b)),[['the bolts are left out, as if the blanket were whole',x],['the bolts alone are counted',Q(20*p.b)],['only one bolt is counted',qa(x,Q(20))]]),
  ln:(x,p,r)=>'side by side the paths add: '+qs(x)+' + '+p.b+' × 20 = '+r});
/* buffer: a store between stages is sized as the rate drawn times the longest stop */
nl('5·eng9.bin',{cite:'the buffer technique',mk:()=>({t:pick([2,3,5,10])}),
  say:(p,x,nm)=>'a stage draws '+nm+' pieces a minute from a bin, and the stage that fills the bin may stop for up to '+p.t+' minutes; give the pieces the bin must hold so the drawing stage never waits',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?Q(n*p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng9(Q(n*p.t),[['the rate and the stop are added',n+p.t],['one minute’s draw is taken as enough',n],['the stop alone is given',p.t],['the rate is divided by the stop',qd(x,Q(p.t))]]); },
  ln:(x,p,r)=>'rate × longest stop = '+qs(x)+' × '+p.t+' = '+r});
sd('5·eng9.counts','5·eng9','movements, heat passed and rates drawn',()=>pick([4,5,6,8,10,12,15,20,24,30,40]));
//@st
const V_r05eng9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mount: millimetres a frame jumps to millimetres the protected part moves, by the share the mount passes */
T('5·eng9.mount','5·eng9','millimetres','millimetres','the mount technique',
  q=>{ const s=pk([Q(1,4),Q(1,4),Q(1,3),Q(1,5),Q(1,10)].filter(s=>qf(q.v)<=500&&nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is how far a machine frame jumps under a jolt; a soft mount between it and a seat passes '+qs(p.s)+' of the movement, the share passed being what reaches the protected part over what the source sends: find how far the seat moves, in millimetres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r05eng9(qm(x,p.s),[[qd(x,p.s),'the share is turned upside down, source over protected part'],[x,'a rigid fixing is assumed, passing the whole'],[qm(x,qa(Q(1),qn(p.s))),'the share the mount stops is used, not the share it passes']]));
//@src
S('5·eng9.s_jump','5·eng9','millimetres','a frame jumping under a jolt',()=>{ const n=pk([10,12,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' watches a machine frame at '+AT()+' jump '+n+' mm at the worst jolt.'}; });
