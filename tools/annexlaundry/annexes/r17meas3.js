/* 17·meas3 How Does an Interferometer Count Light Waves? (measuring instruments, rung 17). Techniques: band-count, split-arm,
   glass-flat, two-colour, air-and-line-up. Numbers only from the page: one band is half a wavelength of mirror move (633 nm, 316.5 nm a
   band); under a glass flat one band is half a wavelength of gap (588 nm, 294 nm), a band bent by a quarter of the spacing is a hill
   of a quarter of that (about 74 nm), rings to the edge times half a wavelength a dome's height; steel grows 11.5 µm a metre for each
   degree, lengths stated at 20 °C (26 °C, 69 µm a metre); an offset times a tilt as a slope is a length error (50 mm × 20 µm a metre,
   1 µm). Other band counts, shares, lengths, temperatures, offsets and tilts are made-up cases.
   No link: the split-arm technique's drum check (0.320 against 0.3165 mm) and the two-colour technique's band rate v ÷ (λ/2) with
   λ = 633 nm do not come out as small exact fractions; the air's share, about a part in a million a degree, is a rounded rule. */
//@st
const SI_r17meas3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas3(v);
const V_r17meas3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas3=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas3(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* band-count: a light's wavelength to a mirror's move for N bands, N × λ ÷ 2 */
T('17·meas3.bands','17·meas3','nanometres','nanometres','the band-count technique',
  q=>{ if(!(qf(q.v)>=300&&qf(q.v)<=1100)) return null; const N=pk([10,20,50,100,1000].filter(N=>OK_r17meas3(qm(q.v,Q(N,2))))); return N?{N}:null; },
  p=>'that is the wavelength of the light in a two-arm interferometer, and '+p.N+' bands pass the detector as the mirror on the slide moves; the light goes out and back, so one band is half a wavelength of move: find the move in nanometres',
  (p,x)=>qm(x,Q(p.N,2)),
  (p,x)=>V_r17meas3(qm(x,Q(p.N,2)),[[qm(x,Q(p.N)),'one band is taken as a whole wavelength of move'],[qm(x,Q(p.N,4)),'the out and back is halved twice'],[qd(x,Q(2*p.N)),'the wavelength is shared among the bands'],[qm(x,Q(2*p.N)),'the path is doubled, not halved']]));
/* glass-flat: a light's wavelength to a hill's height, the band's bend as a share of the spacing times half a wavelength */
T('17·meas3.flat','17·meas3','nanometres','nanometres','the glass-flat technique',
  q=>{ if(!(qf(q.v)>=300&&qf(q.v)<=1100)) return null; const s=pk([[1,4,'a quarter'],[1,2,'half'],[1,3,'a third'],[3,4,'three quarters']].filter(([a,b])=>OK_r17meas3(qm(q.v,Q(a,2*b))))); return s?{s:Q(s[0],s[1]),n:s[2]}:null; },
  p=>'that is the wavelength of the one-colour lamp lighting a glass flat laid on a lapped face; the middle of a band stands off a straight edge by '+p.n+' of the spacing between bands, away from the touching edge, and one band is half a wavelength of gap: find the hill’s height in nanometres',
  (p,x)=>qm(x,qd(p.s,Q(2))),
  (p,x)=>V_r17meas3(qm(x,qd(p.s,Q(2))),[[qm(x,p.s),'one band is taken as a whole wavelength of gap'],[qd(x,Q(2)),'the share of the spacing is left out'],[qm(x,qd(p.s,Q(4))),'the gap is halved again for the light’s two crossings'],[qd(qd(x,Q(2)),p.s),'the half wavelength is divided by the share']]));
/* air-and-line-up: a steel part's length to how long it is at t °C over its length at 20 °C, 11.5 µm a metre a degree */
T('17·meas3.grow','17·meas3','millimetres','micrometres','the air-and-line-up technique',
  q=>{ if(!(qf(q.v)>=10&&qf(q.v)<=3000)) return null; const t=pk([21,22,23,24,25,26,28,30].filter(t=>OK_r17meas3(qm(q.v,Q(23*(t-20),2000))))); return t?{t}:null; },
  p=>'that is the length of a steel part stated at 20 °C, now measured in a shop at '+p.t+' °C; steel grows by 11.5 µm a metre for each degree: find how much longer it is, in micrometres',
  (p,x)=>qm(x,Q(23*(p.t-20),2000)),
  (p,x)=>V_r17meas3(qm(x,Q(23*(p.t-20),2000)),[[qm(x,Q(23*p.t,2000)),'the whole temperature is used, not the rise above 20 °C'],[qm(x,Q(23*(p.t-20),2)),'the length is taken in metres when it is in millimetres'],[qm(x,Q(p.t-20,1000)),'the air’s part in a million a degree is used for the steel'],[qm(x,Q(23,2000)),'the degrees above 20 °C are left out']]));
/* air-and-line-up: an offset between the beam and the cutter to a length error, the offset times the tilt as a slope */
T('17·meas3.offset','17·meas3','millimetres','micrometres','the air-and-line-up technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=500)) return null; const t=pk([10,20,25,40,50,100].filter(t=>OK_r17meas3(qm(q.v,Q(t,1000))))); return t?{t}:null; },
  p=>'that is how far a laser beam runs off the line of the cutter, and the machine’s table tilts by '+p.t+' µm in a metre as it moves; the length error is the offset times the tilt, the tilt written as a slope: find the error in micrometres',
  (p,x)=>qm(x,Q(p.t,1000)),
  (p,x)=>V_r17meas3(qm(x,Q(p.t,1000)),[[qm(x,Q(p.t)),'the offset in millimetres is not turned into metres'],[qa(x,Q(p.t)),'the offset and the tilt are added'],[Q(p.t),'the tilt alone is taken as the error'],[qd(Q(p.t),x),'the tilt is divided by the offset']]));
}
//@src
S('17·meas3.s_light','17·meas3','nanometres','a light’s wavelength',()=>{ const n=pk([633,633,588]), w=pk(WHO); return {v:Q(n),story:w+' reads the label on the '+(n===633?'red laser':'yellow one-colour lamp')+' at '+AT()+': '+n+' nanometres.'}; });
S('17·meas3.s_part','17·meas3','millimetres','a steel part',()=>{ const n=pk([50,100,200,250,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' measures a steel part at '+AT()+': '+n.toLocaleString('en-US')+' millimetres long.'}; });
