/* 13·mech2 How Does a Wall Keep the Heat In? (mechanical engineering, rung 13). Techniques: steady leak (kAΔT/L), layer, sheet,
   side by side, year-of-heat, cold-sphere. The layer and sheet techniques already have live links (13·mech2.wall, .layers, .mli,
   .sheets, .glow); these add the steady leak through one layer and the year of heat.
   Numbers only from the page: brick k ≈ 0.7 W per m per K, 10 cm thick, 20 °C to 0 °C, 140 W a square metre; fibre k 0.04;
   U = 1/R ≈ 0.36; a winter of 3,000 degree-days times 24 hours. Other thicknesses, differences and degree-days are cases.
   No link: side by side (the leaks of two paths just add, with nothing to choose), and the cold sphere, whose film, metal and lining
   resistances (0.125, 0.01, 0.33) give no exact leak. */
//@st
const B_r13mech2=BigInt, PR_r13mech2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r13mech2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r13mech2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r13mech2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r13mech2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r13mech2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r13mech2(Math.round(v.p)), d=B_r13mech2(v.q); if(k>=0) n*=B_r13mech2(10)**B_r13mech2(k); else d*=B_r13mech2(10)**B_r13mech2(-k); if(n%d!==B_r13mech2(0)) continue; const t=n/d; if(t>=B_r13mech2(10)&&t<B_r13mech2(10000)) return true; } return false; };
const V_r13mech2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13mech2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r13mech2=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r13mech2(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
/* steady leak: a wall's area to the watts through one layer, area × k ΔT ÷ L */
const F_r13mech2_leak=(p,x)=>qm(x,qd(qm(p.k,Q(p.dT)),p.L)),
  W_r13mech2_leak=(p,x)=>V_r13mech2(F_r13mech2_leak(p,x),[[qm(x,qm(p.k,Q(p.dT))),'the thickness is left out'],[qm(x,qm(qm(p.k,Q(p.dT)),p.L)),'the thickness multiplies instead of divides'],[qm(x,qd(p.k,p.L)),'the temperature difference is left out'],[qm(x,qd(qm(p.k,Q(p.dT)),qm(p.L,Q(100)))),'the thickness is put in centimetres, not metres']],'watts');
T('13·mech2.leak','13·mech2','square metres','watts','the layer technique',
  q=>PK_r13mech2([[Q(7,10),'brick, k about 0.7',Q(1,10),'10 cm',20],[Q(7,10),'brick, k about 0.7',Q(1,10),'10 cm',10],[Q(7,10),'brick, k about 0.7',Q(1,5),'20 cm',20],[Q(1,25),'fibreglass, k about 0.04',Q(1,10),'10 cm',20],[Q(1,25),'fibreglass, k about 0.04',Q(1,5),'20 cm',15]].map(([k,ks,L,Ls,dT])=>({k,ks,L,Ls,dT})),F_r13mech2_leak,W_r13mech2_leak,'watts',q),
  p=>'that is the area of a wall of '+p.Ls+' of '+p.ks+' watts per metre per kelvin, with '+p.dT+' degrees between inside and out through a long night, so the leak is steady; each square metre passes k ΔT ÷ L: find the leak through the wall, in watts',
  F_r13mech2_leak,W_r13mech2_leak);
/* year-of-heat: a wall's leak per degree to a winter's heat through it, × degree-days × 24 hours */
const F_r13mech2_year=(p,x)=>qm(x,Q(p.D*24,1000)),
  W_r13mech2_year=(p,x)=>V_r13mech2(F_r13mech2_year(p,x),[[qm(x,Q(p.D,1000)),'the 24 hours a day are left out'],[qm(x,Q(p.D*24)),'the watt-hours are not turned into kilowatt-hours'],[qm(x,Q(p.D*12,1000)),'only the twelve hours of each night are counted'],[qm(x,Q(p.D,24*1000)),'the degree-days are divided by 24, not multiplied']],'kilowatt-hours');
T('13·mech2.year','13·mech2','watts per degree','kilowatt-hours','the year-of-heat technique',
  q=>PK_r13mech2([2000,2500,3000,3500,4000].map(D=>({D})),F_r13mech2_year,W_r13mech2_year,'kilowatt-hours',q),
  p=>'that is the heat a wall leaks for each degree it is warmer inside than out, and a winter of '+p.D.toLocaleString('en-US')+' degree-days counts each day’s degrees below 18 °C; the winter’s heat is the leak per degree times the degree-days times 24 hours: find it in kilowatt-hours',
  F_r13mech2_year,W_r13mech2_year);
//@src
S('13·mech2.s_wall','13·mech2','square metres','an outside wall',()=>{ const n=pk([5,6,8,10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' measures the outside wall of a room at '+AT()+': '+n+' square metres.'}; });
