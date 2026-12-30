/* 33·inde How Are Glass Sheet and Bottles Made by the Tonne? (industrial engineering, rung 33). Techniques: ribbon, section,
   mould-face, slow-cooling, zone.
   Numbers only from the page: 600 t a day, 2500 kg a cubic metre, a ribbon 3.6 m wide, 6 mm natural and 4 mm thin;
   10 sections, 2 bottles a cycle every 6 s, 200 bottles a minute, 0.25 kg each, 50 kg a minute = 72 t a day; glass at 1150 °C
   on iron at 470 °C, iron taking heat six times as readily; a 3 mm wall, κ = 5 × 10⁻⁷ m² a second, 18 s; ΔT = 4.8 K allowed,
   B = 2κΔT/ℓ², ℓ the half thickness; the setting band 550 to 510 °C, 40 K wide. Other widths, thicknesses and cycles are cases.
   No link: the zone technique's hold and fast cooling, and the check by light, give no amount (the slow zone's time is the
   band station below). */
//@nl
const W_r33inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* section: sections × bottles a section a cycle × cycles a minute */
nl('33·inde.bottles',{cite:'the section technique',mk:()=>({g:pick([1,2,3,4]),c:pick([4,5,6,10,12])}),
  say:(p,x,nm)=>'a bottle machine has '+nm+' sections running in turn, each making '+p.g+' bottle'+(p.g===1?'':'s')+' every cycle of '+p.c+' seconds; give the bottles it makes a minute',
  f:(x,p)=>{ const n=wh(x); if(!(n>1)||n>30) return null; return Q(n*p.g*60/p.c); },
  w:(x,p)=>{ const n=wh(x); if(!(n>0)) return []; return W_r33inde(Q(n*p.g*60/p.c),[['the bottles a cycle are left out',Q(n*60/p.c)],['the cycle’s seconds are multiplied in, not divided',Q(n*p.g*p.c)],['one section is counted, not all of them',Q(p.g*60/p.c)],['the bottles a second are given',Q(n*p.g,p.c)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.g+' × 60 ÷ '+p.c+' = '+r});
sd('33·inde.seed','33·inde','sections in a bottle machine',()=>pick([4,5,6,8,10,12]));
//@st
const SI_r33inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!isFinite(n)||!isFinite(d)) continue; if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r33inde=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&v.p/v.q<=99999&&SI_r33inde(v);
const V_r33inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r33inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r33inde=a=>a.p/a.q;
/* ribbon: tonnes of glass a day to metres of ribbon a day, length = mass ÷ (density × width × thickness) */
const RB_r33inde=(x,c)=>{ const r=qm(x,Q(4000,c.w*c.h)); return [r,V_r33inde(r,[[qd(r,Q(1000)),'the thickness in millimetres is put in as if in metres'],[qm(r,Q(5,2)),'the density is taken as water’s, 1000 kilograms a cubic metre'],[qd(r,Q(1440)),'the day is cut into minutes, giving metres a minute'],[qm(r,Q(c.w,10)),'the width is left out']])]; };
T('33·inde.ribbon','33·inde','tonnes','metres','the ribbon technique',
  q=>{ const t=F_r33inde(q.v); if(t<50||t>2000) return null; const c=pk([{w:36,h:4},{w:36,h:5},{w:36,h:6},{w:36,h:8},{w:36,h:10},{w:36,h:12},{w:30,h:4},{w:30,h:5},{w:30,h:8},{w:40,h:5},{w:40,h:8},{w:40,h:10}].filter(c=>{ const [r,w]=RB_r33inde(q.v,c); return OKS_r33inde(r)&&w.length===3; })); return c||null; },
  p=>'that is the glass a float line melts and draws in a day, as a ribbon '+qs(Q(p.w,10))+' m wide and '+p.h+' mm thick, of glass 2500 kilograms a cubic metre; the same mass passes every point, so the length drawn is the mass over density, width and thickness: find the ribbon drawn in a day, in metres',
  (p,x)=>RB_r33inde(x,p)[0],
  (p,x)=>RB_r33inde(x,p)[1]);
const PW_r33inde=x=>V_r33inde(qm(x,Q(36,25)),[[qm(x,Q(3,50)),'an hour of sixty minutes is taken for the day'],[qm(x,Q(3,125)),'the day’s 24 hours are used as if they were its minutes'],[qm(x,Q(25,36)),'the minutes are divided into the kilograms, not multiplied'],[qm(x,Q(1440)),'the kilograms are not turned into tonnes'],[qm(x,Q(12,25)),'an eight-hour shift is taken for the day'],[qm(x,Q(72,25)),'the minutes are counted twice, for both halves of the day']]);
/* section: kilograms of glass a minute to tonnes a day, the furnace's pull for one bottle machine */
T('33·inde.pull','33·inde','kilograms','tonnes','the section technique',
  q=>{ const t=F_r33inde(q.v); return t>=2&&t<=600&&OKS_r33inde(qm(q.v,Q(36,25)))&&PW_r33inde(q.v).length===3?{}:null; },
  ()=>'that is the glass a bottle machine takes from its feeder in one minute, all day and every day; there are 1440 minutes in a day and 1000 kilograms in a tonne: find what the furnace must give it in a day, in tonnes',
  (p,x)=>qm(x,Q(36,25)),
  (p,x)=>PW_r33inde(x));
/* mould-face: glass at x °C meets iron at m °C; iron takes heat six times as readily, so the face sits at (x + 6m) ÷ 7 */
const MF_r33inde=(x,m)=>{ const r=qd(qa(x,Q(6*m)),Q(7)); return [r,V_r33inde(r,[[qd(qa(x,Q(m)),Q(2)),'the plain average of the two is taken'],[qd(qa(qm(x,Q(6)),Q(m)),Q(7)),'the weights are swapped, glass given the larger'],[qd(qa(x,Q(6*m)),Q(6)),'the weighted sum is divided by 6, not by 6 + 1']])]; };
T('33·inde.face','33·inde','°C','°C','the mould-face technique',
  (q,c)=>{ const t=F_r33inde(q.v); if(t<900||t>1300) return null; const m=pk([400,410,420,430,440,450,460,470,480,490,500].filter(m=>{ const [r,w]=MF_r33inde(q.v,m); return OKS_r33inde(r)&&w.length===3; })); return m?{m}:null; },
  p=>'that is the temperature of a lump of glass that meets a cast iron mould at '+p.m+' °C; iron’s heat-take is six times glass’s, so the face between them jumps to the average of the two temperatures weighted by heat-take: find the face’s temperature in °C',
  (p,x)=>MF_r33inde(x,p.m)[0],
  (p,x)=>MF_r33inde(x,p.m)[1],{par:1});
/* mould-face: a wall h mm thick, one face on iron, has time scale h² ÷ κ = 2h² seconds */
T('33·inde.wall','33·inde','millimetres','seconds','the mould-face technique',
  (q,c)=>{ const h=F_r33inde(q.v); if(h<1||h>8) return null; const r=qm(Q(2),qm(q.v,q.v)); return OKS_r33inde(r)&&V_r33inde(r,[[qm(q.v,Q(2)),''],[qd(qm(q.v,q.v),Q(2)),''],[qd(qm(q.v,q.v),Q(5)),'']]).length===3?{}:null; },
  ()=>'that is the wall of a bottle in the blow mould, touching iron outside and only blowing air inside, glass passing heat at κ = 5 × 10⁻⁷ square metres a second; its time scale is its thickness squared over κ: find it in seconds',
  (p,x)=>qm(Q(2),qm(x,x)),
  (p,x)=>V_r33inde(qm(Q(2),qm(x,x)),[[qm(x,Q(2)),'the thickness is not squared'],[qd(qm(x,x),Q(2)),'half the wall is used, as if both faces touched iron'],[qd(qm(x,x),Q(5)),'κ is read as 5 × 10⁻⁶']]));
/* slow-cooling: a sheet h mm thick, half thickness ℓ = h/2, may cool at B = 2κΔT/ℓ² = 1152/h² degrees a minute */
T('33·inde.anneal','33·inde','millimetres','degrees a minute','the slow-cooling technique',
  (q,c)=>{ const h=F_r33inde(q.v); if(h<2||h>25) return null; const r=qd(Q(1152),qm(q.v,q.v)); return OKS_r33inde(r)&&V_r33inde(r,[[qd(r,Q(4)),''],[qd(r,Q(2)),''],[qd(r,Q(60)),'']]).length===3?{}:null; },
  ()=>'that is the thickness of a glass sheet cooled steadily from both faces through its setting band; it may carry 4.8 K from middle to face, glass passes heat at κ = 5 × 10⁻⁷ square metres a second, and the rate allowed is B = 2κΔT ÷ ℓ², ℓ its half thickness: find B in degrees a minute',
  (p,x)=>qd(Q(1152),qm(x,x)),
  (p,x)=>{ const r=qd(Q(1152),qm(x,x)); return V_r33inde(r,[[qd(r,Q(4)),'the whole thickness is used for ℓ, not half'],[qd(r,Q(2)),'the 2 is left out'],[qd(r,Q(60)),'the rate is left in degrees a second']]); });
const BW_r33inde=x=>V_r33inde(qd(Q(40),x),[[qd(x,Q(40)),'the rate is divided by the band, not the band by the rate'],[qd(Q(20),x),'only half the band is counted'],[qd(Q(550),x),'the top of the band is taken as its width'],[qd(Q(510),x),'the bottom of the band is taken as its width'],[qd(Q(80),x),'the band is counted twice, once for each face'],[qd(Q(60),x),'the band is taken from 600 °C, where the ribbon enters, down to 540']]);
/* zone: degrees a minute to the minutes the slow zone takes to carry glass through the 40 K setting band */
T('33·inde.band','33·inde','degrees a minute','minutes','the zone technique',
  (q,c)=>{ const b=F_r33inde(q.v); if(b<1||b>300) return null; const r=qd(Q(40),q.v); return OKS_r33inde(r)&&BW_r33inde(q.v).length===3?{}:null; },
  ()=>'that is the steady rate at which a slow-cooling oven cools glass through its setting band, from about 550 down to 510 °C: find the minutes the slow zone must hold it',
  (p,x)=>qd(Q(40),x),
  (p,x)=>BW_r33inde(x));
//@src
S('33·inde.s_melt','33·inde','tonnes','a float line’s day',()=>{ const n=pk([300,400,500,600,700,800]), w=pk(WHO); return {v:Q(n),story:w+' reads the furnace log of a float line at '+AT()+': it melts '+n+' tonnes of glass a day.'}; });
S('33·inde.s_sheet','33·inde','millimetres','a sheet of glass',()=>{ const n=pk([3,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' measures a sheet of float glass at '+AT()+': it is '+n+' mm thick.'}; });
S('33·inde.s_gob','33·inde','°C','a lump of glass',()=>{ const n=pk([1100,1120,1150,1180,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the feeder of a bottle machine at '+AT()+': its lumps of glass leave at '+n.toLocaleString('en-US')+' °C.'}; });
S('33·inde.s_feed','33·inde','kilograms','a bottle machine’s minute',()=>{ const n=pk([10,20,25,40,50,60,75,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs the lumps a bottle machine takes in one minute at '+AT()+': '+n+' kilograms of glass.'}; });
S('33·inde.s_rate','33·inde','degrees a minute','a slow-cooling oven',()=>{ const n=pk([2,4,5,8,10,16,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the setting of a slow-cooling oven at '+AT()+': it cools glass '+n+' degrees a minute.'}; });
