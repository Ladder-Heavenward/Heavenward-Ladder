/* 17·phys12 How Much Work Is Stored in Hot or Squeezed Gas? (heat and thermodynamics, rung 17). Techniques: lowest-first, bell, piston,
   open-air, area, cold-store, heat-drop, flash. Numbers only from the page: joined vessels share P = (P₁V₁ + P₂V₂)/(V₁ + V₂), a nearly
   empty cylinder counted as 0 (50 L tank and 10 L cylinder); a bell's pressure is its weight over its area, g = 9.8; demand 18 h at
   1000 and 6 h at 3000 m³/h, supply at the mean, store (peak − mean) × hours; a push is gauge pressure times area; the open air about
   100 kPa (1 bar); kPa times L is J; work P₁V₁ ln(P₁/P₂); ½v² = Δh; flash share 4.18 × (T − 100)/2260. Areas, volumes and heat drops are
   cases (π is never in an answer). Logs only where exact: the work in lots of P₁V₁ ln b for pressure ratios that are whole powers of b (2, 3, 10).
   No link: the cold-store technique on its own (nRT ln(P₁/P₂) per kilogram is never exact; its log of the pressure ratio is the area
   link's). No new units. */
//@nl
const W3_r17phys12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when three distinct slips survive */
const NL_r17phys12=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* area: the steady-temperature work, P₁V₁ ln(P₁/P₂), counted in lots of P₁V₁ ln 2 */
const LB_r17phys12=(x,b)=>{ let n=wh(x), k=0; if(n===null||n<b) return null; while(n>1&&n%b===0){ n/=b; k++; } return n===1?k:null; };
NL_r17phys12('17·phys12.logwork',{cite:'the area technique',mk:()=>({b:pick([2,2,3,10])}),
  say:(p,x,nm)=>'a tank’s gas expands slowly at the air’s temperature from '+nm+' times the open air’s pressure down to it; the work is the start pressure times the start volume times the log of the pressure ratio: give that work in lots of P₁V₁ ln '+p.b,
  f:(x,p)=>{ const k=LB_r17phys12(x,p.b); return k?Q(k):null; },
  w:(x,p)=>{ const k=LB_r17phys12(x,p.b), m=wh(x); return W3_r17phys12(Q(k),[['the stored work is taken as P V times the pressure ratio',m],['twice the pressure is taken to give twice the work',Q(m,p.b)],['the swell less one is taken',m-1],['the log is taken one step short',k-1],['the open air’s share is counted as one more lot',k+1]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' = '+LB_r17phys12(x,p.b)+' ln '+p.b+', so the work is '+r+(r==='1'?' lot':' lots')+' of P₁V₁ ln '+p.b});
/* bell: the store a holder must hold, (peak − mean) × peak hours, in thousands of m³ */
NL_r17phys12('17·phys12.store',{cite:'the bell technique',mk:()=>({L:pick([1,2]),h:pick([6,8,12])}),
  say:(p,x,nm)=>'a town draws '+p.L+' thousand m³ of gas an hour for '+(24-p.h)+' hours a day and '+nm+' thousand for the other '+p.h+'; the supply runs steady at the day’s mean: give the store the holder must hold, in thousands of m³',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.L&&n<=12?qm(Q(n-p.L),Q(p.h*(24-p.h),24)):null; },
  w:(x,p)=>{ const n=wh(x), mean=Q(p.L*(24-p.h)+n*p.h,24); return W3_r17phys12(qm(Q(n-p.L),Q(p.h*(24-p.h),24)),[['the low demand is taken as the supply',(n-p.L)*p.h],['the whole peak demand is stored',n*p.h],['the gap is held over the whole day',qm(qsub(Q(n),mean),Q(24))],['the mean is taken half way between the two demands',Q((n-p.L)*p.h,2)]]); },
  ln:(x,p,r)=>'mean = ('+p.L+' × '+(24-p.h)+' + '+qs(x)+' × '+p.h+') ÷ 24 = '+qs(Q(p.L*(24-p.h)+wh(x)*p.h,24))+'; store = ('+qs(x)+' − '+qs(Q(p.L*(24-p.h)+wh(x)*p.h,24))+') × '+p.h+' = '+r});
sd('17·phys12.ratios','17·phys12','pressure ratios and demands',()=>pick([pick([2,4,8,16,32,64,128,256]),pick([3,4,5,6,8])]));
//@st
const B_r17phys12=BigInt, PR_r17phys12=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys12={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys12=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys12=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys12(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys12){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys12[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys12(v.p)); const [lo,hi]=BS_r17phys12[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys12(Math.round(v.p)), d=B_r17phys12(v.q); if(k>=0) n*=B_r17phys12(10)**B_r17phys12(k); else d*=B_r17phys12(10)**B_r17phys12(-k); if(n%d!==B_r17phys12(0)) continue; const t=n/d; if(t>=B_r17phys12(10)&&t<B_r17phys12(10000)) return true; } return false; };
const V_r17phys12=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys12(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys12=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys12(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys12=(a,b)=>qa(a,qn(b));
/* lowest-first: a tank's pressure to the shared pressure once joined to a nearly empty cylinder, a mean weighted by volume */
const F_r17phys12_share=(p,x)=>qm(x,Q(p.t,p.t+p.c)),
  W_r17phys12_share=(p,x)=>V_r17phys12(F_r17phys12_share(p,x),[[qm(x,Q(1,2)),'the two pressures are averaged, not weighted by volume'],[qm(x,Q(p.c,p.t+p.c)),'the cylinder’s volume is put on top'],[x,'the tank is taken to keep its pressure'],[qm(x,Q(p.t-p.c,p.t)),'the cylinder’s volume is taken off the tank’s']],'kilopascals');
T('17·phys12.share','17·phys12','kilopascals','kilopascals','the lowest-first technique',
  q=>PK_r17phys12([[50,10],[40,10],[30,10],[90,10],[20,5]].map(([t,c])=>({t,c})),F_r17phys12_share,W_r17phys12_share,'kilopascals',q),
  p=>'that is the pressure in a bank tank of '+p.t+' L; it is joined to a nearly empty cylinder of '+p.c+' L, counted as 0, and once the gas settles back to the room’s temperature the shared pressure is the mean weighted by volume: find it in kilopascals',
  F_r17phys12_share,W_r17phys12_share);
/* bell: a floating bell's mass to its gas pressure above the open air, weight over area */
const F_r17phys12_bell=(p,x)=>qd(qm(x,Q(49,5)),Q(p.A)),
  W_r17phys12_bell=(p,x)=>V_r17phys12(F_r17phys12_bell(p,x),[[qd(x,Q(p.A)),'g is left out, the mass taken as the weight'],[qa(F_r17phys12_bell(p,x),Q(100)),'the open air’s 100 kPa is added, though the bell gives the pressure above it'],[qd(qm(x,Q(49,5)),Q(2*p.A)),'the area is doubled'],[qm(F_r17phys12_bell(p,x),Q(1000)),'the pascals are not turned into kilopascals']],'kilopascals');
T('17·phys12.bell','17·phys12','tonnes','kilopascals','the bell technique',
  q=>PK_r17phys12([250,500,1000,1250,2000].map(A=>({A})),F_r17phys12_bell,W_r17phys12_bell,'kilopascals',q),
  p=>'that is the mass of a steel gas bell floating in a tank of water and covering '+p.A.toLocaleString('en-US')+' m²; it holds its gas at its weight over its area above the open air’s pressure, whatever its height, with g = 9.8 N a kilogram: find that pressure in kilopascals',
  F_r17phys12_bell,W_r17phys12_bell);
/* piston: a gauge pressure to the push on a piston of A cm², pressure times area */
const F_r17phys12_push=(p,x)=>qm(x,Q(p.A,10)),
  W_r17phys12_push=(p,x)=>V_r17phys12(F_r17phys12_push(p,x),[[qm(qa(x,Q(100)),Q(p.A,10)),'the whole pressure is used, though the open air pushes on the back'],[qm(x,Q(p.A)),'the square centimetres are taken as tenths of a square metre'],[qm(x,Q(p.A,10000)),'the kilopascals are not turned into pascals'],[qm(x,Q(4*p.A,10)),'the area is taken four times too big, as if the bore were doubled']],'newtons');
T('17·phys12.push','17·phys12','kilopascals','newtons','the piston technique',
  q=>PK_r17phys12([5,10,20,50,80].map(A=>({A})),F_r17phys12_push,W_r17phys12_push,'newtons',q),
  p=>'that is an air line’s gauge pressure, feeding a piston of '+p.A+' cm² with the open air on its back face; the push is the difference of the pressures on its two faces times its area: find it in newtons',
  F_r17phys12_push,W_r17phys12_push);
/* open-air: the pressure left ahead of a piston to the push of the open air behind it, (100 − p) × A */
const F_r17phys12_open=(p,x)=>qm(qa(Q(100),qn(x)),qm(Q(1000),p.A)),
  W_r17phys12_open=(p,x)=>V_r17phys12(F_r17phys12_open(p,x),[[qm(x,qm(Q(1000),p.A)),'the pressure left ahead is taken as the push'],[qm(Q(100000),p.A),'the pipe is taken to be pumped out completely'],[qm(qa(Q(100),x),qm(Q(1000),p.A)),'what is left ahead is added, not taken off'],[qm(qa(Q(100),qn(x)),p.A),'the kilopascals are not turned into pascals']],'newtons');
T('17·phys12.open','17·phys12','kilopascals','newtons','the open-air technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=90?PK_r17phys12([[Q(1,10),'0.1'],[Q(1,20),'0.05'],[Q(1,5),'0.2'],[Q(1,4),'0.25']].map(([A,s])=>({A,s})),F_r17phys12_open,W_r17phys12_open,'newtons',q):null,
  p=>'that is the pressure left in a pipe ahead of a piston of '+p.s+' m², the air pumped out by engines beside the line; the open air at 100 kPa pushes behind it: find the push on the piston in newtons',
  F_r17phys12_open,W_r17phys12_open);
/* area: a tank's start pressure to P₁V₁, kilopascals times litres being joules */
const F_r17phys12_pv=(p,x)=>qm(x,Q(p.V)),
  W_r17phys12_pv=(p,x)=>V_r17phys12(F_r17phys12_pv(p,x),[[qm(x,Q(1000*p.V)),'the kilopascals are turned into pascals but the litres are left'],[qd(x,Q(p.V)),'the pressure is divided by the volume'],[qm(x,Q(p.V,1000)),'the litres are turned into cubic metres but the kilopascals are left'],[qm(x,Q(p.V,2)),'a half is put in front, as for a spring']],'joules');
T('17·phys12.pv','17·phys12','kilopascals','joules','the area technique',
  q=>PK_r17phys12([1,2,5,10,50].map(V=>({V})),F_r17phys12_pv,W_r17phys12_pv,'joules',q),
  p=>'that is the start pressure of a '+p.V+' L tank of air; the steady-temperature work is the start pressure times the start volume times the log of the pressure ratio, and kilopascals times litres is joules: find P₁V₁ in joules',
  F_r17phys12_pv,W_r17phys12_pv);
/* heat-drop: a heat drop per kilogram to the jet's speed, √(2Δh) */
const SQ_r17phys12=v=>{ if(!v||v.q!==1) return null; const r=Math.round(Math.sqrt(v.p)); return r*r===v.p?Q(r):null; };
const F_r17phys12_jet=(p,x)=>SQ_r17phys12(qm(x,Q(2))),
  W_r17phys12_jet=(p,x)=>V_r17phys12(F_r17phys12_jet(p,x),[[x,'the speed is taken as the drop itself'],[SQ_r17phys12(x),'the 2 is forgotten'],[x.q===1&&x.p%2===0?SQ_r17phys12(Q(x.p/2)):null,'the drop is halved, not doubled, under the root'],[qm(x,Q(2)),'the root is not taken'],[qm(SQ_r17phys12(qm(x,Q(2)))||Q(1),Q(2)),'the ½ is put on the speed, not its square']],'metres a second');
T('17·phys12.jet','17·phys12','joules','metres a second','the heat-drop technique',
  (q,c)=>SQ_r17phys12(qm(q.v,Q(2)))?PK_r17phys12([{}],F_r17phys12_jet,W_r17phys12_jet,'metres a second',q):null,
  ()=>'that is the heat drop a kilogram of a jet’s fluid gives up through its nozzle, all of it turned into motion, so ½v² equals the drop: find the jet’s speed in metres a second',
  F_r17phys12_jet,W_r17phys12_jet);
/* flash: grams of hot water under pressure to grams of steam when the pressure goes, 4.18 × (T − 100)/2260 */
const F_r17phys12_flash=(p,x)=>qm(x,Q(209*p.d,113000)),
  W_r17phys12_flash=(p,x)=>V_r17phys12(F_r17phys12_flash(p,x),[[x,'it all turns to steam'],[qm(x,Q(209*(100+p.d),113000)),'the heat is counted from 0 °C, not from the open-air boiling point'],[qm(x,Q(p.d,2260)),'the specific heat is left out'],[qm(x,Q(209*p.d,226000)),'the heat to boil is taken twice']],'grams');
T('17·phys12.flash','17·phys12','grams','grams','the flash technique',
  (q,c)=>PK_r17phys12([10,20,25,40,50,80].map(d=>({d})),F_r17phys12_flash,W_r17phys12_flash,'grams',q),
  p=>'that is a mass of water held at '+(100+p.d)+' °C under pressure; with 4.18 J a gram a degree held above 100 °C and 2260 J to boil each gram, the share that turns to steam at once when the pressure goes is the heat held over the heat to boil: find the grams of steam',
  F_r17phys12_flash,W_r17phys12_flash);
//@src
S('17·phys12.s_tank','17·phys12','kilopascals','a bank tank’s pressure',()=>{ const n=pk([6000,9000,10000,12000,18000,20000]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a bank tank at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('17·phys12.s_drop','17·phys12','joules','a jet’s heat drop',()=>{ const n=pk([5000,20000,45000,80000]), w=pk(WHO); return {v:Q(n),story:w+' looks up a nozzle’s heat drop at '+AT()+': '+n.toLocaleString('en-US')+' joules for each kilogram that passes.'}; });
S('17·phys12.s_cooker','17·phys12','grams','water in a pressure cooker',()=>{ const n=pk([2260,2825,4520,5650,11300]), w=pk(WHO); return {v:Q(n),story:w+' weighs the water in a pressure cooker at '+AT()+': '+n.toLocaleString('en-US')+' grams.'}; });
