/* 21·phys11 How Fast Does a Small Thing Settle? (fluids, rung 21). Techniques: steady-fall, rising-stream, plate, pore, spinning,
   shape-map, sliding-skin. Numbers only from the page: v = Δρ g d²/(18μ), so a grain a tenth as wide falls a hundred times slower; a
   column twice as wide has a quarter the speed and half the cut size; air width d√(ρp/1000); a wetting liquid of γ = 0.016 N/m lets gas
   through a 1 µm pore at 64,000 Pa, p = 4γ/d (water's γ 0.072 from the shape map); the pull goes as the turns squared, and the spin time
   ln(r₂/r₁)/(sω²) goes as 1/d²; weight-to-skin number (d/ℓ)²; a clean bubble 3/2 of the solid speed, a drop 3(μ + μᵢ)/(2μ + 3μᵢ).
   Made-up grain densities 4000, 2250 and 250 kg a cubic metre are chosen so the air width's root comes out exact, and spin ratios that
   are doublings so the log is exact.
   No link: the mercury push −4γ cos 140°/d (cos 140° is no exact value); the shape map's thick-to-skin number and its regions are words,
   not a step; the cascade's coast ratio needs a viscosity of air in powers of ten that give no clean card. */
//@nl
const W3_r21phys11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys11=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999, ps_r21phys11=x=>!!x&&x.p>0&&x.q>=1;
/* spinning: twice the turns, four times the pull */
nl('21·phys11.pull',{cite:'the spinning technique',mk:()=>pick([{k:Q(2),ks:'twice'},{k:Q(3),ks:'three times'},{k:Q(1,2),ks:'half'},{k:Q(3,2),ks:'one and a half times'}]),
  say:(p,x,nm)=>'a tube spun in a spinner feels a pull of '+nm+' times g at its clay; it is spun at '+p.ks+' the turns a minute, at the same radius: give the new pull in times g',
  f:(x,p)=>{ if(!ps_r21phys11(x)) return null; const r=qm(x,qm(p.k,p.k)); return ok_r21phys11(r)?r:null; },
  w:(x,p)=>W3_r21phys11(qm(x,qm(p.k,p.k)),[['the pull is taken to go as the turns',qm(x,p.k)],['the pull is taken to go as the turns cubed',qm(x,qm(p.k,qm(p.k,p.k)))],['the square is divided, not multiplied',qd(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'pull goes as N²: '+qs(x)+' × ('+qs(p.k)+')² = '+r});
/* spinning: the drift grows outward as e to the time, so the time goes as ln(r₂/r₁); doublings of radius make it exact */
nl('21·phys11.spinlog',{cite:'the spinning technique',mk:()=>pick([{a:1,b:4,j:2},{a:1,b:8,j:3},{a:2,b:8,j:2},{a:1,b:16,j:4}]),
  say:(p,x,nm)=>'in a spinner a grain drifts out from one radius to twice it in '+nm+' seconds, its drift growing in step with its radius; give the seconds it takes from '+p.a+' to '+p.b+' times that first radius',
  f:(x,p)=>{ if(!ps_r21phys11(x)) return null; const r=qm(x,Q(p.j)); return ok_r21phys11(r)?r:null; },
  w:(x,p)=>W3_r21phys11(qm(x,Q(p.j)),[['the time is taken to grow as the radius ratio, not its log',qm(x,Q(p.b/p.a/2))],['the ratio is counted from 1 to the end, not from the start',qm(x,Q(p.b-p.a))],['the doublings are counted one too many',qm(x,Q(p.j+1))]]),
  ln:(x,p,r)=>'t goes as ln(r₂/r₁): '+p.b+'/'+p.a+' = 2'+(p.j===2?'²':p.j===3?'³':'⁴')+', so '+p.j+' × '+qs(x)+' = '+r});
/* shape-map: the weight-to-skin number is the diameter over the skin length ℓ, squared */
nl('21·phys11.shape',{cite:'the shape-map technique',mk:()=>({}),
  say:(p,x,nm)=>'a rising bubble is '+nm+' skin lengths ℓ across; give its weight-to-skin number, Δρ g d²/γ',
  f:x=>{ if(!ps_r21phys11(x)) return null; const r=qm(x,x); return ok_r21phys11(r)?r:null; },
  w:x=>W3_r21phys11(qm(x,x),[['the ratio is not squared',x],['the ratio is doubled, not squared',qm(x,Q(2))],['the ratio is turned over',qi(qm(x,x))]]),
  ln:(x,p,r)=>'(d/ℓ)² = '+qs(x)+'² = '+r});
sd('21·phys11.counts','21·phys11','pulls, times and sizes',()=>pick([pick([2,3,4,5,6,10]),pick([Q(1,2),Q(3,2),Q(5,2)]),pick([20,30,40,60])]));
//@st
const OK_r21phys11=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys11=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r21phys11(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys11=a=>a.p/a.q, isq_r21phys11=n=>{ if(!Number.isInteger(n)||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const rt_r21phys11=v=>{ if(!v||!(v.p>=0)) return null; const a=isq_r21phys11(v.p), b=isq_r21phys11(v.q); return a!=null&&b!=null?Q(a,b):null; };
/* every station checks its answer shows cleanly and that three distinct slips survive */
const T_r21phys11=(id,i,o,cite,mk,say,f,w,ex)=>T(id,'21·phys11',i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r21phys11(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r21phys11(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* steady-fall: a grain k times as wide, same stuff and liquid, falls k² times as fast */
T_r21phys11('21·phys11.fall','metres a second','metres a second','the steady-fall technique',
  q=>{ const c=pk([[Q(2),'twice'],[Q(3),'three times'],[Q(1,2),'half'],[Q(1,10),'a tenth']].filter(([k])=>OK_r21phys11(qm(q.v,qm(k,k)),'metres a second'))); return c?{k:c[0],ks:c[1]}:null; },
  p=>'that is the steady fall speed of a small grain in still water, slow enough that drag goes as the speed; a grain of the same stuff '+p.ks+' as wide falls at Δρ g d²/(18μ) too: find its fall speed in metres a second',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r21phys11(qm(x,qm(p.k,p.k)),'metres a second',[[qm(x,p.k),'the fall speed is taken to go as the width'],[qd(x,qm(p.k,p.k)),'the wider grain is taken to fall slower'],[qm(x,qm(p.k,qm(p.k,p.k))),'the width is cubed, as for its weight alone']]));
/* rising-stream: the next column w times as wide runs the same flow at 1/w² the speed, so cuts at 1/w the size */
T_r21phys11('21·phys11.cut','micrometres','micrometres','the rising-stream technique',
  q=>{ const w=pk([2,3].filter(w=>OK_r21phys11(qd(q.v,Q(w)),'micrometres'))); return w?{w}:null; },
  p=>'that is the cut size of a column of rising water, the grain whose fall speed matches the stream; the same flow then runs up a column '+p.w+' times as wide, and the cut goes as the root of the stream speed: find the new cut size in micrometres',
  (p,x)=>qd(x,Q(p.w)),
  (p,x)=>V_r21phys11(qd(x,Q(p.w)),'micrometres',[[qd(x,Q(p.w*p.w)),'the cut is taken to go as the stream speed, not its root'],[qm(x,Q(p.w)),'the wider column is taken to carry bigger grains'],[x,'the same flow is taken to cut the same size']]));
/* plate: air width = d √(ρp/1000), densities chosen with an exact root */
T_r21phys11('21·phys11.air','micrometres','micrometres','the plate technique',
  q=>{ const c=pk([[4000,Q(2)],[2250,Q(3,2)],[250,Q(1,2)]].filter(([r,k])=>OK_r21phys11(qm(q.v,k),'micrometres'))); return c?{r:c[0],k:c[1]}:null; },
  p=>'that is the size of a dust grain of density '+p.r.toLocaleString('en-US')+' kg a cubic metre caught in a plate sampler; its air width, the size of a grain as dense as water that coasts the same, is d√(ρp/1000): find its air width in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21phys11(qm(x,p.k),'micrometres',[[qm(x,qm(p.k,p.k)),'the root is left off the density ratio'],[x,'the plates are taken to sort by size alone'],[qd(x,p.k),'the density ratio is turned over']]));
/* pore: a wetting liquid is pushed out of a round pore by gas at 4γ/d; d in micrometres gives kilopascals */
T_r21phys11('21·phys11.pore','micrometres','kilopascals','the pore technique',
  (q,c)=>{ const m=pk([[16,'a wetting liquid of 0.016 newtons a metre',64],[72,'water, wetting fully, at 0.072 newtons a metre',288]].filter(m=>OK_r21phys11(qd(Q(m[2]),q.v),'kilopascals')&&F_r21phys11(q.v)<=100)); return m?{g:m[0],s:m[1],k:m[2]}:null; },
  p=>'that is the width of the widest round pore of a filter filled with '+p.s+'; gas first gets through at a push of 4γ/d: find that push in kilopascals',
  (p,x)=>qd(Q(p.k),x),
  (p,x)=>V_r21phys11(qd(Q(p.k),x),'kilopascals',[[qd(Q(p.k/4),x),'the 4 is left out'],[qd(Q(p.k/2),x),'the pore’s radius is used where its width belongs'],[qm(Q(p.k),x),'the push is taken to grow with the width']]));
/* sliding-skin: a clean bubble rises at 3/2 of the solid speed; a drop at 3(μ + μᵢ)/(2μ + 3μᵢ) */
T_r21phys11('21·phys11.skin','metres a second','metres a second','the sliding-skin technique',
  q=>{ const c=pk([[Q(3,2),'a small bubble of the same size and density gap with a clean skin, gas inside barely resisting'],[Q(6,5),'a drop of the same size and density gap whose inside is just as thick as the liquid round it'],[Q(9,8),'a drop of the same size and density gap whose inside is twice as thick as the liquid round it']].filter(([k])=>OK_r21phys11(qm(q.v,k),'metres a second'))); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is the steady speed of a small solid ball in slow flow; '+p.s+' slides its skin, and moves at 3(μ + μᵢ)/(2μ + 3μᵢ) of the solid speed: find its speed in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21phys11(qm(x,p.k),'metres a second',[[x,'the skin is taken to be held still, as in tap water'],[qe(p.k,Q(3,2))?qm(x,Q(9,4)):qm(x,Q(3,2)),qe(p.k,Q(3,2))?'the 3/2 is squared':'the drop is taken as a clean bubble'],[qm(x,qa(p.k,qn(Q(1)))),'only the gain over the solid ball is given'],[qm(x,qm(p.k,p.k)),'the factor is squared'],[qd(x,p.k),'the factor is turned over']]));
/* spinning: grains 1/k as wide take k² times as long to drift down the tube */
T_r21phys11('21·phys11.spin','seconds','seconds','the spinning technique',
  q=>{ const k=pk([2,5].filter(k=>OK_r21phys11(qm(q.v,Q(k*k)),'seconds')&&F_r21phys11(q.v)*k*k<=9000)); return k?{k}:null; },
  p=>'that is how long a spinner takes to drift grains of one size from the top of the clay to the bottom; grains 1/'+p.k+' as wide have a settling number that goes as the diameter squared: find the time they take, in seconds',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V_r21phys11(qm(x,Q(p.k*p.k)),'seconds',[[qm(x,Q(p.k)),'the time is taken to go as the width'],[qd(x,Q(p.k*p.k)),'finer grains are taken to settle faster'],[qm(x,Q(p.k*p.k*p.k)),'the width is cubed']]));
//@src
S('21·phys11.s_dust','21·phys11','micrometres','fine dust off a sieve',()=>{ const n=pk([2,4,6,8,10,12,20,30]), w=pk(WHO); return {v:Q(n),story:w+' looks at fine dust from a stone saw under a microscope at '+AT()+': the grains are '+n+' micrometres across.'}; });
S('21·phys11.s_spin','21·phys11','seconds','a spin to settle clay',()=>{ const n=pk([30,40,56,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' spins a tube of clay in water at '+AT()+' and finds the coarse grains packed at the bottom after '+n+' seconds.'}; });
