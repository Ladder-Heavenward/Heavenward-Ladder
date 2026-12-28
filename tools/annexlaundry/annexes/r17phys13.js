/* 17·phys13 How Fast Does a Capacitor Let Go? (electricity and magnetism, rung 17). Techniques: drain, safe-drain, bank, ion-count.
   Numbers only from the page: drain time RC (1500 Ω × 100 pF = 150 ns); after five drain times under one part in 100 left; a drain
   resistor across a supply wastes V₀²/R (400 V, 56,000 Ω: about 2.9 W); a bank of 100 F worked from 48 V to 24 V gives
   ½C(V₁² − V₂²) = 86,400 J, three quarters of its store; most power V²/(4R) from 0.01 Ω; a fibre of 2 pF, one electron 1.6 × 10⁻¹⁹ C,
   so 12.5 million ion pairs a volt; to lose under one part in N over a time t the drain time must be at least N t. Other capacitances,
   resistances and working voltages are cases. Logs only where exact: none is (ln of a voltage ratio is never exact), so the safe-drain
   time R ≤ t/(C ln(V₀/V)) and the fixed waste C V₀² ln(V₀/V) are left without a link; the safe-drain link is the waste V₀²/R. No new units. */
//@nl
const W3_r17phys13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when three distinct slips survive */
const NL_r17phys13=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* ion-count: a fibre of 2 pF falls by ΔV volts; each ion pair takes one electron's charge, 12.5 million pairs a volt */
NL_r17phys13('17·phys13.ions',{cite:'the ion-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a charged fibre and its holder of 2 pF fall by '+nm+' volts as radiation crosses its chamber, one electron’s charge of 1.6 × 10⁻¹⁹ C lost for each ion pair; give the ion pairs made, in millions',
  f:x=>qpos(x)&&x.q<=2&&qlt(x,Q(80))?qm(x,Q(25,2)):null,
  w:x=>W3_r17phys13(qm(x,Q(25,2)),[['the 2 of the capacitance is left out',qm(x,Q(25,4))],['the capacitance is doubled',qm(x,Q(25))],['the pairs for one volt are given',Q(25,2)],['the fall is divided into the pairs a volt',qd(Q(25,2),x)]]),
  ln:(x,p,r)=>'2 × 10⁻¹² × '+qs(x)+' ÷ (1.6 × 10⁻¹⁹) = '+r+' million'});
/* ion-count: to lose under one part in N over t days, the drain time must be at least N t */
NL_r17phys13('17·phys13.leak',{cite:'the ion-count technique',mk:()=>({N:pick([10,20,50,100])}),
  say:(p,x,nm)=>'a charged fibre is worn for '+nm+(wh(x)===1?' day':' days')+' at a time, and for a small time the share it leaks is about the time over its drain time; give the shortest drain time, in days, that keeps the leak under one part in '+p.N,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.N<=999?Q(n*p.N):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys13(Q(n*p.N),[['the time is divided by N',Q(n,p.N)],['the time worn is left out',p.N],['five drain times are taken, as if to empty it',Q(5*n)],['the share is taken over the drain time squared',n*p.N*p.N]]); },
  ln:(x,p,r)=>qs(x)+' ÷ RC ≤ 1/'+p.N+', so RC ≥ '+p.N+' × '+qs(x)+' = '+r});
sd('17·phys13.volts','17·phys13','falls in volts and days worn',()=>pick([pick([2,4,6,8,10,20,40]),pick([1,2,3,5,7])]));
//@st
const B_r17phys13=BigInt, PR_r17phys13=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys13={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys13=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys13=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys13(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys13){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys13[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys13(v.p)); const [lo,hi]=BS_r17phys13[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys13(Math.round(v.p)), d=B_r17phys13(v.q); if(k>=0) n*=B_r17phys13(10)**B_r17phys13(k); else d*=B_r17phys13(10)**B_r17phys13(-k); if(n%d!==B_r17phys13(0)) continue; const t=n/d; if(t>=B_r17phys13(10)&&t<B_r17phys13(10000)) return true; } return false; };
const V_r17phys13=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys13(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys13=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys13(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys13=(a,b)=>qa(a,qn(b));
/* drain: a resistance to the drain time RC, with C in picofarads, in nanoseconds */
const F_r17phys13_rc=(p,x)=>qm(x,Q(p.C,1000)),
  W_r17phys13_rc=(p,x)=>V_r17phys13(F_r17phys13_rc(p,x),[[qm(x,Q(p.C)),'ohms times picofarads is read as nanoseconds, not picoseconds'],[qm(x,Q(p.C,2000)),'half the drain time is given, as if it were a halving time'],[qm(x,Q(p.C,200)),'five drain times are given, when it is all but gone'],[qd(Q(1000*p.C),x),'the capacitance is divided by the resistance']],'nanoseconds');
T('17·phys13.rc','17·phys13','ohms','nanoseconds','the drain technique',
  q=>PK_r17phys13([10,20,50,100,200].map(C=>({C})),F_r17phys13_rc,W_r17phys13_rc,'nanoseconds',q),
  p=>'that is the resistance a capacitor of '+p.C+' pF drains through, its charge falling as e to the minus time over RC: find the drain time RC in nanoseconds',
  F_r17phys13_rc,W_r17phys13_rc);
/* safe-drain: a supply's voltage to the power its drain resistor wastes, V₀²/R */
const F_r17phys13_waste=(p,x)=>qd(qm(x,x),Q(p.R)),
  W_r17phys13_waste=(p,x)=>V_r17phys13(F_r17phys13_waste(p,x),[[qd(x,Q(p.R)),'the voltage is not squared, giving the current'],[qd(qm(x,x),Q(2*p.R)),'a half is put in front, as for stored energy'],[qm(qd(qm(x,x),Q(p.R)),Q(1000)),'the resistance is read in kilohms as ohms'],[qd(qm(x,x),Q(p.R/2)),'a resistor half the size is taken']],'watts');
T('17·phys13.waste','17·phys13','volts','watts','the safe-drain technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=1000?PK_r17phys13([10000,20000,40000,50000,80000,100000].map(R=>({R})),F_r17phys13_waste,W_r17phys13_waste,'watts',q):null,
  p=>'that is the voltage a power supply’s capacitor is kept at; a drain resistor of '+p.R.toLocaleString('en-US')+' Ω is always joined across it, so it can be made safe to touch, and it turns power into heat all the while: find that power in watts',
  F_r17phys13_waste,W_r17phys13_waste);
/* bank: a top working voltage to the energy given down to half of it, ½C(V₁² − V₂²) = 3/8 C V₁² */
const F_r17phys13_bank=(p,x)=>qm(qm(x,x),Q(3*p.C,8)),
  W_r17phys13_bank=(p,x)=>V_r17phys13(F_r17phys13_bank(p,x),[[qm(qm(x,x),Q(p.C,2)),'the whole store is given, down to 0 V'],[qm(qm(x,x),Q(p.C,4)),'half the voltage is taken to give half the energy'],[qm(qm(x,x),Q(3*p.C,4)),'the ½ is forgotten'],[qm(qm(x,x),Q(p.C,8)),'the difference of the voltages is squared']],'joules');
T('17·phys13.bank','17·phys13','volts','joules','the bank technique',
  (q,c)=>q.v.p>0&&q.v.q===1&&q.v.p<=200?PK_r17phys13([1,2,4,5,8,10,16,20,40,50,80,100].map(C=>({C})),F_r17phys13_bank,W_r17phys13_bank,'joules',q):null,
  p=>'that is a capacitor bank’s top working voltage; the bank is '+p.C+' F, its electronics work down to half that voltage and no lower, and it gives the difference of ½CV² between the two: find the energy it gives in joules',
  F_r17phys13_bank,W_r17phys13_bank);
/* bank: a voltage to the most power a source of inner resistance R gives, V²/(4R) */
const F_r17phys13_peak=(p,x)=>qd(qm(x,x),qm(Q(4),p.R)),
  W_r17phys13_peak=(p,x)=>V_r17phys13(F_r17phys13_peak(p,x),[[qd(qm(x,x),p.R),'the load is taken as a short, so V²/R'],[qd(qm(x,x),qm(Q(2),p.R)),'the load and the inner resistance are not added'],[qd(x,qm(Q(4),p.R)),'the voltage is not squared'],[qm(qd(qm(x,x),qm(Q(4),p.R)),Q(1,4)),'the 4 is used twice']],'watts');
T('17·phys13.peak','17·phys13','volts','watts','the bank technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=100?PK_r17phys13([[Q(1,100),'0.01'],[Q(1,50),'0.02'],[Q(1,20),'0.05'],[Q(1,10),'0.1']].map(([R,s])=>({R,s})),F_r17phys13_peak,W_r17phys13_peak,'watts',q):null,
  p=>'that is the voltage of a capacitor bank with an inner resistance of '+p.s+' Ω; it gives the most power into a load equal to its own resistance: find that most power in watts',
  F_r17phys13_peak,W_r17phys13_peak);
//@src
S('17·phys13.s_supply','17·phys13','volts','a supply capacitor’s voltage',()=>{ const n=pk([100,200,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' builds an amplifier at '+AT()+' whose supply keeps its big capacitor at '+n+' volts.'}; });
S('17·phys13.s_bank','17·phys13','volts','a cart’s capacitor bank',()=>{ const n=pk([12,24,36,48,60]), w=pk(WHO); return {v:Q(n),story:w+' fits a capacitor bank to a delivery cart at '+AT()+': its top working voltage is '+n+' volts.'}; });
S('17·phys13.s_body','17·phys13','ohms','a finger’s resistance',()=>{ const n=pk([1000,1500,2000,3000,5000]), w=pk(WHO); return {v:Q(n),story:w+' measures the resistance of skin and finger at '+AT()+': '+n.toLocaleString('en-US')+' ohms.'}; });
