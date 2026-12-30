/* 33·mech Why Does the Wind Make You Colder? (mechanical engineering, rung 33). Techniques: still-layer (q = kΔT/δ), clinging-layer,
   coefficient, heat-sink sizing (A = Q/(hΔT)), still-air loss, fin and all-at-once cooling.
   Already live: 33·mech.coef, .gust, .gap, .leave, .pipe, .speed, .gusts (the coefficient technique). Added here: the still layer, the
   clinging layer's growth, the heat-sink area, the still-air loss and the all-at-once check hL/k.
   Numbers from the page: air conducts 0.026 W/(m·K); δ ≈ 5√(νx/U), so four times the wind halves the layer; 20 W at 40 degrees with
   h = 20 needs 250 cm²; still air: rising air about 5 and glow about 6 W/(m²K), 11 in all; all at once when hL/k is below about 0.1.
   Other temperature gaps, coefficients and body sizes are cases.
   No link: the fin's working share tanh(mL)/(mL) and m = √(2h/(kt)) do not come out exact for any case the page uses. */
//@nl
const W_r33mech=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* all-at-once: the check hL/k for a body cooling as one temperature, with the coefficient h in hand */
nl('33·mech.biot',{cite:'the fin technique',mk:()=>pick([{m:'plastic',k:'0.2',L:'2 cm',l:Q(1,50),r:Q(1,10)},{m:'wood',k:'0.1',L:'2 cm',l:Q(1,50),r:Q(1,5)},{m:'brick',k:'0.5',L:'5 cm',l:Q(1,20),r:Q(1,10)},{m:'plastic',k:'0.2',L:'5 cm',l:Q(1,20),r:Q(1,4)}]),
  say:(p,x,nm)=>'a body of '+p.m+' '+p.L+' thick, conducting '+p.k+' watts a metre a kelvin, loses heat to moving air with a coefficient h of '+nm+' watts a square metre a kelvin; give hL/k, which must be below about 0.1 for it to cool all at once',
  f:(x,p)=>x.p>0?qm(x,p.r):null,
  w:(x,p)=>W_r33mech(qm(x,p.r),[['the centimetres are left as if they were metres',qm(x,qm(p.r,Q(100)))],['the ratio is turned over, k/(hL)',qi(qm(x,p.r))],['the thickness is left out, h/k',qd(qm(x,p.r),p.l)]]),
  ln:(x,p,r)=>'hL/k = '+qs(x)+' × '+qs(p.l)+' ÷ '+p.k+' = '+r});
sd('33·mech.counts','33·mech','heat coefficients',()=>pick([5,10,11,15,20,25,30,40,50]));
//@st
const D_r33mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1e-9) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r33mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!nice(v)||!D_r33mech(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r33mech=(r,c)=>!!r&&nice(r)&&D_r33mech(r)&&V_r33mech(r,c).length===3;
/* still-layer: millimetres of still air to watts a square metre, q = kΔT/δ with k = 0.026 W/(m·K), so 26ΔT/δ with δ in mm */
const F_r33mech_layer=(p,x)=>qd(Q(26*p.t),x), W_r33mech_layer=(p,x)=>[[qd(Q(26*p.t),qm(x,Q(1000))),'the millimetres are left as if they were metres'],[qd(Q(260*p.t),x),'the conductivity is read as 0.26'],[qd(Q(26),x),'the temperature difference is left out'],[qd(Q(26*p.t),qm(x,Q(10))),'the conductivity is read as 0.0026']];
T('33·mech.layer','33·mech','millimetres','watts a square metre','the still-layer technique',
  (q,c)=>{ if(qf(q.v)<0.5||qf(q.v)>20) return null; const t=pk([5,10,15,20,30,40].filter(t=>OK_r33mech(F_r33mech_layer({t},q.v),W_r33mech_layer({t},q.v)))); return t?{t}:null; },
  p=>'that is the thickness of the still layer of air clinging to a surface '+p.t+' degrees warmer than the air beyond; heat must conduct across it at k·ΔT/δ, air conducting 0.026 watts a metre a kelvin: find the heat crossing each square metre, in watts a square metre',
  F_r33mech_layer,
  (p,x)=>V_r33mech(F_r33mech_layer(p,x),W_r33mech_layer(p,x)));
/* clinging-layer: the layer grows as √(νx/U): the wind k² times as fast thins it k times; k² times as far down the plate thickens it k times */
const F_r33mech_thin=(p,x)=>p.d?qm(x,Q(p.k)):qd(x,Q(p.k));
const W_r33mech_thin=(p,x)=>p.d?[[qm(x,Q(p.k*p.k)),'the layer is taken to grow as the distance itself, not its root'],[qd(x,Q(p.k)),'the layer is taken to thin down the plate'],[x,'the distance down the plate is taken not to matter']]
  :[[qd(x,Q(p.k*p.k)),'the layer is taken to thin as the speed itself, not its root'],[qm(x,Q(p.k)),'more wind is taken to thicken the layer'],[x,'the wind is taken not to change the layer']];
T('33·mech.thin','33·mech','millimetres','millimetres','the clinging-layer technique',
  q=>{ if(qf(q.v)<0.5||qf(q.v)>20) return null; const c=pk([{k:2,d:0},{k:3,d:0},{k:2,d:1},{k:3,d:1}].filter(p=>OK_r33mech(F_r33mech_thin(p,q.v),W_r33mech_thin(p,q.v)))); return c||null; },
  p=>'that is the thickness of the layer of air clinging to a plate at one point in a steady smooth wind; the layer grows as √(νx/U), with x the distance from the plate’s front edge and U the wind speed, and '+(p.d?'a point '+(p.k*p.k)+' times as far from the front edge is taken, in the same wind: find the layer’s thickness there':'the wind is made '+(p.k*p.k)+' times as fast: find the layer’s thickness at that point now')+', in millimetres',
  F_r33mech_thin, (p,x)=>V_r33mech(F_r33mech_thin(p,x),W_r33mech_thin(p,x)));
/* heat-sink sizing: watts to shed to square centimetres of surface, A = Q/(hΔT) */
const F_r33mech_sink=(p,x)=>qm(x,Q(10000,p.h*p.t)), W_r33mech_sink=(p,x)=>[[qm(x,Q(10000,p.h)),'the temperature difference is left out'],[qm(x,Q(1,p.h*p.t)),'the square metres are not turned into square centimetres'],[qm(x,Q(100,p.h*p.t)),'a square metre is taken as 100 square centimetres'],[qm(x,Q(10000*p.t,p.h)),'the temperature difference multiplies instead of divides']];
T('33·mech.sink','33·mech','watts','square centimetres','the coefficient technique',
  q=>{ if(qf(q.v)>500) return null; const c=pk([10,20,25,50].flatMap(h=>[20,25,40,50].map(t=>({h,t}))).filter(p=>OK_r33mech(F_r33mech_sink(p,q.v),W_r33mech_sink(p,q.v)))); return c||null; },
  p=>'that is the heat a chip must shed while staying '+p.t+' degrees above the air, and its fins sit in a fan’s stream with a coefficient h of '+p.h+' watts a square metre a kelvin; the surface needed is Q/(hΔT): find it in square centimetres',
  F_r33mech_sink, (p,x)=>V_r33mech(F_r33mech_sink(p,x),W_r33mech_sink(p,x)));
/* still air: kelvin above the air to watts a square metre, about 5 by rising air and 6 by glow, 11 in all */
const W_r33mech_still=(p,x)=>[[qm(x,Q(5)),'the glow is left out'],[qm(x,Q(6)),'the rising air is left out'],[qd(x,Q(11)),'the coefficient divides instead of multiplies'],[qm(x,Q(30)),'the two coefficients are multiplied, not added']];
T('33·mech.still','33·mech','kelvin','watts a square metre','the coefficient technique',
  q=>qf(q.v)>0&&qf(q.v)<=60&&OK_r33mech(qm(q.v,Q(11)),W_r33mech_still({},q.v))?{}:null,
  ()=>'that is how far a warm surface stands above the still air round it; with no wind the warmed air rises by itself and takes about 5 watts a square metre for each degree, and the surface’s glow takes about 6 more: find the heat it loses from each square metre, in watts a square metre',
  (p,x)=>qm(x,Q(11)), (p,x)=>V_r33mech(qm(x,Q(11)),W_r33mech_still(p,x)));
//@src
S('33·mech.s_chip','33·mech','watts','a chip to keep cool',()=>{ const n=pk([10,15,20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:'A chip in '+w+'’s computer at '+AT()+' makes '+n+' watts of heat.'}; });
S('33·mech.s_wall','33·mech','kelvin','a warm wall in still air',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:'On a still night at '+AT()+', the outer face of '+w+'’s wall stands '+n+' degrees above the air.'}; });
S('33·mech.s_skin','33·mech','millimetres','the still layer at the skin',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' reads in a lab note at '+AT()+' that the still air clinging to a hand on a calm day is about '+n+' mm thick.'}; });
