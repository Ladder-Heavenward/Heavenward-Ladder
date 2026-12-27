/* 13·meas3 How Is Pressure Checked Against a Weight? (measuring instruments). Techniques: local-weight, working-area, column-reading,
   capsule, calibrator, pressure-height. Numbers from the page: g of 9.780 (equator), 9.832 (poles), 9.812 (one laboratory); a piston of
   about 1 cm²; a standard of 1.00000 cm² floating with 20 kg; a pen that moves 1.5 mm a hectopascal, falling 9 mm in 3 hours; a sender
   reading 0 to 1000 kPa as 4 to 20 mA; a water line 0.5 m between sender and calibrator, 1000 × 9.8 × 0.5 Pa; about 25 m for 3 hPa near
   sea level and 11.2 m a hectopascal near 3000 m; the standard table of pressure against height. Other spans, areas, loads, pens and
   line heights are stated cases. Column-reading is left without a link: its corrections (0.000163 a degree, 1.33322 hPa a mm) give no
   exact small answers; the air's lift (0.99985) is left aside in the local-weight link, as the page shows it costs parts in ten thousand. */
//@nl
/* working-area: an error in a width, in parts in a million, doubles in the area */
nl('13·meas3.area',{cite:'the working-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a piston’s width is known to '+nm+' parts in a million; give the parts in a million to which its area is known',
  f:x=>qpos(x)&&!qe(x,Q(2))&&x.p<=200?qm(x,Q(2)):null,
  w:x=>[['the width’s error is carried straight into the area',x],['the error is squared',qm(x,x)],['the error is halved, as if taking a root',qd(x,Q(2))]],
  ln:(x,p,r)=>'the area goes as the width squared, so its relative error doubles: 2 × '+qs(x)+' = '+r});
/* capsule: a fall in hectopascals over some hours to the fall an hour, the chord slope */
nl('13·meas3.trend',{cite:'the capsule technique',mk:()=>({h:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a barometer’s trace falls '+nm+' hectopascals over '+p.h+' hours; give the fall an hour',
  f:(x,p)=>qpos(x)&&x.p<=30*x.q?qd(x,Q(p.h)):null,
  w:(x,p)=>[['the fall is multiplied by the hours',qm(x,Q(p.h))],['the hours are divided by the fall',qd(Q(p.h),x)],['the whole fall is taken as the fall an hour',x]],
  ln:(x,p,r)=>'the slope of the trace: '+qs(x)+' ÷ '+p.h+' = '+r});
sd('13·meas3.ppm','13·meas3','parts in a million in a width',()=>pick([5,9,10,20,25]));
sd('13·meas3.falls','13·meas3','falls on a barometer trace, in hectopascals',()=>pick([3,6,9,12]));
//@st
/* local-weight: the mass on a piston gauge to the pressure it makes, m g over the area (the air's lift aside) */
T('13·meas3.piston','13·meas3','kilograms','kilopascals','the local-weight technique',
  q=>{ const g=pk([[Q(9812,1000),'9.812, measured for the room'],[Q(978,100),'9.780, as at the equator'],[Q(9832,1000),'9.832, as at the poles']]), A=pk([Q(1),Q(1,2)]); if(qf(q.v)>50) return null; const v=qd(qm(qm(q.v,g[0]),Q(10)),A); return nice(v)?{g:g[0],t:g[1],A}:null; },
  p=>'that is the mass stacked on a piston gauge whose working area is '+qs(p.A)+' square centimetre'+(qe(p.A,Q(1))?'':'s')+', where g is '+p.t+'; the pressure is the weight over the area, and a square centimetre is a ten-thousandth of a square metre: find the pressure in kilopascals, leaving aside the air’s lift',
  (p,x)=>qd(qm(qm(x,p.g),Q(10)),p.A),
  (p,x)=>[[qd(qm(x,Q(100)),p.A),'g is taken as 10, not the value for the place'],[qd(qm(x,Q(981,10)),p.A),'the usual 9.81 is used, not the g for the place'],[qd(qm(x,Q(10)),p.A),'the mass is taken for the weight: g left out']]);
/* working-area: the load on a new piston, balanced against a standard, to its working area; areas stand as loads */
T('13·meas3.balance','13·meas3','kilograms','square centimetres','the working-area technique',
  q=>{ const c=pk([[Q(1),20],[Q(1),10],[Q(2),20]].filter(([A,m])=>qf(q.v)!==m&&qf(q.v)<=40&&nice(qd(qm(A,q.v),Q(m))))); return c?{A:c[0],m:c[1]}:null; },
  p=>'that is the load that floats a new piston on the same oil line as a standard piston of '+qs(p.A)+' square centimetre'+(qe(p.A,Q(1))?'':'s')+', which floats with '+p.m+' kilograms; one pressure holds both up, so their areas stand as their loads: find the new piston’s working area in square centimetres',
  (p,x)=>qd(qm(p.A,x),Q(p.m)),
  (p,x)=>[[qd(qm(p.A,Q(p.m)),x),'the ratio of the loads is turned over'],[p.A,'the standard’s area is taken for the new one'],[qm(p.A,qm(qd(x,Q(p.m)),qd(x,Q(p.m)))),'the loads’ ratio is taken as the widths’ ratio and squared']]);
/* calibrator: a pressure to a sender's output, 4 mA plus 16 mA over the span; not walked back */
T('13·meas3.sender','13·meas3','kilopascals','milliamps','the calibrator technique',
  (q,c)=>{ const S=pk([1000,500,2000].filter(S=>qf(q.v)<S&&nice(qm(q.v,Q(16,S))))); return S?{S}:null; },
  p=>'that is the pressure on a sender that reads 0 to '+p.S.toLocaleString('en-US')+' kilopascals as 4 to 20 milliamps, in a straight line: find the current it should give, in milliamps',
  (p,x)=>qa(Q(4),qm(x,Q(16,p.S))),
  (p,x)=>[[qm(x,Q(16,p.S)),'the live zero of 4 milliamps is left out'],[qm(x,Q(20,p.S)),'the full 20 milliamps is taken as the span, from nothing'],[qa(Q(4),qm(x,Q(20,p.S))),'the span is taken as 20 milliamps on top of the 4']],{par:1});
/* calibrator: the calibrator's reading to the pressure a sender below it sees, plus the water line's own push; not walked back */
T('13·meas3.line','13·meas3','kilopascals','kilopascals','the calibrator technique',
  (q,c)=>{ const h=pk([Q(1,2),Q(1),Q(2)]); return qf(q.v)<=5000?{h}:null; },
  p=>'that is the pressure a calibrator reads; the sender it checks sits '+qs(p.h)+' m below it, joined by a water-filled line whose water adds 1000 × 9.8 pascals for each metre of height, 9.8 kilopascals a metre: find the pressure the sender sees, in kilopascals',
  (p,x)=>qa(x,qm(p.h,Q(98,10))),
  (p,x)=>[[qa(x,qn(qm(p.h,Q(98,10)))),'the water’s push is taken off instead of added'],[x,'the water in the line is left out'],[qa(x,qm(p.h,Q(9800))),'the water’s push is left in pascals and added to kilopascals'],[qa(x,p.h),'the height in metres is added as kilopascals']].filter(a=>a[0].p>0).slice(0,3),{par:1});
/* capsule: the fall of a recorder's pen to the fall in hectopascals */
SING['hectopascals']='hectopascal';
T('13·meas3.trace','13·meas3','millimetres','hectopascals','the capsule technique',
  q=>{ const k=pk([Q(3,2),Q(2)].filter(k=>nice(qd(q.v,k)))); return k&&qf(q.v)<=60?{k}:null; },
  p=>'that is how far the pen of a recording barometer falls on its drum, and the pen moves '+qs(p.k)+' millimetre'+(qe(p.k,Q(1))?'':'s')+' for each hectopascal: find the fall in pressure, in hectopascals',
  (p,x)=>qd(x,p.k),
  (p,x)=>[[qm(x,p.k),'the millimetres are multiplied by the pen’s rate'],[x,'the millimetres are read as hectopascals'],[qd(x,qm(p.k,Q(10))),'the pen’s rate is read ten times too big']].filter(a=>!qe(a[0],qd(x,p.k))));
/* pressure-height: a pressure difference to a height difference, by the slope of the pressure table where you are */
T('13·meas3.height','13·meas3','hectopascals','metres','the pressure-height technique',
  q=>{ const c=pk([[Q(25,3),'near sea level, where 3 hectopascals are about 25 metres',Q(56,5)],[Q(56,5),'near 3000 m, where each hectopascal is about 11.2 metres',Q(25,3)]].filter(([k])=>nice(qm(q.v,k)))); return c&&qf(q.v)<=30?{k:c[0],t:c[1],o:c[2]}:null; },
  p=>'that is a difference in air pressure read by an altimeter '+p.t+': find the difference in height, in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,p.o),'the slope from the other height is used'],[qd(x,p.k),'the pressure is divided by the metres a hectopascal'],[qm(x,Q(100)),'each hectopascal’s 100 pascals are read as metres']]);
//@src
S('13·meas3.s_mass','13·meas3','kilograms','masses on a piston gauge',()=>{ const n=pk([5,10,20,25,40]), w=pk(WHO); return {v:Q(n),story:w+' stacks '+n+' kilograms of steel masses on a piston gauge at '+AT()+'.'}; });
S('13·meas3.s_trace','13·meas3','millimetres','a barograph trace',()=>{ const n=pk([3,6,9,12]), w=pk(WHO); return {v:Q(n),story:'The pen of '+w+'’s recording barometer at '+AT()+' falls '+n+' millimetres over a stormy afternoon.'}; });
//@rg
/* the standard table of pressure against height: read the fall between two heights */
K({id:'13·meas3.table',step:'13·meas3',title:'the pressure table',make(){
  const P=[[0,1013.25],[1000,898.8],[2000,795.0],[3000,701.1],[5000,540.5]], f=v=>String(Math.round(v*100)/100), i=ri(0,3), a=P[i], b=P[i+1];
  const fall=k=>P[k][1]-P[k+1][1], right=f(fall(i)), others=[0,1,2,3].filter(k=>k!==i).map(k=>f(fall(k)));
  const o=four(right,[...others,f(b[1])]); if(!o) return null;
  return card(this,{ix:String(i),fig:plot({x:[0,5000],y:[500,1050],sx:1000,sy:100,xl:'height, m',yl:'pressure, hPa',parts:[{t:'line',pts:P},{t:'dots',pts:P}].concat(P.map(([x,y])=>({t:'text',at:[x,y],s:String(y),dx:4,dy:-6})))},'the standard air pressure against height'),
    ask:'The dots are the standard table of air pressure against height. By how many hectopascals does the pressure fall from '+a[0]+' m to '+b[0]+' m?',right,opts:o,
    why:'Pressure-height technique: read both rows and take one from the other: '+f(a[1])+' − '+f(b[1])+' = '+right+' hPa. Each step of 1000 m falls by less than the one below it, since the air is thinner higher up; the step from 3000 to 5000 m is two thousand metres, not one.'}); }});
