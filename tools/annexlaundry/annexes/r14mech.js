/* 14·mech How Much of the Wind Can a Turbine Take? (mechanical engineering, rung 14). Techniques: cube (the wind's power ½ρAV³),
   slowing (speed far behind V(1 − 2a)), best-slowing (16/27). Numbers only from the page: air 1.2 kg a cubic metre, so ½ρ = 0.6;
   twice the wind, eight times the power; far behind, V(1 − 2a). Other disc areas and speeds are cases.
   The live web already carries the best-slowing station (14·mech.best, watts of wind to watts) and number link (14·mech.share); the
   new stations feed it: a disc's area to the wind's power through it. Wind speeds are dealt where the cube stays short. */
//@nl
/* cube: a wind k times as fast carries k³ times the power */
nl('14·mech.cube',{cite:'the cube technique',mk:()=>({}),
  say:(p,x,nm)=>'the wind at one site blows '+nm+' times as fast as at another, through the same disc; give how many times the power it carries',
  f:x=>qpos(x)&&x.q<=2&&x.p<=9?qm(x,qm(x,x)):null,
  w:x=>[['the power is taken to go as the speed',x],['the power is taken to go as the square',qm(x,x)],['the speed is multiplied by three, not cubed',qm(x,Q(3))]],
  ln:(x,p,r)=>qs(x)+'³ = '+r});
/* slowing: wind of x metres a second slowed by the share a at the disc moves at x(1 − 2a) far behind */
nl('14·mech.behind',{cite:'the slowing technique',mk:()=>({a:pick([Q(1,3),Q(1,4),Q(1,5),Q(1,6),Q(1,10)])}),
  say:(p,x,nm)=>'wind arrives at a turbine at '+nm+' metres a second, and the blades slow it at the disc by the share '+qs(p.a)+'; give its speed far behind, in metres a second',
  f:(x,p)=>qpos(x)?qsub(x,qm(x,qm(Q(2),p.a))):null,
  w:(x,p)=>[['the speed at the disc is given',qsub(x,qm(x,p.a))],['only the slowing, 2a of the speed, is given',qm(x,qm(Q(2),p.a))],['the share is taken off once, as at the disc, and then halved',qd(qsub(x,qm(x,p.a)),Q(2))]],
  ln:(x,p,r)=>qs(x)+' × (1 − 2 × '+qs(p.a)+') = '+r});
sd('14·mech.speeds','14·mech','wind speeds and ratios',()=>pick([2,3,Q(3,2),4,5,6,9,10,12]));
//@st
const SI_r14mech=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isFinite(n)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14mech=(v,u)=>u?SI_r14mech(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14mech=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14mech(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14mech=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14mech=(a,b)=>qa(a,qn(b)), lt_r14mech=(a,b)=>a.p*b.q<b.p*a.q, F_r14mech=a=>a.p/a.q;
const W_r14mech=[0,-9,9];
/* cube: the wind's speed to its power through each square metre of disc, ½ρV³ = 0.6 V³ */
T('14·mech.flux','14·mech','metres a second','watts a square metre','the cube technique',
  (q,c)=>F_r14mech(q.v)>=1&&F_r14mech(q.v)<=40&&OK_r14mech(qm(Q(3,5),qm(q.v,qm(q.v,q.v))),W_r14mech)?{}:null,
  ()=>'that is the speed of the wind through a turbine’s disc; each second a column that long, of air at 1.2 kilograms a cubic metre, passes each square metre, each kilogram carrying half the speed squared: find the power through each square metre, ½ρV³, in watts a square metre',
  (p,x)=>qm(Q(3,5),qm(x,qm(x,x))),
  (p,x)=>V3_r14mech(qm(Q(3,5),qm(x,qm(x,x))),[[qm(Q(3,5),qm(x,x)),'the speed is squared, not cubed'],[qm(Q(6,5),qm(x,qm(x,x))),'the half is left out'],[qm(Q(3,5),x),'the speed is not raised to any power'],[qm(Q(1,2),qm(x,qm(x,x))),'the air’s density is left out']],W_r14mech));
/* cube: a disc's area to the wind's power through it at V metres a second, 0.6 A V³ */
T('14·mech.disc','14·mech','square metres','watts of wind','the cube technique',
  q=>{ const V=pk([3,5,6,8,10,12].filter(V=>F_r14mech(q.v)<=20000&&OK_r14mech(qm(q.v,Q(3*V*V*V,5)),W_r14mech))); return V?{V}:null; },
  p=>'that is the area a turbine’s blades sweep, in a wind of '+p.V+' metres a second through air of 1.2 kilograms a cubic metre; the wind’s power through the disc is ½ρAV³: find it, in watts',
  (p,x)=>qm(x,Q(3*p.V*p.V*p.V,5)),
  (p,x)=>V3_r14mech(qm(x,Q(3*p.V*p.V*p.V,5)),[[qm(x,Q(3*p.V*p.V,5)),'the speed is squared, not cubed'],[qm(x,Q(6*p.V*p.V*p.V,5)),'the half is left out'],[qm(x,Q(16*3*p.V*p.V*p.V,27*5)),'the 16/27 that the best turbine takes is put in, though the wind’s whole power is asked']],W_r14mech));
//@src
S('14·mech.s_wind','14·mech','metres a second','a wind on a ridge',()=>{ const n=pk([3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads an anemometer on a ridge at '+AT()+': the wind blows at '+n+' metres a second.'}; });
S('14·mech.s_disc','14·mech','square metres','a small turbine’s disc',()=>{ const n=pk([5,10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' measures the disc a small turbine’s blades sweep at '+AT()+': '+n+' square metres.'}; });
