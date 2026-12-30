/* 33·inde4 How Fast Should a Part Be Heated and Quenched? (industrial engineering, rung 33). Techniques: soak, quench,
   end-quench, heating-depth, scan-hardening, braze, vacuum.
   Numbers only from the page: steel 7800 kg a cubic metre and 650 J a kilogram a degree, τ = ρcV/(hA), V/A 20 mm and h = 150
   (680 s), V/A 6 mm and h = 200 (150 s); a section twice as thick quenches in 4 times as long (43 s to 173 s); end-quench
   readings every 1.5 mm, times as x² over κ, 25 mm about 280 times slower; δ ≈ 0.54/√f metres, f in hertz; a braze hold of
   4τ plus 2 minutes for the filler, a 3 m hot zone. Other faces, sections and zones are cases.
   No link: scan-hardening (κ ≈ 5.3 × 10⁻⁶ from 2.3 mm in a second is not a clean figure, and √(κt) is not exact); vacuum (glow
   goes as T⁴ with the glow constant, never a clean figure); the packed load's F ≈ 1.31 comes from a log, so the load's soak is
   linked only through the quench's thickness-squared scaling. */
//@nl
const W_r33inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* end-quench: a point x mm from the sprayed end cools (x ÷ 1.5)² times slower than the first reading point */
nl('33·inde4.reach',{cite:'the end-quench technique',mk:()=>({}),
  say:(p,x,nm)=>'a bar quenched from one end is read every 1.5 mm, and a point feels the cold after a time in step with its distance squared over κ; give how many times slower than the first reading point, 1.5 mm from the end, a point '+nm+' mm from the end cools',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(qd(x,Q(3,2)),qd(x,Q(3,2))); return qlt(Q(1),r)?r:null; },
  w:x=>{ const k=qd(x,Q(3,2)); return W_r33inde4(qm(k,k),[['the time is taken to grow in step with the distance',k],['the distance is squared but not divided by 1.5',qm(x,x)],['the distance squared is divided by 1.5, not by 1.5 squared',qd(qm(x,x),Q(3,2))]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ 1.5)² = '+r});
sd('33·inde4.seed','33·inde4','distances along a quenched bar, in mm',()=>pick([3,Q(9,2),6,9,12,15,18,Q(45,2),24,30]));
//@st
const SI_r33inde4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!isFinite(n)||!isFinite(d)) continue; if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r33inde4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&v.p/v.q<=99999&&SI_r33inde4(v);
const V_r33inde4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r33inde4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r33inde4=a=>a.p/a.q;
const RT_r33inde4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* soak: a lone part's volume over face area in mm to its time constant τ = ρcV/(hA) = 5070 (V/A in mm) ÷ h seconds */
const TC_r33inde4=(x,h)=>{ const r=qm(x,Q(5070,h)); return [r,V_r33inde4(r,[[qm(r,Q(2)),'the whole thickness is taken for the volume over the face area'],[qd(r,Q(650)),'the heat a kilogram a degree is left out'],[qm(x,Q(h,5070)),'the film coefficient is put on top and the steel’s heat below'],[qm(r,Q(3)),'three time constants, the time to come within 5%, are given for τ'],[qm(r,Q(1000)),'the millimetres are put in as if metres']])]; };
T('33·inde4.lone','33·inde4','millimetres','seconds','the soak technique',
  q=>{ const m=F_r33inde4(q.v); if(m<1||m>60) return null; const h=pk([130,150,156,195,200,260].filter(h=>{ const [r,w]=TC_r33inde4(q.v,h); return OKS_r33inde4(r)&&w.length===3; })); return h?{h}:null; },
  p=>'that is a lone steel part’s volume over its face area, about half its thickness; steel is 7800 kilograms a cubic metre and takes 650 joules a kilogram a degree, and the furnace passes heat to its skin at '+p.h+' watts a square metre a degree, so it warms nearly as one temperature with τ = ρcV ÷ (hA): find τ in seconds',
  (p,x)=>TC_r33inde4(x,p.h)[0],
  (p,x)=>TC_r33inde4(x,p.h)[1]);
/* quench: the time for a section's middle to lose half the drop, for a section k times as thick, k² times as long */
T('33·inde4.quench','33·inde4','seconds','seconds','the quench technique',
  q=>{ const s=F_r33inde4(q.v); if(s<1||s>2000) return null; const k=pk([Q(2),Q(3),Q(1,2),Q(3,2)].filter(k=>OKS_r33inde4(qm(q.v,qm(k,k)))&&V_r33inde4(qm(q.v,qm(k,k)),[[qm(q.v,k),''],[qd(q.v,qm(k,k)),''],[qm(q.v,qm(k,qm(k,k))),'']]).length===3)); return k?{k}:null; },
  p=>'that is how long the middle of a steel section takes to lose half its drop in a stirred quench; the middle lags the skin by a time that grows as the section squared: find the time in seconds for a section '+({'2':'twice','3':'three times','1/2':'half','3/2':'one and a half times'}[qs(p.k)])+' as thick in the same bath',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r33inde4(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the time is taken to grow in step with the thickness'],[qd(x,qm(p.k,p.k)),'the thicker section is taken to cool faster'],[qm(x,qm(p.k,qm(p.k,p.k))),'the thickness is cubed']]));
/* heating-depth: a coil's frequency in kilohertz to the heating depth in hot steel, δ ≈ 0.54/√f metres, 540/√f mm */
const HD_r33inde4=fk=>{ const s=RT_r33inde4(qm(fk,Q(1000))); return s?qd(Q(540),s):null; };
T('33·inde4.depth','33·inde4','kilohertz','millimetres','the heating-depth technique',
  (q,c)=>{ const r=HD_r33inde4(q.v); return r&&OKS_r33inde4(r)&&V_r33inde4(r,[[qd(r,Q(2)),''],[qd(r,Q(10)),''],[qm(r,Q(2)),'']]).length===3?{}:null; },
  ()=>'that is the frequency of the current in a hardening coil round a steel shaft, hot enough to be no longer a magnet; the heating depth is about 0.54 ÷ √f metres with f in hertz: find it in millimetres',
  (p,x)=>HD_r33inde4(x),
  (p,x)=>{ const r=HD_r33inde4(x); return V_r33inde4(r,[[qd(r,Q(2)),'the heat’s fall, e to −2x/δ, is read as half the depth'],[qd(r,Q(10)),'the steel is taken as still a magnet, a hundred times μ, so a tenth of the depth'],[qm(r,Q(2)),'the depth is doubled, as if the heat went twice as deep as the currents']]); });
/* braze: the heaviest part's time constant in seconds to the hold, 4τ to come within 2% and 2 minutes for the filler */
const BH_r33inde4=x=>{ const r=qa(qd(qm(x,Q(4)),Q(60)),Q(2)); return [r,V_r33inde4(r,[[qa(qd(x,Q(60)),Q(2)),'one time constant is taken, not four'],[qd(qm(x,Q(4)),Q(60)),'the 2 minutes for the filler to flow are left out'],[qa(qd(qm(x,Q(3)),Q(60)),Q(2)),'3τ is taken, which comes only within 5%']])]; };
T('33·inde4.hold','33·inde4','seconds','minutes','the braze technique',
  (q,c)=>{ const s=F_r33inde4(q.v); if(s<15||s>1800) return null; const [r,w]=BH_r33inde4(q.v); return OKS_r33inde4(r)&&w.length===3?{}:null; },
  ()=>'that is the time constant of the heaviest part on a brazing furnace’s belt; it must come within 2% of the brazing heat, which takes four time constants, and then hold 2 minutes more for the copper to flow: find the hold in minutes',
  (p,x)=>BH_r33inde4(x)[0],
  (p,x)=>BH_r33inde4(x)[1],{par:1});
/* braze: the hold in minutes to the belt's top speed through a hot zone L m long */
const BS_r33inde4=(x,L)=>{ const r=qd(Q(L),x); return [r,V_r33inde4(r,[[qd(x,Q(L)),'the hold is divided by the zone, not the zone by the hold'],[qm(x,Q(L)),'the zone is multiplied by the hold'],[qd(Q(60*L),x),'the hold is put in hours'],[qd(Q(L),qm(x,Q(2))),'the hold is doubled for heating and cooling']])]; };
T('33·inde4.belt','33·inde4','minutes','metres a minute','the braze technique',
  (q,c)=>{ const m=F_r33inde4(q.v); if(m<1||m>120) return null; const L=pk([3,4,6,8,12].filter(L=>{ const [r,w]=BS_r33inde4(q.v,L); return OKS_r33inde4(r)&&w.length===3; })); return L?{L}:null; },
  p=>'that is how long every part must stay in the hot zone of a brazing furnace, '+p.L+' m long, on a mesh belt: find the fastest the belt may run, in metres a minute',
  (p,x)=>BS_r33inde4(x,p.L)[0],
  (p,x)=>BS_r33inde4(x,p.L)[1]);
//@src
S('33·inde4.s_coil','33·inde4','kilohertz','a hardening coil',()=>{ const n=pk([[Q(10),'10'],[Q(40),'40'],[Q(90),'90'],[Q(160),'160'],[Q(250),'250'],[Q(360),'360']]), w=pk(WHO); return {v:n[0],story:w+' sets the power unit of a hardening coil at '+AT()+' to '+n[1]+' kilohertz.'}; });
S('33·inde4.s_part','33·inde4','millimetres','a gear to harden',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' measures a gear for the furnace at '+AT()+': its volume over its face area is '+n+' mm.'}; });
