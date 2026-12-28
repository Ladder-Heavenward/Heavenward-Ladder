/* 12·mech Why Does a Fan Twice as Fast Use Eight Times the Power? (mechanical engineering, rung 12). Techniques: fan-scaling (flow as
   the speed, push as its square, power as its cube; a pump D times bigger: flow × D³, push × D², power × D⁵ at the same speed), and
   12e's halvings-width technique for the speed that gives exactly the flow (600 and 900 turns a minute giving 10 and 15). Speeds,
   sizes, flows and pushes in the links are made-up cases of the page's rules. The live web already has this annex's speed-to-flow and
   power-cube links (12·mech.flow, .cube, .power, .faster, .slower), so these add the push, the size and the halving.
   No link: the in-between-speed argument itself says a speed exists, not what it is. */
//@nl
const D_r12mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fan-scaling: a model pump's power to the power of one D times bigger, at k times the speed: × k³ D⁵ */
nl('12·mech.sizepow',{cite:'the fan-scaling technique',mk:()=>pick([{D:2,k:Q(1),t:'at the same speed'},{D:2,k:Q(1,2),t:'at half the speed'},{D:3,k:Q(1,3),t:'at a third of the speed'}]),
  say:(p,x,nm)=>'a model pump takes '+nm+' watts; a pump of the same shape '+p.D+' times bigger runs '+p.t+', and power goes as the speed cubed times the size to the fifth; give the bigger pump’s power in watts',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qm(qpow(p.k,3),Q(Math.pow(p.D,5)))); return sm(r)?r:null; },
  w:(x,p)=>D_r12mech(qm(x,qm(qpow(p.k,3),Q(Math.pow(p.D,5)))),[['the size is taken to the third power, as for flow',qm(x,qm(qpow(p.k,3),Q(Math.pow(p.D,3))))],['the size is squared, as for push',qm(x,qm(qpow(p.k,3),Q(p.D*p.D)))],['the change of speed is left out',qm(x,Q(Math.pow(p.D,5)))],['the speed is taken to go as the flow, not its cube',qm(x,qm(p.k,Q(Math.pow(p.D,5))))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+'³ × '+p.D+'⁵ = '+r});
/* halvings-width: the gap between two settings after n halvings, gap over 2ⁿ */
nl('12·mech.halve',{cite:'the halvings-width technique',mk:()=>({g:pick([200,300,400])}),
  say:(p,x,nm)=>'some speed between two fan settings '+p.g+' turns a minute apart gives exactly the flow needed, and an engineer halves the gap '+nm+' times, each time keeping the half where the flow passes the target; give the gap left, in turns a minute',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>6) return null; const r=Q(p.g,Math.pow(2,n)); return sm(r)?r:null; },
  w:(x,p)=>{ const n=wh(x)||1; return D_r12mech(Q(p.g,Math.pow(2,n)),[['the gap is divided by twice the halvings',Q(p.g,2*n)],['one halving too few is counted',Q(p.g,Math.pow(2,n-1))],['one halving too many is counted',Q(p.g,Math.pow(2,n+1))],['the halvings are taken off the gap',Q(p.g-n)]]); },
  ln:(x,p,r)=>p.g+' ÷ 2'+(wh(x)>1?' to the power '+qs(x):'')+' = '+r});
sd('12·mech.counts','12·mech','halvings and model pump powers',()=>pick([2,3,4,5,6,8,10,12,20,30]));
//@st
const OK_r12mech=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12mech=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12mech(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SP_r12mech=[[600,900],[900,600],[600,1200],[1000,800],[800,1000],[500,1000],[1200,600]];
/* fan-scaling: a fan's push at one speed to its push at another, as the square of the speed */
T('12·mech.push','12·mech','kilopascals','kilopascals','the fan-scaling technique',
  q=>{ const c=pk(SP_r12mech.filter(([a,b])=>OK_r12mech(qm(q.v,qm(Q(b,a),Q(b,a))),'kilopascals'))); return c?{a:c[0],b:c[1],k:Q(c[1],c[0])}:null; },
  p=>'that is the push a fan gives the air in its duct at '+p.a+' turns a minute; it is turned to '+p.b+' turns a minute in the same duct, and the push comes from the air’s speed squared: find the new push, in kilopascals',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r12mech(qm(x,qm(p.k,p.k)),'kilopascals',[[qm(x,p.k),'the push is taken to go as the speed'],[qm(x,qm(qm(p.k,p.k),p.k)),'the push is taken to go as the cube, as power does'],[qd(x,qm(p.k,p.k)),'the ratio is turned over']]));
/* fan-scaling: the flow needed to the speed that gives it, a fan giving Q1 at n1, flow going as the speed */
T('12·mech.setting','12·mech','cubic metres a second','turns a minute','the fan-scaling technique',
  q=>{ const c=pk([[10,600],[15,900],[6,500],[4,400],[8,480]].filter(([f,n])=>OK_r12mech(qm(q.v,Q(n,f)),'turns a minute'))); return c?{f:c[0],n:c[1]}:null; },
  p=>'that is the air a school needs, and its fan in the same duct gives '+p.f+' cubic metres a second at '+p.n+' turns a minute; flow goes as the speed: find the speed that gives exactly what is needed, in turns a minute',
  (p,x)=>qm(x,Q(p.n,p.f)),
  (p,x)=>V_r12mech(qm(x,Q(p.n,p.f)),'turns a minute',[[qd(Q(p.n*p.f),x),'the flows are put the wrong way up'],[qa(Q(p.n),qa(x,Q(-p.f))),'the difference in flow is added to the speed'],[qm(qm(x,x),Q(p.n,p.f*p.f)),'the flow is taken to go as the square of the speed, as the push does']]));
/* fan-scaling: a model pump's flow to the flow of one D times bigger at the same speed, × D³ */
T('12·mech.model','12·mech','cubic metres a second','cubic metres a second','the fan-scaling technique',
  q=>{ const D=pk([2,3,4].filter(D=>OK_r12mech(qm(q.v,Q(D*D*D)),'cubic metres a second'))); return D?{D}:null; },
  p=>'that is the flow of a model pump, and a pump of the same shape '+p.D+' times bigger turns at the same speed; the volume it sweeps each turn grows as the size cubed: find its flow, in cubic metres a second',
  (p,x)=>qm(x,Q(p.D*p.D*p.D)),
  (p,x)=>V_r12mech(qm(x,Q(p.D*p.D*p.D)),'cubic metres a second',[[qm(x,Q(p.D)),'twice the size is taken as twice the flow'],[qm(x,Q(p.D*p.D)),'the size is squared, as for push'],[qm(x,Q(Math.pow(p.D,5))),'the size is taken to the fifth, as for power']]));
/* fan-scaling: a model pump's push to the push of one D times bigger at the same speed, × D² */
T('12·mech.modelpush','12·mech','kilopascals','kilopascals','the fan-scaling technique',
  q=>{ const D=pk([2,3,4].filter(D=>OK_r12mech(qm(q.v,Q(D*D)),'kilopascals'))); return D?{D}:null; },
  p=>'that is the push of a model pump, and a pump of the same shape '+p.D+' times bigger turns at the same speed; every speed in it grows as the size, and the push as the speed squared: find its push, in kilopascals',
  (p,x)=>qm(x,Q(p.D*p.D)),
  (p,x)=>V_r12mech(qm(x,Q(p.D*p.D)),'kilopascals',[[qm(x,Q(p.D)),'the push is taken to grow as the size'],[qm(x,Q(p.D*p.D*p.D)),'the size is cubed, as for flow'],[qm(x,Q(Math.pow(p.D,5))),'the size is taken to the fifth, as for power']]));
//@src
S('12·mech.s_need','12·mech','cubic metres a second','air a building needs',()=>{ const n=pk([8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' works out the fresh air a school hall needs at '+AT()+': '+n+' cubic metres a second.'}; });
S('12·mech.s_model','12·mech','kilopascals','a model pump on test',()=>{ const c=pk([['0.5',Q(1,2)],['1',Q(1)],['1.2',Q(6,5)],['2',Q(2)],['3',Q(3)]]), w=pk(WHO); return {v:c[1],story:w+' tests a model pump a quarter the full size at '+AT()+': it gives a push of '+c[0]+' kilopascals.'}; });
