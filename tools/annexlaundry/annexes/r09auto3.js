/* 9·auto3 How Much Can a Truck Carry Over a Bridge? (road vehicles, rung 9). Techniques: axle-share, fifth-wheel, group, bridge-formula,
   every-run. Numbers only from the page: a 30,000-pound truck, axles 20 feet apart, balance point 12 feet behind the front axle; the
   fifth wheel 1 foot ahead of the tractor's back pair, 20 feet behind its front axle; standard axle 18,000 pounds, wear by the fourth
   power, so one load on two axles wears 2 × (1/2)⁴ = 1/8 as much; the bridge formula W = 500(LN/(N − 1) + 12N + 36) and its undo.
   Other wheelbases, balance points and plate places are made-up cases, said as such.
   No link: the every-run technique is the bridge formula checked on each run in turn and compared, no new step on an amount. */
//@nl
/* group: one load spread equally over k axles wears the road k × (1/k)⁴ as much as on one */
nl('9·auto3.wear',{cite:'the group technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a load on one axle wears the road as much as '+nm+' standard axles; give the wear count when the same load is shared equally over '+p.k+' axles of a group, each axle’s wear going as the fourth power of its load',
  f:(x,p)=>x.p>0&&x.p>x.q?qd(x,Q(p.k*p.k*p.k)):null,
  w:(x,p)=>[['the wear is shared like the load, over the count',qd(x,Q(p.k))],['only one of the axles is counted',qd(x,Q(p.k*p.k*p.k*p.k))],['the wear is taken to go as the cube of the load',qd(x,Q(p.k*p.k))]],
  ln:(x,p,r)=>p.k+' × '+qs(x)+' × (1/'+p.k+')⁴ = '+qs(x)+' ÷ '+(p.k*p.k*p.k)+' = '+r});
sd('9·auto3.wears','9·auto3','wear counts of one axle',()=>pick([8,12,16,24,27,32,40,54,81]));
//@st
const V3_r09auto3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const BR_r09auto3=(L,N)=>qm(Q(500),qa(qm(L,Q(N,N-1)),Q(12*N+36)));
SING['pounds']='pound';
/* axle-share: pounds of a two-axle truck to pounds on its back axle, times the balance point's distance over the wheelbase */
T('9·auto3.axle','9·auto3','pounds','pounds','the axle-share technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>80000||qf(q.v)<2000) return null; const c=pk([[12,20,''],[15,20,' (a made-up truck)'],[10,25,' (a made-up truck)'],[14,24,' (a made-up truck)']].filter(([d,b])=>nice(qm(q.v,Q(d,b))))); return c?{d:c[0],b:c[1],m:c[2]}:null; },
  p=>'that is the weight of a loaded two-axle truck'+p.m+', its axles '+p.b+' feet apart and its balance point '+p.d+' feet behind the front axle; lever products about the front axle give the back axle the weight times '+p.d+' over '+p.b+': find the back axle load in pounds',
  (p,x)=>qm(x,Q(p.d,p.b)),
  (p,x)=>V3_r09auto3(qm(x,Q(p.d,p.b)),[[qd(x,Q(2)),'half the weight is put on each axle'],[qm(x,Q(p.b-p.d,p.b)),'the front axle’s share is given'],[qm(x,Q(p.b,p.d)),'the distances are set the wrong way up']]));
/* fifth-wheel: pounds of pin load to the pounds of it sent to the tractor's front axle */
T('9·auto3.pin','9·auto3','pounds','pounds','the fifth-wheel technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60000||qf(q.v)<1000) return null; const c=pk([[1,20,''],[2,20,' (a made-up place)'],[1,16,' (a made-up tractor)']].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1],m:c[2]}:null; },
  p=>'that is the pin load a semitrailer puts on a tractor’s fifth wheel, which sits '+p.a+(p.a===1?' foot':' feet')+' ahead of the tractor’s back pair, '+p.b+' feet behind its front axle'+p.m+'; lever products send the front axle the pin load times '+p.a+' over '+p.b+': find the part of the pin load on the front axle in pounds',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r09auto3(qm(x,Q(p.a,p.b)),[[x,'the whole pin load is put on the front axle'],[qm(x,Q(p.b-p.a,p.b)),'the back pair’s part is given'],[qd(x,Q(2)),'the pin load is shared half and half']]));
/* group: pounds on a group to pounds on each of its axles */
T('9·auto3.group','9·auto3','pounds','pounds','the group technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60000||qf(q.v)<2000) return null; const N=pk([2,3].filter(N=>nice(qd(q.v,Q(N))))); return N?{N}:null; },
  p=>'that is the load on a group of '+p.N+' axles whose springs are joined by a rocking beam, so a bump under one cannot lift weight off the others: find the load each axle carries in pounds',
  (p,x)=>qd(x,Q(p.N)),
  (p,x)=>V3_r09auto3(qd(x,Q(p.N)),[[x,'one axle is taken to carry the whole group'],[qm(x,Q(p.N)),'the load is multiplied by the count'],[qd(x,Q(p.N+1)),'one axle too many is counted']]));
/* bridge-formula: feet of a run of N axles to the most pounds it may carry */
T('9·auto3.bridge','9·auto3','feet','pounds','the bridge-formula technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q>2) return null; const N=pk([2,3,4,5].filter(N=>qf(q.v)>=4*(N-1)&&nice(BR_r09auto3(q.v,N))&&qf(BR_r09auto3(q.v,N))<=99999)); return N?{N}:null; },
  p=>'that is the length of a run of '+p.N+' neighbouring axles, first to last; the bridge formula lets it carry 500 times the sum of the length times '+p.N+' over '+(p.N-1)+', 12 times '+p.N+', and 36: find the most the run may carry in pounds',
  (p,x)=>BR_r09auto3(x,p.N),
  (p,x)=>V3_r09auto3(BR_r09auto3(x,p.N),[[qm(Q(500),qa(qm(x,Q(p.N,p.N-1)),Q(12*p.N))),'the 36 is left out'],[qm(Q(500),qa(x,Q(12*p.N+36))),'the length is not multiplied by '+p.N+' over '+(p.N-1)],[qm(Q(500),qa(qm(x,Q(p.N-1,p.N)),Q(12*p.N+36))),'the count over one less is turned over']]));
/* bridge-formula, run backwards: pounds on a run of N axles to the least feet it needs */
T('9·auto3.least','9·auto3','pounds','feet','the bridge-formula technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const ok=N=>{ const r=qm(qa(qd(q.v,Q(500)),Q(-(12*N+36))),Q(N-1,N)); return r.p>0&&qf(r)>=4*(N-1)&&qf(r)<=80&&nice(r); }; const N=pk([2,3,4,5].filter(ok)); return N?{N}:null; },
  p=>'that is the weight on a run of '+p.N+' neighbouring axles; run backwards, the bridge formula gives the least length the run needs: take the weight over 500, less 12 times '+p.N+' and less 36, then multiply by '+(p.N-1)+' over '+p.N+': find that length in feet',
  (p,x)=>qm(qa(qd(x,Q(500)),Q(-(12*p.N+36))),Q(p.N-1,p.N)),
  (p,x)=>V3_r09auto3(qm(qa(qd(x,Q(500)),Q(-(12*p.N+36))),Q(p.N-1,p.N)),[[qa(qd(x,Q(500)),Q(-(12*p.N+36))),'the last step, times '+(p.N-1)+' over '+p.N+', is left out'],[qm(qa(qd(x,Q(500)),Q(-(12*p.N+36))),Q(p.N,p.N-1)),'the last fraction is not turned over in the undo'],[qm(qa(qd(x,Q(500)),Q(-12*p.N)),Q(p.N-1,p.N)),'the 36 is not taken off']]));
//@src
S('9·auto3.s_truck','9·auto3','pounds','a loaded truck at the scale',()=>{ const n=pk([20000,24000,30000,36000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded truck at '+AT()+': '+n.toLocaleString('en-US')+' pounds.'}; });
S('9·auto3.s_run','9·auto3','feet','a run of axles',()=>{ const n=pk([4,19,23,30,34,49,51,53]), w=pk(WHO); return {v:Q(n),story:w+' measures a rig’s axles at '+AT()+': from the first axle of a run to its last is '+n+' feet.'}; });
S('9·auto3.s_rig','9·auto3','pounds','a loaded semitrailer',()=>{ const n=pk([30000,40000,50000,60000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded semitrailer at '+AT()+': '+n.toLocaleString('en-US')+' pounds.'}; });
S('9·auto3.s_pin','9·auto3','pounds','a pin load',()=>{ const n=pk([10000,16000,20000,25000,30000]), w=pk(WHO); return {v:Q(n),story:w+' reads the load on a tractor’s fifth wheel at '+AT()+': '+n.toLocaleString('en-US')+' pounds.'}; });
