/* 12·marine4 Why Does a Ship Sink Lower in Shallow Water? (boats and ships, rung 12). Techniques: squat, squat-rule, bank,
   keel-water, safe-speed. Numbers only from the page: a hull 45 m by 14 m in a channel 300 m by 16 m at 5 m/s; fullness 0.85 and
   0.65; squat = fullness × knots² over 100 in open shallow water, over 50 in a narrow channel; 6 m/s against 5.5 m/s by a bank, a
   side of 600 m²; chart 14.0 m, tide 1.5 m, draught 13.2 m, 280 mm from sea water 1025 to fresh 1000, dock water 1010, 0.17 m;
   least water a tenth of the draught. Other channels, hulls, speeds and ships are made-up cases. The bank link takes the canal as
   fresh water, 1000 kg a cubic metre, so half the density times the speeds squared comes out in kilopascals. All techniques linked. */
//@st
const D_r12marine4=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r12marine4=a=>a.p/a.q, sub_r12marine4=(a,b)=>qa(a,qn(b));
const SI_r12marine4=v=>{ if(!v||!(v.p>0)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r12marine4=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r12marine4(v)>99999||qe(v,r)||(si&&!SI_r12marine4(v))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r12marine4=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* squat: the ship's speed to the water's speed past the hull, the channel's section over the room the hull leaves */
T('12·marine4.past','12·marine4','metres a second','metres a second','the squat technique',
  q=>{ const v=F_r12marine4(q.v); if(v<1||v>12) return null; const c=pk([[300,16,48,10],[200,12,40,12],[150,12,45,10],[240,10,40,10],[300,16,40,12]].filter(([W,D,b,t])=>{ const r=qm(q.v,Q(W*D,W*D-b*t)); return SI_r12marine4(r)&&nice(r); })); return c?{W:c[0],D:c[1],b:c[2],t:c[3]}:null; },
  p=>'that is the speed of a ship '+p.b+' m across and '+p.t+' m deep in the water, steaming up a channel '+p.W+' m wide and '+p.D+' m deep; seen from the ship the water comes at that speed and must pass through the room her hull leaves, the same flow through each section: find the water’s speed past the hull, in metres a second',
  (p,x)=>qm(x,Q(p.W*p.D,p.W*p.D-p.b*p.t)),
  (p,x)=>V_r12marine4(qm(x,Q(p.W*p.D,p.W*p.D-p.b*p.t)),[[qm(x,Q(p.W*p.D-p.b*p.t,p.W*p.D)),'the water is taken to slow in the narrow room'],[qm(x,Q(p.W*p.D,p.b*p.t)),'the channel’s section is put over the hull’s, not over the room left'],[qm(x,Q(p.W*p.D+p.b*p.t,p.W*p.D)),'the blockage share is added on, not divided out'],[x,'the water is taken to pass at the ship’s own speed']],1));
/* squat-rule: knots to the greatest squat, fullness × knots² over 100 or 50 */
T('12·marine4.squat','12·marine4','knots','metres','the squat-rule technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>16) return null; const k=pk([[Q(17,20),100],[Q(13,20),100],[Q(4,5),50],[Q(3,5),50],[Q(7,10),100],[Q(17,20),50]].filter(([b,d])=>SI_r12marine4(qd(qm(b,qm(q.v,q.v)),Q(d))))); return k?{b:k[0],d:k[1]}:null; },
  p=>'that is the speed of a ship of fullness '+D_r12marine4(p.b)+' in '+(p.d===100?'open shallow water':'a narrow channel')+'; the pilots’ rule gives her greatest squat in metres as the fullness times the speed in knots squared over '+p.d+': find that squat, in metres',
  (p,x)=>qd(qm(p.b,qm(x,x)),Q(p.d)),
  (p,x)=>V_r12marine4(qd(qm(p.b,qm(x,x)),Q(p.d)),[[qd(qm(p.b,x),Q(p.d)),'the speed is not squared'],[qd(qm(p.b,qm(x,x)),Q(150-p.d)),'the other water’s divisor is used'],[qd(qm(x,x),Q(p.d)),'the fullness is left out'],[qd(qm(p.b,qm(x,x)),Q(2*p.d)),'half the speed is taken to give half the squat']],1));
/* safe-speed: the squat allowed to the fastest safe speed, the root of the divisor times the squat over the fullness */
T('12·marine4.safe','12·marine4','metres','knots','the safe-speed technique',
  (q,c)=>{ const s=F_r12marine4(q.v); if(s<=0||s>2) return null; const k=pk([[Q(4,5),100],[Q(1,2),50],[Q(1,2),100],[Q(4,5),50],[Q(16,25),100],[Q(9,10),100]].filter(([b,d])=>{ const v=RT_r12marine4(qd(qm(Q(d),q.v),b)); return v&&v.q===1&&v.p>=2&&v.p<=20; })); return k?{b:k[0],d:k[1]}:null; },
  p=>'that is all the squat left to a ship once her still draught and the port’s least water are taken from the depth; her fullness is '+D_r12marine4(p.b)+' and the pilots’ rule there gives squat in metres as the fullness times the speed in knots squared over '+p.d+': find the fastest safe speed, in knots',
  (p,x)=>RT_r12marine4(qd(qm(Q(p.d),x),p.b)),
  (p,x)=>{ const r=qd(qm(Q(p.d),x),p.b), v=RT_r12marine4(r); return V_r12marine4(v,[[r,'the root is not taken, so the speed squared is given'],[qd(r,Q(2)),'the speed squared is halved instead of rooted'],[qd(v,Q(2)),'the knots are halved, as if changed to metres a second'],[qm(v,Q(2)),'the speed is doubled, metres a second read as knots']]); });
/* bank: the speed beside the hull on the bank side to the pressure difference across her, half the density times the speeds squared */
T('12·marine4.press','12·marine4','metres a second','kilopascals','the bank technique',
  (q,c)=>{ const v=F_r12marine4(q.v); if(v<2||v>15) return null; const d=pk([Q(1,2),Q(1)].filter(d=>{ const r=qd(sub_r12marine4(qm(q.v,q.v),qm(sub_r12marine4(q.v,d),sub_r12marine4(q.v,d))),Q(2)); return SI_r12marine4(r); })); return d?{d}:null; },
  p=>'that is the water’s speed between a ship’s after body and the near bank of a fresh-water canal, 1000 kg a cubic metre, and on her open side it runs '+D_r12marine4(p.d)+' m/s slower; along the flow the pressure plus half the density times the speed squared stays the same: find how much lower the pressure is on the bank side, in kilopascals',
  (p,x)=>qd(sub_r12marine4(qm(x,x),qm(sub_r12marine4(x,p.d),sub_r12marine4(x,p.d))),Q(2)),
  (p,x)=>{ const u=sub_r12marine4(x,p.d); return V_r12marine4(qd(sub_r12marine4(qm(x,x),qm(u,u)),Q(2)),[[qd(qm(p.d,p.d),Q(2)),'the difference of the speeds is squared, not the difference of their squares'],[sub_r12marine4(qm(x,x),qm(u,u)),'the half is left out'],[qd(qm(x,x),Q(2)),'the open side’s flow is left out'],[qd(qm(u,u),Q(2)),'the open side’s speed is used alone']],1); });
/* bank: the pressure difference to the sideways pull on the after body, times the side it acts on */
T('12·marine4.side','12·marine4','kilopascals','kilonewtons','the bank technique',
  q=>{ if(F_r12marine4(q.v)>50) return null; const c=pk([[50,12],[40,10],[30,10],[50,10],[60,12]].filter(([L,t])=>SI_r12marine4(qm(q.v,Q(L*t))))); return c?{L:c[0],t:c[1]}:null; },
  p=>'that is how much lower the pressure is beside a ship’s after body on the side of a near bank, acting on a stretch of hull side '+p.L+' m long and '+p.t+' m deep: find the pull toward the bank, in kilonewtons',
  (p,x)=>qm(x,Q(p.L*p.t)),
  (p,x)=>V_r12marine4(qm(x,Q(p.L*p.t)),[[qm(x,Q(p.L)),'the depth of the side is left out'],[qm(x,Q(p.L*p.t,2)),'the pressure difference is halved, as if shared by the two sides'],[qd(x,Q(p.L*p.t)),'the pressure is divided by the side, not multiplied'],[qm(x,Q(2*(p.L+p.t))),'the side’s edge is measured round, not its area']],1));
/* keel-water: the depth available to the water under the keel, less draught, density sinkage and squat */
T('12·marine4.keel','12·marine4','metres','metres','the keel-water technique',
  q=>{ const D=F_r12marine4(q.v); if(D<8||D>100) return null; const c=pk([[Q(66,5),Q(21,50),Q(17,100)],[Q(12),Q(1,2),Q(1,5)],[Q(10),Q(2,5),Q(1,10)],[Q(8),Q(3,10),Q(1,10)],[Q(11),Q(1,2),Q(1,10)],[Q(13),Q(3,4),Q(1,4)]].filter(([T,s,d])=>{ const v=sub_r12marine4(sub_r12marine4(sub_r12marine4(q.v,T),s),d); return v.p>0&&qe(qa(qa(qa(v,T),s),d),q.v)&&SI_r12marine4(v)&&F_r12marine4(v)>=1/10&&F_r12marine4(v)<=90; })); return c?{T:c[0],s:c[1],d:c[2]}:null; },
  p=>'that is the depth available, chart and tide together, to a ship drawing '+D_r12marine4(p.T)+' m in sea water; the lighter dock water sinks her a further '+D_r12marine4(p.d)+' m, and at her planned speed she squats '+D_r12marine4(p.s)+' m: find the water under her keel, in metres',
  (p,x)=>sub_r12marine4(sub_r12marine4(sub_r12marine4(x,p.T),p.s),p.d),
  (p,x)=>V_r12marine4(sub_r12marine4(sub_r12marine4(sub_r12marine4(x,p.T),p.s),p.d),[[sub_r12marine4(x,p.T),'only the draught is taken off'],[sub_r12marine4(sub_r12marine4(x,p.T),p.s),'the lighter water’s sinkage is forgotten'],[qa(sub_r12marine4(sub_r12marine4(x,p.T),p.d),p.s),'the squat is added, as if the ship rose at speed'],[sub_r12marine4(sub_r12marine4(x,p.T),p.d),'the squat is forgotten']],1),{par:1});
/* keel-water: the fresh water allowance to the sinkage in dock water, by its share of the 25 between sea and fresh */
T('12·marine4.dense','12·marine4','millimetres','millimetres','the keel-water technique',
  q=>{ const a=F_r12marine4(q.v); if(a<20||a>1000) return null; const r=pk([1010,1015,1020,1005].filter(r=>SI_r12marine4(qm(q.v,Q(1025-r,25))))); return r?{r}:null; },
  p=>'that is a ship’s fresh water allowance from her load line book, how much deeper she floats in fresh water of 1000 kg a cubic metre than in sea water of 1025; the dock water is '+p.r.toLocaleString('en-US')+' kg a cubic metre and takes its share of that change: find how much deeper she floats in the dock than at sea, in millimetres',
  (p,x)=>qm(x,Q(1025-p.r,25)),
  (p,x)=>V_r12marine4(qm(x,Q(1025-p.r,25)),[[x,'the whole allowance is used, as if the dock were fresh'],[qm(x,Q(p.r-1000,25)),'the share is counted from the fresh water side'],[qm(x,Q(1025-p.r,1000)),'the difference is put over the density, not over the 25 between sea and fresh'],[qm(x,Q(25,1025-p.r)),'the share is turned upside down']],1));
//@src
S('12·marine4.s_speed','12·marine4','knots','a ship’s planned speed',()=>{ const n=pk([6,8,10,12,14]), w=pk(WHO); return {v:Q(n),story:w+' plans a ship’s run up a dredged channel at '+AT()+': '+n+' knots.'}; });
S('12·marine4.s_allow','12·marine4','millimetres','a fresh water allowance',()=>{ const n=pk([150,200,250,280,300]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s fresh water allowance from her load line book at '+AT()+': '+n+' mm.'}; });
S('12·marine4.s_left','12·marine4','metres','the squat a ship may have',()=>{ const n=pk([Q(1,4),Q(1,2),Q(1),Q(4,5),Q(1,5),Q(2)]), w=pk(WHO); return {v:n,story:w+' works out the squat a ship may have on the tide at '+AT()+': '+D_r12marine4(n)+' m.'}; });
