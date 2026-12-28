/* 15·rail How Should a Train Spend Its Energy? (trains, rung 15). Techniques: run-graph, coasting-point, energy, recompute, scoop.
   Numbers only from the page: powering at 0.5 and braking at 0.8 metres a second each second to and from 20 m/s (400 m, 250 m);
   2350 m at 20 m/s, 117.5 s; coasting slows by 0.05 m/s each second (80 s from 20 to 16, 1440 m); energy of motion half the speed
   squared (200 J a kg at 20 m/s), drag work 0.05 N a kg times the distance under power; a train of 200 tonnes; the tank 2.5 m above
   the trough, least speed √(2gh) = 7 m/s; water taken up A·L·√(1 − (v₀/v)²), 6.25 m³ and a share of 0.8. Other rates, speeds,
   masses, heights and speed ratios are made-up cases.
   No link: recompute, which places the coasting point again by trying coasts and reading between them, the coasting-point sum done
   anew, with nothing new to compute. */
//@st
const F_r15rail=a=>a.p/a.q;
const SI_r15rail=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15rail=v=>nice(v)&&SI_r15rail(v);
const V_r15rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15rail(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15rail=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* run-graph: metres a second of top speed to the metres covered powering up to it or braking from it, v² ÷ 2a */
T('15·rail.ramp','15·rail','metres a second','metres','the run-graph technique',
  (q,c)=>{ if(F_r15rail(q.v)>60) return null; const k=pk([[Q(1,2),'powers up to it'],[Q(4,5),'brakes from it'],[Q(1),'brakes from it'],[Q(2,5),'powers up to it'],[Q(3,5),'powers up to it']].filter(([a])=>OK_r15rail(qd(qm(q.v,q.v),qm(Q(2),a))))); return k?{a:k[0],s:k[1]}:null; },
  p=>'that is the top speed of a train that '+p.s+' at a steady '+D_r15rail(p.a)+' metre'+(qe(p.a,Q(1))?'':'s')+' a second each second, so that piece of its run graph is a straight line: find the distance covered on that piece, the area under it, in metres',
  (p,x)=>qd(qm(x,x),qm(Q(2),p.a)),
  (p,x)=>V_r15rail(qd(qm(x,x),qm(Q(2),p.a)),[[qd(qm(x,x),p.a),'the top speed is used for the whole piece, not the average'],[qd(x,qm(Q(2),p.a)),'half the time to reach the speed is given as the distance'],[qd(qm(qm(x,x),p.a),Q(2)),'the time is taken as the speed times the rate']]));
/* run-graph: metres left for the cruise to its seconds at the cruising speed */
T('15·rail.cruise','15·rail','metres','seconds','the run-graph technique',
  q=>{ if(F_r15rail(q.v)>20000) return null; const v=pk([20,25,15,10,30].filter(v=>OK_r15rail(qd(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the stretch a train must cover at a steady cruise of '+p.v+' metres a second, the level piece of its run graph: find how long the cruise takes, in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r15rail(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the distance is multiplied by the speed'],[qd(x,Q(p.v,2)),'the average of a rise, half the speed, is used for a level piece'],[qd(Q(p.v),x),'the speed is divided by the distance']]));
/* coasting-point: seconds of coasting from speed v to the metres covered, the time times the average speed */
T('15·rail.coast','15·rail','seconds','metres','the coasting-point technique',
  (q,c)=>{ if(F_r15rail(q.v)>200) return null; const v=pk([20,25,15,30].filter(v=>F_r15rail(q.v)*0.05<v/2&&OK_r15rail(qm(q.v,qa(Q(v),qn(qm(q.v,Q(1,40)))))))); return v?{v}:null; },
  p=>'that is how long a train coasts, power and brakes off, from '+p.v+' metres a second, its speed falling by 0.05 metres a second each second: find the distance it covers while coasting, its average speed times the time, in metres',
  (p,x)=>qm(x,qa(Q(p.v),qn(qm(x,Q(1,40))))),
  (p,x)=>V_r15rail(qm(x,qa(Q(p.v),qn(qm(x,Q(1,40))))),[[qm(x,Q(p.v)),'the slowing is left out'],[qm(x,qa(Q(p.v),qn(qm(x,Q(1,20))))),'the end speed is used, not the average'],[qm(qm(x,x),Q(1,40)),'the speed lost is taken as the distance']]));
/* energy: metres a second to the energy of motion on each kilogram, half the speed squared, which the brakes throw away */
T('15·rail.motion','15·rail','metres a second','joules a kilogram','the energy technique',
  (q,c)=>F_r15rail(q.v)<=100&&OK_r15rail(qd(qm(q.v,q.v),Q(2)))?{}:null,
  ()=>'that is the speed at which a train starts to brake to a stop, and the brakes throw away its energy of motion, half the speed squared on each kilogram: find that energy in joules a kilogram',
  (p,x)=>qd(qm(x,x),Q(2)),
  (p,x)=>V_r15rail(qd(qm(x,x),Q(2)),[[qm(x,x),'the half is left out'],[qd(x,Q(2)),'the speed is not squared'],[qd(qm(x,x),Q(4)),'the speed is halved before it is squared']]));
/* energy: metres run under power to the drag's work on each kilogram, 0.05 N a kg times the distance */
T('15·rail.drag','15·rail','metres','joules a kilogram','the energy technique',
  q=>F_r15rail(q.v)<=20000&&OK_r15rail(qm(q.v,Q(1,20)))?{}:null,
  ()=>'that is the distance a train runs with its power on, against a drag of 0.05 newtons on each kilogram, the drag that slows it by 0.05 metres a second each second when it coasts: find the motor’s work against the drag, in joules a kilogram',
  (p,x)=>qm(x,Q(1,20)),
  (p,x)=>V_r15rail(qm(x,Q(1,20)),[[qd(x,Q(1,20)),'the distance is divided by the drag'],[qm(x,Q(49,100)),'the drag is multiplied by 9.8 as if it were a share of the weight'],[qm(x,Q(1,10)),'the drag is counted on the brakes as well']]));
/* energy: joules a kilogram to joules for the whole train */
T('15·rail.train','15·rail','joules a kilogram','joules','the energy technique',
  q=>{ if(F_r15rail(q.v)>2000) return null; const M=pk([200,150,300,400,250,100].filter(M=>OK_r15rail(qm(q.v,Q(1000*M))))); return M?{M}:null; },
  p=>'that is an energy on each kilogram of a train of '+p.M+' tonnes, a tonne being 1,000 kilograms: find it for the whole train, in joules',
  (p,x)=>qm(x,Q(1000*p.M)),
  (p,x)=>V_r15rail(qm(x,Q(1000*p.M)),[[qm(x,Q(p.M)),'the tonnes are taken as kilograms'],[qd(x,Q(1000*p.M)),'the energy is divided by the mass'],[qm(x,Q(100*p.M)),'a tonne is taken as 100 kilograms']]));
/* scoop: metres of lift into the tank to the least speed that lifts any water, √(2gh) */
const H_r15rail=[[Q(5,2),Q(7)],[Q(8,5),Q(28,5)],[Q(18,5),Q(42,5)],[Q(9,10),Q(21,5)],[Q(10),Q(14)],[Q(2,5),Q(14,5)],[Q(5,8),Q(7,2)]];
T('15·rail.least','15·rail','metres','metres a second','the scoop technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const h=H_r15rail.find(h=>qe(h[0],q.v)); if(h) return {v0:h[1]}; const s=qm(q.v,Q(98,5)), rt=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }, a=rt(s.p), b=rt(s.q); return a&&b&&OK_r15rail(Q(a,b))?{v0:Q(a,b)}:null; },
  ()=>'that is the height of a steam engine’s tank above the trough its scoop dips in; the trough water meets the scoop at the train’s speed, and half that speed squared must pay for g times the height, with g = 9.8: find the least speed at which the scoop lifts any water, in metres a second',
  (p,x)=>p.v0,
  (p,x)=>V_r15rail(p.v0,[[qm(x,Q(98,5)),'the square root is not taken'],[qm(x,Q(49,5)),'the half is dropped and no root taken'],[qm(p.v0,Q(18,5)),'the speed is given in kilometres an hour']]));
/* scoop: cubic metres of mouth area times trough length to the water taken up, times √(1 − (v₀/v)²) */
T('15·rail.scoop','15·rail','cubic metres','cubic metres','the scoop technique',
  q=>{ if(F_r15rail(q.v)>40) return null; const k=pk([[5,3,4],[5,4,3],[13,5,12],[13,12,5],[17,8,15],[25,7,24],[17,15,8]].filter(([a,b,c])=>OK_r15rail(qm(q.v,Q(c,a))))); return k?{a:k[0],b:k[1],c:k[2]}:null; },
  p=>'that is the mouth’s area times the trough’s length for a scoop under a tender, and the train runs at '+p.a+'/'+p.b+' of the least speed at which the scoop lifts any water; the water taken up is that times the square root of one less the square of the least speed over the speed: find it in cubic metres',
  (p,x)=>qm(x,Q(p.c,p.a)),
  (p,x)=>V_r15rail(qm(x,Q(p.c,p.a)),[[x,'every drop at the mouth is taken to reach the tank'],[qm(x,Q(p.c*p.c,p.a*p.a)),'the square root is not taken'],[qm(x,Q(p.a-p.b,p.a)),'the speeds’ ratio is not squared'],[qm(x,Q(p.b,p.a)),'the least speed over the speed is used as the share']]));
//@src
S('15·rail.s_line','15·rail','metres a second','a suburban train’s top speed',()=>{ const n=pk([20,25,15,30,10]), w=pk(WHO); return {v:Q(n),story:w+' drives a suburban train out of a station at '+AT()+' up to '+n+' metres a second.'}; });
S('15·rail.s_tank','15·rail','metres','a tender’s tank above a water trough',()=>{ const h=pk(H_r15rail.slice(0,6)), w=pk(WHO); return {v:h[0],story:w+' measures an old steam engine at '+AT()+': its tank stands '+D_r15rail(h[0])+' metres above the water trough its scoop dips in.'}; });
S('15·rail.s_trough','15·rail','cubic metres','a scoop’s mouth and a trough',()=>{ const n=pk([5,8,10,4,12,6]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a scoop’s mouth area times the length of a water trough comes to '+n+' cubic metres.'}; });
