/* 9·meas5 How Does a Gauge Read Pressure? (measuring instruments). Techniques: two-leg, stretched-scale, curled-tube, up-and-down,
   flex-plate, sender, other-side. Numbers only from the page: water 1000 kg a cubic metre, g 9.8, a gauge 2 m below the pipe on a
   water-filled line reads 19.6 kPa high; a 5 mm tube on a 50 mm well, the scale drawn short by the area ratio (100 mm up, 1 mm down);
   a sloping tube rising 1 mm in 10 (or set at 1 in 9); a gauge class of 1.6 parts in 100 of full span (16 kPa on 1000); a sender sends
   4 mA at the bottom of its range and 20 mA at the top (14 mA on 0 to 600 kPa is 375 kPa); over-air plus the local air is from-empty
   (220 + 101 = 321; air 80 kPa on a pass). Other ranges and slopes are made-up cases.
   No link: the two-leg technique's water reading in pascals (the page's 0.2 m gap gives 1.96 kPa, too fine a fraction; the line's
   water in the curled-tube station is the same density times g times height, from whole metres), and the flex-plate technique
   (its area needs π). */
//@nl
const D_r09meas5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!qpos(v)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* up-and-down: the largest error a gauge of class 1.6 may show, 1.6 parts in 100 of its full span */
nl('9·meas5.class',{cite:'the up-and-down technique',mk:()=>({}),
  say:(p,x,nm)=>'a dial gauge reads 0 to '+nm+' kPa and is sold as one whose error stays within 1.6 parts in 100 of its full span: give the largest error it may show, in kPa',
  f:x=>{ const n=wh(x); if(!n||n<25||n>4000) return null; const v=Q(2*n,125); return v.q<=12&&v.p<=999?v:null; },
  w:x=>D_r09meas5(Q(2*x.p,125),[['1.6 parts in 100 is read as 16 in 100',Q(4*x.p,25)],['1.6 parts in 100 is read as 1.6 parts in 1000',Q(x.p,625)],['the share is taken of half the span, the middle of the dial',Q(x.p,125)]]),
  ln:(x,p,r)=>'1.6/100 × '+qs(x)+' = '+r});
/* stretched-scale: a well k times as wide as its tube falls 1/k² as far as the tube rises */
nl('9·meas5.well',{cite:'the stretched-scale technique',mk:()=>({k:pick([5,10])}),
  say:(p,x,nm)=>'a gauge’s single tube rises '+nm+' mm from a well '+p.k+' times as wide as the tube, and the well falls by the tube’s area over the well’s as far: give the whole gap between the two levels, in mm',
  f:(x,p)=>{ if(!qpos(x)||x.q!==1||x.p>900) return null; const v=qa(x,Q(x.p,p.k*p.k)); return v.q<=12?v:null; },
  w:(x,p)=>D_r09meas5(qa(x,Q(x.p,p.k*p.k)),[['the tube’s rise is taken as the whole gap',x],['the well’s fall is taken by the width ratio, not the area',qa(x,Q(x.p,p.k))],['the well’s fall is taken off, not added',qsub(x,Q(x.p,p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+'/'+(p.k*p.k)+' = '+r});
sd('9·meas5.counts','9·meas5','gauge spans and tube rises',()=>pick([pick([25,50,100,250,500,600,1000,1600,2500]),pick([25,50,100,200,300])]));
//@st
const qsub_r09meas5=(a,b)=>qa(a,qn(b)), qlt_r09meas5=(a,b)=>a.p*b.q<b.p*a.q;
/* curled-tube: a gauge's height below the point it reads, on a water-filled line, to the kPa it reads high */
T('9·meas5.line','9·meas5','metres','kilopascals','the curled-tube technique',
  q=>q.v.q<=2&&qf(q.v)>0&&qf(q.v)<=20&&(v=>nice(v)&&v.q<=12)(qm(q.v,Q(49,5)))?{}:null,
  ()=>'that is how far a dial gauge sits below the pipe it reads, joined by a line full of water, whose own weight pushes on the gauge as 1000 kilograms a cubic metre times 9.8 times the height: find how many kilopascals the gauge reads high',
  (p,x)=>qm(x,Q(49,5)),
  (p,x)=>[[qm(x,Q(9800)),'the pascals are not turned to kilopascals'],[qm(x,Q(49,10)),'the height is halved, as if only one leg counted'],[qm(x,Q(1000)),'g is left out']]);
/* stretched-scale: a rise in mm to the run along a tube sloping 1 in n */
T('9·meas5.slope','9·meas5','millimetres','millimetres','the stretched-scale technique',
  q=>{ const n=pk([5,9,10,20].filter(n=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(n)))&&qf(q.v)*n<=5000)); return n?{n}:null; },
  p=>'that is the rise of the liquid in a gauge whose tube slopes, rising 1 mm for every '+p.n+' mm along it: find the run along the tube, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>[[qd(x,Q(p.n)),'the rise is divided by the slope instead of multiplied'],[x,'the run is read as the rise'],[qm(x,Q(p.n+1)),'the rise is added to the run along the tube']]);
/* sender: a current from 4 to 20 mA to the pressure it stands for, by its share of the span */
T('9·meas5.sender','9·meas5','milliamps','kilopascals','the sender technique',
  (q,c)=>{ if(!qlt_r09meas5(Q(4),q.v)||qlt_r09meas5(Q(20),q.v)) return null; const R=pk([160,400,600,800,1000,1600].filter(R=>(v=>nice(v)&&v.q<=12)(qm(qsub_r09meas5(q.v,Q(4)),Q(R,16))))); return R?{R}:null; },
  p=>'that is the current a pressure sender reading 0 to '+p.R.toLocaleString('en-US')+' kPa is sending, 4 mA at the bottom of its range and 20 mA at the top: find the pressure in kilopascals',
  (p,x)=>qm(qsub_r09meas5(x,Q(4)),Q(p.R,16)),
  (p,x)=>[[qm(x,Q(p.R,20)),'the 4 mA at the bottom is taken as zero'],[qm(qsub_r09meas5(x,Q(4)),Q(p.R,20)),'the 4 mA is taken off the current but not off the span'],[qm(x,Q(p.R,16)),'the 4 mA is taken off the span but not off the current']]);
/* other-side: an over-air reading to a from-empty one, adding the local air pressure */
T('9·meas5.abs','9·meas5','kilopascals','kilopascals','the other-side technique',
  (q,c)=>{ const a=pk([[80,'on a mountain pass'],[90,'in a hill town']]); return q.v.q<=12&&qf(q.v)>0&&qf(q.v)<=2000?{a:a[0],at:a[1]}:null; },
  p=>'that is an over-air reading, made with the open air behind the gauge’s element, '+p.at+' where the air stands at '+p.a+' kPa: find the from-empty pressure, in kilopascals',
  (p,x)=>qa(x,Q(p.a)),
  (p,x)=>[[qlt_r09meas5(Q(p.a),x)?qsub_r09meas5(x,Q(p.a)):qa(x,Q(2*p.a)),qlt_r09meas5(Q(p.a),x)?'the air is taken off, not added':'the air is added twice'],[qa(x,Q(101)),'the sea-level 101 kPa is used, not the local air'],[x,'the over-air reading is taken as the whole pressure']],{par:1});
//@src
S('9·meas5.s_gauge','9·meas5','kilopascals','a tyre gauge reading',()=>{ const n=pk([180,200,220,240,250,300]), w=pk(WHO); return {v:Q(n),story:w+' checks a tyre with an over-air gauge at '+AT()+': it reads '+n+' kPa.'}; });
S('9·meas5.s_current','9·meas5','milliamps','a sender’s current',()=>{ const n=pk([6,8,10,12,14,16,18]), w=pk(WHO); return {v:Q(n),story:w+' reads the current on a pressure sender’s wires at '+AT()+': '+n+' mA.'}; });
S('9·meas5.s_drop','9·meas5','metres','a gauge mounted low',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' mounts a pressure gauge below a water pipe at '+AT()+': '+n+' m below it.'}; });
