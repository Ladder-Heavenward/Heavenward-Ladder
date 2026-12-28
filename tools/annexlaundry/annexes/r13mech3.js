/* 13·mech3 How Big a Heater Does a Building Need? (mechanical engineering, rung 13). Techniques: sun-air, cooling-load, felt-temperature,
   fresh-air, signature, balancing, growth-and-rise, stack, climate.
   Numbers only from the page: sun about 800 W a square metre, soaked up 0.9 (dark) or 0.3 (pale), a face shedding about 17 W a square
   metre a degree; roof U 0.3 with table differences 20 and 30, west wall U 0.5 with 5 and 15; felt = mean of air and walls (22 and 16.7);
   fresh air 0.33 W per cubic metre an hour per degree, half of 250 m³ changed an hour, 20 degrees, recovery share 0.8 (16 of 20);
   a signature of 1.5 kW a degree, 17 − (−3) = 20 degrees, 30 kW; 3.6 L of growth, 2 and 3.5 bar from empty space, share 1 − 2/3.5;
   a sun wall giving about 1.5 kWh a square metre a day. Shedding rates of 20, shares of 1/2, other loss rates and pressures are cases.
   No link: balancing (1.16 Wh a litre a degree gives no exact flows), the stack flow (a square root of a non-square), and the climate
   technique (sorting months into kinds and counting them, with no amounts on the page). */
//@nl
const N_r13mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* felt-temperature: still air, the mean of the air temperature and the walls' view-weighted mean */
nl('13·mech3.felt',{cite:'the felt-temperature technique',mk:()=>({w:pick([14,15,16,17,18,19,20])}),
  say:(p,x,nm)=>'the air in a room is '+nm+' °C and still, and the surfaces a person sees average '+p.w+' °C, each weighted by how much of the view it fills; give the felt temperature',
  f:(x,p)=>qpos(x)&&qlt(x,Q(41))&&qlt(Q(9),x)?qm(qa(x,Q(p.w)),Q(1,2)):null,
  w:(x,p)=>N_r13mech3(qm(qa(x,Q(p.w)),Q(1,2)),[['the air alone is taken, as a thermostat reads it',x],['the walls alone are taken',Q(p.w)],['the two are added and not halved',qa(x,Q(p.w))],['the air is weighted twice and the walls once',qm(qa(qm(x,Q(2)),Q(p.w)),Q(1,3))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.w+') ÷ 2 = '+r});
/* fresh-air: a heat exchanger cuts the fresh air's heat cost by its recovery share */
nl('13·mech3.recover',{cite:'the fresh-air technique',mk:()=>pick([{s:Q(4,5),t:'16 of the 20 degrees'},{s:Q(3,4),t:'15 of the 20 degrees'},{s:Q(7,10),t:'14 of the 20 degrees'},{s:Q(9,10),t:'18 of the 20 degrees'}]),
  say:(p,x,nm)=>'fresh air costs '+nm+' watts to warm, and a heat exchanger warms it '+p.t+' of the way from outside to inside on its way in; give what the fresh air still costs, in watts',
  f:(x,p)=>qpos(x)?qm(x,qa(Q(1),qn(p.s))):null,
  w:(x,p)=>N_r13mech3(qm(x,qa(Q(1),qn(p.s))),[['the heat won back is given, not what is left',qm(x,p.s)],['the exchanger is left out',x],['the cost is divided by the share left',qd(x,qa(Q(1),qn(p.s)))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.s)+') = '+r});
sd('13·mech3.counts','13·mech3','room temperatures and heat costs',()=>pick([18,20,21,22,24,26,100,150,200,250,500,825]));
//@st
const B_r13mech3=BigInt, PR_r13mech3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r13mech3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r13mech3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r13mech3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r13mech3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r13mech3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r13mech3(Math.round(v.p)), d=B_r13mech3(v.q); if(k>=0) n*=B_r13mech3(10)**B_r13mech3(k); else d*=B_r13mech3(10)**B_r13mech3(-k); if(n%d!==B_r13mech3(0)) continue; const t=n/d; if(t>=B_r13mech3(10)&&t<B_r13mech3(10000)) return true; } return false; };
const V_r13mech3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13mech3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r13mech3=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r13mech3(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
/* sun-air: sunlight on a surface to the degrees it adds to the outside air, share soaked up × sunlight ÷ shedding rate */
const F_r13mech3_sun=(p,x)=>qd(qm(x,p.a),Q(p.h)),
  W_r13mech3_sun=(p,x)=>V_r13mech3(F_r13mech3_sun(p,x),[[qd(x,Q(p.h)),'all the sunlight is taken as soaked up'],[qd(qm(x,qa(Q(1),qn(p.a))),Q(p.h)),'the share thrown back is used, not the share soaked up'],[qm(x,p.a),'the face’s shedding rate is left out'],[qd(qm(x,p.a),Q(p.h*2)),'the shedding is counted on both faces']],'degrees');
T('13·mech3.sun','13·mech3','watts a square metre','degrees','the sun-air technique',
  q=>PK_r13mech3([[Q(9,10),'nine tenths','dark'],[Q(3,10),'three tenths','pale'],[Q(1,2),'half','mid-grey']].flatMap(([a,as,c])=>[17,20].map(h=>({a,as,c,h}))),F_r13mech3_sun,W_r13mech3_sun,'degrees',q),
  p=>'that is the sunlight falling on a '+p.c+' roof that soaks up '+p.as+' of it, and its face sheds about '+p.h+' watts a square metre for each degree it is warmer than the air: find how many degrees warmer than the air the sun makes the roof act, in degrees',
  F_r13mech3_sun,W_r13mech3_sun);
/* cooling-load: a surface's area to its leak at one hour, area × U × that hour's table difference */
const F_r13mech3_cool=(p,x)=>qm(x,qm(p.U,Q(p.d))),
  W_r13mech3_cool=(p,x)=>V_r13mech3(F_r13mech3_cool(p,x),[[qm(x,p.U),'the table difference is left out'],[qm(x,Q(p.d)),'the leak per square metre per degree is left out'],[qm(x,qm(p.U,Q(p.d2))),'the table difference of the other hour is read'],[qd(qm(x,Q(p.d)),p.U),'the area is divided by U, not multiplied']],'watts');
T('13·mech3.cool','13·mech3','square metres','watts','the cooling-load technique',
  q=>PK_r13mech3([{w:'flat roof',U:Q(3,10),Us:'0.3',d:20,h:'2 pm',d2:30},{w:'flat roof',U:Q(3,10),Us:'0.3',d:30,h:'5 pm',d2:20},{w:'west wall',U:Q(1,2),Us:'0.5',d:5,h:'2 pm',d2:15},{w:'west wall',U:Q(1,2),Us:'0.5',d:15,h:'5 pm',d2:5}],F_r13mech3_cool,W_r13mech3_cool,'watts',q),
  p=>'that is the area of a '+p.w+' that leaks '+p.Us+' watts a square metre for each degree, and at '+p.h+' its table difference, holding the heat stored in it, is '+p.d+' degrees (at the other hour it is '+p.d2+'): find its leak at '+p.h+', in watts',
  F_r13mech3_cool,W_r13mech3_cool);
/* fresh-air: a house's volume to the fresh air's heat load, volume × changes an hour × 0.33 × ΔT */
const F_r13mech3_fresh=(p,x)=>qm(x,qm(qm(p.n,Q(33,100)),Q(p.dT))),
  W_r13mech3_fresh=(p,x)=>V_r13mech3(F_r13mech3_fresh(p,x),[[qm(x,qm(Q(33,100),Q(p.dT))),'the whole house is taken as changed each hour'],[qm(x,qm(p.n,Q(p.dT))),'each cubic metre an hour is taken as a watt a degree'],[qm(x,qm(p.n,Q(33,100))),'the temperature difference is left out'],[qm(x,qm(qm(p.n,Q(33,100)),Q(p.dT*3600))),'the hour is turned into seconds again']],'watts');
T('13·mech3.fresh','13·mech3','cubic metres','watts','the fresh-air technique',
  q=>PK_r13mech3([[Q(1,2),'half'],[Q(1),'all']].flatMap(([n,ns])=>[10,20,25].map(dT=>({n,ns,dT}))),F_r13mech3_fresh,W_r13mech3_fresh,'watts',q),
  p=>'that is the air a house holds, and '+p.ns+' of it must be changed every hour; a cubic metre an hour warmed one degree costs about 0.33 W, and it is '+p.dT+' degrees colder outside: find the fresh air’s heat load, in watts',
  F_r13mech3_fresh,W_r13mech3_fresh);
/* signature: degrees from the base temperature down to the design week to the heater's size, × loss per degree */
const F_r13mech3_sig=(p,x)=>qm(x,p.L),
  W_r13mech3_sig=(p,x)=>V_r13mech3(F_r13mech3_sig(p,x),[[qd(x,p.L),'the degrees are divided by the loss per degree'],[qa(x,p.L),'the loss per degree is added'],[qm(x,qm(p.L,Q(10,9))),'the boiler’s seasonal share is divided out again'],[qm(qa(x,Q(17)),p.L),'the base temperature is added again to the gap']],'kilowatts');
T('13·mech3.sig','13·mech3','degrees','kilowatts','the signature technique',
  q=>qf(q.v)>=1&&qf(q.v)<=40?PK_r13mech3([Q(3,2),Q(2),Q(1),Q(5,2),Q(3)].map(L=>({L})),F_r13mech3_sig,W_r13mech3_sig,'kilowatts',q):null,
  p=>'that is how far the coldest likely week falls below a building’s base temperature, and the slope of its signature, per hour and times the boiler’s share, gives a heat loss of '+qf(p.L)+' kW for each degree: find the heater’s size, in kilowatts',
  F_r13mech3_sig,W_r13mech3_sig);
/* growth-and-rise: the water's growth to the least tank, growth ÷ (1 − starting ÷ highest pressure) */
const F_r13mech3_tank=(p,x)=>qd(x,qa(Q(1),qn(qd(p.a,p.b)))),
  W_r13mech3_tank=(p,x)=>V_r13mech3(F_r13mech3_tank(p,x),[[qm(x,qa(Q(1),qn(qd(p.a,p.b)))),'the growth is multiplied by the share, not divided'],[qd(x,qd(p.a,p.b)),'the air’s share is used, not the water’s'],[qd(x,qa(Q(1),qn(qd(qa(p.a,Q(-1)),qa(p.b,Q(-1)))))),'gauge pressures are used, without the air’s 1 bar'],[x,'the tank is taken as just the growth']],'litres');
T('13·mech3.tank','13·mech3','litres','litres','the growth-and-rise technique',
  (q,c)=>qf(q.v)<=50?PK_r13mech3([[Q(2),Q(7,2),'2','3.5'],[Q(3,2),Q(3),'1.5','3'],[Q(2),Q(3),'2','3'],[Q(3,2),Q(5,2),'1.5','2.5']].map(([a,b,as,bs])=>({a,b,as,bs})),F_r13mech3_tank,W_r13mech3_tank,'litres',q):null,
  p=>'that is how much a heating system’s water grows as it warms, taken up by a tank whose air starts at '+p.as+' bar and may be squeezed to '+p.bs+' bar, both counted from empty space; the water may fill 1 − '+p.as+' ÷ '+p.bs+' of the tank: find the least tank, in litres',
  F_r13mech3_tank,W_r13mech3_tank);
/* stack: a room's daily loss to the sun wall that meets it, ÷ the wall's daily delivery a square metre */
const F_r13mech3_wall=(p,x)=>qd(x,p.d),
  W_r13mech3_wall=(p,x)=>V_r13mech3(F_r13mech3_wall(p,x),[[qm(x,p.d),'the loss is multiplied by the delivery'],[qd(x,qm(p.d,Q(24))),'the delivery is taken per hour, though it is per day'],[qd(x,qm(p.d,Q(2))),'the wall is counted as giving its heat from both faces'],[qd(qm(x,Q(7)),p.d),'a week’s loss is used, not a day’s'],[x,'each square metre is taken to give a kilowatt-hour']],'square metres');
T('13·mech3.wall','13·mech3','kilowatt-hours a day','square metres','the stack technique',
  q=>PK_r13mech3([Q(3,2),Q(1),Q(2),Q(5,4)].map(d=>({d})),F_r13mech3_wall,W_r13mech3_wall,'square metres',q),
  p=>'that is a room’s heat loss each winter day, and a thick dark wall behind glass facing the sun gives about '+qf(p.d)+' kWh a square metre on a sunny day: find the sun wall that meets the loss, in square metres',
  F_r13mech3_wall,W_r13mech3_wall);
//@src
S('13·mech3.s_house','13·mech3','cubic metres','the air in a house',()=>{ const n=pk([150,200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+'’s house at '+AT()+' holds '+n+' cubic metres of air.'}; });
S('13·mech3.s_loss','13·mech3','kilowatt-hours a day','a room’s winter loss',()=>{ const n=pk([6,9,12,15,18,24]), w=pk(WHO); return {v:Q(n),story:w+' works out that a room at '+AT()+' loses '+n+' kilowatt-hours of heat on a winter day.'}; });
