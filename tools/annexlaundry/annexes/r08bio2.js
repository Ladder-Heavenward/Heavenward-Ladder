/* 8·bio2 How Hard Does the Blood Push? (biology, rung 8). Techniques: cuff, bedside, trace, column, zone, balance, wall, sap.
   Numbers only from the page: cuff 120 over 75, the average the bottom plus a third of the gap; ankle 102 over arm 120, cut-off 0.9;
   trace peak 80, trough 24; head 27 cm above the heart, a column like 20 mm of mercury, mercury about 13.5 times as heavy as blood,
   skull 10; lung artery 20, vein 10 cm of water at heart height; draws 25 and 3; wall stress push × radius ÷ (2 × thickness);
   10 m of water about one bar, as much again to drag sap through wood; rise about 15 ÷ radius, in mm.
   New unit: millimetres of mercury, the page’s own measure of a push; it leads out to millimetres (the blood column it holds up). */
//@nl
const W3_r08bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bedside: ankle top push over arm top push */
nl('8·bio2.ankle',{cite:'the bedside technique',mk:()=>pick([{a:120,b:75},{a:100,b:60},{a:130,b:80},{a:110,b:70}]),
  say:(p,x,nm)=>'a top push of '+nm+' mm of mercury is read at the ankle and '+p.a+' at the arm, where the bottom push is '+p.b+'; give the ankle ratio',
  f:(x,p)=>x.p>0&&qlt(Q(30),x)&&qlt(x,Q(3*p.a,2))?qd(x,Q(p.a)):null,
  w:(x,p)=>W3_r08bio2(qd(x,Q(p.a)),[['the ratio is turned upside down',qd(Q(p.a),x)],['the arm’s bottom push is used',qd(x,Q(p.b))],['the ankle reading is read as parts in 100',qd(x,Q(100))],['the share lost on the way is given, not the ratio',qsub(Q(1),qd(x,Q(p.a)))],['the arm’s bottom push is set over the ankle reading',qd(Q(p.b),x)]]),
  ln:(x,p,r)=>'ankle ÷ arm = '+qs(x)+' ÷ '+p.a+' = '+r});
/* trace: the swing of one beat over its peak */
nl('8·bio2.swing',{cite:'the trace technique',mk:()=>({t:pick([8,12,16,20,24])}),
  say:(p,x,nm)=>'a flow trace peaks at '+nm+' and falls to '+p.t+' in the trough of one beat; give the swing over the peak',
  f:(x,p)=>qlt(Q(p.t),x)&&qlt(x,Q(200))?qd(qsub(x,Q(p.t)),x):null,
  w:(x,p)=>W3_r08bio2(qd(qsub(x,Q(p.t)),x),[['the trough is set over the peak',qd(Q(p.t),x)],['the swing is left undivided',qsub(x,Q(p.t))],['the swing is set over the trough',qd(qsub(x,Q(p.t)),Q(p.t))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.t+') ÷ '+qs(x)+' = '+r});
/* zone: at h cm above the heart, artery 20 − h, vein 10 − h, air 0; the push that drives the flow */
nl('8·bio2.zone',{cite:'the zone technique',mk:()=>({}),
  say:(p,x,nm)=>'in an upright lung the artery push is 20 and the vein push 10 cm of water at heart height, the air 0, and a vessel sits '+nm+' cm above the heart; give the push that drives its flow, in cm of water',
  f:x=>x.p>0&&qlt(x,Q(20))&&!qe(x,Q(10))?(qlt(x,Q(10))?Q(10):qsub(Q(20),x)):null,
  w:x=>{ const low=qlt(x,Q(10)), r=low?Q(10):qsub(Q(20),x); return W3_r08bio2(r,[[low?'the artery less the air is used, though the vein beats the air too':'the artery less the vein is used, though the air beats the vein',low?qsub(Q(20),x):Q(10)],['the artery push at heart height is used',Q(20)],['the height is not taken off',low?Q(30):Q(20)],['the vein less the air is used',qsub(Q(10),x)],['the height is taken off twice',qsub(Q(20),qm(x,Q(2)))],['the height is added, not taken off',qa(low?Q(10):Q(20),x)]]); },
  ln:(x,p,r)=>qlt(x,Q(10))?'vein '+qs(qsub(Q(10),x))+' beats the air: artery − vein = '+r:'artery '+qs(qsub(Q(20),x))+' ≥ air 0 > vein: artery − air = '+r});
/* balance: the net push out of a fine vessel, the draws scaled by the share the wall turns back */
nl('8·bio2.net',{cite:'the balance technique',mk:()=>({s:pick([Q(1),Q(1),Q(1,2),Q(3,4)])}),
  say:(p,x,nm)=>'the blood in a fine vessel pushes '+nm+', the fluid outside 0, the blood’s proteins draw 25 and those outside 3, and the wall turns back '+(qe(p.s,Q(1))?'every protein':'a share '+qs(p.s)+' of them')+'; give the net push out',
  f:(x,p)=>{ const r=qsub(x,qm(p.s,Q(22))); return x.p>0&&r.p>0?r:null; },
  w:(x,p)=>W3_r08bio2(qsub(x,qm(p.s,Q(22))),[['the draws are added, not taken one from the other',qsub(x,qm(p.s,Q(28)))],['the outside draw is left out',qsub(x,qm(p.s,Q(25)))],['the draw difference is added',qa(x,qm(p.s,Q(22)))],['the share the wall turns back is left out',qsub(x,Q(22))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 0) − '+(qe(p.s,Q(1))?'':qs(p.s)+' · ')+'(25 − 3) = '+r});
/* wall: stress goes as radius over thickness */
nl('8·bio2.wall',{cite:'the wall technique',mk:()=>({k:pick([Q(2,3),Q(1,2),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'a bulge in an artery grows to '+nm+' times its width and its wall thins to '+qs(p.k)+' of its thickness, the push inside the same; give how many times its wall stress grows',
  f:(x,p)=>x.p>0&&qlt(x,Q(6))&&!qe(x,Q(1))?qd(x,p.k):null,
  w:(x,p)=>W3_r08bio2(qd(x,p.k),[['the thickness is multiplied in, not divided',qm(x,p.k)],['the thinning is left out',x],['the widening is left out',qd(Q(1),p.k)]]),
  ln:(x,p,r)=>'stress × '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
sd('8·bio2.pushes','8·bio2','pushes, heights and stretches',()=>pick([pick([75,90,102,120,80,35,40]),pick([2,3,5,12,15,18]),pick([2,3])]));
//@st
const V3_r08bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millimetres of mercury']='millimetre of mercury';
/* cuff: a push in kilopascals read as a height of mercury, a kilopascal about 7.5 mm */
T('8·bio2.mercury','8·bio2','kilopascals','millimetres of mercury','the cuff technique',
  q=>qf(q.v)>0&&qf(q.v)<=1000&&nice(qm(q.v,Q(15,2)))?{}:null,
  ()=>'that is a push, and a push is read as the height of a column of mercury it could hold up, a kilopascal holding up about 7.5 mm: find it in millimetres of mercury',
  (p,x)=>qm(x,Q(15,2)),
  (p,x)=>V3_r08bio2(qm(x,Q(15,2)),[[qd(x,Q(15,2)),'the kilopascals are divided by 7.5'],[x,'a kilopascal is taken as a millimetre of mercury'],[qm(x,Q(10)),'a kilopascal is taken as 10 mm, as for a column of water a tenth as tall']]));
/* cuff: the bottom push to the average push, the bottom plus a third of the gap */
T('8·bio2.avg','8·bio2','millimetres of mercury','millimetres of mercury','the cuff technique',
  (q,c)=>qf(q.v)>=40&&qf(q.v)<=130?pk([{g:30},{g:45},{g:60},{g:36}]):null,
  p=>'that is the bottom push read from a cuff, where the taps stop, and the first tap came '+p.g+' higher; the heart spends a third of each beat squeezing, so the average push is the bottom push plus a third of the gap: find it in millimetres of mercury',
  (p,x)=>qa(x,Q(p.g,3)),
  (p,x)=>V3_r08bio2(qa(x,Q(p.g,3)),[[qa(x,Q(p.g,2)),'the top and bottom pushes are simply averaged'],[qa(x,Q(p.g)),'the top push is given'],[qa(x,Q(2*p.g,3)),'two thirds of the gap is added']]),{par:1});
/* column: the heart’s average push to the push at the head, less the column scaled by the pull felt */
T('8·bio2.head','8·bio2','millimetres of mercury','millimetres of mercury','the column technique',
  (q,c)=>{ const k=pk([1,2,3].filter(k=>qf(q.v)>=20*k+30&&qf(q.v)<=200)); return k?{k}:null; },
  p=>'that is the average push at the heart of a pilot whose head is 27 cm above it, a column of blood that presses like 20 mm of mercury at the usual pull; in a turn the pilot feels '+(p.k===1?'the usual weight':p.k+' times the usual weight')+': find the push at the head in millimetres of mercury',
  (p,x)=>qa(x,Q(-20*p.k)),
  (p,x)=>V3_r08bio2(qa(x,Q(-20*p.k)),[[qa(x,Q(-20)),'the column is taken to cost 20 at any pull'],[qa(x,Q(-20*p.k-10)),'the skull’s own push is taken off too'],[qa(x,Q(20*p.k)),'the column is added'],[qa(x,Q(-27*p.k)),'the 27 cm of blood are read as millimetres of mercury']]),{par:1});
/* column: millimetres of mercury to the height of the blood column that presses the same, mercury about 13.5 times as heavy */
T('8·bio2.blood','8·bio2','millimetres of mercury','millimetres','the column technique',
  q=>qf(q.v)>0&&qf(q.v)<=300&&nice(qm(q.v,Q(27,2)))?{}:null,
  ()=>'that is a push read as a column of mercury, and mercury is about 13.5 times as heavy as blood: find the height of a column of blood that presses the same, in millimetres',
  (p,x)=>qm(x,Q(27,2)),
  (p,x)=>V3_r08bio2(qm(x,Q(27,2)),[[qd(x,Q(27,2)),'the mercury height is divided by 13.5'],[x,'the two columns are taken to be the same height'],[qm(x,Q(10)),'blood is taken as ten times lighter, not 13.5']]));
/* sap: metres of tree to kilopascals of pull, a bar of lift for each 10 m and as much again to drag it through the wood */
T('8·bio2.pull','8·bio2','metres','kilopascals','the sap technique',
  q=>qf(q.v)>0&&qf(q.v)<=120?{}:null,
  ()=>'that is the height of a tree; a column of water 10 m tall presses about one bar, 100 kilopascals, and dragging it through the wood takes about as much again: find the pull that brings water to the top, in kilopascals',
  (p,x)=>qm(x,Q(20)),
  (p,x)=>[[qm(x,Q(10)),'the drag through the wood is left out'],[qd(x,Q(5)),'the pull is found in bar and not turned into kilopascals'],[qm(x,Q(40)),'the drag is counted twice']]);
/* sap: millimetres of tube radius to millimetres of rise, about 15 over the radius */
T('8·bio2.rise','8·bio2','millimetres','millimetres','the sap technique',
  q=>qf(q.v)>0&&qf(q.v)<=5&&!qe(q.v,Q(1))&&nice(qd(Q(15),q.v))?{}:null,
  ()=>'that is the radius of a narrow wet tube standing in water, which creeps up it by its film’s tension about 15 over the radius, both in millimetres: find how high it rises, in millimetres',
  (p,x)=>qd(Q(15),x),
  (p,x)=>V3_r08bio2(qd(Q(15),x),[[qm(x,Q(15)),'the rise is taken to grow with the radius'],[qd(x,Q(15)),'the radius is set over 15'],[Q(15),'the rise is taken as the same in any tube']]));
//@src
S('8·bio2.s_cuff','8·bio2','millimetres of mercury','a cuff reading',()=>{ const n=pk([60,65,70,75,80,85,90]), w=pk(WHO); return {v:Q(n),story:w+' lets down a blood-pressure cuff at '+AT()+', and the taps stop at '+n+' millimetres of mercury.'}; });
