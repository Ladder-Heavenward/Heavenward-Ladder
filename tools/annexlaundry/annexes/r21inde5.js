/* 21·inde5 How Much of the Sprayed Paint Lands on the Part? (industrial engineering, rung 21). Techniques: atomising, landing-share,
   bell, electric-pull, powder. Numbers only from the page: a drop's coast is its speed times τ, 3.6 ms for 30 μm and 0.40 ms for 10 μm
   (20 m/s: 72 mm and 8 mm); passes run 150 mm past each edge of a panel; landing share 0.6 (air gun) or 0.85 (low-pressure); dry film
   10 m² × 40 μm = 0.4 L, paint half solids; bells at 80,000 volts, 0.25 m from the body, 0.001 C a kilogram, pull per kilogram
   (q/m) V/d = 320 N/kg (a number link, so a voltage need not arrive in volts); powder used t / (1 − r(1 − t)); oven chain = line speed × (warm-up + hold), 3 × 18 = 54 m.
   No link: the airless tip's speed √(2p/ρ), τ = ρd²/(18μ) and the bell's drop width 3.8√(γ/(ρω²r)) carry roots and π. */
//@nl
const W_r21inde5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const K_r21inde5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* landing-share: the share of the fan aimed at a panel when passes run 150 mm past each edge */
nl('21·inde5.aimed',{cite:'the landing-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a panel '+nm+' mm wide is sprayed in passes that start 150 mm before it and end 150 mm after it, to keep its edges even; give the share of the fan aimed at the panel',
  f:x=>qpos(x)&&qlt(x,Q(5001))?K_r21inde5(qd(x,qa(x,Q(300)))):null,
  w:x=>W_r21inde5(qd(x,qa(x,Q(300))),[['the overrun is counted at one edge only',qd(x,qa(x,Q(150)))],['the share that passes the edges is given',qd(Q(300),qa(x,Q(300)))],['300 mm is counted past each edge',qd(x,qa(x,Q(600)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + 2 × 150) = '+r});
/* powder: the share of fresh powder that ends on parts when overspray is won back */
nl('21·inde5.powder',{cite:'the powder technique',mk:()=>({r:pick([[Q(1,2),'0.5'],[Q(3,4),'0.75'],[Q(4,5),'0.8'],[Q(9,10),'0.9'],[Q(2,3),'two thirds'],[Q(1,3),'a third'],[Q(1,4),'a quarter']])}),
  say:(p,x,nm)=>'a powder booth lands '+nm+' percent of its spray on parts in one pass and wins back '+p.r[1]+' of the rest; give the percent of the fresh powder that ends on parts',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(100))) return null; const t=qd(x,Q(100)); return K_r21inde5(qm(Q(100),qd(t,qsub(Q(1),qm(p.r[0],qsub(Q(1),t)))))); },
  w:(x,p)=>{ const t=qd(x,Q(100)), R=p.r[0]; return W_r21inde5(qm(Q(100),qd(t,qsub(Q(1),qm(R,qsub(Q(1),t))))),[['the won-back powder is forgotten',x],['the won-back share is added to the share landed, as if it all landed at once',qm(Q(100),qa(t,qm(R,qsub(Q(1),t))))],['the won-back share is taken as a share of all the spray, not of what missed',qm(Q(100),qd(t,qsub(Q(1),R)))]]); },
  ln:(x,p,r)=>{ const t=qd(x,Q(100)); return 't / (1 − r(1 − t)) = '+qs(t)+' ÷ (1 − '+p.r[1]+' × '+qs(qsub(Q(1),t))+') = '+r+'%'; }});
/* electric-pull: the pull on each kilogram of charged drops, (q/m) V/d, with 0.001 coulomb a kilogram */
nl('21·inde5.pull',{cite:'the electric-pull technique',mk:()=>({d:pick([[Q(1,4),'0.25'],[Q(1,5),'0.2'],[Q(2,5),'0.4'],[Q(1,2),'0.5']])}),
  say:(p,x,nm)=>'a paint bell is held '+nm+' thousand volts below an earthed car body '+p.d[1]+' m away, and each kilogram of drops carries 0.001 coulomb; the gap’s pull per charge is V/d: give the pull on each kilogram, in newtons a kilogram',
  f:(x,p)=>{ const v=wh(x); return v&&v>=5&&v<=150?K_r21inde5(qd(x,p.d[0])):null; },
  w:(x,p)=>W_r21inde5(qd(x,p.d[0]),[['the voltage is multiplied by the gap',qm(x,p.d[0])],['the gap is left out',x],['the gap is taken as twice as wide',qd(x,qm(Q(2),p.d[0]))]]),
  ln:(x,p,r)=>'0.001 × '+qs(x)+' 000 ÷ '+p.d[1]+' = '+r});
sd('21·inde5.sizes','21·inde5','panel widths and shares',()=>pick([300,600,900,1200,1500,2100,40,50,60,75,80,20,25,80,100]));
//@st
const D4_r21inde5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21inde5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D4_r21inde5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* landing-share: the area to coat to the litres of dry film, area times thickness */
T('21·inde5.film','21·inde5','square metres','litres','the landing-share technique',
  q=>{ const t=pk([40,60,80,25,50].filter(t=>qf(q.v)<=2000&&D4_r21inde5(qm(q.v,Q(t,1000))))); return t?{t}:null; },
  p=>'that is the area of panels to coat with a dry film '+p.t+' μm thick; a square metre a micrometre thick is a thousandth of a litre: find the litres of dry film',
  (p,x)=>qm(x,Q(p.t,1000)),
  (p,x)=>V_r21inde5(qm(x,Q(p.t,1000)),[[qm(x,Q(p.t)),'the micrometres are taken as millimetres'],[qm(x,Q(p.t,1000000)),'the cubic metres are not turned into litres'],[qm(x,Q(p.t,100)),'the micrometres are taken as hundredths of a millimetre']]));
/* landing-share: litres of dry film to litres sprayed, over the solids share and over the landing share */
T('21·inde5.spray','21·inde5','litres','litres','the landing-share technique',
  q=>{ const c=pk([[Q(1,2),'half',Q(3,5),'0.6'],[Q(1,2),'half',Q(3,4),'0.75'],[Q(2,5),'0.4',Q(1,2),'0.5'],[Q(1,2),'half',Q(4,5),'0.8']].filter(([s,,l])=>qf(q.v)<=200&&D4_r21inde5(qd(q.v,qm(s,l))))); return c?{s:c[0],ss:c[1],l:c[2],ls:c[3]}:null; },
  p=>'that is the volume of dry film a coat needs; the paint is '+p.ss+' solids, and the gun’s landing share, the share of its paint that ends on the part, is '+p.ls+': find the litres to spray',
  (p,x)=>qd(x,qm(p.s,p.l)),
  (p,x)=>V_r21inde5(qd(x,qm(p.s,p.l)),[[qd(x,p.s),'the landing share is forgotten, as if all the paint landed'],[qd(qm(x,p.l),p.s),'the landing share multiplies instead of divides'],[qd(x,p.l),'the solids share is forgotten']]));
/* atomising: a drop's speed out of the gun to how far it coasts before drag ties it to the air, speed times τ */
T('21·inde5.coast','21·inde5','metres a second','millimetres','the atomising technique',
  q=>{ const c=pk([[Q(18,5),'3.6 ms, for a drop 30 μm across'],[Q(2,5),'0.40 ms, for a drop 10 μm across']].filter(([t])=>qf(q.v)<=200&&D4_r21inde5(qm(q.v,t)))); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the speed of a paint drop leaving a gun, and drag takes its speed over a time τ of '+p.s+'; it coasts at most its speed times τ before it rides the air: find that coast in millimetres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21inde5(qm(x,p.t),[[qd(x,p.t),'the speed is divided by τ'],[qm(x,qm(p.t,Q(1000))),'the milliseconds are taken as seconds'],[qm(x,qd(p.t,Q(1000))),'the answer is left in metres']]));
/* powder: the chain's speed to the chain inside the oven, speed times (warm-up + hold) */
T('21·inde5.chain','21·inde5','metres a minute','metres','the powder technique',
  q=>{ const c=pk([[8,10],[5,10],[10,15],[6,12],[10,20]].filter(([a,b])=>qf(q.v)<=20&&D4_r21inde5(qm(q.v,Q(a+b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the speed of the overhead chain that carries powder-coated parts through an oven, where each part needs '+p.a+' minutes to warm up and then '+p.b+' minutes held at 180 °C: find the length of chain inside the oven, in metres',
  (p,x)=>qm(x,Q(p.a+p.b)),
  (p,x)=>V_r21inde5(qm(x,Q(p.a+p.b)),[[qm(x,Q(p.b)),'the warm-up is left out'],[qd(Q(p.a+p.b),x),'the time is divided by the speed'],[qm(x,Q(p.a*p.b)),'the two times are multiplied, not added']]));
//@src
S('21·inde5.s_panel','21·inde5','square metres','panels to paint',()=>{ const n=pk([5,10,20,25,50]), w=pk(WHO); return {v:Q(n),story:w+' has a batch of flat panels to paint at '+AT()+': '+n+' square metres in all.'}; });
