/* 8·cvl How Hard Does a Column of Liquid Push? (dams and rivers). Techniques: depth, head, cloth, form, chamber, air-film.
   Numbers from the page: densities 1000 (fresh water), 1025 (sea water), 2400 (wet concrete) kg/m³; about 10 N/kg; a metre of water is
   10 kN/m²; a cloth's rating in mm of water; surface pull 0.072 N/m (2 × 0.072 ÷ r); ties every 0.6 m; pours raised 1.5 m an hour; a chamber
   roof of 200 m² with 9,600 kN of side grip; four pads of 0.8 m². Other tie spacings, pour rates, roofs, grips and pads are stated cases.
   The well (head) technique is a difference of two heights and rides on the head link. */
//@nl
/* cloth: a gap made x times as wide holds back 1/x the column */
nl('8·cvl.hold',{cite:'the cloth technique',mk:()=>({}),
  say:(p,x,nm)=>'the gaps in a water-shy cloth are made '+nm+' times as wide; give how many times the water column it holds back',
  f:x=>qpos(x)&&!qe(x,Q(1))&&x.p<=12&&x.q<=12?qd(Q(1),x):null,
  w:x=>[['the hold is taken to grow with the gap',x],['the hold is taken to go as the gap’s area',qd(Q(1),qm(x,x))],['the gap’s width is squared',qm(x,x)]],
  ln:(x,p,r)=>'the hold goes inversely as the gap: 1 ÷ '+qs(x)+' = '+r});
sd('8·cvl.gaps','8·cvl','how many times the gap',()=>pick([2,3,4,5,10,Q(1,2),Q(1,3),Q(1,10)]));
//@st
/* depth: metres below the surface to kilopascals, density × 10 × depth; the liquid rides as q.sub */
T('8·cvl.depth','8·cvl','metres','kilopascals','the depth technique',
  q=>{ const L=[['fresh water',1000],['sea water',1025],['wet concrete',2400]], m=q.sub?L.find(a=>a[0]===q.sub):pk(L.filter(a=>nice(qm(q.v,Q(a[1],100))))); if(!m||qf(q.v)>200) return null; const v=qm(q.v,Q(m[1],100)); return nice(v)?{sub:m[0],k:m[1],dealt:!q.sub}:null; },
  p=>'that is a depth below the still surface of '+p.sub+', whose density is '+p.k.toLocaleString('en-US')+' kilograms a cubic metre, each kilogram pressing with about 10 newtons: find the pressure there in kilopascals',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>[[qm(x,Q(p.k,1000)),'the 10 newtons a kilogram is left out'],[qm(x,Q(p.k*10)),'the newtons a square metre are not turned into kilopascals'],[qm(x,Q(p.k,200)),'the average over the depth is used, not the pressure at the depth']]);
/* head: a pressure read as the height of water it holds up, 10 kilopascals a metre */
T('8·cvl.head','8·cvl','kilopascals','metres of water','the head technique',
  q=>nice(qd(q.v,Q(10)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the pressure in a pipe of water, read by an open upright tube tapped into its side; each metre of water stands on 10 kilopascals: find the height the water climbs, in metres of water',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>[[qm(x,Q(10)),'the pressure is multiplied by 10 instead of divided'],[x,'the kilopascals are read as metres'],[qd(x,Q(10000)),'the kilopascals are divided by 10,000 as if they were newtons a square metre']]);
/* cloth: a cloth's rating in millimetres of water to the pressure it holds back */
T('8·cvl.cloth','8·cvl','millimetres','kilopascals','the cloth technique',
  q=>qf(q.v)>=100&&qf(q.v)<=20000&&nice(qd(q.v,Q(100)))?{}:null,
  ()=>'that is the rating of a cloth: the height of water in a tube over it when drops first come through; a metre of water presses 10 kilopascals: find the pressure the cloth holds back, in kilopascals',
  (p,x)=>qd(x,Q(100)),
  (p,x)=>[[qm(x,Q(10)),'the millimetres are taken as metres'],[qd(x,Q(1000)),'the millimetres are turned into metres but the 10 kilopascals a metre is left out'],[qd(x,Q(10)),'the millimetres are taken as centimetres']]);
/* form: the pressure on a form to the load on one tie, pressure times the area it holds */
T('8·cvl.tie','8·cvl','kilopascals','kilonewtons','the form technique',
  q=>{ const c=pk([[Q(1,2),Q(1,2)],[Q(3,5),Q(1,2)],[Q(1),Q(1,2)],[Q(3,5),Q(3,5)]].filter(([a,b])=>nice(qm(q.v,qm(a,b))))); return c&&qf(q.v)<=500&&qm(q.v,qm(c[0],c[1])).q<=4?{a:c[0],b:c[1]}:null; },
  p=>'that is the push of fresh concrete on a form at the depth of one tie, and the ties are set '+qs(p.a)+' m apart one way and '+qs(p.b)+' m the other, so each holds that much form; a kilopascal on a square metre is a kilonewton: find the load on the tie in kilonewtons',
  (p,x)=>qm(x,qm(p.a,p.b)),
  (p,x)=>[[qm(x,p.a),'only one spacing is used, not the area'],[qm(x,qa(p.a,p.b)),'the two spacings are added, not multiplied'],[qd(x,qm(p.a,p.b)),'the pressure is divided by the area']]);
/* form: how long the pour stays liquid to the depth still liquid, the pour rate times the time */
T('8·cvl.cap','8·cvl','hours','metres','the form technique',
  q=>{ const R=pk([Q(3,2),Q(2)].filter(R=>nice(qm(q.v,R))&&nice(qd(q.v,R)))); return R&&qf(q.v)<=4?{R}:null; },
  p=>'that is how long fresh concrete stays liquid after it is poured, and the crew raises the pour '+qs(p.R)+' metre'+(qe(p.R,Q(1))?'':'s')+' an hour, so only the top of it is liquid at once: find the deepest liquid depth, below which the push stops growing, in metres',
  (p,x)=>qm(x,p.R),
  (p,x)=>[[qd(x,p.R),'the time is divided by the rate'],[qm(x,qm(p.R,p.R)),'the rate is squared'],[qm(qm(x,p.R),Q(60)),'the hours are turned into minutes but the rate is still a metres-an-hour rate']]);
/* chamber: the air pressure in an open-bottomed box to the weight it must beat, pressure on the roof plus the side grip; not walked back */
T('8·cvl.chamber','8·cvl','kilopascals','kilonewtons','the chamber technique',
  (q,c)=>{ if(qf(q.v)>250||!isInt(q.v)) return null; const o=pk([[200,9600],[100,4800],[150,6000]].filter(([A,G])=>nice(qa(qm(q.v,Q(A)),Q(G))))); return o?{A:o[0],G:o[1]}:null; },
  p=>'that is the air pressure, above the air outside, that keeps the water out of an open-bottomed box sinking through a riverbed; the air pushes up on its roof of '+p.A+' square metres, and the ground grips its sides with '+p.G.toLocaleString('en-US')+' kilonewtons in all: find the weight in kilonewtons the box must beat to keep sinking',
  (p,x)=>qa(qm(x,Q(p.A)),Q(p.G)),
  (p,x)=>[[qm(x,Q(p.A)),'the grip on the sides is left out'],[qa(qm(x,Q(p.A)),qn(Q(p.G))),'the grip is taken to help it sink'],[qa(x,Q(p.G)),'the pressure is not multiplied by the roof’s area'],[qa(qm(x,Q(p.A)),Q(2*p.G)),'the grip is counted twice']].filter(a=>a[0].p>0).slice(0,3),{par:1});
/* air-film: the mass of a load to the air pressure under its pads, its weight over their area */
T('8·cvl.film','8·cvl','kilograms','kilopascals','the air-film technique',
  q=>{ const a=pk([Q(2,5),Q(4,5),Q(1)].filter(a=>nice(qd(q.v,qm(Q(400),a))))); return a&&qf(q.v)>=500&&qf(q.v)<=100000?{a}:null; },
  p=>'that is the mass of a machine set on four air pads, each '+qs(p.a)+' square metre'+(qe(p.a,Q(1))?'':'s')+', with air pumped under them until it floats; each kilogram weighs about 10 newtons: find the air pressure under the pads in kilopascals',
  (p,x)=>qd(x,qm(Q(400),p.a)),
  (p,x)=>[[qd(x,qm(Q(100),p.a)),'one pad’s area is used, not all four'],[qd(x,qm(Q(4000),p.a)),'the kilograms are not turned into newtons'],[qd(qm(x,qm(Q(4),p.a)),Q(100)),'the weight is multiplied by the area']]);
//@src
S('8·cvl.s_tank','8·cvl','metres','a tank and its depth',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' fills a tall tank at '+AT()+' to a depth of '+n+' metres.'}; });
S('8·cvl.s_machine','8·cvl','kilograms','a machine to move',()=>{ const n=pk([4000,8000,10000,12000,16000,20000]), w=pk(WHO); return {v:Q(n),story:w+' has to move a machine of '+n.toLocaleString('en-US')+' kilograms across a floor at '+AT()+'.'}; });
//@rg
/* pressure against depth for fresh water, sea water and wet concrete */
K({id:'8·cvl.depthlines',step:'8·cvl',title:'pressure grows with depth',make(){
  const d=pk([1,2,3,4,5]), L=pk([['wet concrete',24,'the steepest line'],['fresh water',10,'the lowest line']]), right=String(L[1]*d);
  const o=four(right,[String(L[1]===24?10*d:24*d),String(L[1]*d/2),String(L[1]*(d+1)),String(Math.round(41*d/4))]); if(!o) return null;
  return card(this,{ix:L[1]+'/'+d,fig:plot({x:[0,5],y:[0,120],sx:1,sy:20,xl:'depth below the surface, m',yl:'pressure, kPa',key:[['a','wet concrete'],['b','sea water'],['c','fresh water']],parts:[{t:'fn',f:x=>24*x,from:0,to:5,k:'a'},{t:'fn',f:x=>10.25*x,from:0,to:5,k:'b'},{t:'fn',f:x=>10*x,from:0,to:5,k:'c'}]},'pressure against depth for three liquids'),
    ask:'The lines give the pressure in a still liquid against depth below its surface. Reading '+L[2]+', the one for '+L[0]+', what is the pressure '+d+' m down, in kPa?',right,opts:o,
    why:'Depth technique: the pressure is the density times about 10 N/kg times the depth, so it grows in a straight line from 0 at the surface. '+L[0].charAt(0).toUpperCase()+L[0].slice(1)+' at '+(L[1]*100)+' kg/m³ gives '+L[1]+' kPa a metre, '+right+' kPa at '+d+' m. Half of it is the average down to that depth, not the pressure there.'}); }});
