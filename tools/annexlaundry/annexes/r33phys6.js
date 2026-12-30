/* 33·phys6 Which Slow Flows Can Be Solved Exactly? (fluids, rung 33). Techniques: slice-balance, cylinder-gap, jerked-plate, disc-drag,
   floor-drift, thin-gap, shear-spread, far-stream, follow-the-flow.
   Numbers from the page: a film's flow per width goes as h³ (twice as thick, eight times the honey); between a still plate and one dragged
   at U a gap d apart the speed is Uy/d; the dragged layer grows as √(νt) (1 mm at 1 s, 1 cm at 100 s: four times the time for twice the
   depth); a disc gap near twice the dragged layer (2 × 0.12 = 0.24 mm); mean speed between plates −(b²/12μ)∇p; shear spread a²U²/(48D),
   which goes as 1/D; settling time τ = ρd²/(18μ); flow time L/U (1 cm at 10 m/s is 1 ms). Other films, gaps and speeds are cases.
   No link: cylinder-gap (its twist carries π); floor-drift (no amount, only a direction of drift); far-stream (its drag needs a log of
   740 and π, and Re for a fibre comes out in hundredths only by chance). */
//@nl
const W_r33phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33phys6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* slice-balance: a film's flow per width goes as the cube of its thickness */
nl('33·phys6.film',{cite:'the slice-balance technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a steady film running down a slope carries '+nm+' (any one unit) of liquid per width; the film is made '+(qe(p.k,Q(1,2))?'half as thick':qs(p.k)+' times as thick')+', the same liquid and slope: give the new flow per width',
  f:(x,p)=>x.p>0?G_r33phys6(qm(x,qm(p.k,qm(p.k,p.k)))):null,
  w:(x,p)=>W_r33phys6(qm(x,qm(p.k,qm(p.k,p.k))),[['twice as thick is taken as twice the flow',qm(x,p.k)],['the flow is taken to go as the thickness squared, as the top speed does',qm(x,qm(p.k,p.k))],['the thicker film is taken to run less',qd(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>'q ∝ h³: '+qs(x)+' · '+qs(p.k)+'³ = '+r});
/* slice-balance: between a still plate and one dragged at U a gap d apart, u = Uy/d */
nl('33·phys6.couette',{cite:'the slice-balance technique',mk:()=>pick([{d:4,y:1},{d:4,y:3},{d:3,y:1},{d:3,y:2},{d:5,y:2},{d:6,y:1},{d:5,y:4}]),
  say:(p,x,nm)=>'a plate is dragged at '+nm+' mm a second over a still plate '+p.d+' mm below it, slow sticky liquid between; give the liquid’s speed '+p.y+' mm above the still plate, in mm a second',
  f:(x,p)=>x.p>0?G_r33phys6(qm(x,Q(p.y,p.d))):null,
  w:(x,p)=>W_r33phys6(qm(x,Q(p.y,p.d)),[['the height is measured down from the moving plate',qm(x,Q(p.d-p.y,p.d))],['the gap is left out, so the height is taken as a share',qm(x,Q(p.y))],['the liquid is taken to move at the plate’s speed throughout',x],['the middle speed is used at every height',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'u = Uy/d = '+qs(x)+' · '+p.y+'/'+p.d+' = '+r});
/* thin-gap: the mean speed between close plates goes as the gap squared, −(b²/12μ)∇p */
nl('33·phys6.hele',{cite:'the thin-gap technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a liquid pushed between two close plates moves at a mean speed of '+nm+' mm a second; the gap is made '+(qe(p.k,Q(1,2))?'half as wide':qs(p.k)+' times as wide')+', the same liquid and pressure slope: give the new mean speed in mm a second',
  f:(x,p)=>x.p>0?G_r33phys6(qm(x,qm(p.k,p.k))):null,
  w:(x,p)=>W_r33phys6(qm(x,qm(p.k,p.k)),[['the mean speed is taken to grow with the gap itself',qm(x,p.k)],['the gap is cubed, as for the flow per width',qm(x,qm(p.k,qm(p.k,p.k)))],['a wider gap is taken to slow the liquid',qd(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'ū ∝ b²: '+qs(x)+' · '+qs(p.k)+'² = '+r});
/* shear-spread: the shear part of the spread, a²U²/(48D) */
nl('33·phys6.shear',{cite:'the shear-spread technique',mk:()=>pick([{c:'w',k:2},{c:'w',k:3},{c:'u',k:2},{c:'u',k:3},{c:'d',k:2},{c:'d',k:4}]),
  say:(p,x,nm)=>'the shear part of a dye slug’s spread down a round tube, a²U²/(48D), is '+nm+' (any one unit); '+(p.c==='w'?'the tube is made '+p.k+' times as wide':p.c==='u'?'the mean speed is made '+p.k+' times as fast':'the dye wanders across '+p.k+' times as fast')+', all else the same: give the new shear part',
  f:(x,p)=>x.p>0?G_r33phys6(p.c==='d'?qd(x,Q(p.k)):qm(x,Q(p.k*p.k))):null,
  w:(x,p)=>W_r33phys6(p.c==='d'?qd(x,Q(p.k)):qm(x,Q(p.k*p.k)),p.c==='d'?[['faster wandering is taken to spread the slug more',qm(x,Q(p.k))],['the wandering number is squared, like the width',qd(x,Q(p.k*p.k))],['the wandering is taken not to matter to the shear part',x]]
    :[['the spread is taken to grow with the '+(p.c==='w'?'width':'speed')+' itself',qm(x,Q(p.k))],['the '+(p.c==='w'?'width':'speed')+' is taken to divide, as the wandering does',qd(x,Q(p.k*p.k))],['the change is taken as the fourth power',qm(x,Q(p.k*p.k*p.k*p.k))]]),
  ln:(x,p,r)=>(p.c==='d'?'a²U²/(48D) ∝ 1/D: '+qs(x)+' ÷ '+p.k:'a²U²/(48D) ∝ '+(p.c==='w'?'a²':'U²')+': '+qs(x)+' · '+p.k+'²')+' = '+r});
/* follow-the-flow: a grain's settling time goes as its width squared, τ = ρd²/(18μ) */
nl('33·phys6.settle',{cite:'the follow-the-flow technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'an oil droplet in air takes '+nm+' microseconds to take up a change of air speed; a droplet of the same oil '+(qe(Q(p.k),Q(1,2))?'half as wide':p.k+' times as wide')+' is used: give its settling time in microseconds',
  f:(x,p)=>x.p>0?G_r33phys6(qm(x,qm(Q(p.k),Q(p.k)))):null,
  w:(x,p)=>W_r33phys6(qm(x,qm(Q(p.k),Q(p.k))),[['the settling time is taken to grow with the width itself',qm(x,Q(p.k))],['a bigger droplet is taken to settle quicker',qd(x,qm(Q(p.k),Q(p.k)))],['the width is cubed, as the droplet’s mass is',qm(x,qm(Q(p.k),qm(Q(p.k),Q(p.k))))]]),
  ln:(x,p,r)=>'τ ∝ d²: '+qs(x)+' · '+qs(Q(p.k))+'² = '+r});
sd('33·phys6.flows','33·phys6','flows, speeds and spreads',()=>pick([pick([2,3,4,6,8,10,12,24]),pick([Q(1,2),Q(3,2),Q(5,2)]),pick([5,9,16,20,30])]));
//@st
const D_r33phys6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33phys6=(r,ws)=>nice(r)&&D_r33phys6(r)&&ws.every(w=>nice(w)&&D_r33phys6(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* jerked-plate: seconds for a dragged layer to reach a depth to seconds for k times the depth, the layer growing as √(νt) */
const W_r33phys6_layer=(p,x)=>[[qm(x,Q(p.k)),'the layer is taken to grow in step with the time'],[qm(x,Q(p.k*p.k*p.k)),'the depth is cubed'],[qd(x,Q(p.k*p.k)),'a deeper layer is taken to come sooner']];
T('33·phys6.layer','33·phys6','seconds','seconds','the jerked-plate technique',
  q=>{ const k=pk([2,3].filter(k=>{ const r=qm(q.v,Q(k*k)); return qf(r)<=900&&OK_r33phys6(r,W_r33phys6_layer({k},q.v).map(a=>a[0])); })); return k?{k}:null; },
  p=>'that is how long a plate jerked to a steady speed under still water takes to drag the water to some depth; speed spreads as warmth does, so the dragged layer grows as √(νt), and a layer '+p.k+' times as deep takes '+(p.k*p.k)+' times as long: find that time in seconds',
  (p,x)=>qm(x,Q(p.k*p.k)), W_r33phys6_layer);
/* disc-drag: the layer one disc drags to the gap between discs, one layer from each side */
const W_r33phys6_gap=(p,x)=>[[x,'one layer is taken, as if only one disc dragged'],[qm(x,Q(4)),'the layer is counted twice on each side'],[qd(x,Q(2)),'the gap is taken as half a layer, choking the flow']];
T('33·phys6.gap','33·phys6','millimetres','millimetres','the disc-drag technique',
  q=>qf(q.v)<=5&&OK_r33phys6(qm(q.v,Q(2)),W_r33phys6_gap({},q.v).map(a=>a[0]))?{}:null,
  ()=>'that is the thickness of the layer of air one smooth turning disc drags, about √(ν/ω); a bladeless turbine works best with its discs a gap of one such layer from each side: find the gap in millimetres',
  (p,x)=>qm(x,Q(2)), W_r33phys6_gap);
/* follow-the-flow: a flow's speed past a swirl L cm across to the flow's time L/U in milliseconds */
const F_r33phys6_ft=(p,x)=>qd(Q(10*p.L),x), W_r33phys6_ft=(p,x)=>[[qd(Q(p.L),x),'the centimetres are read as millimetres'],[qd(Q(1000*p.L),x),'the centimetres are read as metres'],[qd(x,Q(p.L,100)),'the speed is divided by the size, not the size by the speed']];
T('33·phys6.flowtime','33·phys6','metres a second','milliseconds','the follow-the-flow technique',
  (q,c)=>{ const L=pk([1,2,5,10,20].filter(L=>{ const p={L}; return qf(q.v)>=1&&qf(q.v)<=100&&OK_r33phys6(F_r33phys6_ft(p,q.v),W_r33phys6_ft(p,q.v).map(a=>a[0])); })); return L?{L}:null; },
  p=>'that is the speed of air carried past a swirl '+p.L+' cm across; the flow changes over that size in a time L/U, against which a grain’s settling time is set: find the flow’s time in milliseconds',
  F_r33phys6_ft, W_r33phys6_ft);
//@src
S('33·phys6.s_plate','33·phys6','seconds','a jerked plate in a tank',()=>{ const n=pk([1,4,9,16,25,100]), w=pk(WHO); return {v:Q(n),story:w+' jerks a plate along the floor of a tank of water at '+AT()+' and watches a dye mark above it: the dragged water reaches the mark after '+n+' second'+(n===1?'':'s')+'.'}; });
S('33·phys6.s_tunnel','33·phys6','metres a second','a wind tunnel',()=>{ const n=pk([2,4,5,8,10,20,25,40]), w=pk(WHO); return {v:Q(n),story:w+' sets a small wind tunnel seeded with oil droplets at '+AT()+' to '+n+' metres a second.'}; });
