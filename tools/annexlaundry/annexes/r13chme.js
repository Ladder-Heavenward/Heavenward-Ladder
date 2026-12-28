/* 13·chme How Is Sludge Thickened and Squeezed Dry? (chemical engineering, rung 13). Techniques: solids-share, tangent, layer, digester,
   belt-press, suction-belt. Numbers only from the page: 10,000 kg of dry solids a day at 1, 5 and 25 percent; column 1.0 m at 10 kg/m³,
   a tangent cutting at 0.50 m giving 20 kg/m³; layers 10, 20 and 25 kg/m³ sinking at 1.2, 0.21 and 0.12 m an hour, drawn at 50 kg/m³;
   200 m³ a day held 20 days; three quarters burnable, half of it to gas at about 0.9 m³ a kilogram; 95 percent caught, cake at 22 percent;
   belt pull 6 kN a metre round rollers of 0.5 and 0.15 m; 3 m a minute and 60 s of forming; a cake twice as thick takes four times as long.
   Other shares, radii, times and strengths are cases. All techniques linked. */
//@nl
const W_r13chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* tangent: where a tangent cuts the height axis to the strength of the layer, feed × starting height ÷ that height */
nl('13·chme.tangent',{cite:'the tangent technique',mk:()=>pick([{c:10,h:1},{c:12,h:1},{c:20,h:1},{c:10,h:2}]),
  say:(p,x,nm)=>'a settling test starts with sludge at '+p.c+' kg/m³ filling a column '+p.h+' m deep, and a tangent to the line’s height curve cuts the height axis at a height of '+nm+' metres; give the strength of the layer then at the line, in kg/m³',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.h))?qd(Q(p.c*p.h),x):null,
  w:(x,p)=>W_r13chme(qd(Q(p.c*p.h),x),[['the height multiplies instead of divides',qm(Q(p.c),qd(x,Q(p.h)))],['the drop from the top is used, not where the tangent cuts',qlt(x,Q(p.h))?qd(Q(p.c*p.h),qsub(Q(p.h),x)):null],['the feed strength is taken for every layer',p.c],['the starting height is left out',qd(Q(p.c),x)]]),
  ln:(x,p,r)=>p.c+' × '+p.h+' ÷ '+qs(x)+' = '+r});
/* suction-belt: a cake n times as thick takes n² times as long */
nl('13·chme.thick',{cite:'the suction-belt technique',mk:()=>({}),
  say:(p,x,nm)=>'on a suction filter the square of the liquid drawn grows in step with time, and the cake grows with the liquid; give how many times as long a cake '+nm+' times as thick takes to form',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r13chme(Q(n*n),[['the time is taken in step with the thickness',n],['the thickness is doubled, not squared',2*n],['the thickness is cubed',n*n*n],['the square root is taken',null]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
sd('13·chme.counts','13·chme','tangent heights and cake thicknesses',()=>pick([Q(1,2),Q(2,5),Q(1,3),Q(1,4),Q(2,3),Q(3,4),2,3,4]));
//@st
const SI_r13chme=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13chme=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?(SI_r13chme(v,...si)&&v.q<=100000||si===KGD_r13chme&&v.q===1&&v.p<=60000):v.q<=12&&v.p<=60000);
const V_r13chme=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13chme(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const pick_r13chme=(cases,F,W,si,q)=>{ const cs=cases.filter(p=>OK_r13chme(F(p,q.v),si)&&W(p,q.v).length>=2); return cs.length?pk(cs):null; };
const KGD_r13chme=[3,-6,3], KPA_r13chme=[3,-3,9], M_r13chme=[0,-9,3];
/* solids-share: dry solids a day to the sludge's whole mass a day, solids ÷ share */
const F_r13chme_wet=(p,x)=>qd(x,p.s),
  W_r13chme_wet=(p,x)=>V_r13chme(F_r13chme_wet(p,x),[[qm(x,p.s),'the solids are multiplied by the share'],[qd(x,qa(Q(1),qn(p.s))),'the share is taken as the water’s share'],[qa(qd(x,p.s),qn(x)),'only the water is given, not the whole mass'],[qd(x,qm(p.s,Q(10))),'the percent is read as tenths']],KGD_r13chme);
T('13·chme.wet','13·chme','kilograms a day','kilograms a day','the solids-share technique',
  q=>pick_r13chme([[Q(1,100),1],[Q(1,20),5],[Q(1,4),25],[Q(1,5),20],[Q(1,10),10]].map(([s,n])=>({s,n})),F_r13chme_wet,W_r13chme_wet,KGD_r13chme,q),
  p=>'that is the dry solids a works sends on each day in a sludge whose solids share, its dry solids over its whole mass, is '+p.n+' percent; the whole mass is the solids over the share: find the sludge’s whole mass a day, in kilograms a day',
  F_r13chme_wet,W_r13chme_wet);
/* layer: dry solids a day to the area a layer needs, solids an hour × (1/C − 1/50) ÷ its speed */
const F_r13chme_layer=(p,x)=>qm(qd(x,Q(24)),p.g),
  W_r13chme_layer=(p,x)=>V_r13chme(F_r13chme_layer(p,x),[[qm(qd(x,Q(24)),p.g0),'the drawn sludge’s one over 50 is left out'],[qm(x,p.g),'the day is not changed to hours'],[qm(qd(x,Q(24)),p.g1),'one over 50 is added instead of taken off'],[qd(qd(x,Q(24)),p.g),'the solids are divided by the factor']]);
T('13·chme.layer','13·chme','kilograms a day','square metres','the layer technique',
  q=>pick_r13chme([{c:10,v:'1.2',g:Q(1,15),g0:Q(1,12),g1:Q(1,10)},{c:20,v:'0.21',g:Q(1,7),g0:Q(5,21),g1:Q(1,3)},{c:25,v:'0.12',g:Q(1,6),g0:Q(1,3),g1:Q(1,2)}],F_r13chme_layer,W_r13chme_layer,null,q),
  p=>'that is the dry solids a day fed to a thickener drawing its sludge at 50 kg/m³; a settling test shows a layer of '+p.c+' kg/m³ sinking at '+p.v+' m an hour, and the area it needs is the solids an hour times one over '+p.c+' less one over 50, all over its speed: find that layer’s area, in square metres',
  F_r13chme_layer,W_r13chme_layer);
/* digester: the days held to the tank volume, flow a day × days */
const F_r13chme_tank=(p,x)=>qm(x,Q(p.f)),
  W_r13chme_tank=(p,x)=>V_r13chme(F_r13chme_tank(p,x),[[qd(Q(p.f),x),'the flow is divided by the days'],[qa(x,Q(p.f)),'the days are added to the flow'],[qm(x,Q(p.f,2)),'the volume is halved, as if split into two tanks only one were counted']]);
T('13·chme.tank','13·chme','days','cubic metres','the digester technique',
  q=>q.v.q===1&&q.v.p>=5&&q.v.p<=60?pick_r13chme([200,150,100,250].map(f=>({f})),F_r13chme_tank,W_r13chme_tank,null,q):null,
  p=>'that is how long thickened sludge is held in heated tanks without air so the slow methane makers are not washed out, and it is fed at '+p.f+' m³ a day: find the tanks’ volume, in cubic metres',
  F_r13chme_tank,W_r13chme_tank);
/* digester: dry solids fed a day to the gas made a day, solids × burnable share × a half × 0.9 m³ a kilogram */
const F_r13chme_gas=(p,x)=>qm(x,qm(p.b,Q(9,20))),
  W_r13chme_gas=(p,x)=>V_r13chme(F_r13chme_gas(p,x),[[qm(x,Q(9,10)),'all the solids are taken to become gas'],[qm(x,qm(p.b,Q(9,10))),'all the burnable part is taken to become gas'],[qm(x,qd(p.b,Q(2))),'each kilogram is taken to make a cubic metre'],[qm(x,qm(qa(Q(1),qn(p.b)),Q(9,20))),'the part that is not burnable is used']]);
T('13·chme.gas','13·chme','kilograms a day','cubic metres a day','the digester technique',
  q=>pick_r13chme([[Q(3,4),'three quarters'],[Q(2,3),'two thirds'],[Q(3,5),'three fifths']].map(([b,t])=>({b,t})),F_r13chme_gas,W_r13chme_gas,null,q),
  p=>'that is the dry solids fed each day to a heated tank without air; '+p.t+' of them are burnable, about half the burnable part is broken down, and each kilogram broken down gives about 0.9 m³ of gas: find the gas made, in cubic metres a day',
  F_r13chme_gas,W_r13chme_gas);
/* digester: dry solids fed a day to the solids left to dewater, solids × (1 − burnable share ÷ 2) */
const F_r13chme_left=(p,x)=>qm(x,qa(Q(1),qn(qd(p.b,Q(2))))),
  W_r13chme_left=(p,x)=>V_r13chme(F_r13chme_left(p,x),[[qd(x,Q(2)),'half of all the solids are taken as broken down'],[qm(x,qa(Q(1),qn(p.b))),'all the burnable part is taken as broken down'],[qm(x,qd(p.b,Q(2))),'the part broken down is given, not the part left'],[qm(x,qa(Q(1),qd(p.b,Q(2)))),'the gas is added to the solids']],KGD_r13chme);
T('13·chme.left','13·chme','kilograms a day','kilograms a day','the digester technique',
  q=>pick_r13chme([[Q(3,4),'three quarters'],[Q(2,3),'two thirds'],[Q(3,5),'three fifths']].map(([b,t])=>({b,t})),F_r13chme_left,W_r13chme_left,KGD_r13chme,q),
  p=>'that is the dry solids fed each day to a heated tank without air; '+p.t+' of them are burnable, and about half the burnable part is broken down into gas: find the solids left to dewater, in kilograms a day',
  F_r13chme_left,W_r13chme_left);
/* kilograms a day above 999.9 cannot take a front part (grams stop at kilo): whole kilograms up to 60,000 are kept as they are */
/* belt-press: digested solids a day to the cake a day, solids × share caught ÷ the cake's solids share */
const F_r13chme_cake=(p,x)=>qm(x,qd(p.c,p.s)),
  W_r13chme_cake=(p,x)=>V_r13chme(F_r13chme_cake(p,x),[[qd(x,p.s),'all the solids are taken as caught'],[qm(x,qm(p.c,p.s)),'the cake’s share multiplies instead of divides'],[qm(x,p.c),'the solids caught are given, not the cake'],[qm(x,qd(p.c,qa(Q(1),qn(p.s)))),'the share is taken as the water’s share']],KGD_r13chme);
T('13·chme.cake','13·chme','kilograms a day','kilograms a day','the belt-press technique',
  q=>pick_r13chme([[Q(19,20),95],[Q(9,10),90]].flatMap(([c,cn])=>[[Q(1,5),20],[Q(1,4),25],[Q(11,50),22]].map(([s,sn])=>({c,cn,s,sn}))),F_r13chme_cake,W_r13chme_cake,KGD_r13chme,q),
  p=>'that is the dry solids sent each day to a belt press, which catches '+p.cn+' percent of them in a cake of '+p.sn+' percent solids; the cake is the solids caught over the cake’s solids share: find the cake made, in kilograms a day',
  F_r13chme_cake,W_r13chme_cake);
/* belt-press: a belt's pull per metre of width to its press on the sludge round a roller, pull ÷ radius */
const F_r13chme_roll=(p,x)=>qd(x,p.r),
  W_r13chme_roll=(p,x)=>V_r13chme(F_r13chme_roll(p,x),[[qm(x,p.r),'the pull is multiplied by the radius'],[qd(x,qm(p.r,Q(2))),'the roller’s width across is used, not its radius'],[x,'the roller is left out'],[qd(x,qm(p.r,p.r)),'the radius is squared']],KPA_r13chme);
T('13·chme.roll','13·chme','kilonewtons a metre','kilopascals','the belt-press technique',
  q=>pick_r13chme([Q(1,2),Q(3,20),Q(1,4),Q(1,5),Q(3,10)].map(r=>({r})),F_r13chme_roll,W_r13chme_roll,KPA_r13chme,q),
  p=>'that is the pull on each metre of width of a belt wrapped tight round a press roller of radius '+qf(p.r)+' m; it presses on the sludge beneath with the pull per width over the radius: find that pressure, in kilopascals',
  F_r13chme_roll,W_r13chme_roll);
/* suction-belt: belt speed to a zone's length, speed × the zone's time */
const F_r13chme_zone=(p,x)=>qm(x,Q(p.t,60)),
  W_r13chme_zone=(p,x)=>V_r13chme(F_r13chme_zone(p,x),[[qm(x,Q(p.t)),'the seconds are not changed to minutes'],[qd(x,Q(p.t,60)),'the speed is divided by the time'],[qm(x,Q(p.t,100)),'a minute is taken as 100 seconds'],[qm(x,Q(2*p.t,60)),'the time is doubled, as if the cake grew in step with it']],M_r13chme);
T('13·chme.zone','13·chme','metres a minute','metres','the suction-belt technique',
  q=>qf(q.v)<=30?pick_r13chme([30,45,60,90,120].map(t=>({t})),F_r13chme_zone,W_r13chme_zone,M_r13chme,q):null,
  p=>'that is the speed of a suction belt filter, and one zone along it, forming, washing or drying, must give the cake '+p.t+' seconds: find that zone’s length, in metres',
  F_r13chme_zone,W_r13chme_zone);
//@src
S('13·chme.s_hold','13·chme','days','a digester’s holding time',()=>{ const n=pk([15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' plans the heated tanks at '+AT()+' to hold each load of sludge for '+n+' days.'}; });
S('13·chme.s_solids','13·chme','kilograms a day','dry solids at a works',()=>{ const n=pk([6000,7200,8400,10000,12000]), w=pk(WHO); return {v:Q(n),story:w+'’s sewage works at '+AT()+' settles out '+n.toLocaleString('en-US')+' kilograms of dry solids a day.'}; });
S('13·chme.s_pull','13·chme','kilonewtons a metre','a press belt’s pull',()=>{ const n=pk([4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' sets the belt press at '+AT()+' to pull its belts at '+n+' kilonewtons on each metre of width.'}; });
S('13·chme.s_belt','13·chme','metres a minute','a suction belt’s speed',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' runs a suction belt filter at '+AT()+' at '+n+' metres a minute.'}; });
