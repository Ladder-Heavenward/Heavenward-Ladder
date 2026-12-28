/* 13·eng9 How Is a Release Held Back? (design principle 11, rung 13). Techniques: in-minus-out, limiting-outlet, wrong-flow, catch.
   Numbers only from the page: a hose 30 and a tap 10 litres a minute; 600 litres through a limiter of 20 or 2 litres a minute, 30 and
   300 minutes; a storm of 300 litres a second for 20 minutes into a pond whose outlet passes 100, 240 m³ held, 40 minutes to drain.
   Other rates, set pressures and storm lengths are cases. Units: litres, litres a minute, litres a second, minutes, cubic metres,
   kilopascals, all of the live web; no new unit.
   Wrong-flow: linked by its relief valve (only the excess goes); the one-way and surge valves shut or open on the sign of a flow, which
   gives no amount. No number links: every technique here works on amounts with units. */
//@st
const SI_r13eng9=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13eng9=(v,u)=>u?SI_r13eng9(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13eng9=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r13eng9=(a,b)=>qa(a,qn(b)), lt_r13eng9=(a,b)=>a.p*b.q<b.p*a.q;
const L_r13eng9=[0,-3,0], P_r13eng9=[3,-3,9];
/* in-minus-out: the rate in to the rate the store's amount rises, less a draw of r litres a minute (added, not multiplied) */
T('13·eng9.net','13·eng9','litres a minute','litres a minute','the in-minus-out technique',
  (q,c)=>{ const r=pk([5,10,20,30].filter(r=>lt_r13eng9(Q(r),q.v)&&qf(q.v)<=600&&OK_r13eng9(sub_r13eng9(q.v,Q(r)),L_r13eng9))); return r?{r}:null; },
  p=>'that is the rate a hose runs into a tank while a tap below draws '+p.r+' litres a minute from it; the amount in the tank changes at the rate in less the rate out: find how fast it fills, in litres a minute',
  (p,x)=>sub_r13eng9(x,Q(p.r)),
  (p,x)=>V3_r13eng9(sub_r13eng9(x,Q(p.r)),[[qa(x,Q(p.r)),'the tap’s draw is added to the rate in'],[x,'the tap is forgotten, as if only the way in counted'],[qd(x,Q(p.r)),'the rate in is divided by the draw, not less it'],[Q(p.r),'the tap’s draw is given as the rate the tank changes']],L_r13eng9),{par:1});
/* limiting-outlet: litres held to the minutes to empty through a flow limiter that holds r litres a minute */
T('13·eng9.empty','13·eng9','litres','minutes','the limiting-outlet technique',
  q=>{ const r=pk([2,5,10,20,30].filter(r=>qf(q.v)<=1000&&OK_r13eng9(qd(q.v,Q(r)))&&qf(q.v)/r>=1)); return r?{r}:null; },
  p=>'that is the water in a store that drains through a flow limiter, which holds the flow at '+p.r+' litres a minute however full the store is; with the rate held, the time to empty is the amount over the rate: find it in minutes',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V3_r13eng9(qd(x,Q(p.r)),[[qd(Q(p.r),x),'the rate is put over the amount, and the units fail'],[qm(x,Q(p.r)),'the amount is multiplied by the rate'],[qd(x,Q(2*p.r)),'the store is taken to be half empty already'],[qd(x,Q(60*p.r)),'the litres a minute are read as litres a second']]));
/* catch: a storm's rate in to the cubic metres a pond must hold, (in − out) × the storm's seconds ÷ 1000 */
T('13·eng9.peak','13·eng9','litres a second','cubic metres','the catch technique',
  (q,c)=>{ const o=[50,100,150,200], cs=[]; o.forEach(a=>[10,15,20,30,40,60].forEach(t=>{ if(lt_r13eng9(Q(a),q.v)&&qf(q.v)<=1000&&OK_r13eng9(qm(sub_r13eng9(q.v,Q(a)),Q(3*t,50)))) cs.push([a,t]); })); const k=pk(cs); return k?{o:k[0],t:k[1]}:null; },
  p=>'that is the rate a town’s roofs and roads shed rain for a storm of '+p.t+' minutes, into a pond whose outlet passes '+p.o+' litres a second at most to the stream; the pond holds in less out over the whole storm, and a cubic metre is a thousand litres: find what it holds at the peak, in cubic metres',
  (p,x)=>qm(sub_r13eng9(x,Q(p.o)),Q(3*p.t,50)),
  (p,x)=>V3_r13eng9(qm(sub_r13eng9(x,Q(p.o)),Q(3*p.t,50)),[[qm(x,Q(3*p.t,50)),'the outlet is forgotten, as if the pond held all the storm'],[qm(sub_r13eng9(x,Q(p.o)),Q(p.t,1000)),'the storm’s minutes are not turned to seconds'],[qm(qa(x,Q(p.o)),Q(3*p.t,50)),'the outlet’s rate is added to the storm’s'],[qm(sub_r13eng9(x,Q(p.o)),Q(3,50)),'the pond is sized for one minute of the storm']]));
/* catch: the cubic metres held to the minutes the pond takes to drain through an outlet of o litres a second */
T('13·eng9.drain','13·eng9','cubic metres','minutes','the catch technique',
  q=>{ const o=pk([20,50,100,150,200].filter(o=>qf(q.v)<=5000&&OK_r13eng9(qm(q.v,Q(50,3*o)))&&qf(q.v)*50/(3*o)>=1)); return o?{o}:null; },
  p=>'that is the water a pond holds after a storm has passed, and it drains through an outlet that passes '+p.o+' litres a second; a cubic metre is a thousand litres: find how long it takes to empty, in minutes',
  (p,x)=>qm(x,Q(50,3*p.o)),
  (p,x)=>V3_r13eng9(qm(x,Q(50,3*p.o)),[[qm(x,Q(1000,p.o)),'the seconds are given as minutes'],[qm(x,Q(1,60*p.o)),'the thousand litres in a cubic metre are forgotten'],[qm(x,Q(50,3*p.o*2)),'the outlet is taken to pass twice its rate'],[qm(x,Q(p.o*3,50)),'the rate is put over the amount']]));
/* wrong-flow: a relief valve lets out only the pressure above its set value (added, not multiplied) */
T('13·eng9.relief','13·eng9','kilopascals','kilopascals','the wrong-flow technique',
  (q,c)=>{ const s=pk([100,150,200,250,300,400,500,600,800,1000].filter(s=>lt_r13eng9(Q(s),q.v)&&qf(q.v)<=3*s&&OK_r13eng9(sub_r13eng9(q.v,Q(s)),P_r13eng9))); return s?{s}:null; },
  p=>'that is the pressure a pump has pushed an air tank to, and its relief valve is set at '+p.s+' kilopascals; it stays shut below that and then lets out only what is above it: find the pressure it lets go, in kilopascals',
  (p,x)=>sub_r13eng9(x,Q(p.s)),
  (p,x)=>V3_r13eng9(sub_r13eng9(x,Q(p.s)),[[x,'the valve is taken to let all the pressure out'],[Q(p.s),'the set pressure is given as what it lets go'],[qa(x,Q(p.s)),'the set pressure is added, not taken off']],P_r13eng9),{par:1});
//@src
S('13·eng9.s_yard','13·eng9','litres a second','a paved yard in a downpour',()=>{ const n=pk([150,250,300,350,450]), w=pk(WHO); return {v:Q(n),story:w+' times the run-off from a paved yard in a downpour at '+AT()+': it sheds '+n+' litres a second into the drains.'}; });
S('13·eng9.s_storm','13·eng9','litres a second','a storm on a town',()=>{ const n=pk([200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' works out the run-off from a heavy storm at '+AT()+': the roofs and roads shed '+n+' litres a second.'}; });
