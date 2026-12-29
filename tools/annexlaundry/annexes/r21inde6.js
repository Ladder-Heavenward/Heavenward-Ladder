/* 21·inde6 How Are Composite Parts Wound, Pulled and Cured? (industrial engineering, rung 21). Techniques: pulled-die, winding-angle,
   closed-mould, hot-gas, light-cure, glow-heater. Numbers only from the page: a bar 50 × 10 mm, three fifths glass, die 0.9 m and a
   set time of 1.2 minutes give 0.75 m a minute; the band lands at tan α = round speed over along speed; fill time as the square of the
   flow length, edge to middle a quarter; clamp = resin pressure × area, 400 kPa × 1.5 m²; a press pushes p cos θ on a tilted face;
   climb 20 to 180 °C at 2 °C a minute, 80 minutes; dose = E w / v, 1 W/cm², 4 cm, 0.2 J/cm², 20 cm/s; heat 90 kJ/m² over 30 kW/m² is
   3 s, at 4 m/min 0.2 m of heaters. Exact trig only at 3-4-5 and 5-12-13 triangles, said as cases; roving areas are cases.
   No link: the winding angle itself, tan²α = 2, is arctan √2; the round and along pulls pD/2 and pD/4 need a pressure and size the
   page gives only in letters. */
//@nl
const W_r21inde6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const K_r21inde6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* pulled-die: rovings on the creel = fibre share × profile area ÷ one roving's area */
nl('21·inde6.rovings',{cite:'the pulled-die technique',mk:()=>({a:pick([[Q(2),'2'],[Q(3,2),'1.5'],[Q(3),'3'],[Q(5,2),'2.5']]),s:pick([[Q(3,5),'three fifths'],[Q(1,2),'half']])}),
  say:(p,x,nm)=>'a pulled bar has a cross-section of '+nm+' mm², '+p.s[1]+' of it to be glass, and each roving brings '+p.a[1]+' mm² of glass; give the rovings the creel must hold',
  f:(x,p)=>{ const n=qpos(x)?qd(qm(x,p.s[0]),p.a[0]):null; return n&&n.q===1?K_r21inde6(n):null; },
  w:(x,p)=>W_r21inde6(qd(qm(x,p.s[0]),p.a[0]),[['the fibre share is left out',qd(x,p.a[0])],['the resin’s share is used',qd(qm(x,qsub(Q(1),p.s[0])),p.a[0])],['the roving’s area multiplies instead of divides',qm(qm(x,p.s[0]),p.a[0])]]),
  ln:(x,p,r)=>qs(p.s[0])+' × '+qs(x)+' ÷ '+p.a[1]+' = '+r});
/* hot-gas: the minutes of a cure cycle's climb from room warmth 20 °C at r °C a minute */
nl('21·inde6.climb',{cite:'the hot-gas technique',mk:()=>({r:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a cure cycle climbs from room warmth, 20 °C, to a hold at '+nm+' °C, at '+p.r+' °C a minute so thick parts keep up with thin; give the minutes of the climb',
  f:(x,p)=>{ const n=wh(x); return n&&n>20&&n<=400?K_r21inde6(Q(n-20,p.r)):null; },
  w:(x,p)=>W_r21inde6(Q(x.p-20,p.r),[['the climb is counted from 0 °C, not room warmth',Q(x.p,p.r)],['the rise is multiplied by the rate',Q((x.p-20)*p.r)],['the rate is divided by the rise',Q(p.r,x.p-20)]]),
  ln:(x,p,r)=>'('+qs(x)+' − 20) ÷ '+p.r+' = '+r});
sd('21·inde6.sizes','21·inde6','profile areas and warmths',()=>pick([120,160,180,200,300,500,100,140]));
//@st
const D4_r21inde6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21inde6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D4_r21inde6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pulled-die: the die's length to the fastest line speed, length over set time */
T('21·inde6.speed','21·inde6','metres','metres a minute','the pulled-die technique',
  q=>{ const c=pk([[Q(6,5),'1.2'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3,4),'0.75'],[Q(3),'3']].filter(([t])=>qf(q.v)>=0.2&&qf(q.v)<=5&&D4_r21inde6(qd(q.v,t)))); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the length of a heated die that fibres and resin are pulled through, and the resin needs '+p.s+' minutes at the die’s warmth to set right through: find the fastest line speed, in metres a minute',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r21inde6(qd(x,p.t),[[qm(x,p.t),'the length is multiplied by the set time'],[qd(p.t,x),'the set time is divided by the length'],[qd(qm(x,Q(60)),p.t),'the set time is taken in seconds']]));
/* winding-angle: the mandrel's surface speed to the carriage speed that lays the band at α, round speed over tan α */
T('21·inde6.carriage','21·inde6','metres a minute','metres a minute','the winding-angle technique',
  q=>{ const c=pk([[Q(4,3),Q(3,5),'4/3','3/5'],[Q(3,4),Q(4,5),'3/4','4/5'],[Q(12,5),Q(5,13),'12/5','5/13']].filter(([t])=>qf(q.v)<=200&&D4_r21inde6(qd(q.v,t)))); return c?{t:c[0],c:c[1],ts:c[2],cs:c[3]}:null; },
  p=>'that is the speed at which a mandrel’s surface moves round as it turns, and the band of fibres is to land at an angle α to the axis with tan α = '+p.ts+' (cos α = '+p.cs+'); tan α is the round speed over the carriage’s speed along: find the carriage’s speed in metres a minute',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r21inde6(qd(x,p.t),[[qm(x,p.t),'the round speed is multiplied by tan α'],[qm(x,p.c),'the cosine is used for the tangent'],[x,'the two speeds are taken as equal, which lays the band at 45°']]));
/* closed-mould: a fill time to the fill time with the flow length cut k times, over k² */
T('21·inde6.fill','21·inde6','seconds','seconds','the closed-mould technique',
  q=>{ const k=pk([2,3].filter(k=>qf(q.v)<=3600&&D4_r21inde6(qd(q.v,Q(k*k))))); return k?{k}:null; },
  p=>'that is the time resin takes to fill a closed mould fed at one edge and vented at the other; the gates are moved so the flow length is '+(p.k===2?'half':'a third of')+' what it was, and the fill time goes as the square of the flow length: find the new fill time in seconds',
  (p,x)=>qd(x,Q(p.k*p.k)),
  (p,x)=>V_r21inde6(qd(x,Q(p.k*p.k)),[[qd(x,Q(p.k)),'the fill time is taken to go as the flow length'],[qm(x,Q(p.k*p.k)),'the square is applied the wrong way'],[qd(x,Q(2*p.k)),'the length is doubled, not squared']]));
/* closed-mould: the resin's pressure to the clamping force, pressure times the part's area */
T('21·inde6.clamp','21·inde6','kilopascals','kilonewtons','the closed-mould technique',
  q=>{ const c=pk([[Q(3,2),'1.5'],[Q(1),'1'],[Q(2),'2'],[Q(1,2),'0.5'],[Q(4),'4']].filter(([a])=>qf(q.v)<=2000&&D4_r21inde6(qm(q.v,a)))); return c?{a:c[0],s:c[1]}:null; },
  p=>'that is the resin’s pressure at the end of the fill in a closed mould, and the part covers '+p.s+' m² seen from the press, which must clamp with at least the pressure times that area: find the force in kilonewtons',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r21inde6(qm(x,p.a),[[qd(x,p.a),'the pressure is divided by the area'],[qm(x,qm(p.a,Q(1000))),'the kilopascals are turned into pascals but the answer is still called kilonewtons'],[qd(qm(x,p.a),Q(1000)),'kilonewtons are turned into thousands of kilonewtons']]));
/* hot-gas: a press's pressure to what presses across a tilted face, p cos θ */
T('21·inde6.tilt','21·inde6','kilopascals','kilopascals','the hot-gas technique',
  q=>{ const c=pk([[Q(4,5),Q(3,5),'4/5','3/5'],[Q(3,5),Q(4,5),'3/5','4/5'],[Q(12,13),Q(5,13),'12/13','5/13']].filter(([c])=>qf(q.v)<=5000&&D4_r21inde6(qm(q.v,c)))); return c?{c:c[0],s:c[1],cs:c[2],ss:c[3]}:null; },
  p=>'that is the pressure a press puts straight down on a laminate, and one face of the skin is tilted at θ with cos θ = '+p.cs+' and sin θ = '+p.ss+'; only the share cos θ of the push presses across that face: find that pressure in kilopascals',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r21inde6(qm(x,p.c),[[qm(x,p.s),'the sine is used for the cosine'],[x,'the press is taken to push square to every face, as gas does'],[qd(x,p.c),'the pressure is divided by cos θ']]));
/* light-cure: the lit strip to the fastest belt, lamps × power × strip ÷ dose */
T('21·inde6.uv','21·inde6','centimetres','centimetres a second','the light-cure technique',
  q=>{ const c=pk([[Q(1,5),'0.2',1],[Q(1,4),'0.25',1],[Q(2,5),'0.4',2],[Q(1,2),'0.5',2],[Q(1,5),'0.2',2]].filter(([d,,n])=>qf(q.v)<=50&&D4_r21inde6(qd(qm(q.v,Q(n)),d)))); return c?{d:c[0],s:c[1],n:c[2]}:null; },
  p=>'that is the width of the strip along a belt that each ultraviolet lamp lights at 1 watt on each square centimetre; there '+(p.n===1?'is 1 lamp':'are '+p.n+' lamps')+', and the varnish needs a dose of '+p.s+' joules on each square centimetre: find the fastest belt speed in centimetres a second',
  (p,x)=>qd(qm(x,Q(p.n)),p.d),
  (p,x)=>V_r21inde6(qd(qm(x,Q(p.n)),p.d),[[qm(qm(x,Q(p.n)),p.d),'the dose multiplies instead of divides'],[p.n===1?qd(Q(1),qm(x,p.d)):qd(x,p.d),p.n===1?'the strip is divided into the power, not multiplied':'only one lamp is counted'],[qd(x,qm(Q(p.n),p.d)),'the lamps divide instead of multiply']]));
/* glow-heater: the belt speed to the length of heaters, speed × heat needed ÷ power taken in */
T('21·inde6.bank','21·inde6','metres a minute','metres','the glow-heater technique',
  q=>{ const c=pk([[90,30],[120,30],[60,20],[90,45],[120,20]].filter(([h,w])=>qf(q.v)<=30&&D4_r21inde6(qm(q.v,Q(h,60*w))))); return c?{h:c[0],w:c[1]}:null; },
  p=>'that is the speed of a belt of painted doors passing under glowing heaters; the coat needs '+p.h+' kilojoules on each square metre and takes in '+p.w+' kilowatts on each square metre, so it must stay '+(p.h/p.w)+' seconds under them: find the length of the heater bank in metres',
  (p,x)=>qm(x,Q(p.h,60*p.w)),
  (p,x)=>V_r21inde6(qm(x,Q(p.h,60*p.w)),[[qm(x,Q(p.h,p.w)),'the seconds are not turned into minutes'],[qm(x,Q(p.w,60*p.h)),'the power is divided by the heat'],[qd(Q(p.h,60*p.w),x),'the time is divided by the speed']]));
//@src
S('21·inde6.s_die','21·inde6','metres','a heated die',()=>{ const n=pk([[Q(9,10),'0.9'],[Q(1),'1'],[Q(6,5),'1.2'],[Q(3,2),'1.5']]), w=pk(WHO); return {v:n[0],story:w+' measures the heated die of a pulling line at '+AT()+': it is '+n[1]+' metres long.'}; });
S('21·inde6.s_mould','21·inde6','kilopascals','resin pressure in a mould',()=>{ const n=pk([200,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' reads the resin pressure at the end of a mould fill at '+AT()+': '+n+' kilopascals.'}; });
