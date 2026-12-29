/* 21·inde How Long Does a Rotary Table Rest at Each Station? (industrial engineering, rung 21). Techniques: index-dwell, slot-angle,
   slotted-wheel, cam-indexer, layout, pick-and-place. Numbers only from the page: index 0.6 s, slowest station 1.6 s, cycle 2.2 s;
   a slotted wheel of n slots indexes for (n − 2)/(2n) of each driver turn (a quarter for four, a third for six); its average swing over
   the index is 2/(n − 2) times the driver's; a cam's peak acceleration goes as one over the index time squared; a dial's rim is n
   times the pitch (0.3 m); a stroke that reaches top speed v at acceleration a takes s/v + v/a (1 m/s, 10 m/s²). Other sizes are cases.
   No link: the pin radius c sin(π/n) and the dial's radius np/(2π) carry π or a root (21·eng12 already links the six-slot crank);
   the peak swing a/(c − a) is exact only for six slots; a short stroke's 2√(s/a) carries a root. */
//@nl
const W_r21inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const K_r21inde=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* index-dwell: parts an hour from the slowest station's time and the index */
nl('21·inde.rate',{cite:'the index-dwell technique',mk:()=>({i:pick([Q(1),Q(2),Q(1,2)])}),
  say:(p,x,nm)=>'on a rotary indexing table the slowest station needs '+nm+' seconds, and the table takes '+qs(p.i)+' second'+(qe(p.i,Q(1))||p.i.q>1?'':'s')+' to index between rests; every station works in the same rest and one part comes off each cycle: give the parts made in an hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(601))?K_r21inde(qd(Q(3600),qa(x,p.i))):null,
  w:(x,p)=>W_r21inde(qd(Q(3600),qa(x,p.i)),[['the index is forgotten, as if stations worked while the table moves',qd(Q(3600),x)],['the minutes in an hour are used, not the seconds',qd(Q(60),qa(x,p.i))],['the index is counted twice',qd(Q(3600),qa(x,qm(p.i,Q(2))))]]),
  ln:(x,p,r)=>'cycle = '+qs(x)+' + '+qs(p.i)+' = '+qs(qa(x,p.i))+' s; 3600 ÷ '+qs(qa(x,p.i))+' = '+r});
/* slot-angle: the share of each driver turn spent indexing */
nl('21·inde.share',{cite:'the slot-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a slotted wheel has '+nm+' slots, and its pin enters each slot along the slot, so the driver turns through π − 2π/n while it drives; give the share of each driver turn spent indexing',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24?Q(n-2,2*n):null; },
  w:x=>{ const n=x.p; return W_r21inde(Q(n-2,2*n),[['the dwell’s share is given instead',Q(n+2,2*n)],['the driver’s angle is set over half a turn, not a whole one',Q(n-2,n)],['the share is taken as one slot’s share of a turn',Q(1,n)],['the index is taken as half of every turn',Q(1,2)]]); },
  ln:(x,p,r)=>'(π − 2π/'+qs(x)+') ÷ 2π = ('+qs(x)+' − 2)/(2 · '+qs(x)+') = '+r});
/* slotted-wheel: the wheel's average swing over the index, as times the driver's speed */
nl('21·inde.avg',{cite:'the slotted-wheel technique',mk:()=>({}),
  say:(p,x,nm)=>'a slotted wheel of '+nm+' slots turns one step, 2π/n, while its driver turns π − 2π/n; give the wheel’s average speed over the index, as times the driver’s',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24?Q(2,n-2):null; },
  w:x=>{ const n=x.p; return W_r21inde(Q(2,n-2),[['the ratio is turned upside down',Q(n-2,2)],['the step is taken over the driver’s whole turn',Q(1,n)],['the step is taken as π/n, half a step',Q(1,n-2)],['the wheel is taken to keep pace with the driver',Q(1)]]); },
  ln:(x,p,r)=>'(2π/'+qs(x)+') ÷ (π − 2π/'+qs(x)+') = 2/('+qs(x)+' − 2) = '+r});
/* cam-indexer: peak acceleration goes as one over the index time squared */
nl('21·inde.cam',{cite:'the cam-indexer technique',mk:()=>({k:pick([2,3]),up:pick([0,1,1])}),
  say:(p,x,nm)=>'a cam indexer turns a table with a peak acceleration of '+nm+' radians a second squared; the index time is made '+(p.up?p.k+' times shorter':p.k+' times longer')+', the same smooth law kept: give the new peak acceleration',
  f:(x,p)=>qpos(x)?K_r21inde(p.up?qm(x,Q(p.k*p.k)):qd(x,Q(p.k*p.k))):null,
  w:(x,p)=>{ const k=Q(p.k), k2=Q(p.k*p.k); return W_r21inde(p.up?qm(x,k2):qd(x,k2),[['the acceleration is taken to go as one over the time, not its square',p.up?qm(x,k):qd(x,k)],['the square is applied the wrong way',p.up?qd(x,k2):qm(x,k2)],['the time is cubed',p.up?qm(x,Q(p.k*p.k*p.k)):qd(x,Q(p.k*p.k*p.k))]]); },
  ln:(x,p,r)=>'peak ∝ 1/T²: '+qs(x)+(p.up?' × ':' ÷ ')+p.k+'² = '+r});
sd('21·inde.counts','21·inde','slots, seconds and accelerations',()=>pick([3,4,5,6,8,10,12,2,4,6,12]));
//@st
const D4_r21inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D4_r21inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21inde=(a,b)=>qa(a,qm(b,Q(-1)));
/* index-dwell: the slowest station's time plus the index gives the cycle */
T('21·inde.cycle','21·inde','seconds','seconds','the index-dwell technique',
  q=>{ const c=pk([[Q(1,2),'0.5'],[Q(3,5),'0.6'],[Q(4,5),'0.8'],[Q(1),'1']].filter(([i])=>qf(q.v)<=60&&D4_r21inde(qa(q.v,i)))); return c?{i:c[0],s:c[1]}:null; },
  p=>'that is the time the slowest station of a rotary indexing table needs, so the table rests that long, and it then takes '+p.s+' s to index, with no station working while it moves: find one cycle in seconds',
  (p,x)=>qa(x,p.i),
  (p,x)=>V_r21inde(qa(x,p.i),[[qm(x,Q(2)),'the slowest station is counted twice and the index left out'],[qa(x,qm(p.i,Q(2))),'the index is counted twice'],[sub_r21inde(x,p.i),'the index is taken off the rest, as if it overlapped'],[x,'the rest alone is taken as the cycle']]),{par:1});
/* slot-angle: a driver turn's time to the index time, (n − 2)/(2n) of it */
T('21·inde.index','21·inde','seconds','seconds','the slot-angle technique',
  q=>{ const n=pk([4,6,8,10].filter(n=>qf(q.v)<=120&&D4_r21inde(qm(q.v,Q(n-2,2*n))))); return n?{n}:null; },
  p=>'that is the time of one turn of the driving disc of a slotted wheel with '+p.n+' slots; the pin enters along each slot, so the wheel indexes for ('+p.n+' − 2)/(2 · '+p.n+') of each turn: find the index time in seconds',
  (p,x)=>qm(x,Q(p.n-2,2*p.n)),
  (p,x)=>V_r21inde(qm(x,Q(p.n-2,2*p.n)),[[qm(x,Q(p.n+2,2*p.n)),'the dwell is found instead of the index'],[qm(x,Q(1,p.n)),'the index is taken as one slot’s share of the turn'],[qm(x,Q(p.n-2,p.n)),'the 2 under the n is forgotten'],[qd(x,Q(2)),'the index is taken as half of every turn']]));
/* layout: a station's pitch to the rim of a dial carrying n stations */
T('21·inde.rim','21·inde','millimetres','metres','the layout technique',
  q=>{ const n=pk([8,12,16,20,24].filter(n=>qf(q.v)>=50&&qf(q.v)<=1000&&D4_r21inde(qm(q.v,Q(n,1000))))); return n?{n}:null; },
  p=>'that is the stretch of rim each station takes on a round dial, its pitch, and the dial carries '+p.n+' stations: find the length of the rim in metres',
  (p,x)=>qm(x,Q(p.n,1000)),
  (p,x)=>V_r21inde(qm(x,Q(p.n,1000)),[[qm(x,Q(p.n-1,1000)),'the gap after the last station is left out, as on a straight line'],[qm(x,Q(p.n,2000)),'the rim is taken as half the stations’ pitches'],[qm(x,Q(p.n,100)),'a millimetre is taken as a hundredth of a metre']]));
/* pick-and-place: a stroke that reaches top speed 1 m/s at acceleration a takes s/v + v/a */
T('21·inde.stroke','21·inde','millimetres','milliseconds','the pick-and-place technique',
  (q,c)=>{ const a=pk([5,10,20].filter(a=>qf(q.v)>=1000/a&&qf(q.v)<=2000&&D4_r21inde(qa(q.v,Q(1000/a))))); return a?{a}:null; },
  p=>'that is the stroke of one axis of a pick-and-place arm whose servo runs at up to 1 m/s and speeds up and slows down at '+p.a+' m/s²; the stroke is long enough to reach top speed, so it takes s/v + v/a: find its time in milliseconds',
  (p,x)=>qa(x,Q(1000/p.a)),
  (p,x)=>V_r21inde(qa(x,Q(1000/p.a)),[[x,'the speeding up and slowing down are left out, as if it ran at top speed throughout'],[qa(x,Q(2000/p.a)),'the speeding up and the slowing down are each counted as v/a'],[qa(qm(x,Q(2)),Q(1000/p.a)),'the stroke is counted out and back']]),{par:1});
//@src
S('21·inde.s_slow','21·inde','seconds','the slowest station on a dial',()=>{ const n=pk([[Q(8,5),'1.6'],[Q(2),'2'],[Q(3),'3'],[Q(6,5),'1.2'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:n[0],story:w+' times the slowest station of an assembly dial at '+AT()+': it needs '+n[1]+' seconds.'}; });
S('21·inde.s_pitch','21·inde','millimetres','a station’s stretch of rim',()=>{ const n=pk([200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' measures an assembly dial at '+AT()+': each station takes '+n+' mm of its rim.'}; });
