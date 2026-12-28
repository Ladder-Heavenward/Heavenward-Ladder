/* 14·marine How Fast Can a Hull Go? (boats and ships, rung 14). Techniques: hull-speed, wave-length-number, two-drags, model-test, bulb.
   Numbers only from the page: hull speed at a wave-length number near 0.40, a ship at 0.20 making waves a quarter as long as her hull;
   rubbing drag 187, 269, 420, 605, 747 kN at 10 to 20 knots, roughly as the speed squared; a 1 in 25 model towed at the ship's speed over
   5, its wave drag (40.0 less 28.0 N) scaled by 25 cubed and 1.025 for sea water; a bow wave of 100 kN, a bulb costing 60 kN a share,
   T(s) = 100(1 − s)² + 60s, best at 0.7, 51 kN. Other lengths, speeds, scales and drags are made-up cases.
   No link: the hull-speed technique, 0.40 √(g λ) with g = 9.81, gives no exact speed from any length (its wave-length share is linked). */
//@nl
const W_r14marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* bulb: total drag W(1 − s)² + Bs has zero slope at s = 1 − B/(2W) */
nl('14·marine.bulb',{cite:'the bulb technique',mk:()=>({B:pick([2,3,4,6,8,10,12,20,30,40,60,80])}),
  say:(p,x,nm)=>'a ship’s bow wave alone costs '+nm+' kN, and a bulb that cancels a share s of its height leaves '+nm+'(1 − s)² of it but adds '+p.B+' kN times s of its own; give the share s where the total’s slope is zero',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.B,2),x)||qlt(Q(999),x)) return null; return qsub(Q(1),qd(Q(p.B),qm(Q(2),x))); },
  w:(x,p)=>{ const r=qsub(Q(1),qd(Q(p.B),qm(Q(2),x))); return W_r14marine(r,[['the share left, not the share cancelled, is given',qd(Q(p.B),qm(Q(2),x))],['the 2 from the square’s slope is forgotten',qlt(Q(p.B),x)?qsub(Q(1),qd(Q(p.B),x)):null],['the biggest bulb is taken, cancelling the whole wave',Q(1)],['the bulb’s own drag is taken over the wave’s, without the one',qd(Q(p.B),x)]]); },
  ln:(x,p,r)=>'−2 × '+qs(x)+'(1 − s) + '+p.B+' = 0, s = 1 − '+p.B+' ÷ (2 × '+qs(x)+') = '+r});
/* bulb: the total drag at the best share, B − B²/(4W) */
nl('14·marine.least',{cite:'the bulb technique',mk:()=>({B:pick([2,3,4,6,8,10,12,20,30,40,60,80])}),
  say:(p,x,nm)=>'a ship’s bow wave alone costs '+nm+' kN, and a bulb cancelling a share s of its height leaves '+nm+'(1 − s)² of it and adds '+p.B+' kN times s; give the total drag, in kN, at the share where the slope is zero',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.B,2),x)||qlt(Q(999),x)) return null; return qsub(Q(p.B),qd(Q(p.B*p.B),qm(Q(4),x))); },
  w:(x,p)=>{ const s=qsub(Q(1),qd(Q(p.B),qm(Q(2),x))), r=qsub(Q(p.B),qd(Q(p.B*p.B),qm(Q(4),x))); return W_r14marine(r,[['the wave with no bulb is given',x],['only the bulb’s own drag is counted',qm(Q(p.B),s)],['only the wave left is counted',qm(x,qm(qsub(Q(1),s),qsub(Q(1),s)))],['the wave left is not squared',qa(qm(x,qsub(Q(1),s)),qm(Q(p.B),s))]]); },
  ln:(x,p,r)=>'s = 1 − '+p.B+' ÷ (2 × '+qs(x)+'); '+qs(x)+'(1 − s)² + '+p.B+'s = '+r});
sd('14·marine.drags','14·marine','bow-wave drags in kN',()=>pick([100,50,60,80,120,150,200,40]));
//@st
const F_r14marine=a=>a.p/a.q;
const D_r14marine=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const SI_r14marine=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14marine=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14marine(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wave-length-number: metres of waterline to the wave length at a wave-length number, the hull's length times the number's share of 0.40, squared */
T('14·marine.wave','14·marine','metres','metres','the wave-length-number technique',
  q=>{ if(!(q.v.p>0)||F_r14marine(q.v)<5||F_r14marine(q.v)>400) return null; const c=pk([[Q(1,10),Q(1,4)],[Q(1,5),Q(1,2)],[Q(3,10),Q(3,4)],[Q(3,20),Q(3,8)],[Q(6,25),Q(3,5)],[Q(1,4),Q(5,8)]].filter(c=>nice(qm(q.v,qm(c[1],c[1]))))); return c?{F:c[0],s:c[1]}:null; },
  p=>'that is a hull’s waterline length, and she runs at a wave-length number of '+D_r14marine(p.F)+'; at hull speed, near 0.40, her waves are as long as her hull, and wave length goes as speed squared: find the length of her waves, in metres',
  (p,x)=>qm(x,qm(p.s,p.s)),
  (p,x)=>V_r14marine(qm(x,qm(p.s,p.s)),[[qm(x,p.s),'the wave length is taken to go as the speed, not its square'],[qd(x,qm(p.s,p.s)),'the square is turned the wrong way'],[qm(x,p.F),'the number is taken as the share of the hull'],[x,'the waves are taken as long as the hull at any speed']]));
/* two-drags: kilonewtons of rubbing drag at one speed to the rubbing drag at k times the speed, roughly as the speed squared */
T('14·marine.rub','14·marine','kilonewtons','kilonewtons','the two-drags technique',
  q=>{ if(!(q.v.p>0)||F_r14marine(q.v)>5000) return null; const k=pk([Q(2),Q(1,2),Q(6,5),Q(3,2),Q(5,4),Q(4,5),Q(5,6)].filter(k=>nice(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is the rubbing drag of a ship’s plating at one speed, the force of shearing the layer of water that clings to it; rubbing drag grows roughly as the speed squared, whatever the waves do: find it at '+(qe(p.k,Q(2))?'twice':qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' the speed, in kilonewtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r14marine(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the drag is taken to go as the speed'],[qm(x,qm(p.k,qm(p.k,p.k))),'the drag is taken to go as the cube, as power does'],[qd(x,qm(p.k,p.k)),'the square is turned the wrong way'],[x,'the drag is taken not to change']]));
/* model-test: metres a second of ship to the model's towing speed, the ship's speed over the root of the scale */
T('14·marine.model','14·marine','metres a second','metres a second','the model-test technique',
  q=>{ if(!(q.v.p>0)||F_r14marine(q.v)>40) return null; const s=pk([25,16,36,49,64,100,9].filter(s=>nice(qd(q.v,Q(Math.sqrt(s)))))); return s?{s,r:Math.sqrt(s)}:null; },
  p=>'that is a ship’s speed, and a tank tows a copy of her hull at 1 in '+p.s+' of her size; to make the same waves the model must run at the ship’s wave-length number: find the model’s towing speed, in metres a second',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r14marine(qd(x,Q(p.r)),[[qd(x,Q(p.s)),'the speed is divided by the scale itself, not its root'],[qm(x,Q(p.r)),'the speed is multiplied by the root of the scale'],[x,'the model is run at the ship’s own speed'],[qd(x,Q(p.s*p.r)),'the speed is divided by the scale to the power one and a half']]));
/* model-test: newtons of model wave drag to the ship's wave drag, times the scale cubed and 1.025 for sea water */
T('14·marine.scale','14·marine','newtons','newtons','the model-test technique',
  q=>{ if(!(q.v.p>0)||F_r14marine(q.v)>200) return null; const s=pk([10,20,25,16,40,30].filter(s=>nice(qm(q.v,Q(s*s*s*41,40))))); return s?{s}:null; },
  p=>'that is a model’s wave drag in a fresh-water tank, its measured drag less the rubbing drag of planks of the same wetted area; the ship is '+p.s+' times its size, so forces go as '+p.s+' cubed, and sea water is 1.025 times as dense: find the ship’s wave drag, in newtons',
  (p,x)=>qm(x,Q(p.s*p.s*p.s*41,40)),
  (p,x)=>V_r14marine(qm(x,Q(p.s*p.s*p.s*41,40)),[[qm(x,Q(p.s*p.s*p.s)),'the denser sea water is left out'],[qm(x,Q(p.s*p.s*41,40)),'the drag is scaled as an area, by the scale squared'],[qm(x,Q(p.s*41,40)),'the drag is scaled as a length'],[qm(x,Q(p.s*p.s*p.s*40,41)),'the density ratio is turned over']]));
//@src
S('14·marine.s_hull','14·marine','metres','a hull’s waterline length',()=>{ const n=pk([40,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s waterline length off her plans at '+AT()+': '+n+' metres.'}; });
S('14·marine.s_rub','14·marine','kilonewtons','rubbing drag from a designer’s table',()=>{ const n=pk([187,269,420,605,747]), w=pk(WHO); return {v:Q(n),story:w+' reads a cargo ship’s rubbing drag from her designer’s table at '+AT()+': '+n+' kilonewtons.'}; });
S('14·marine.s_model','14·marine','newtons','a model’s wave drag',()=>{ const n=pk([8,12,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' tows a model hull in a tank at '+AT()+' and takes the planks’ rubbing drag off what it measures: '+n+' newtons left.'}; });
