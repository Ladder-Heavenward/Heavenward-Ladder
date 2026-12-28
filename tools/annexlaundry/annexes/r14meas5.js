/* 14·meas5 How High Is the Water? (measuring instruments, rung 14). Techniques: calm-well, curve, tide-gauge, well.
   Numbers only from the page: a river's curve Q = 12 (h − e) to the power three halves (12 · 0.4^1.5 ≈ 3.04 at 0.70 m with e 0.30);
   an error in height costs 1.5 times its share of the height above the no-flow height (1 cm at 0.20 m above it is 7.5%, at 1.00 m 1.5%);
   gauge zero −1.680 m on the land datum and 1.270 m on chart zero, a reading of 3.420 m giving 1.740 and 4.690; a measuring point
   58.37 m above the land datum and a depth of 11.17 m giving 47.20. Other constants, ties and points are cases; the curve's height
   above the no-flow height is dealt only where its square root is exact.
   No link: calm-well (its check logs the difference of two readings taken together, the board and the counter, not a step on one
   amount). */
//@st
const SI_r14meas5=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isFinite(n)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14meas5=(v,u)=>u?SI_r14meas5(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14meas5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14meas5=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14meas5=(a,b)=>qa(a,qn(b)), lt_r14meas5=(a,b)=>a.p*b.q<b.p*a.q, F_r14meas5=a=>a.p/a.q;
const M_r14meas5=[0,-9,3];
/* an exact square root of a rational, or null */
const RT_r14meas5=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* curve: the height above the no-flow height, in centimetres (turned to metres), to the flow C (h − e)^(3/2) */
T('14·meas5.flow','14·meas5','centimetres','cubic metres a second','the curve technique',
  (q,c)=>{ const h=qd(q.v,Q(100)), r=RT_r14meas5(h); if(!r||F_r14meas5(h)>4) return null; const C=pk([12,8,20,5,16].filter(C=>OK_r14meas5(qm(Q(C),qm(h,r))))); return C?{C,h,r}:null; },
  p=>'that is how high a river stands above the no-flow height of the sill below its gauge, and its curve gives the flow as '+p.C+' times that height in metres to the power three halves, the height times its own square root: find the flow, in cubic metres a second',
  (p,x)=>qm(Q(p.C),qm(p.h,p.r)),
  (p,x)=>V3_r14meas5(qm(Q(p.C),qm(p.h,p.r)),[[qm(Q(p.C),p.h),'the power is taken as one'],[qm(Q(p.C),qm(p.h,p.h)),'the power is taken as two'],[qm(Q(p.C),p.r),'only the square root is taken, the power taken as a half'],[qm(Q(p.C),qm(x,RT_r14meas5(x)||x)),'the height is left in centimetres']]));
/* curve: centimetres above the no-flow height to the share of flow one centimetre of error costs, 150 ÷ height in percent */
T('14·meas5.share','14·meas5','centimetres','percent','the curve technique',
  (q,c)=>{ const h=F_r14meas5(q.v); if(h<5||h>500) return null; const v=qd(Q(150),q.v); return OK_r14meas5(v)?{}:null; },
  ()=>'that is how far a river stands above the no-flow height of its curve, whose power is three halves; a height read one centimetre out costs the flow the power times that centimetre over the height above the no-flow height: find that share, in percent',
  (p,x)=>qd(Q(150),x),
  (p,x)=>V3_r14meas5(qd(Q(150),x),[[qd(Q(100),x),'the power is left out'],[qd(Q(3,2),x),'the share is left as a fraction, not made a percent'],[qd(Q(300),x),'the power is read as three, not three halves'],[qm(x,Q(3,2)),'the height is multiplied by the power, not divided into it']]));
/* tide-gauge: a reading above gauge zero to the water above chart zero, adding the levelled tie */
T('14·meas5.chart','14·meas5','metres','metres','the tide-gauge technique',
  (q,c)=>{ const t=pk([Q(5,4),Q(13,10),Q(2),Q(9,10),Q(5,2),Q(1,2)].filter(t=>F_r14meas5(q.v)<=20&&OK_r14meas5(qa(q.v,t),M_r14meas5))); return t?{t}:null; },
  p=>'that is the sea’s height read above a tide gauge’s zero; levelling through the brass benchmark on the quay puts the gauge zero '+DZ_r14meas5(p.t)+' metres above chart zero: find the water’s height above chart zero, in metres',
  (p,x)=>qa(x,p.t),
  (p,x)=>V3_r14meas5(qa(x,p.t),[[sub_r14meas5(x,p.t),'the tie is taken off, not added'],[p.t,'the reading is forgotten and the tie given'],[qa(x,qm(p.t,Q(2))),'the tie is added twice, once for the benchmark and once for the gauge'],[x,'gauge zero is taken as chart zero']],M_r14meas5),{par:1});
/* tide-gauge: a reading above gauge zero to the water on the land datum, the gauge zero lying g metres below it */
T('14·meas5.land','14·meas5','metres','metres','the tide-gauge technique',
  (q,c)=>{ const g=pk([Q(17,10),Q(1),Q(3,2),Q(12,5),Q(1,2),Q(4,5)].filter(g=>F_r14meas5(q.v)<=20&&lt_r14meas5(g,q.v)&&OK_r14meas5(sub_r14meas5(q.v,g),M_r14meas5))); return g?{g}:null; },
  p=>'that is the sea’s height read above a tide gauge’s zero, and levelling from the benchmark puts the gauge zero '+DZ_r14meas5(p.g)+' metres below the land datum: find the water’s height on the land datum, in metres',
  (p,x)=>sub_r14meas5(x,p.g),
  (p,x)=>V3_r14meas5(sub_r14meas5(x,p.g),[[qa(x,p.g),'the tie is added, as if the zero lay above the datum'],[x,'gauge zero is taken as the land datum'],[p.g,'the tie alone is given'],[sub_r14meas5(x,qm(p.g,Q(2))),'the tie is taken off twice']],M_r14meas5));
/* well: the depth to water below a surveyed measuring point to the water's height on the land datum */
T('14·meas5.well','14·meas5','metres','metres','the well technique',
  (q,c)=>{ const P=pk([Q(292,5),Q(475,10),Q(1203,10),Q(356,10),Q(80),Q(152,5)].filter(P=>lt_r14meas5(q.v,P)&&F_r14meas5(q.v)>=1&&OK_r14meas5(sub_r14meas5(P,q.v),M_r14meas5))); return P?{P}:null; },
  p=>'that is the depth to a well’s water below its measuring point, the surveyed top edge of its pipe, which stands '+DZ_r14meas5(p.P)+' metres above the land datum, read when no pump nearby has run for a day: find the water’s height on the land datum, in metres',
  (p,x)=>sub_r14meas5(p.P,x),
  (p,x)=>V3_r14meas5(sub_r14meas5(p.P,x),[[qa(p.P,x),'the depth is added to the point’s height'],[x,'the depth is given as the height'],[p.P,'the point’s height is given and the depth forgotten']],M_r14meas5));
//@src
S('14·meas5.s_well','14·meas5','metres','a well’s water',()=>{ const n=pk([Q(9,2),Q(8),Q(56,5),Q(25,2),Q(203,10),Q(6)]), w=pk(WHO); return {v:n,story:w+' lowers a chalked tape into a well at '+AT()+': the water stands '+String(n.p/n.q)+' metres below the top of its pipe.'}; });
S('14·meas5.s_sill','14·meas5','centimetres','a river above its sill',()=>{ const n=pk([9,10,15,16,20,25,30,36,49,50,60,64,75,81,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a river’s board at '+AT()+': the water stands '+n+' centimetres above the no-flow height of its sill.'}; });
