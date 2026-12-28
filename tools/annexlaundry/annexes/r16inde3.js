/* 16·inde3 How Are Metal and Ceramic Coats Sprayed or Grown in a Vacuum? (industrial engineering, rung 16). Techniques: passing-spot,
   thermal-spray, layering, evaporation, sputtering. Numbers only from the page: a blast spot of peak 200 µm/s, 40 mm across, at 50 mm/s
   (80 µm); a spray spot of peak 600 µm/s, 20 mm across, at 500 mm/s (12 µm); tracks 20 mm wide and 12 µm high stepped 5 mm (24 µm);
   500 mm up, 300 mm out; a sputtering plate of peak 20 nm/s over 200 mm at 40 mm/s (50 nm), a fifth the power giving 10 nm. Other
   peaks, widths, steps, distances and powers are made-up cases.
   No link: thermal spray's one pass is the passing-spot rule again (the blast station walks it), and a count of passes has no
   unit here to lead on from; the crystal monitor's box sum adds many readings that are not given; the material reckoning of a layer needs the powder's
   density and sticking share as well, and is walked through the track-area station, which the page shows gives the same layer. */
//@st
const SIB_r16inde3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r16inde3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r16inde3[b]) continue; const [lo,hi]=SIB_r16inde3[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16inde3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16inde3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pick a case whose answer the walk can write and that has three distinct slips; whole answers first */
const C_r16inde3=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r16inde3(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); };
const N_r16inde3=x=>x.p/x.q;
/* passing-spot: the nozzle's speed to the depth a triangular removal profile takes off, half peak times width over the speed */
const F_r16inde3_blast=(p,x)=>qd(Q(p.r*p.w,2000),x),
  W_r16inde3_blast=(p,x)=>V_r16inde3(F_r16inde3_blast(p,x),'micrometres',[[qd(Q(p.r*p.w,1000),x),'the peak rate is used across the whole spot, not the area under the triangle'],[qd(Q(p.r*p.w,2),x),'the speed is taken in millimetres a second as it stands in metres a second'],[qm(Q(p.r*p.w,2000),x),'the area is multiplied by the speed, not divided']]);
T('16·inde3.blast','16·inde3','metres a second','micrometres','the passing-spot technique',
  (q,c)=>N_r16inde3(q.v)>=0.01&&N_r16inde3(q.v)<=1?C_r16inde3([[100,20],[200,40],[200,20],[300,40],[150,40],[400,30]].map(([r,w])=>({r,w})),F_r16inde3_blast,W_r16inde3_blast,'micrometres',q):null,
  p=>'that is the speed of a grit-blast nozzle moving over a steel surface; its removal rate peaks at '+p.r+' µm/s in the middle of a spot '+p.w+' mm long and falls evenly to nothing at each edge, and the depth is the area under the rate along the spot over the speed: find the depth taken off, in micrometres',
  F_r16inde3_blast,W_r16inde3_blast);
/* layering: the step between passes to the layer, one track's cross-section (a triangle) over the step */
const F_r16inde3_layer=(p,x)=>qd(Q(p.h*p.w,2),x),
  W_r16inde3_layer=(p,x)=>V_r16inde3(F_r16inde3_layer(p,x),'micrometres',[[qd(Q(p.h*p.w),x),'the track’s cross-section is taken as its height times its width, a box, not a triangle'],[Q(p.h),'one track’s height is taken as the layer'],[qm(Q(p.h*p.w,2),x),'the cross-section is multiplied by the step, not divided']]);
T('16·inde3.layer','16·inde3','millimetres','micrometres','the layering technique',
  (q,c)=>N_r16inde3(q.v)<1?null:C_r16inde3([[12,20],[10,20],[16,30],[20,40],[8,24]].map(([h,w])=>({h,w})).filter(p=>{ const k=qd(Q(p.w,2),q.v); return k.q===1&&k.p>=1; }),F_r16inde3_layer,W_r16inde3_layer,'micrometres',q),
  p=>'that is the step a spray torch moves along a turning roll each turn; each track is a ridge '+p.w+' mm wide and '+p.h+' µm high at its middle, falling evenly to nothing at its edges, and a step that is a whole share of half the width sums to a level layer: find the layer’s thickness in micrometres',
  F_r16inde3_layer,W_r16inde3_layer);
/* evaporation: a layer straight above the source to the layer off to the side, the rate falling as one over the squared distance */
const DR_r16inde3=[[400,300],[300,400],[500,500],[200,100],[300,100],[600,200],[500,250]];
const F_r16inde3_vapour=(p,x)=>qm(x,Q(p.d*p.d,p.d*p.d+p.r*p.r)),
  W_r16inde3_vapour=(p,x)=>V_r16inde3(F_r16inde3_vapour(p,x),'nanometres',[[x,'the layer is taken to be even across a flat plate'],[qm(x,Q(p.d*p.d,(p.d+p.r)*(p.d+p.r))),'the two distances are added before squaring, not squared and added'],[qm(x,Q(p.d,p.d+p.r)),'the rate is taken to fall as one over the distance, with the distances added'],[qm(x,Q(p.d*p.d+p.r*p.r,p.d*p.d)),'the ratio is turned upside down']]);
T('16·inde3.vapour','16·inde3','nanometres','nanometres','the evaporation technique',
  q=>N_r16inde3(q.v)>=1&&N_r16inde3(q.v)<=2000?C_r16inde3(DR_r16inde3.map(([d,r])=>({d,r})),F_r16inde3_vapour,W_r16inde3_vapour,'nanometres',q):null,
  p=>'that is the layer an evaporated coat lays in a vacuum on a flat plate straight above the source, '+p.d+' mm up; at a point of the plate '+p.r+' mm out to the side, the build rate goes as one over the square of the distance from the source: find the layer there in nanometres',
  F_r16inde3_vapour,W_r16inde3_vapour);
/* sputtering: a layer to the layer when the plate's power and the sheet's speed change; it goes as power over speed */
const PS_r16inde3=[[Q(1,5),Q(1),'a fifth of the power, at the same sheet speed'],[Q(2),Q(1),'twice the power, at the same sheet speed'],[Q(1),Q(2),'the same power, with the sheet running twice as fast'],[Q(3,2),Q(2),'half as much power again, with the sheet running twice as fast'],[Q(2),Q(3,2),'twice the power, with the sheet running half as fast again']];
const F_r16inde3_sputter=(p,x)=>qm(x,qd(p.k,p.m)),
  W_r16inde3_sputter=(p,x)=>V_r16inde3(F_r16inde3_sputter(p,x),'nanometres',[[qm(x,qd(p.m,p.k)),'the ratio is turned upside down, as if more power gave less coat'],[qm(x,qm(p.k,p.m)),'the layer is taken to grow with the speed too'],[qm(x,p.k),'the change of speed is left out'],[qd(x,p.m),'the change of power is left out']]);
T('16·inde3.sputter','16·inde3','nanometres','nanometres','the sputtering technique',
  q=>N_r16inde3(q.v)>=1&&N_r16inde3(q.v)<=2000?C_r16inde3(PS_r16inde3.map(([k,m,t])=>({k,m,t})),F_r16inde3_sputter,W_r16inde3_sputter,'nanometres',q):null,
  p=>'that is the layer one source plate of a glass coating line lays on a sheet riding past at steady speed; the plate is run at '+p.t+', and the layer goes as the power on the plate over the sheet’s speed: find the new layer in nanometres',
  F_r16inde3_sputter,W_r16inde3_sputter);
//@src
S('16·inde3.s_blast','16·inde3','metres a second','a blast nozzle’s speed',()=>{ const c=pk([[Q(1,20),'50'],[Q(1,10),'100'],[Q(1,25),'40'],[Q(1,5),'200']]), w=pk(WHO); return {v:c[0],story:w+' runs a robot’s grit-blast nozzle over a pump casing at '+AT()+' at '+c[1]+' mm a second.'}; });
S('16·inde3.s_step','16·inde3','millimetres','a spray torch’s step',()=>{ const n=pk([2,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' sets a spray torch at '+AT()+' to step '+n+' mm along a turning roll each turn.'}; });
S('16·inde3.s_lens','16·inde3','nanometres','a lens coat',()=>{ const n=pk([50,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' lays a coat of '+n+' nanometres on a test piece at '+AT()+'.'}; });
