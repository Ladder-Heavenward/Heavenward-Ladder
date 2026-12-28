/* 12·aero4 How Does a Plane Know Its Speed and Height? (aircraft, rung 12). Techniques: two-pressures, blocked-pipe, correction,
   true-speed, altimeter-setting. Numbers only from the page: sea-level density 1.225 kg a cubic metre, 980 Pa at 40 m/s; the maker's
   table 50→56, 60→62, 70→71, 80→80, 90→89, 100→99 knots; the true speed is the corrected speed times the root of 1.225 over the density,
   pilots' rule 2 percent a 1000 ft; about 30 ft a hectopascal, 1020 to 1005 hPa; 4 parts in a hundred of the height above the field for
   each 10 °C colder than standard. The page's 0.963 kg a cubic metre gives no exact root, so the exact true-speed case uses a density of
   0.9 kg a cubic metre (a case: 1.225 over 0.9 is 49/36, root 7/6).
   No link: the blocked-pipe technique reads which dial errs which way, not an amount. Speed from a pressure difference needs a root,
   so the two-pressures link goes from the speed to the difference. */
//@st
SING['knots']='knot';
const SI_r12aero4=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r12aero4=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r12aero4(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r12aero4=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12aero4(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-pressures: a speed through sea-level air to the pressure difference the capsule feels, half the density times the speed squared */
const RHO_r12aero4=Q(49,40), F_r12aero4_ram=(p,x)=>qd(qm(qm(RHO_r12aero4,qm(x,x)),Q(1,2)),Q(1000)),
  W_r12aero4_ram=(p,x)=>V_r12aero4(F_r12aero4_ram(p,x),[[qd(qm(RHO_r12aero4,qm(x,x)),Q(1000)),'the half is left out'],[qd(qm(qm(RHO_r12aero4,x),Q(1,2)),Q(1000)),'the speed is not squared'],[qd(qm(qd(qm(x,x),RHO_r12aero4),Q(1,2)),Q(1000)),'the speed squared is divided by the density, not multiplied'],[qm(qm(RHO_r12aero4,qm(x,x)),Q(1,2)),'the pascals are read as kilopascals']],[3,-3]);
T('12·aero4.ram','12·aero4','metres a second','kilopascals','the two-pressures technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p>100*q.v.q) return null; return OK_r12aero4(F_r12aero4_ram({},q.v),[3,-3])&&W_r12aero4_ram({},q.v).length>=2?{}:null; },
  ()=>'that is a plane’s speed through sea-level air, of 1.225 kg a cubic metre; a tube facing the air holds the still pressure plus half the density times the speed squared, and a flush hole holds the still pressure alone: find the difference between them in kilopascals',
  F_r12aero4_ram,W_r12aero4_ram);
/* correction: a dial speed to the corrected speed, read on the straight line between two rows of the maker's table */
const TAB_r12aero4=[[50,56],[60,62],[70,71],[80,80],[90,89],[100,99]];
T('12·aero4.cas','12·aero4','knots','knots','the correction technique',
  (q,c)=>{ const x=qf(q.v); if(!(x>=50&&x<100)||q.v.q>4) return null; const i=Math.min(4,Math.floor((x-50)/10)), [a,A]=TAB_r12aero4[i], [b,B]=TAB_r12aero4[i+1]; return {a,A,b,B}; },
  p=>'that is the speed shown on a plane’s airspeed dial with the flaps up; the maker’s table gives a corrected speed of '+p.A+' knots at a dial speed of '+p.a+' and '+p.B+' knots at '+p.b+', and a reading between two rows is read on the straight line between them: find the corrected speed in knots',
  (p,x)=>qa(Q(p.A),qm(qd(qa(x,Q(-p.a)),Q(p.b-p.a)),Q(p.B-p.A))),
  (p,x)=>V_r12aero4(qa(Q(p.A),qm(qd(qa(x,Q(-p.a)),Q(p.b-p.a)),Q(p.B-p.A))),[[x,'the dial speed is used as it stands'],[qa(Q(p.A),qa(x,Q(-p.a))),'the step along the dial column is added as it is, not scaled to the corrected column'],[Q(p.A),'the lower row is read without going between the rows'],[qa(x,Q(p.A-p.a)),'the lower row’s error is used for the whole gap'],[qa(x,Q(p.B-p.b)),'the upper row’s error is used for the whole gap']]));
/* true-speed: a corrected speed to the true speed, times the root of the sea-level density over the density where the plane flies */
T('12·aero4.tas','12·aero4','knots','knots','the true-speed technique',
  q=>{ if(!(q.v.p>0)||q.v.p>400*q.v.q) return null; const cs=[{h:0},{h:0},{h:2},{h:4},{h:5},{h:6},{h:8},{h:10}].filter(p=>OK_r12aero4(qm(q.v,p.h?qa(Q(1),Q(p.h,50)):Q(7,6)))); return cs.length?pk(cs):null; },
  p=>p.h?'that is a plane’s corrected speed at a density height of '+p.h+',000 ft; pilots’ rough rule makes the true speed 2 percent more for each 1000 ft: find the true speed in knots'
    :'that is a plane’s corrected speed where the air’s density is 0.9 kg a cubic metre, and 1.225 over 0.9 is 49/36; the true speed is the corrected speed times the square root of the sea-level density over the density there: find the true speed in knots',
  (p,x)=>qm(x,p.h?qa(Q(1),Q(p.h,50)):Q(7,6)),
  (p,x)=>V_r12aero4(qm(x,p.h?qa(Q(1),Q(p.h,50)):Q(7,6)),p.h?[[qm(x,qa(Q(1),Q(p.h,100))),'1 percent a 1000 ft is used, not 2'],[qm(x,qa(Q(1),Q(-p.h,50))),'the 2 percent a 1000 ft is taken off, not added'],[x,'the corrected speed is taken as the true speed'],[qm(x,qa(Q(1),Q(p.h,5))),'2 percent is read as 20']]
    :[[qm(x,Q(49,36)),'the square root of the density ratio is not taken'],[qm(x,Q(6,7)),'the ratio is turned over'],[x,'the corrected speed is taken as the true speed']]));
/* altimeter-setting: a fall of sea pressure along a route, flown without resetting, to the feet the dial reads too high */
T('12·aero4.qnh','12·aero4','hectopascals','feet','the altimeter-setting technique',
  q=>q.v.p>0&&q.v.q<=2&&qf(q.v)<=60?{}:null,
  ()=>'that is how far the day’s sea pressure falls along a route flown at a steady dial height without resetting the altimeter; the dial treats the pressure in its window as zero height, and near the ground each hectopascal is about 30 ft: find how many feet too high the dial reads',
  (p,x)=>qm(x,Q(30)),
  (p,x)=>V_r12aero4(qm(x,Q(30)),[[qd(x,Q(30)),'the fall is divided by 30, not multiplied'],[x,'each hectopascal is read as a foot'],[qm(x,Q(3)),'the rule is read as 3 ft a hectopascal'],[qm(x,Q(300)),'the rule is read as 300 ft a hectopascal']]));
SING['feet']='foot';
/* altimeter-setting: a height above the field on a cold day to how much lower the plane is than its dial says */
T('12·aero4.cold','12·aero4','feet','feet','the altimeter-setting technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<200||qf(q.v)>10000) return null; const c=pk([10,20,30].filter(c=>OK_r12aero4(qd(qm(q.v,Q(4*c)),Q(1000))))); return c?{c}:null; },
  p=>'that is a plane’s height above its field on the altimeter, set to the field’s pressure, on a day '+p.c+' °C colder than the standard air; pilots take off about 4 parts in a hundred of the height above the field for each 10 °C colder: find how many feet lower the plane is than its dial says',
  (p,x)=>qd(qm(x,Q(4*p.c)),Q(1000)),
  (p,x)=>V_r12aero4(qd(qm(x,Q(4*p.c)),Q(1000)),[[qd(qm(x,Q(4*p.c)),Q(100)),'4 parts in a hundred are taken for each degree, not each 10 degrees'],[qd(qm(x,Q(4)),Q(100)),'one step of 4 parts in a hundred is taken, whatever the cold'],[qsub_r12aero4(x,qd(qm(x,Q(4*p.c)),Q(1000))),'the true height is given, not how much lower it is']]));
function qsub_r12aero4(a,b){ return qa(a,qn(b)); }
//@src
S('12·aero4.s_cas','12·aero4','knots','a corrected speed',()=>{ const n=pk([60,72,84,90,96,108,120]), w=pk(WHO); return {v:Q(n),story:w+' works out a light plane’s corrected speed over '+AT()+' from the maker’s table: '+n+' knots.'}; });
S('12·aero4.s_dial','12·aero4','knots','a speed on the airspeed dial',()=>{ const n=pk([55,58,64,65,75,77,85,95]), w=pk(WHO); return {v:Q(n),story:w+' cruises a light plane over '+AT()+' with the airspeed dial at '+n+' knots.'}; });
S('12·aero4.s_route','12·aero4','hectopascals','a fall of sea pressure',()=>{ const a=pk([1020,1018,1015,1012]), d=pk([5,8,10,12,15,20]), w=pk(WHO); return {v:Q(d),story:w+' flies from '+AT()+', where the day’s sea pressure is '+a.toLocaleString('en-US')+' hPa, toward a low where it is '+(a-d).toLocaleString('en-US')+' hPa: a fall of '+d+' hectopascals.'}; });
S('12·aero4.s_height','12·aero4','feet','a height above the field',()=>{ const n=pk([1000,1500,2000,2500,3000,4000,5000]), w=pk(WHO); return {v:Q(n),story:w+' circles '+AT()+' with the altimeter, set to the field’s pressure, reading '+n.toLocaleString('en-US')+' feet.'}; });
