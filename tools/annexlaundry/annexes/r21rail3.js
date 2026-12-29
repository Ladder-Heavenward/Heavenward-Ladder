/* 21·rail3 How Is a Curve Canted and Eased? (trains, rung 21). Techniques: cant-window, ramp, shift, gauge-opening.
   Numbers only from the page: rail heads 1500 mm apart, balancing rise spacing × v²/(gR) with g = 9.8 m/s² (textbook); shortfall and
   surplus limits 110 mm, cap on cant 150 mm (142 ≤ C ≤ 150); twist 1 in 400 (58 m for 145 mm), roll 35 mm of cant a second
   (44.4 m/s × 145 ÷ 35); shift L²/(6R) − L²/(8R) = L²/(24R) (twice the ramp, four times the shift); gauge opening b²/(8R) less twice the
   flange play (4 m at 100 m: 20 − 2 × 8 = 4 mm). Other speeds, radii, twists and plays are cases.
   No separate link: the jerk limit of the ramp technique is the same sum as the roll limit with the shortfall in place of the cant. */
//@nl
const W_r21rail3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21rail3=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* cant-window: the highest cant is the lower of the cap and the slow train's rise plus the surplus limit */
nl('21·rail3.top',{cite:'the cant-window technique',mk:()=>({c:pick([150,150,160])}),
  say:(p,x,nm)=>'a slow train’s balancing rise on a curve is '+nm+' mm; the line lets the cant stand at most 110 mm above a slow train’s rise and caps the cant at '+p.c+' mm; give the highest cant that may be laid, in mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?R_r21rail3(qlt(qa(x,Q(110)),Q(p.c))?qa(x,Q(110)):Q(p.c)):null,
  w:(x,p)=>{ const r=qlt(qa(x,Q(110)),Q(p.c))?qa(x,Q(110)):Q(p.c); return W_r21rail3(r,[['the cap is forgotten',qa(x,Q(110))],['the surplus limit is forgotten, the cap alone taken',Q(p.c)],['the limit is taken off the slow train’s rise, as for the fast train',qlt(Q(110),x)?qa(x,Q(-110)):null],['the slow train’s rise is laid as it is',x],['the cap and the limit are added',Q(p.c+110)]]); },
  ln:(x,p,r)=>'the lower of '+p.c+' and '+qs(x)+' + 110 = '+r});
/* shift: a ramp k times as long needs k² times the shift */
nl('21·rail3.square',{cite:'the shift technique',mk:()=>({}),
  say:(p,x,nm)=>'the easing ramp at the end of a curve is made '+nm+' times as long; give the factor by which the shift of the circle grows',
  f:x=>qpos(x)&&!qe(x,Q(1))&&x.p<=12&&x.q<=4?R_r21rail3(qm(x,x)):null,
  w:x=>W_r21rail3(qm(x,x),[['the shift is taken to grow as the ramp: twice the ramp, twice the shift',x],['the factor is doubled, not squared',qm(x,Q(2))],['the shift is taken to grow as the cube',qm(qm(x,x),x)],['a longer ramp is taken to need less shift',qd(Q(1),x)]]),
  ln:(x,p,r)=>'shift ∝ L²: '+qs(x)+'² = '+r});
sd('21·rail3.counts','21·rail3','slow trains’ rises and ramp factors',()=>pick([pick([20,30,35,40,50,63]),pick([2,3,Q(3,2),Q(1,2),Q(4,3)])]));
//@st
const F_r21rail3=a=>a.p/a.q, sub_r21rail3=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const OK_r21rail3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000) return false; for(const E of [-9,-6,-3,0,3,6,9]){ let n=v.p*10, d=v.q; if(E<0) n*=Math.pow(10,-E); else d*=Math.pow(10,E); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r21rail3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21rail3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cant-window: metres a second of a train to millimetres of balancing rise, 1500 v²/(gR) */
T('21·rail3.rise','21·rail3','metres a second','millimetres','the cant-window technique',
  (q,c)=>{ const v=F_r21rail3(q.v); if(v<5||v>100) return null; const R=pk([150,200,250,300,400,500,600,700,750,800,1000,1200,1500,2000,2500,3000].filter(R=>{ const e=qd(qm(qm(q.v,q.v),Q(7500)),Q(49*R)); return OK_r21rail3(e)&&F_r21rail3(e)>=10&&F_r21rail3(e)<=400; })); return R?{R}:null; },
  p=>'that is the speed of a train on a curve of radius '+p.R.toLocaleString('en-US')+' m on standard gauge, the middles of the rail heads about 1500 mm apart; its balancing rise is that spacing times v²/(gR), with g = 9.8 m/s²: find the balancing rise in millimetres',
  (p,x)=>qd(qm(qm(x,x),Q(7500)),Q(49*p.R)),
  (p,x)=>V_r21rail3(qd(qm(qm(x,x),Q(7500)),Q(49*p.R)),[[qd(qm(x,Q(7500)),Q(49*p.R)),'the speed is not squared'],[qd(qm(qm(x,x),Q(1500)),Q(p.R)),'g is left out'],[qd(qm(qm(x,x),Q(15000)),Q(49*p.R)),'the spacing is doubled'],[qd(qm(qm(x,x),Q(3750)),Q(49*p.R)),'half the spacing is used, as if for one rail']]));
/* cant-window: millimetres of the fast train's rise to millimetres of the least cant, less the shortfall limit */
T('21·rail3.least','21·rail3','millimetres','millimetres','the cant-window technique',
  q=>{ const e=F_r21rail3(q.v); if(e>500) return null; const D=pk([110,100,130,150].filter(D=>e>D+5&&OK_r21rail3(sub_r21rail3(q.v,Q(D))))); return D?{D}:null; },
  p=>'that is the balancing rise of the fastest train on a curve, and the line lets a train run at most '+p.D+' mm short of its balance: find the least cant that may be laid, in millimetres',
  (p,x)=>sub_r21rail3(x,Q(p.D)),
  (p,x)=>V_r21rail3(sub_r21rail3(x,Q(p.D)),[[qa(x,Q(p.D)),'the limit is added, as for the slow trains’ surplus'],[x,'the fast train’s rise is laid in full'],[Q(p.D),'the shortfall limit is taken as the cant'],[sub_r21rail3(x,Q(2*p.D)),'the limit is taken off twice']]),{par:1});
/* ramp: millimetres of cant to metres of ramp by twist, one rail climbing 1 in n */
T('21·rail3.twist','21·rail3','millimetres','metres','the ramp technique',
  q=>{ if(F_r21rail3(q.v)>300) return null; const n=pk([300,400,500,600,800].filter(n=>OK_r21rail3(qm(q.v,Q(n,1000))))); return n?{n}:null; },
  p=>'that is the cant on a curve, and along the ramp into it one rail may climb past the other by at most 1 in '+p.n+': find the least ramp length this twist limit allows, in metres',
  (p,x)=>qm(x,Q(p.n,1000)),
  (p,x)=>V_r21rail3(qm(x,Q(p.n,1000)),[[qd(x,Q(p.n,1000)),'the cant is divided by the twist number'],[qm(x,Q(p.n)),'the cant is left in millimetres'],[qm(x,Q(p.n,2000)),'the cant is halved, shared between the rails'],[qm(x,Q(p.n,100)),'millimetres are taken as centimetres']]));
/* ramp: millimetres of cant to metres of ramp by roll, v × cant ÷ 35 */
T('21·rail3.roll','21·rail3','millimetres','metres','the ramp technique',
  q=>{ if(F_r21rail3(q.v)>300) return null; const v=pk([28,35,42,56,70].filter(v=>OK_r21rail3(qm(q.v,Q(v,35))))); return v?{v}:null; },
  p=>'that is the cant on a curve, raised along a ramp that the fastest train runs at '+p.v+' m/s, and riders may be tilted by at most 35 mm of cant a second: find the least ramp length this roll limit allows, in metres',
  (p,x)=>qm(x,Q(p.v,35)),
  (p,x)=>V_r21rail3(qm(x,Q(p.v,35)),[[qd(x,Q(35)),'the speed is left out'],[qm(x,Q(35,p.v)),'the speed and the roll limit are swapped'],[qm(x,Q(p.v)),'the roll limit is left out'],[qm(x,Q(p.v,70)),'half the train’s speed is used']]));
/* shift: metres of ramp to millimetres the circle moves in, L²/(24R) */
T('21·rail3.shift','21·rail3','metres','millimetres','the shift technique',
  (q,c)=>{ const L=F_r21rail3(q.v); if(L<10||L>1000) return null; const R=pk([200,250,300,400,500,600,750,800,1000,1200,1250,1500,2000,2500,3000,4000,5000].filter(R=>{ const v=qd(qm(qm(q.v,q.v),Q(125)),Q(3*R)); return OK_r21rail3(v)&&F_r21rail3(v)<=3000; })); return R?{R}:null; },
  p=>'that is the length of an easing ramp to be added at the end of a plain circle of radius '+p.R.toLocaleString('en-US')+' m; the ramp’s end stands L²/(6R) off the straight, the circle only L²/(8R) at the same heading, so the circle must move in by the difference: find that shift in millimetres',
  (p,x)=>qd(qm(qm(x,x),Q(125)),Q(3*p.R)),
  (p,x)=>V_r21rail3(qd(qm(qm(x,x),Q(125)),Q(3*p.R)),[[qd(qm(qm(x,x),Q(500)),Q(3*p.R)),'the circle is left where it was: the ramp’s whole end offset is taken'],[qd(qm(qm(x,x),Q(125)),Q(p.R)),'the circle’s rise is taken'],[qd(qm(x,Q(125)),Q(3*p.R)),'the ramp’s length is not squared'],[qd(qm(qm(x,x),Q(875)),Q(3*p.R)),'the two offsets are added']]));
/* gauge-opening: metres of stiff wheelbase to millimetres of gauge opening, b²/(8R) less twice the flange play */
const GO_r21rail3=[];
[50,60,80,100,120,125,150,160,200,250].forEach(R=>[4,5,6,8].forEach(f=>GO_r21rail3.push([R,f])));
T('21·rail3.gauge','21·rail3','metres','millimetres','the gauge-opening technique',
  (q,c)=>{ const b=F_r21rail3(q.v); if(b<3/2||b>10) return null; const k=pk(GO_r21rail3.filter(([R,f])=>{ const v=sub_r21rail3(qm(qm(q.v,q.v),Q(125,R)),Q(2*f)); return OK_r21rail3(v)&&F_r21rail3(v)>=1&&F_r21rail3(v)<=60; })); return k?{R:k[0],f:k[1]}:null; },
  p=>'that is the stiff wheelbase of an engine with three axles in one frame on a curve of radius '+p.R+' m, its wheels allowing '+p.f+' mm of flange play a side; the frame takes up twice its flange play by itself, and the middle offset, b²/(8R), asks for the rest: find how far the gauge must be opened, in millimetres',
  (p,x)=>sub_r21rail3(qm(qm(x,x),Q(125,p.R)),Q(2*p.f)),
  (p,x)=>{ const o=qm(qm(x,x),Q(125,p.R)); return V_r21rail3(sub_r21rail3(o,Q(2*p.f)),[[o,'the gauge is opened by the whole middle offset, the flange play forgotten'],[sub_r21rail3(o,Q(p.f)),'the flange play is taken once, not twice'],[qa(o,Q(2*p.f)),'the flange play is added'],[sub_r21rail3(qm(x,Q(125,p.R)),Q(2*p.f)),'the wheelbase is not squared']]); });
//@src
S('21·rail3.s_train','21·rail3','metres a second','a train on a curve',()=>{ const n=pk([14,21,28,35,42,49]), w=pk(WHO); return {v:Q(n),story:w+' times a passenger train through a curve at '+AT()+': it runs at '+n+' m/s.'}; });
S('21·rail3.s_cant','21·rail3','millimetres','the cant on a curve',()=>{ const n=pk([60,80,90,100,120,140,150]), w=pk(WHO); return {v:Q(n),story:w+' measures the cant on a curve at '+AT()+': the outer rail stands '+n+' mm above the inner.'}; });
S('21·rail3.s_ramp','21·rail3','metres','an easing ramp',()=>{ const n=pk([60,90,120,150,180]), w=pk(WHO); return {v:Q(n),story:w+' paces out the easing ramp at the end of a curve at '+AT()+': it is '+n+' m long.'}; });
