/* 39·phys2 How Do You See Inside a Chip? (physics of devices, rung 39). Techniques: band-drawing, split-level, straightened-edge,
   drifting-pulse, warmth-cancel, scanned-spot, strip-and-measure.
   Numbers only from the page: the emptied layer's width goes as the square root of the voltage over the doping; n = 10¹⁴ and
   p = 10¹⁶ per cm³ against nᵢ² = 10²⁰, ten decades; a probe 0.5 cm downstream, the bump 50 μs later, 10⁴ cm/s = 100 m/s; the
   difference of two junctions rises about 0.18 mV for each kelvin of absolute warmth (53.9 mV at 300 K); L = 10 μm and D = 13 cm²/s
   give τ = L²/D ≈ 77 ns; ΔS₁ = 8 × 10⁻⁵ S and ΔS₂ = 8 × 10⁻³ give u = 100 cm²/V s. A probe 1 cm downstream, other spreading
   constants, dopings and readings are made-up cases.
   Stations: drifting-pulse (microseconds of delay to metres a second of drift), warmth-cancel (kelvin to millivolts of difference).
   No link: the straightened-edge technique reads a gap such as 1.42 eV, in hundredths, beyond the twelfths a link may give; the
   drifting-pulse lifetime needs a log. */
//@nl
const W_r39phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r39phys2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* band-drawing: the emptied layer's width goes as √(V/N) */
nl('39·phys2.width',{cite:'the band-drawing technique',mk:()=>pick([{m:'V',k:2},{m:'V',k:3},{m:'N',k:2},{m:'N',k:3}]),
  say:(p,x,nm)=>'the layer emptied of carriers at a junction is '+nm+' micrometres wide; the '+(p.m==='V'?'voltage across it':'doping on both sides')+' is made '+(p.k*p.k)+' times as large, all else the same: give the new width in micrometres',
  f:(x,p)=>x.p>0&&x.p<=300?G_r39phys2(p.m==='V'?qm(x,Q(p.k)):qd(x,Q(p.k))):null,
  w:(x,p)=>p.m==='V'?W_r39phys2(qm(x,Q(p.k)),[['the width is taken to go as the voltage',qm(x,Q(p.k*p.k))],['more voltage is taken to thin the layer',qd(x,Q(p.k))],['the width is taken not to change',x]])
    :W_r39phys2(qd(x,Q(p.k)),[['more doping is taken to widen the layer',qm(x,Q(p.k))],['the width is taken to go as one over the doping',qd(x,Q(p.k*p.k))],['the width is taken not to change',x]]),
  ln:(x,p,r)=>qs(x)+(p.m==='V'?' × √'+(p.k*p.k):' ÷ √'+(p.k*p.k))+' = '+r});
/* split-level: decades by which np passes nᵢ², each worth kT ln 10 of split */
nl('39·phys2.decades',{cite:'the split-level technique',mk:()=>({e:pick([15,16,17])}),
  say:(p,x,nm)=>'under light a p-type cell holds ten to the power '+nm+' free electrons per cm³ and ten to the '+p.e+' holes, while nᵢ² is ten to the 20; give how many decades np stands above nᵢ², each worth kT ln 10 of split',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n+p.e-20>=1&&n<=19?Q(n+p.e-20):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39phys2(Q(n+p.e-20),[['nᵢ² is not divided out',n+p.e],['the holes are left out',n],['nᵢ is used for nᵢ²',n+p.e-10]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.e+' − 20 = '+r});
/* scanned-spot: the lifetime in nanoseconds from the reach in micrometres, τ = L²/D */
nl('39·phys2.life',{cite:'the scanned-spot technique',mk:()=>({D:pick([10,20,25,40])}),
  say:(p,x,nm)=>'a scanned spot shows the current collected falling by a factor e every '+nm+' micrometres from a junction, and the carriers’ spreading constant is '+p.D+' cm² a second; the reach is √(Dτ), and a micrometre squared over a cm² a second is 10 ns: give the lifetime in nanoseconds',
  f:(x,p)=>{ const L=wh(x); return L!==null&&L>=1&&L<=60?G_r39phys2(Q(10*L*L,p.D)):null; },
  w:(x,p)=>{ const L=wh(x); return W_r39phys2(Q(10*L*L,p.D),[['the reach is not squared',Q(10*L,p.D)],['the 10 is forgotten',Q(L*L,p.D)],['the reach is taken as √(2Dτ), as for the spread of a pulse',Q(5*L*L,p.D)]]); },
  ln:(x,p,r)=>'10 × '+qs(x)+'² ÷ '+p.D+' = '+r});
/* strip-and-measure: the stripped slice's drift freedom, ΔS₂ over ΔS₁ */
nl('39·phys2.slice',{cite:'the strip-and-measure technique',mk:()=>({a:pick([4,5,8,10])}),
  say:(p,x,nm)=>'stripping a thin slice of a doped layer lowers its sheet conductance by '+p.a+' × 10⁻⁵ siemens and its sheet conductance squared times its Hall reading by '+nm+' × 10⁻³; give the slice’s drift freedom in cm² a volt second',
  f:(x,p)=>x.p>0&&x.p<=80?G_r39phys2(qd(qm(x,Q(100)),Q(p.a))):null,
  w:(x,p)=>W_r39phys2(qd(qm(x,Q(100)),Q(p.a)),[['the powers of ten are forgotten',qd(x,Q(p.a))],['the ratio is turned over',qd(Q(100*p.a),x)],['the first change is squared, as for the carrier count',qd(qm(x,Q(100)),Q(p.a*p.a))]]),
  ln:(x,p,r)=>qs(x)+' × 10⁻³ ÷ ('+p.a+' × 10⁻⁵) = '+r});
sd('39·phys2.counts','39·phys2','widths, reaches, powers of ten and readings',()=>pick([pick([1,2,3,4,6,10,12]),pick([10,14,15,20,30]),pick([5,8,12,16,40])]));
//@st
const ok_r39phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r39phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r39phys2(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* drifting-pulse: the delay in microseconds to the drift speed in metres a second, over a probe d cm downstream */
T('39·phys2.drift','39·phys2','microseconds','metres a second','the drifting-pulse technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const d=pk([[1,2,'0.5'],[1,1,'1']].filter(([a,b])=>{ const r=qd(Q(10000*a,b),q.v); return nice(r)&&ok_r39phys2(r)&&qf(r)<=900&&qf(r)>=1; })); return d?{a:d[0],b:d[1],s:d[2]}:null; },
  p=>'that is the delay between a short flash that puts a pulse of holes into a bar of silicon and the bump it makes at a probe '+p.s+' cm downstream, the holes riding a steady field: find their drift speed in metres a second',
  (p,x)=>qd(Q(10000*p.a,p.b),x),
  (p,x)=>{ const r=qd(Q(10000*p.a,p.b),x); return V_r39phys2(r,[[qm(r,Q(100)),'the speed in centimetres a second is given as metres a second'],[qd(r,Q(1000)),'the microseconds are taken as milliseconds'],[qd(x,Q(p.a,p.b)),'the delay is divided by the distance']]); });
/* warmth-cancel: absolute warmth to the difference of two junctions, about 0.18 mV a kelvin (ln 8 of kT/q) */
T('39·phys2.ptat','39·phys2','kelvin','millivolts','the warmth-cancel technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<150||qf(q.v)>500) return null; const r=qm(q.v,Q(9,50)); return nice(r)&&ok_r39phys2(r)?{}:null; },
  ()=>'that is the absolute warmth of a chip; two of its junctions run at currents per area of 8 to 1, and their difference of voltage rises in proportion to the absolute warmth, about 0.18 millivolts for each kelvin, kT/q times ln 8: find the difference in millivolts',
  (p,x)=>qm(x,Q(9,50)),
  (p,x)=>V_r39phys2(qm(x,Q(9,50)),[[qm(x,Q(9,5)),'one junction’s own slope, 1.8 millivolts a kelvin, is used'],[qm(x,Q(9,500)),'the slope is taken as 0.018 millivolts a kelvin'],[qm(x,Q(9,25)),'both junctions are counted, doubling the slope']]));
//@src
S('39·phys2.s_delay','39·phys2','microseconds','a drifting pulse’s delay',()=>{ const n=pk([25,40,50,100,125,200,250]), w=pk(WHO); return {v:Q(n),story:w+' reads the delay of a drifting pulse of holes on a scope at '+AT()+': '+n+' microseconds.'}; });
S('39·phys2.s_warm','39·phys2','kelvin','a chip’s warmth',()=>{ const n=pk([250,300,350,360,400]), w=pk(WHO); return {v:Q(n),story:w+' reads a chip’s absolute warmth at '+AT()+': '+n+' kelvin.'}; });
