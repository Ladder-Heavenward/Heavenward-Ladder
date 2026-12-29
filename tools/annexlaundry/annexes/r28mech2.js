/* 28·mech2 How Does Heat Leave by Fins, Lagging and Glow? (mechanical, rung 28). Techniques: fin, critical-radius, view-share,
   glow-circuit, night-sky, seasonal-store.
   Numbers from the page: lagging of k = 0.16 W per m per K on a wire in air of h = 10 W per m² per K is best at k/h = 16 mm;
   a disc of radius R a height d over a patch takes R²/(R² + d²) of its glow, 0.25 over 0.5 giving a fifth; two grey walls pass the black
   flow over 1/ε₁ + 1/ε₂ − 1; a night pond sheds about 100 W per m², so 12 kW needs about 120 m²; a cubic store's holding time grows
   in step with its side, 404 days at 10 m. Other lagging figures, heights, wall shares and night losses are made-up cases.
   No link: the fin technique's th(mL) and √(hPkA) are not exact; the seasonal store's volume uses water's 4.19 MJ per m³ per K,
   which leaves no exact answer. */
//@nl
const W_r28mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28mech2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* critical-radius: lagging cuts nothing until past r = k/h, in mm 1000k/h */
nl('28·mech2.lag',{cite:'the critical-radius technique',mk:()=>pick([{k:16,ks:'0.16'},{k:20,ks:'0.2'},{k:24,ks:'0.24'}]),
  say:(p,x,nm)=>'a thin wire 1 mm in radius is sheathed in lagging of heat figure '+p.ks+' W per m per K, and the air takes heat from its face at '+nm+' W per m² per K; give the outer radius, in mm, at which it loses the most heat',
  f:(x,p)=>x.p>0?G_r28mech2(qd(Q(p.k*10),x)):null,
  w:(x,p)=>W_r28mech2(qd(Q(p.k*10),x),[['the radius is given in cm, not mm',qd(Q(p.k),x)],['the outer diameter is given, not the radius',qd(Q(p.k*20),x)],['the wire’s own 1 mm is taken off, as if the sheath’s thickness were asked',qa(qd(Q(p.k*10),x),Q(-1))]]),
  ln:(x,p,r)=>'r = k/h = '+p.ks+' ÷ '+qs(x)+' m = '+r+' mm'});
/* view-share: a disc of radius R a height d over a small patch takes R²/(R² + d²) of the patch's glow */
nl('28·mech2.view',{cite:'the view-share technique',mk:()=>pick([{d:Q(1,2),ds:'0.5'},{d:Q(1),ds:'1'},{d:Q(2),ds:'2'}]),
  say:(p,x,nm)=>'a glowing disc of radius '+nm+' m faces down, '+p.ds+' m above a small patch of a table straight below its middle; give the share of the glow leaving the patch that lands on the disc',
  f:(x,p)=>{ const R2=qm(x,x); return x.p>0?G_r28mech2(qd(R2,qa(R2,qm(p.d,p.d)))):null; },
  w:(x,p)=>{ const R2=qm(x,x), d2=qm(p.d,p.d); return W_r28mech2(qd(R2,qa(R2,d2)),[['the lengths are not squared',qd(x,qa(x,p.d))],['the radius is taken over the height alone',qd(R2,d2)],['the share is turned round, height over the sum',qd(d2,qa(R2,d2))],['the radius is taken over the height, not squared',qd(x,p.d)],['the 1 of the cosine law is taken as a whole share, R²/(R² + d²) doubled',qd(qm(R2,Q(2)),qa(R2,d2))]]); },
  ln:(x,p,r)=>'F = R²/(R² + d²) = '+qs(qm(x,x))+' ÷ ('+qs(qm(x,x))+' + '+qs(qm(p.d,p.d))+') = '+r});
/* glow-circuit: two grey walls of the same share ε pass the black flow over 2/ε − 1 */
nl('28·mech2.walls',{cite:'the glow-circuit technique',mk:()=>pick([{e:2,es:'½'},{e:3,es:'⅓'},{e:4,es:'¼'},{e:5,es:'⅕'}]),
  say:(p,x,nm)=>'two walls face each other across a vacuum, and black walls at their temperatures would pass '+nm+' W per m²; each wall glows at '+p.es+' of a black surface: give the flow between them in W per m², counting every bounce as resistances in a row',
  f:(x,p)=>x.p>0?G_r28mech2(qd(x,Q(2*p.e-1))):null,
  w:(x,p)=>W_r28mech2(qd(x,Q(2*p.e-1)),[['one wall’s share alone is taken',qd(x,Q(p.e))],['the two shares are multiplied',qd(x,Q(p.e*p.e))],['the gap’s own resistance, the 1 taken off, is forgotten',qd(x,Q(2*p.e))],['the 1 is added, not taken off',qd(x,Q(2*p.e+1))],['the walls are taken as black',x]]),
  ln:(x,p,r)=>'q/A = '+qs(x)+' ÷ ('+p.e+' + '+p.e+' − 1) = '+r});
sd('28·mech2.counts','28·mech2','face rates, radii and black flows',()=>pick([5,8,10,16,20,40,Q(1,4),Q(1,2),1,63,99]));
//@st
const S4_r28mech2=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* night-sky: kilowatts of load to the square metres of night pond that shed it, at a net loss of L W per m² */
T('28·mech2.pond','28·mech2','kilowatts','square metres','the night-sky technique',
  q=>{ const L=pk([100,80,120,125].filter(L=>{ const v=qd(qm(q.v,Q(1000)),Q(L)); return nice(v)&&S4_r28mech2(v)&&qf(v)<=5000; })); return L?{L}:null; },
  p=>'that is a load to be cooled by a pond open to a clear night sky, which loses '+p.L+' W per m² more by glow to the sky than the air and ground bring in: find the pond’s area in square metres, the load over the net loss per square metre',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.L)),
  (p,x)=>[[qd(x,Q(p.L)),'the kilowatts are not turned into watts'],[qd(qm(x,Q(1000)),Q(2*p.L)),'the pond is taken to shed from both faces'],[qd(qm(x,Q(100)),Q(p.L)),'a kilowatt is taken as 100 watts']]);
/* seasonal-store: metres of a cubic store's side to its holding time in days, 404 days at 10 m, growing in step with the side */
T('28·mech2.hold','28·mech2','metres','days','the seasonal-store technique',
  q=>{ const v=qm(q.v,Q(202,5)); return qf(q.v)>=1&&qf(q.v)<=100&&nice(v)&&S4_r28mech2(v)?{}:null; },
  ()=>'that is the side of a cubic store of hot water underground; it leaks through its surface, so its holding time ρcV/(UA) grows in step with the side, since a cube’s surface over its volume is 6 over the side, and a store 10 m on a side holds for 404 days: find this store’s holding time in days',
  (p,x)=>qm(x,Q(202,5)),
  (p,x)=>[[qm(qm(x,x),Q(101,25)),'the holding time is taken to grow with the surface'],[qd(Q(4040),x),'a bigger store is taken to hold for less time'],[qm(x,Q(404)),'the 404 days are taken for each metre of side']]);
//@src
S('28·mech2.s_load','28·mech2','kilowatts','a cooling load for a night pond',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' must shed a cooling load at '+AT()+' with a pond under the night sky: '+n+' kilowatts.'}; });
S('28·mech2.s_store','28·mech2','metres','a cubic store of hot water',()=>{ const n=pk([5,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' plans a cubic store of hot water for a district at '+AT()+': '+n+' metres on a side.'}; });
