/* 13·auto3 How Does a Heavy Truck Stop on a Long Hill? (road vehicles, rung 13). Techniques: air-brake, spring-brake, compression-brake,
   retarder, settle, drum-growth. Numbers only from the page: 550 kPa on a chamber of 0.0194 m² (194 cm²), adjuster arm 0.15 m; six
   cylinders, each squeezing once in two turns, 3 kJ a squeeze, 300 kW at 2000 turns a minute; retarder 400 kW at 25 m/s, power as the
   cube of the speed; 52 kW into ten drums, 25 W a degree; drum radius 0.21 m, iron 0.000011 a degree, cam and lever tenfold.
   Other areas, arms, cylinders, drums and radii are cases.
   No link: the spring-brake technique says which brakes come on when the air is lost; its pressures (400, 140 to 310 kPa) are warning
   and release points, not amounts that are worked on. */
//@st
const SI_r13auto3=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13auto3=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r13auto3(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r13auto3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13auto3(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const pick_r13auto3=(cases,F,W,si,q)=>{ const cs=cases.filter(p=>OK_r13auto3(F(p,q.v),si)&&W(p,q.v).length>=2); return cs.length?pk(cs):null; };
const N_r13auto3=[0,-6], KW_r13auto3=[3,-9,9], MM_r13auto3=[-3,-9,3];
/* air-brake: the air let into a chamber to the push on its rod, pressure × the sheet's area */
const F_r13auto3_push=(p,x)=>qm(x,Q(p.a,10)),
  W_r13auto3_push=(p,x)=>V_r13auto3(F_r13auto3_push(p,x),[[qm(x,Q(p.a,10000)),'the kilopascals are taken as pascals'],[qm(x,Q(p.a)),'a square centimetre is taken as a thousandth of a square metre'],[qm(x,Q(p.a,20)),'the push is shared between the two shoes, though it all goes into the lever'],[qm(x,Q(p.a,100)),'the area is taken in hundredths of a square metre']],N_r13auto3);
T('13·auto3.push','13·auto3','kilopascals','newtons','the air-brake technique',
  q=>pick_r13auto3([194,160,200,240,120].map(a=>({a})),F_r13auto3_push,W_r13auto3_push,N_r13auto3,q),
  p=>'that is the air pressure the pedal’s valve lets into a truck’s brake chamber, whose rubber sheet has an area of '+p.a+' cm², a square centimetre being a ten-thousandth of a square metre; the sheet’s push on the rod is the pressure times its area: find the push, in newtons',
  F_r13auto3_push,W_r13auto3_push);
/* air-brake: the rod's push to the turning effect on the cam, push × the slack adjuster's arm */
const F_r13auto3_cam=(p,x)=>qm(x,p.r),
  W_r13auto3_cam=(p,x)=>V_r13auto3(F_r13auto3_cam(p,x),[[qd(x,p.r),'the push is divided by the arm'],[qm(x,qm(p.r,Q(100))),'the arm is used in centimetres'],[qm(x,qd(p.r,Q(2))),'the arm is halved, as if the push acted at its middle'],[x,'the arm is left out']]);
T('13·auto3.cam','13·auto3','newtons','newton metres of turning push','the air-brake technique',
  q=>pick_r13auto3([Q(3,20),Q(1,8),Q(7,50),Q(4,25)].map(r=>({r})),F_r13auto3_cam,W_r13auto3_cam,null,q),
  p=>'that is the push of a brake chamber’s rod on a slack adjuster, a lever '+qf(p.r)+' m long on the shaft of an S-shaped cam that spreads the shoes; the turning effect on the cam is the push times the arm: find it, in newton metres',
  F_r13auto3_cam,W_r13auto3_cam);
/* compression-brake: engine speed to the power taken, squeezes a second × work thrown away each squeeze */
const F_r13auto3_jake=(p,x)=>qm(x,qm(Q(p.c,120),p.e)),
  W_r13auto3_jake=(p,x)=>V_r13auto3(F_r13auto3_jake(p,x),[[qm(x,qm(Q(p.c,60),p.e)),'each cylinder is taken to squeeze every turn'],[qm(x,qm(Q(p.c,2),p.e)),'the turns a minute are not changed to turns a second'],[qm(x,qm(Q(1,120),p.e)),'only one cylinder is counted'],[qm(x,Q(p.c,120)),'the squeezes a second are given, not the power']],KW_r13auto3);
T('13·auto3.jake','13·auto3','turns a minute','kilowatts','the compression-brake technique',
  q=>pick_r13auto3([6,4,8].flatMap(c=>[Q(3),Q(2),Q(5,2),Q(4)].map(e=>({c,e}))),F_r13auto3_jake,W_r13auto3_jake,KW_r13auto3,q),
  p=>'that is the speed of a '+p.c+'-cylinder diesel with its compression brake on; each cylinder squeezes once in two turns, and each squeeze thrown into the exhaust takes '+qf(p.e)+' kJ: find the power the brake takes, in kilowatts',
  F_r13auto3_jake,W_r13auto3_jake);
/* retarder: a truck's speed to the power an oil retarder takes, 400 kW at 25 m/s, as the cube of the speed (not walked back) */
const F_r13auto3_ret=(p,x)=>qm(Q(400),qm(qm(qd(x,Q(25)),qd(x,Q(25))),qd(x,Q(25)))),
  W_r13auto3_ret=(p,x)=>V_r13auto3(F_r13auto3_ret(p,x),[[qm(Q(400),qm(qd(x,Q(25)),qd(x,Q(25)))),'the power is taken to go as the square, as the drag does'],[qm(Q(400),qd(x,Q(25))),'the power is taken in straight proportion to the speed'],[qm(Q(400),qm(Q(3),qd(x,Q(25)))),'the speed ratio is multiplied by 3 instead of cubed'],[qd(Q(400),qm(qm(qd(x,Q(25)),qd(x,Q(25))),qd(x,Q(25)))),'the ratio is turned over']],KW_r13auto3);
T('13·auto3.ret','13·auto3','metres a second','kilowatts','the retarder technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=35&&!qe(q.v,Q(25))?pick_r13auto3([{}],F_r13auto3_ret,W_r13auto3_ret,KW_r13auto3,q):null,
  p=>'that is a loaded truck’s speed with its oil retarder on; the retarder takes 400 kW at 25 m/s, and its oil is churned like a fan’s air, so the power it takes goes as the cube of the speed: find the power it takes, in kilowatts',
  F_r13auto3_ret,W_r13auto3_ret);
/* settle: the power left for the wheel brakes to each drum's settled rise, share ÷ cooling rate */
const F_r13auto3_set=(p,x)=>qm(x,Q(1000,p.n*p.k)),
  W_r13auto3_set=(p,x)=>V_r13auto3(F_r13auto3_set(p,x),[[qm(x,Q(1000,p.k)),'the power is not shared among the drums'],[qm(x,Q(1,p.n*p.k)),'the kilowatts are not changed to watts'],[qm(x,Q(1000*p.k,p.n)),'the cooling rate multiplies instead of divides'],[qm(x,Q(1000,p.n)),'the cooling rate is left out']]);
T('13·auto3.settle','13·auto3','kilowatts','degrees','the settle technique',
  q=>pick_r13auto3([10,8,6,12].flatMap(n=>[25,20,40].map(k=>({n,k}))).filter(p=>{ const v=qf(F_r13auto3_set(p,q.v)); return v>=5&&v<=600; }),F_r13auto3_set,W_r13auto3_set,null,q),
  p=>'that is the power left for a truck’s wheel brakes on a long steady descent, shared among '+p.n+' drums; each drum’s cooling rate is '+p.k+' watts for each degree it is hotter than the air, and it settles where its share equals its cooling rate times its rise: find the settled rise over the air, in degrees',
  F_r13auto3_set,W_r13auto3_set);
/* drum-growth: a drum's rise to the extra travel at its shoes, radius × 0.000011 × rise, in millimetres */
const F_r13auto3_grow=(p,x)=>qm(x,qm(p.r,Q(11,1000))),
  W_r13auto3_grow=(p,x)=>V_r13auto3(F_r13auto3_grow(p,x),[[qm(x,qm(p.r,Q(22,1000))),'the growth is taken across the whole drum, not its radius'],[qm(x,qm(p.r,Q(110,1000))),'the cam and lever’s tenfold is put in at the shoes'],[qm(x,qm(p.r,Q(11,2000))),'half the rise is used, as if the drum were at its mean'],[qm(x,Q(11,1000)),'the radius is left out']],MM_r13auto3);
T('13·auto3.grow','13·auto3','degrees','millimetres','the drum-growth technique',
  q=>pick_r13auto3([Q(21,100),Q(1,5),Q(9,50),Q(1,4)].map(r=>({r})).filter(()=>qf(q.v)>=10&&qf(q.v)<=600),F_r13auto3_grow,W_r13auto3_grow,MM_r13auto3,q),
  p=>'that is how far a brake drum has risen above the temperature it was set at; its inside radius is '+qf(p.r)+' m, and iron grows by 0.000011 of its size for each degree, so the shoes must travel out by the radius times 0.000011 times the rise: find that extra travel, in millimetres',
  F_r13auto3_grow,W_r13auto3_grow);
/* drum-growth: extra travel at the shoes to extra travel at the rod, the cam and lever's multiple */
const F_r13auto3_rod=(p,x)=>qm(x,Q(p.k)),
  W_r13auto3_rod=(p,x)=>V_r13auto3(F_r13auto3_rod(p,x),[[qd(x,Q(p.k)),'the multiple is used the wrong way, so the rod moves less than the shoes'],[qm(x,Q(p.k*p.k)),'the multiple is squared'],[qa(x,Q(p.k)),'the multiple is added in millimetres'],[qm(x,Q(2*p.k)),'both shoes are counted at the rod']],MM_r13auto3);
T('13·auto3.rod','13·auto3','millimetres','millimetres','the drum-growth technique',
  q=>qf(q.v)<=5?pick_r13auto3([10,8,12].map(k=>({k})),F_r13auto3_rod,W_r13auto3_rod,MM_r13auto3,q):null,
  p=>'that is the extra travel a hot drum’s shoes need; the cam and lever multiply the rod’s push '+p.k+'-fold, and so divide its travel '+p.k+'-fold, so every millimetre at the shoes costs '+p.k+' at the rod: find the extra travel at the rod, in millimetres',
  F_r13auto3_rod,W_r13auto3_rod);
//@src
S('13·auto3.s_air','13·auto3','kilopascals','air in a brake chamber',()=>{ const n=pk([400,500,550,600,700]), w=pk(WHO); return {v:Q(n),story:w+' brakes a loaded truck near '+AT()+' and the gauge shows '+n+' kilopascals of air in the brake chambers.'}; });
S('13·auto3.s_rpm','13·auto3','turns a minute','an engine on a descent',()=>{ const n=pk([1200,1500,1800,2000,2400]), w=pk(WHO); return {v:Q(n),story:w+' takes a laden truck down a long grade near '+AT()+' with the engine at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('13·auto3.s_left','13·auto3','kilowatts','power left for the wheel brakes',()=>{ const n=pk([40,48,52,60,80]), w=pk(WHO); return {v:Q(n),story:w+' works out a descent near '+AT()+': after the engine brake, '+n+' kilowatts are left for the wheel brakes.'}; });
