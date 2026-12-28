/* 17·bio11 How Do You Track a Tracer That Is Decaying? (lab and field methods, rung 17). Techniques: decay-correction, counted-curve,
   positron-scan, two-beam, echo-length, depth-gain, speckle. Numbers only from the page: corrected count = count ÷ surviving fraction;
   the raw rate is the region's own rate plus the decay rate (13.5 seen, 20.4 decay, 40 own); areas by strips five minutes apart,
   0, 40, 90, 120, 140 giving 1600; 2.5 over a recovery factor 0.625 giving 4; c Δt over 2 nearer the detector; sound about 1,532 m/s in
   the watery parts, 1,641 in the lens, 1,550 as one average, thickness speed × time ÷ 2; 0.5 dB a cm a MHz one way, there and back;
   speckles 20.0 mm apart closing at 12 mm a second, 0.6 a second. Light runs 300 mm a nanosecond (a textbook constant). Half-lives that
   divide the time exactly (20 and 110 minutes), seen half-times, readings, recovery factors and depths are made-up cases.
   No link: the two-beam technique solves two readings at once for two thicknesses; one amount in and one out would hand over the answer. */
//@nl
const W_r17bio11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* counted-curve: the area under a corrected curve by strips, the spacing times (half the ends plus the middle readings) */
const C_r17bio11=[[0,4,9,12,14],[0,6,13,17,19],[0,2,6,8,10],[0,5,8,10,11],[2,6,9,11,12]];
const A_r17bio11=v=>qa(Q(v[1]+v[2]+v[3]),Q(v[0]+v[4],2));
nl('17·bio11.area',{cite:'the counted-curve technique',mk:()=>({v:pick(C_r17bio11)}),
  say:(p,x,nm)=>'a region’s counts, corrected for decay, read '+p.v.join(', ')+' at frames '+nm+' minutes apart; give the area under the early curve by strips',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=20?qm(x,A_r17bio11(p.v)):null; },
  w:(x,p)=>W_r17bio11(qm(x,A_r17bio11(p.v)),[['the end readings are counted whole, not halved',qm(x,Q(p.v.reduce((a,b)=>a+b,0)))],['the end readings are left out',qm(x,Q(p.v[1]+p.v[2]+p.v[3]))],['the frame spacing is left out',A_r17bio11(p.v)],['the spacing is added, not multiplied',qa(x,A_r17bio11(p.v))]]),
  ln:(x,p,r)=>qs(x)+' × ('+p.v[0]+'/2 + '+p.v[1]+' + '+p.v[2]+' + '+p.v[3]+' + '+p.v[4]+'/2) = '+r});
/* positron-scan: a small spot's uptake ratio, as it reads, over the recovery factor measured on a vial of its size */
nl('17·bio11.uptake',{cite:'the positron-scan technique',mk:()=>({r:pick([Q(5,8),Q(1,2),Q(3,4),Q(2,5),Q(4,5),Q(1,4)])}),
  say:(p,x,nm)=>'a small spot reads an uptake ratio of '+nm+', its tracer per gram over the tracer fed per gram, both corrected to one clock; a vial of known strength its size reads '+qs(p.r)+' of its strength; give the spot’s fair uptake ratio',
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qd(x,p.r):null,
  w:(x,p)=>W_r17bio11(qd(x,p.r),[['the reading is multiplied by the recovery factor',qm(x,p.r)],['the blur is left uncorrected',x],['the ratio is turned over',qd(p.r,x)],['the reading is divided by the share lost, not the share recovered',qd(x,qsub(Q(1),p.r))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.r)+' = '+r});
/* speckle: the stretch, change in distance over the distance at rest, for marks closing at a steady speed */
nl('17·bio11.speck',{cite:'the speckle technique',mk:()=>pick([{v:12,t:Q(1,4)},{v:4,t:Q(1,2)},{v:6,t:Q(1,2)},{v:8,t:Q(1,4)},{v:3,t:Q(1)},{v:10,t:Q(1,5)},{v:2,t:Q(1)}]),
  say:(p,x,nm)=>'two speckles riding in a muscle sit '+nm+' mm apart at rest and close on each other at '+p.v+' mm a second for '+(qe(p.t,Q(1))?'1 second':qs(p.t)+' of a second')+'; give the size of the stretch, the change in their distance over their distance at rest',
  f:(x,p)=>{ const d=qm(Q(p.v),p.t); return qpos(x)&&qlt(d,x)&&qlt(x,Q(200))?qd(d,x):null; },
  w:(x,p)=>{ const d=qm(Q(p.v),p.t); return W_r17bio11(qd(d,x),[['the time is left out, giving the stretch rate',qd(Q(p.v),x)],['the change is divided by the distance at the end, not at rest',qlt(d,x)?qd(d,qsub(x,d)):null],['the change is not divided by the distance',d],['the distance is turned over the change',qd(x,d)]]); },
  ln:(x,p,r)=>{ const d=qm(Q(p.v),p.t); return 'change '+p.v+' × '+qs(p.t)+' = '+qs(d)+' mm; '+qs(d)+' ÷ '+qs(x)+' = '+r; }});
sd('17·bio11.counts','17·bio11','frame spacings, readings and distances',()=>pick([pick([1,2,5,10]),pick([Q(5,2),2,3,Q(3,2),4]),pick([10,20,15,24,30])]));
//@st
const F_r17bio11=a=>a.p/a.q;
const SI_r17bio11=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17bio11=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17bio11(v);
const V_r17bio11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17bio11(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r17bio11=(a,b)=>qa(a,qm(b,Q(-1)));
const T0_r17bio11=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17bio11(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* decay-correction: a count n half-lives after the start, divided by the surviving fraction 1/2ⁿ */
T('17·bio11.correct','17·bio11','thousand counts a second','thousand counts a second','the decay-correction technique',
  (q,c)=>{ if(!OK_r17bio11(q.v)||F_r17bio11(q.v)>5000) return null; const m=pk([[20,1],[20,2],[20,3],[110,1],[110,2]].filter(([h,n])=>OK_r17bio11(qm(q.v,Q(Math.pow(2,n)))))); return m?{h:m[0],n:m[1],t:m[0]*m[1]}:null; },
  p=>'that is a count taken '+p.t+' minutes after the start from a tracer whose half-life is '+p.h+' minutes; to state it as if no atom had decayed, divide it by the share surviving: find the corrected count',
  (p,x)=>qm(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r17bio11(qm(x,Q(Math.pow(2,p.n))),[[qd(x,Q(Math.pow(2,p.n))),'the count is multiplied by the surviving share, which decays it twice'],[x,'the count is left uncorrected'],[qm(x,Q(2*p.n)),'the half-lives are doubled, not 2 raised to them'],[qm(x,Q(Math.pow(2,p.n+1))),'one half-life too many is counted']]));
/* counted-curve: the half-time seen in raw counts to the region's own half-time, the rates taken apart */
T('17·bio11.own','17·bio11','minutes','minutes','the counted-curve technique',
  (q,c)=>{ if(!OK_r17bio11(q.v)) return null; const h=pk([20,30,60,110].filter(h=>F_r17bio11(q.v)<h&&OK_r17bio11(qd(qm(q.v,Q(h)),M_r17bio11(Q(h),q.v)))&&F_r17bio11(qd(qm(q.v,Q(h)),M_r17bio11(Q(h),q.v)))<=600)); return h?{h}:null; },
  p=>'that is the half-time seen in a region’s raw counts of a tracer whose own half-life is '+p.h+' minutes; the raw rate is the region’s leaving rate plus the decay rate, each a rate of ln 2 over its half-time: find the region’s own half-time, in minutes',
  (p,x)=>qd(qm(x,Q(p.h)),M_r17bio11(Q(p.h),x)),
  (p,x)=>V_r17bio11(qd(qm(x,Q(p.h)),M_r17bio11(Q(p.h),x)),[[x,'the raw half-time is taken as the region’s own'],[M_r17bio11(Q(p.h),x),'the half-times are taken apart, not the rates'],[qd(qm(x,Q(p.h)),qa(Q(p.h),x)),'the rates are added, not taken apart'],[qa(x,Q(p.h)),'the half-times are added']]));
/* positron-scan: the gap in arrival time to how far the decay sat from the middle of the line, c Δt ÷ 2 */
T('17·bio11.flight','17·bio11','nanoseconds','millimetres','the positron-scan technique',
  (q,c)=>OK_r17bio11(q.v)&&F_r17bio11(q.v)<=6&&OK_r17bio11(qm(q.v,Q(150)))?{}:null,
  ()=>'that is how much sooner one of a decay’s two flashes reaches its detector than the other; light runs 300 mm a nanosecond, and the decay sat light’s speed times the gap over 2 nearer that detector than the line’s middle: find how far, in millimetres',
  (p,x)=>qm(x,Q(150)),
  (p,x)=>V_r17bio11(qm(x,Q(150)),[[qm(x,Q(300)),'the distance is not halved'],[qm(x,Q(75)),'the gap is halved twice'],[qm(x,Q(3,10)),'light is taken as 0.3 mm a nanosecond']]));
/* echo-length: an echo time across one layer, there and back, to its thickness, speed × time ÷ 2 */
T('17·bio11.echo','17·bio11','microseconds','millimetres','the echo-length technique',
  (q,c)=>{ if(!OK_r17bio11(q.v)||F_r17bio11(q.v)>400) return null; const e=F_r17bio11(q.v)<=40; const m=pk([[1532,'the watery part of an eye',e],[1641,'an eye’s lens',e],[1550,'one average speed for an eye of ordinary build',e],[1540,'soft tissue, the usual average',true],[1500,'water',true]].filter(m=>m[2]&&OK_r17bio11(qm(q.v,Q(m[0],2000))))); return m?{s:m[0],l:m[1]}:null; },
  p=>'that is the echo time across one layer, there and back, where sound runs about '+p.s.toLocaleString('en-US')+' metres a second ('+p.l+'), a millimetre a microsecond for each 1,000 metres a second; a layer’s thickness is speed times time over 2: find it in millimetres',
  (p,x)=>qm(x,Q(p.s,2000)),
  (p,x)=>V_r17bio11(qm(x,Q(p.s,2000)),[[qm(x,Q(p.s,1000)),'the time is there and back, but is not halved'],[qm(x,Q(p.s,4000)),'the time is halved twice'],[qm(x,Q(p.s===1641?1532:1641,2000)),'the speed of another layer is used'],[qm(x,Q(p.s,2)),'the speed is not turned into millimetres a microsecond']]));
/* depth-gain: a depth to the decibels an echo has lost there and back, 0.5 dB a cm a MHz each way */
T('17·bio11.gain','17·bio11','centimetres','decibels','the depth-gain technique',
  (q,c)=>{ if(!OK_r17bio11(q.v)||F_r17bio11(q.v)>20) return null; const f=pk([2,3,5,7,10].filter(f=>OK_r17bio11(qm(q.v,Q(f)))&&F_r17bio11(q.v)*f<=150)); return f?{f}:null; },
  p=>'that is the depth of an echo below the skin, scanned with a probe of '+p.f+' megahertz; sound fades about 0.5 decibel for each centimetre and each megahertz, one way, and the echo crosses the tissue twice: find the decibels the scanner must add back',
  (p,x)=>qm(x,Q(p.f)),
  (p,x)=>V_r17bio11(qm(x,Q(p.f)),[[qm(x,Q(p.f,2)),'the loss is counted one way only'],[qm(x,Q(2*p.f)),'the 0.5 decibel is taken as 1'],[x,'the frequency is left out'],[qa(x,Q(p.f)),'the frequency is added, not multiplied']]));
}
//@src
S('17·bio11.s_leaf','17·bio11','thousand counts a second','a counter over a fed leaf',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads a counter over a leaf fed a short-lived tracer at '+AT()+': '+n+' thousand counts a second.'}; });
S('17·bio11.s_eye','17·bio11','microseconds','an echo through an eye',()=>{ const n=pk([4,5,6,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' times an echo across one layer of an eye at '+AT()+': '+n+' microseconds there and back.'}; });
