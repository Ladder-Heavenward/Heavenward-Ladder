/* 16·space How Do Rocket Engines Feed Themselves? (spacecraft, rung 16). Techniques: gas-fed, pump-feed, side-burner, burn-twice,
   heat-fed, one-liquid. Numbers only from the page: a ball tank's mass 3/2 p V ρ/σ (2 MPa, 2 m³, 4500 kg a m³ over 600 MPa: 45 kg);
   pump power = pressure added × volume a second (15 MPa × 0.2 m³ = 3 MW), turbine = that over the pump's share 0.7; 3% of the flow
   dumped at half of 3000 m/s loses 1.5% of push; pumps deliver chamber + drop (10 + 2 = 12, 20 + 15 = 35), power a unit of flow 35/12;
   heat from the walls goes as length², hydrogen as length³, so heat a kilogram as one over the scale; a tank's gas at steady
   temperature, pressure × volume the same; a firing's impulse ∫(F₀ − r t) dt = F₀T − rT²/2 (20 N, 2 N a second, 5 s: 75 N s).
   Other tank sizes, flows, shares, drops, scales and gas volumes are made-up cases. All techniques linked. */
//@nl
const W_r16space=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pump-feed: the turbine's power is the pump's power over the pump's share */
nl('16·space.turbine',{cite:'the pump-feed technique',mk:()=>({e:pick([Q(7,10),Q(3,4),Q(3,5),Q(4,5)])}),
  say:(p,x,nm)=>'a rocket engine’s pump adds pressure to its propellant at a power of '+nm+' kilowatts, and only '+qs(p.e)+' of the turbine’s power reaches the liquid; give the turbine’s power in kilowatts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=400?qd(x,p.e):null; },
  w:(x,p)=>W_r16space(qd(x,p.e),[['the share is multiplied in, as if the turbine needed less than the pump',qm(x,p.e)],['the share is left out',x],['the share lost is used instead of the share kept',qd(x,qsub(Q(1),p.e))],['the power is divided by the share twice',qd(x,qm(p.e,p.e))],['the share lost is added on top of the pump’s power',qm(x,qa(Q(1),qsub(Q(1),p.e)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.e)+' = '+r});
/* side-burner: percent of push lost when s percent of the flow is dumped at a fraction f of the main exhaust speed */
nl('16·space.dumped',{cite:'the side-burner technique',mk:()=>({f:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3)])}),
  say:(p,x,nm)=>'a gas-generator engine sends '+nm+' percent of its propellant through its side burner, and that gas leaves at '+qs(p.f)+' of the main exhaust speed; give the percent of push lost against sending it all through the chamber',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12?qm(x,qsub(Q(1),p.f)):null; },
  w:(x,p)=>W_r16space(qm(x,qsub(Q(1),p.f)),[['the dumped gas is taken to give no push at all',x],['the push the dumped gas keeps is given instead of the push lost',qm(x,p.f)],['the loss is counted as a percent of the dumped gas alone',qm(Q(100),qsub(Q(1),p.f))],['the speed lost is squared, as for energy',qm(x,qm(qsub(Q(1),p.f),qsub(Q(1),p.f)))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.f)+') = '+r});
/* burn-twice: pump power for each unit of flow, staged against gas-generator, (chamber + drop) ÷ 12 */
nl('16·space.staged',{cite:'the burn-twice technique',mk:()=>({d:pick([15,12,10,16])}),
  say:(p,x,nm)=>'a staged-combustion engine’s chamber runs at '+nm+' MPa, and its pumps must deliver '+p.d+' MPa above that for the pre-burner and turbine; a gas-generator engine’s pumps deliver 12 MPa; give how many times the pump power for each unit of flow the staged engine needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=5&&n<=40?Q(n+p.d,12):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16space(Q(n+p.d,12),[['the extra above the chamber is left out',Q(n,12)],['the chamber pressures are compared, against the gas-generator’s 10',Q(n,10)],['the extra is counted twice',Q(n+2*p.d,12)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.d+') ÷ 12 = '+r});
/* heat-fed: scaled by a factor in every length, the heat for each kilogram of hydrogen is one over the factor */
nl('16·space.scale',{cite:'the heat-fed technique',mk:()=>({}),
  say:(p,x,nm)=>'an expander-cycle engine is scaled up by '+nm+' in every length; the heat its walls pick up grows with their area and the hydrogen to warm with the volume inside: give the share of the old heat each kilogram of hydrogen now gets',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r16space(Q(1,n),[['the heat is taken to grow as the area alone',n*n],['the area over the volume is turned round',n],['the area is taken to grow as the length',n<=3?Q(1,n*n):null],['the volume is taken to grow as the area, so nothing changes',1]]); },
  ln:(x,p,r)=>qs(x)+'² ÷ '+qs(x)+'³ = '+r});
/* one-liquid: a firing's impulse, the area under a push falling from F by r newtons a second over T seconds */
nl('16·space.impulse',{cite:'the one-liquid technique',mk:()=>pick([{r:2,T:5},{r:1,T:4},{r:2,T:3},{r:1,T:6},{r:4,T:2}]),
  say:(p,x,nm)=>'a one-liquid thruster’s push starts at '+nm+' newtons and falls by '+p.r+' newtons each second as its tank pressure drops, over a firing of '+p.T+' seconds; give the firing’s impulse, the area under the push, in newton seconds',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r*p.T&&n<=150?Q(n*p.T-p.r*p.T*p.T/2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16space(Q(n*p.T-p.r*p.T*p.T/2),[['the fall is left out',n*p.T],['the half is dropped from the area under the fall',n*p.T-p.r*p.T*p.T],['the push at the end is used for the whole firing',(n-p.r*p.T)*p.T],['the area is taken as a triangle from the start push',Q(n*p.T,2)],['the fall is added, not taken off',n*p.T+p.r*p.T*p.T/2]]); },
  ln:(x,p,r)=>'['+qs(x)+'t − '+(p.r/2===1?'':p.r/2)+'t²] from 0 to '+p.T+' = '+qs(x)+' × '+p.T+' − '+(p.r/2)+' × '+(p.T*p.T)+' = '+r});
sd('16·space.counts','16·space','percents, pressures and pushes',()=>pick([pick([1,2,3,4,5,6]),pick([10,15,20,25,30]),pick([20,30,40,12,16])]));
//@st
const T0_r16space=T;
const F_r16space=a=>a.p/a.q;
const SI_r16space=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16space=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r16space(v);
const V_r16space=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16space(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16space=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r16space(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* gas-fed: megapascals in a ball tank to kilograms of titanium, 3/2 p V ρ/σ = 45/4 p V */
T('16·space.tank','16·space','megapascals','kilograms','the gas-fed technique',
  q=>{ if(F_r16space(q.v)<0.1||F_r16space(q.v)>40) return null; const V=pk([Q(2),Q(1),Q(4),Q(1,2),Q(8,5),Q(3),Q(1,10),Q(1,5),Q(1,20)].filter(V=>OK_r16space(qm(q.v,qm(V,Q(45,4)))))); return V?{V}:null; },
  p=>'that is the pressure held in a gas-fed ball tank of '+D_r16space(p.V)+' m³, its wall of titanium of 4,500 kg a cubic metre allowed 600 megapascals of pull; its wall is pr over twice the allowed stress, so its mass is 3/2 times the pressure times the volume times the density over the stress: find it in kilograms',
  (p,x)=>qm(x,qm(p.V,Q(45,4))),
  (p,x)=>V_r16space(qm(x,qm(p.V,Q(45,4))),[[qm(x,qm(p.V,Q(15,2))),'the 3/2 is left out, the pressure times the volume alone'],[qm(x,qm(p.V,Q(45,2))),'a cylinder’s wall, pr over the stress, is used for the ball'],[qm(x,qm(p.V,Q(45,8))),'the 2 is put on twice'],[qm(x,qm(p.V,Q(45000,4))),'the pressure is put in kilopascals']]));
/* pump-feed: megapascals added to kilowatts, pressure added times volume moved a second */
T('16·space.pump','16·space','megapascals','kilowatts','the pump-feed technique',
  q=>{ if(F_r16space(q.v)<1||F_r16space(q.v)>40) return null; const Vs=pk([Q(1,5),Q(1,10),Q(1,4),Q(1,2),Q(3,10),Q(1,20)].filter(V=>OK_r16space(qm(q.v,qm(V,Q(1000)))))); return Vs?{V:Vs}:null; },
  p=>'that is the pressure a rocket engine’s pump adds to its liquid oxygen, and it moves '+D_r16space(p.V)+' m³ of it each second; pushing a volume against a pressure takes the pressure times the volume, so the pump’s power is the pressure added times the volume moved each second: find it in kilowatts',
  (p,x)=>qm(x,qm(p.V,Q(1000))),
  (p,x)=>V_r16space(qm(x,qm(p.V,Q(1000))),[[qm(x,Q(1000)),'the pressure alone is taken as the power'],[qm(x,p.V),'megapascals times cubic metres a second are taken as kilowatts'],[qd(qm(x,Q(1000)),p.V),'the pressure is divided by the flow'],[qm(x,qm(p.V,Q(1000,7))),'the pump’s share is put in, giving the turbine instead of the pump']]));
/* side-burner: metres a second of main exhaust to the average exhaust speed with s of the flow dumped at half speed */
T('16·space.mix','16·space','metres a second','metres a second','the side-burner technique',
  q=>{ if(F_r16space(q.v)<100||F_r16space(q.v)>6000) return null; const s=pk([3,2,4,5,6,1,10].filter(s=>OK_r16space(qm(q.v,Q(200-s,200))))); return s?{s}:null; },
  p=>'that is the exhaust speed of a gas-generator engine’s main chamber, and '+p.s+' percent of its flow goes through the side burner and leaves at half that speed; a jet’s push is its mass each second times its speed: find the average exhaust speed of the whole flow, in metres a second',
  (p,x)=>qm(x,Q(200-p.s,200)),
  (p,x)=>V_r16space(qm(x,Q(200-p.s,200)),[[qm(x,Q(100-p.s,100)),'the dumped gas is taken to give no push'],[qm(x,Q(100+p.s,100)),'the side burner’s gas is added on top of the whole flow'],[qm(x,Q(400-p.s,400)),'the loss is halved again'],[qm(x,Q(200-p.s,100)),'the main flow is not shared with the side burner’s']]));
/* one-liquid: kilopascals in a blowdown tank to kilopascals once the gas has spread, p V the same */
T('16·space.blow','16·space','kilopascals','kilopascals','the one-liquid technique',
  q=>{ if(F_r16space(q.v)<100||F_r16space(q.v)>5000) return null; const c=pk([[1,2],[1,3],[2,3],[3,4],[1,4],[2,5]].filter(([a,b])=>OK_r16space(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the pressure of the gas behind the rubber sheet in a one-liquid thruster’s tank, with no regulator; as the liquid is used the gas spreads from '+p.a+' to '+p.b+' parts of the tank’s volume at a steady temperature, so pressure times volume stays the same: find the new pressure in kilopascals',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r16space(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the pressure is taken to grow as the gas spreads'],[qm(x,Q(p.b-p.a,p.b)),'the gas’s new share of the volume is taken from the liquid used'],[x,'the pressure is taken to stay the same'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the volume ratio is squared']]));
}
//@src
S('16·space.s_tank','16·space','megapascals','a small stage’s tank pressure',()=>{ const n=pk([2,3,1,4]), w=pk(WHO); return {v:Q(n),story:w+' sets the regulator on a small upper stage’s propellant tanks at '+AT()+': '+n+' megapascals.'}; });
S('16·space.s_pump','16·space','megapascals','a pump’s rise',()=>{ const n=pk([15,10,20,12,25]), w=pk(WHO); return {v:Q(n),story:w+' reads a first-stage pump’s pressure rise from a test stand at '+AT()+': '+n+' megapascals.'}; });
