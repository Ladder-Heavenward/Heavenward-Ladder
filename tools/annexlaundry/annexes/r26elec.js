/* 26·elec Why Does the Power Grid Swing Back and Forth? (electrical, rung 26). Techniques: arrow, power, line-loss (the page's
   "why the lines run at huge voltages"), three-phase. The power technique already has 26·elec.avg, 26·elec.aphase, the source
   26·elec.mains and the lw card 26·elec.motor in the live web; these add the arrow and line-loss techniques.
   Numbers only from the page: Z = R + iωL with 30 + 40i ohms; I = V/Z; loss I²R_line with I = P/V, ten times the voltage a
   hundredth the loss (10 000 V and 100 A). Other resistances, coils, powers and voltages are made-up cases with sizes from
   whole right triangles (3-4-5, 5-12-13, 8-15-17).
   No link: the three-phase technique's sum is always 0, a fixed fact, not a step on an amount. */
//@nl
const W_r26elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r26elec=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* line-loss: the loss falls as one over the voltage squared */
nl('26·elec.raise',{cite:'the line-loss technique',mk:()=>({k:pick([2,5,10])}),
  say:(p,x,nm)=>'a power line loses '+nm+' kilowatts as heat sending a fixed power; give the loss, in kilowatts, when the same power is sent at '+p.k+' times the voltage',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.k*p.k)); return OK_r26elec(r)?r:null; },
  w:(x,p)=>W_r26elec(qd(x,Q(p.k*p.k)),[['the loss is taken to fall as the voltage itself',qd(x,Q(p.k))],['a higher voltage is taken to lose more',qm(x,Q(p.k*p.k))],['the voltage is taken to make no difference to the loss',x]]),
  ln:(x,p,r)=>'loss ∝ 1/V²: '+qs(x)+' ÷ '+p.k+'² = '+r});
sd('26·elec.amounts','26·elec','losses in kilowatts',()=>pick([50,100,200,300,400,500,800]));
//@st
const SI_r26elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r26elec=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec(v);
const V_r26elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r26elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26elec=v=>v.p/v.q;
/* arrow: ohms of resistance to ohms of size |R + iωL|, the coil ωL = mR */
const MZ_r26elec=[[Q(4,3),Q(5,3)],[Q(3,4),Q(5,4)],[Q(12,5),Q(13,5)],[Q(5,12),Q(13,12)]];
const ZW_r26elec=(x,m,z)=>V_r26elec(qm(x,z),[[qa(x,qm(x,m)),'the resistance and the coil are added as plain numbers, not as a complex number’s size'],[qm(x,m),'the resistance is left out, as if the coil were alone'],[qm(qm(x,x),qa(Q(1),qm(m,m))),'the size is left squared']]);
T('26·elec.size','26·elec','ohms','ohms','the arrow technique',
  (q,c)=>{ if(F_r26elec(q.v)>500) return null; const m=pk(MZ_r26elec.filter(([m,z])=>OKS_r26elec(qm(q.v,m))&&OKS_r26elec(qm(q.v,z))&&ZW_r26elec(q.v,m,z).length===3)); return m?{m:m[0],z:m[1],X:qm(q.v,m[0])}:null; },
  p=>'that is the resistance of a machine in a line with a coil of ωL = '+qs(p.X)+' ohms, so Z = R + iωL: find the size of Z, the height of the voltage swing over the height of the current swing, in ohms',
  (p,x)=>qm(x,p.z),
  (p,x)=>ZW_r26elec(x,p.m,p.z));
/* arrow: volts of voltage height to amps of current height, I = V/|Z| */
const ZC_r26elec=[[30,40,50],[6,8,10],[5,12,13],[60,80,100],[9,12,15],[8,15,17]];
const IW_r26elec=(x,c)=>V_r26elec(qd(x,Q(c[2])),[[qd(x,Q(c[0]+c[1])),'the parts are added as plain numbers'],[qd(x,Q(c[0])),'the coil is left out'],[qd(x,Q(c[1])),'the resistance is left out'],[qm(x,Q(c[2])),'the voltage is multiplied by the size of Z, not divided'],[qd(x,Q(c[2]*c[2])),'the size is taken as R² + X², the root not taken']]);
T('26·elec.amps','26·elec','volts','amps','the arrow technique',
  q=>{ if(F_r26elec(q.v)>99999) return null; const c=pk(ZC_r26elec.filter(c=>OKS_r26elec(qd(q.v,Q(c[2])))&&IW_r26elec(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the height of a swinging voltage across a resistor of '+p.c[0]+' ohms in a line with a coil of ωL = '+p.c[1]+' ohms, so Z = '+p.c[0]+' + '+p.c[1]+'i: find the height of the current swing, the voltage over the size of Z, in amps',
  (p,x)=>qd(x,Q(p.c[2])),
  (p,x)=>IW_r26elec(x,p.c));
/* line-loss: volts to send a power to the amps it takes, about P/V */
const PK_r26elec=[100,200,500,1000,2000];
const SW_r26elec=(x,P)=>V_r26elec(qd(Q(P*1000),x),[[qd(x,Q(P*1000)),'the voltage is put over the power'],[qd(Q(P),x),'the kilowatts are not turned into watts'],[qm(qd(Q(P*1000),x),Q(1000)),'the kilowatts are turned into watts twice']]);
T('26·elec.send','26·elec','volts','amps','the line-loss technique',
  (q,c)=>{ if(F_r26elec(q.v)<100||F_r26elec(q.v)>99999) return null; const P=pk(PK_r26elec.filter(P=>{ const v=qd(Q(P*1000),q.v); return OKS_r26elec(v)&&F_r26elec(v)<=2000&&SW_r26elec(q.v,P).length===3; })); return P?{P}:null; },
  p=>'that is the voltage at which a line sends '+p.P.toLocaleString('en-US')+' kilowatts, and the current it takes is about the power over the voltage: find that current in amps',
  (p,x)=>qd(Q(p.P*1000),x),
  (p,x)=>SW_r26elec(x,p.P));
/* line-loss: amps in a line to watts lost as heat, I²R_line */
const RL_r26elec=[Q(1,2),Q(1),Q(2),Q(5),Q(10)];
const LW_r26elec=(x,R)=>V_r26elec(qm(qm(x,x),R),[[qm(x,R),'the current is not squared'],[qd(qm(qm(x,x),R),Q(2)),'a half is put in, as for the average of a swing'],[qm(qm(x,R),qm(x,R)),'the resistance is squared as well']]);
T('26·elec.loss','26·elec','amps','watts','the line-loss technique',
  (q,c)=>{ if(F_r26elec(q.v)>1000) return null; const R=pk(RL_r26elec.filter(R=>{ const v=qm(qm(q.v,q.v),R); return OKS_r26elec(v)&&F_r26elec(v)<=99999&&LW_r26elec(q.v,R).length===3; })); return R?{R}:null; },
  p=>'that is the current a power line carries, and the line has a resistance of '+qs(p.R)+(qe(p.R,Q(1))?' ohm':' ohms')+', which wastes I²R_line as heat: find the heat lost in watts',
  (p,x)=>qm(qm(x,x),p.R),
  (p,x)=>LW_r26elec(x,p.R));
//@src
S('26·elec.s_line','26·elec','volts','a power line’s voltage',()=>{ const n=pk([10000,20000,25000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on a power line leaving '+AT()+': it runs at '+n.toLocaleString('en-US')+' volts.'}; });
