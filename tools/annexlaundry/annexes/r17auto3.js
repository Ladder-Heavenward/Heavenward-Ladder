/* 17·auto3 How Does an Electric Car's Battery Fill and Empty? (road vehicles, rung 17). Techniques: row-and-side, pack, charge-count,
   keeper, two-stage, fast-charge. Numbers only from the page: cell 3.65 V and 60 Ah, 96 groups of 2, 350 V, 120 Ah, 42 kWh;
   60 A for half an hour less 40 A back for six minutes, 26 Ah of 120; one group 3 Ah over, 117 Ah usable; 60 A dying as
   60 e^(−t/0.4), 60 × 0.4 = 24 Ah still to come; 400 V or 800 V at 500 A, heat as current squared. Other cells (3.6 V and 50 Ah,
   and the like), currents, times and stores are cases.
   No link: the pack technique (modules, relays, pre-charge through a resistor) gives no amount; the time to the cut-off, 0.4 ln 20,
   is not exact. */
//@nl
const W_r17auto3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* row-and-side: groups in a row add their voltages */
nl('17·auto3.volts',{cite:'the row-and-side technique',mk:()=>({v:pick([Q(18,5),Q(7,2),Q(4),Q(16,5)]),s:pick([2,3,4])}),
  say:(p,x,nm)=>'a pack puts '+nm+' groups in a row, each group '+p.s+' cells of '+qs(p.v)+' volts side by side; give the pack’s voltage',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=250?qm(x,p.v):null; },
  w:(x,p)=>W_r17auto3(qm(x,p.v),[['the cells side by side are taken to add their voltages too',qm(x,qm(p.v,Q(p.s)))],['one cell’s voltage is given',p.v],['the groups are added to the voltage, not multiplied',qa(x,p.v)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.v)+' = '+r});
/* charge-count: the net charge out, what was given less what braking fed back */
nl('17·auto3.net',{cite:'the charge-count technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a pack gives '+nm+' amp hours while a car drives, and braking down a hill feeds '+p.b+' amp hours back; give the net charge taken out, in amp hours',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)?qsub(x,Q(p.b)):null,
  w:(x,p)=>W_r17auto3(qsub(x,Q(p.b)),[['the charge fed back is added, as if it were taken out too',qa(x,Q(p.b))],['the part below the axis is left out',x],['the charge fed back is taken off twice',qsub(x,Q(2*p.b))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.b+' = '+r});
/* keeper: a row of groups is full when its fullest group is, so one group's extra is lost to the rest */
nl('17·auto3.keep',{cite:'the keeper technique',mk:()=>({e:pick([1,2,3,4])}),
  say:(p,x,nm)=>'every group in a row holds '+nm+' amp hours, but one leaks less than the rest and now carries '+p.e+' amp hour'+(p.e===1?'':'s')+' more than they do; give the usable amp hours before it is evened out',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.e+1&&n<=999?Q(n-p.e):null; },
  w:(x,p)=>W_r17auto3(Q(wh(x)-p.e),[['the extra is taken to add to the store',wh(x)+p.e],['the groups are taken to stop charging and driving each on its own',wh(x)],['the extra is lost at both ends',wh(x)-2*p.e]]),
  ln:(x,p,r)=>qs(x)+' − '+p.e+' = '+r});
/* fast-charge: at the same power, a pack k times the voltage takes 1/k the current and 1/k² the heat */
nl('17·auto3.heat',{cite:'the fast-charge technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'charging a pack makes '+nm+' kilowatts of heat in its cables and cells; give the heat at the same charging power for a pack of '+qs(Q(p.k))+' times the voltage, in kilowatts',
  f:(x,p)=>qpos(x)?qd(x,qm(Q(p.k),Q(p.k))):null,
  w:(x,p)=>W_r17auto3(qd(x,qm(Q(p.k),Q(p.k))),[['the heat is taken to go as the current, not its square',qd(x,Q(p.k))],['the heat is taken to grow with the voltage',qm(x,qm(Q(p.k),Q(p.k)))],['the heat is taken to stay the same at the same power',x]]),
  ln:(x,p,r)=>'current × 1/'+qs(Q(p.k))+', heat × 1/'+qs(Q(p.k))+'²: '+qs(x)+' ÷ '+qs(qm(Q(p.k),Q(p.k)))+' = '+r});
sd('17·auto3.counts','17·auto3','groups, amp hours and kilowatts of heat',()=>pick([pick([48,72,96,100,108]),pick([20,26,30,50,60,120]),pick([4,6,8,12])]));
//@st
const SI_r17auto3=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r17auto3=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r17auto3(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r17auto3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17auto3(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17auto3=(q,cs,F,W,si)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>OK_r17auto3(F(p,q.v),si)&&W(p,q.v).length>=2); return ok.length?pk(ok):null; };
const KW_r17auto3=[3,-9,9], qsub_r17auto3=(a,b)=>qa(a,qn(b));
SING['amp hours']=SING['amp hours']||'amp hour'; SING['watt hours']=SING['watt hours']||'watt hour'; SING['cells']=SING['cells']||'cell';
/* row-and-side: cells to a pack's energy, the number of cells times one cell's energy, however they are joined */
const F_r17auto3_energy=(p,x)=>qm(x,qm(p.v,Q(p.a))),
  W_r17auto3_energy=(p,x)=>V_r17auto3(F_r17auto3_energy(p,x),[[qm(x,p.v),'the amp hours are forgotten'],[qm(x,Q(p.a)),'the voltage is forgotten'],[qm(x,qm(p.v,Q(p.a,2))),'the cells are counted in pairs, as the groups side by side']]);
T('17·auto3.energy','17·auto3','cells','watt hours','the row-and-side technique',
  q=>q.v.q===1&&q.v.p>=2&&q.v.p<=400?P_r17auto3(q,[[Q(18,5),50],[Q(7,2),60],[Q(4),25],[Q(16,5),20],[Q(18,5),5]].map(([v,a])=>({v,a})),F_r17auto3_energy,W_r17auto3_energy):null,
  p=>'those are the cells of an electric car’s pack, joined two side by side in groups and the groups in a row; each cell gives '+qs(p.v)+' V at half full and holds '+p.a+' amp hours: find the pack’s energy in watt hours',
  F_r17auto3_energy,W_r17auto3_energy);
/* charge-count: a steady current for some minutes to the charge it takes out, the area under the current */
const F_r17auto3_count=(p,x)=>qm(x,Q(p.m,60)),
  W_r17auto3_count=(p,x)=>V_r17auto3(F_r17auto3_count(p,x),[[qm(x,Q(p.m)),'the minutes are not turned into hours'],[qm(x,Q(p.m,100)),'the minutes are taken as hundredths of an hour'],[qd(x,Q(p.m,60)),'the current is divided by the time']]);
T('17·auto3.count','17·auto3','amps','amp hours','the charge-count technique',
  q=>qf(q.v)<=600?P_r17auto3(q,[6,12,15,20,30,45,90].map(m=>({m})),F_r17auto3_count,W_r17auto3_count):null,
  p=>'that is the steady current a car’s pack gives for '+p.m+' minutes, read by the sensor on its main cable; the charge taken out is the area under the current against time: find it in amp hours',
  F_r17auto3_count,W_r17auto3_count);
/* charge-count: amp hours taken out to the fall in the charge level, over the store, in percent */
const F_r17auto3_level=(p,x)=>qm(x,Q(100,p.S)),
  W_r17auto3_level=(p,x)=>V_r17auto3(F_r17auto3_level(p,x),[[qd(x,Q(p.S)),'the share is left as a share, not made a percent'],[qd(Q(100*p.S),x),'the store is divided by the charge taken out'],[qsub_r17auto3(Q(100),qm(x,Q(100,p.S))),'the charge left is given, not the fall']]);
T('17·auto3.level','17·auto3','amp hours','percent','the charge-count technique',
  q=>P_r17auto3(q,[120,60,100,80,50,150].filter(S=>qf(q.v)<S).map(S=>({S})),F_r17auto3_level,W_r17auto3_level),
  p=>'that is the net charge a car has taken out of a pack that holds '+p.S+' amp hours when full; the charge level falls by the charge taken out over the store: find the fall in percent',
  F_r17auto3_level,W_r17auto3_level);
/* two-stage: the current at the start of the steady-voltage stage to the charge still to come, the current times the time constant */
const F_r17auto3_tail=(p,x)=>qm(x,p.t),
  W_r17auto3_tail=(p,x)=>V_r17auto3(F_r17auto3_tail(p,x),[[qd(x,p.t),'the current is divided by the time constant'],[qm(x,qm(p.t,Q(1,2))),'the area under the falling current is taken as a triangle'],[qm(x,qm(p.t,Q(60))),'the time constant is taken in minutes']]);
T('17·auto3.tail','17·auto3','amps','amp hours','the two-stage technique',
  q=>qf(q.v)<=600?P_r17auto3(q,[Q(2,5),Q(1,2),Q(1,4),Q(3,10),Q(1,5)].map(t=>({t})),F_r17auto3_tail,W_r17auto3_tail):null,
  p=>'that is the current when a pack’s groups reach their top voltage and the charger holds the voltage steady; the current then dies away as that current times e to the minus the time over '+qs(p.t)+' hours, and the charge still to come is the area under it out to forever: find it in amp hours',
  F_r17auto3_tail,W_r17auto3_tail);
/* fast-charge: a pack's voltage to a fast charger's power, the voltage times the current the cable allows */
const F_r17auto3_fast=(p,x)=>qm(x,Q(p.I,1000)),
  W_r17auto3_fast=(p,x)=>V_r17auto3(F_r17auto3_fast(p,x),[[qm(x,Q(p.I)),'the watts are not turned into kilowatts'],[qm(x,Q(p.I,1000000)),'the watts are divided by a million'],[qm(x,Q(p.I,2000)),'the current is taken as shared between the two poles']],KW_r17auto3);
T('17·auto3.fast','17·auto3','volts','kilowatts','the fast-charge technique',
  q=>qf(q.v)>=10&&qf(q.v)<=1000?P_r17auto3(q,[500,250,200,400,300].map(I=>({I})),F_r17auto3_fast,W_r17auto3_fast,KW_r17auto3):null,
  p=>'that is the voltage of an electric car’s pack at a roadside fast charger whose cable and plug allow '+p.I+' amps: find the charger’s power in kilowatts',
  F_r17auto3_fast,W_r17auto3_fast);
//@src
S('17·auto3.s_cells','17·auto3','cells','an electric car’s pack',()=>{ const n=pk([96,120,192,200,288]), w=pk(WHO); return {v:Q(n),story:w+' counts the cells of an electric car’s pack on a parts list at '+AT()+': '+n+' cells.'}; });
S('17·auto3.s_amps','17·auto3','amps','a pack’s current',()=>{ const n=pk([30,40,60,80,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the current from an electric car’s pack on a steady run at '+AT()+': '+n+' amps.'}; });
