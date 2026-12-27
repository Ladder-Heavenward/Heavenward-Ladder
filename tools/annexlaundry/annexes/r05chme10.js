/* 5·chme10 How Are Cement, Bricks and Glass Fired? (materials and energy). Techniques: raw meal, kiln, clinker, shaping, firing, melting, forming.
   Numbers from the page: limestone 100 gives CO₂ 44; about 1.56 t of meal per tonne of burned lumps; 0.52 t of CO₂ per tonne of clinker;
   cement 95% or 70% clinker; a brick 215 mm fired; a kiln 120 m, a car of 3 m every 40 minutes; a dry brick of 2.40 kg drinking 0.24 kg;
   a tank holding 1800 t and giving 600 t a day. Shrinkages of a tenth, a fifth and a quarter, the other cars, dry masses and outputs, and
   a fired piece of 180 or 240 mm in the graph, are stated cases. Kiln (cyclones) and forming have nothing to compute; the rung is 5, so the
   arithmetic stays to × and ÷ by small fractions and per cents. */
//@nl
/* raw meal: of every 100 kg of meal, the kilograms left after the gas and water leave */
nl('5·chme10.left',{cite:'the raw meal technique',mk:()=>({}),
  say:(p,x,nm)=>'of every 100 kg of raw meal, '+nm+' kg leave the kiln as gas and water; give the kilograms left as burned lumps',
  f:x=>wh(x)&&x.p>=1&&x.p<=60?Q(100-x.p):null,
  w:x=>[['the gas and water are added, not taken away',Q(100+x.p)],['the gas lost is taken for what stays',x],['the loss is taken away twice',x.p<50?Q(100-2*x.p):null],['the loss is taken from 10, not 100',x.p<10?Q(10-x.p):null]],
  ln:(x,p,r)=>'100 − '+qs(x)+' = '+r});
/* raw meal: kilograms left of 100 to the tonnes of meal needed for each tonne of product, the product divided by the share that stays */
nl('5·chme10.per',{cite:'the raw meal technique',mk:()=>({}),
  say:(p,x,nm)=>'of every 100 kg of raw meal, '+nm+' kg stay as burned lumps; give the tonnes of meal needed for each tonne of lumps',
  f:x=>wh(x)&&x.p>=40&&x.p<100?qd(Q(100),x):null,
  w:x=>[['the share that stays is used, not divided into one',qd(x,Q(100))],['the share lost is added to one tonne',qd(Q(200-x.p),Q(100))],['one tonne of meal is taken for each tonne of lumps',Q(1)]],
  ln:(x,p,r)=>'meal needed = product ÷ share that stays: 100 ÷ '+qs(x)+' = '+r});
sd('5·chme10.lost','5·chme10','kilograms lost as gas and water per 100 kg of meal',()=>pick([20,25,40,50]));
sd('5·chme10.kept','5·chme10','kilograms kept as burned lumps per 100 kg of meal',()=>pick([50,60,75,80]));
//@st
/* raw meal: kilograms of limestone to kilograms of carbon dioxide driven off, 44 in every 100 */
T('5·chme10.gas','5·chme10','kilograms','kilograms','the raw meal technique',
  q=>nice(qm(q.v,Q(44,100)))&&nice(qm(q.v,Q(100,44)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the limestone in a raw meal, taken as pure; in the kiln every 100 kilograms of limestone gives off 44 kilograms of carbon dioxide: find the carbon dioxide driven off, in kilograms',
  (p,x)=>qm(x,Q(44,100)),
  (p,x)=>[[qm(x,Q(56,100)),'the lime that stays is taken for the gas'],[qm(x,Q(100,44)),'the limestone is divided by the share, not multiplied'],[qm(x,Q(44,10)),'44 in every 100 is read as 44 in every 10']]);
/* raw meal: tonnes of burned lumps to tonnes of meal, about 1.56 tonnes of meal for each */
T('5·chme10.meal','5·chme10','tonnes','tonnes','the raw meal technique',
  q=>{ const c=pk([[Q(25,39),'it keeps about 64 kilograms in every 100 as lumps, so about 1.56 tonnes of meal are needed for each tonne of lumps'],[Q(3,4),'it keeps 3/4 of its mass as lumps'],[Q(2,3),'it keeps 2/3 of its mass as lumps'],[Q(4,5),'it keeps 4/5 of its mass as lumps']].filter(([k])=>nice(qd(q.v,k))&&nice(qm(q.v,k))&&nice(qm(q.v,qa(Q(2),qn(k)))))); return c&&qf(q.v)<=5000?{k:c[0],t:c[1]}:null; },
  p=>'that is the burned lumps a cement kiln must make; the meal loses gas and water in the kiln, and '+p.t+': find the meal needed, the lumps divided by the share that stays, in tonnes',
  (p,x)=>qd(x,p.k),
  (p,x)=>[[x,'a tonne of meal is taken for each tonne of lumps'],[qm(x,p.k),'the lumps are multiplied by the share that stays'],[qm(x,qa(Q(2),qn(p.k))),'the share lost is added to one tonne']]);
/* clinker: tonnes of cement to tonnes of clinker in it, by the clinker's share */
T('5·chme10.share','5·chme10','tonnes','tonnes','the clinker technique',
  q=>{ const s=pk([Q(95,100),Q(70,100)].filter(s=>nice(qm(q.v,s))&&nice(qm(q.v,qa(Q(1),qn(s))))&&nice(qd(q.v,s)))); return s&&qf(q.v)<=5000?{s}:null; },
  p=>'that is the cement ground at a works where '+(qe(p.s,Q(95,100))?95:70)+' parts in every 100 of the cement are clinker, the rest other powders: find the clinker in it, in tonnes',
  (p,x)=>qm(x,p.s),
  (p,x)=>[[qm(x,qa(Q(1),qn(p.s))),'the share replaced is used, not the clinker’s share'],[x,'the cement is taken to be all clinker'],[qd(x,p.s),'the cement is divided by the share']]);
/* clinker: tonnes of clinker to tonnes of carbon dioxide from its limestone, 0.52 a tonne */
T('5·chme10.co2','5·chme10','tonnes','tonnes','the clinker technique',
  q=>nice(qm(q.v,Q(52,100)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the clinker a works burns, and each tonne of clinker sends about 0.52 tonnes of carbon dioxide from its limestone up the chimney: find the carbon dioxide, in tonnes',
  (p,x)=>qm(x,Q(52,100)),
  (p,x)=>[[qm(x,Q(44,100)),'the limestone’s 44 in every 100 is used for the clinker'],[qm(x,Q(152,100)),'the clinker’s own tonne is added in'],[x,'a tonne of gas is taken for each tonne of clinker']]);
/* shaping: the fired length to the length out of the die, divided by the share left after shrinking */
T('5·chme10.die','5·chme10','millimetres','millimetres','the shaping technique',
  q=>{ const s=pk([Q(1,10),Q(1,5),Q(1,4)].filter(s=>nice(qd(q.v,qa(Q(1),qn(s))))&&nice(qm(q.v,qa(Q(1),s))))); return s&&qf(q.v)>=10&&qf(q.v)<=2000?{s}:null; },
  p=>'that is the length of a fired piece of clay ware, and the ware shrinks '+qs(p.s)+' of its length from the die to the end of firing: find the length out of the die, the fired length divided by the share that is left, in millimetres',
  (p,x)=>qd(x,qa(Q(1),qn(p.s))),
  (p,x)=>[[qm(x,qa(Q(1),p.s)),'the shrinkage is added to the fired length'],[qm(x,qa(Q(1),qn(p.s))),'the shrinkage is taken off the fired length again'],[x,'the die is made the size of the fired ware']]);
/* firing: the length of a tunnel kiln to the hours a car spends in it, the length over the speed */
T('5·chme10.kiln','5·chme10','metres','hours','the firing technique',
  q=>{ const c=pk([[3,40],[2,30],[3,30],[2,40]].filter(([L,m])=>nice(qd(qm(q.v,Q(m)),Q(60*L)))&&nice(qd(q.v,Q(L)))&&nice(qd(qm(q.v,Q(m)),Q(L))))); return c&&qf(q.v)>=20&&qf(q.v)<=300?{L:c[0],m:c[1]}:null; },
  p=>'that is the length of a tunnel kiln, and one car '+p.L+' metres long is pushed in every '+p.m+' minutes, so the cars move '+p.L+' metres in '+p.m+' minutes: find the hours each car spends in the kiln',
  (p,x)=>qd(qm(x,Q(p.m)),Q(60*p.L)),
  (p,x)=>[[qd(x,Q(p.L)),'the cars are counted, not the hours'],[qd(qm(x,Q(p.m)),Q(p.L)),'the time is left in minutes'],[qm(x,Q(60*p.L,p.m)),'the length is multiplied by the speed']]);
/* firing: grams of water a fired brick drinks when boiled to the share of its dry mass, in per cent */
T('5·chme10.drink','5·chme10','grams','percent','the firing technique',
  q=>{ const d=pk([2400,2000,2500,3000].filter(d=>qf(q.v)<=d/2&&nice(qm(q.v,Q(100,d)))&&nice(qd(qm(q.v,Q(100)),qa(Q(d),q.v))))); return d?{d}:null; },
  p=>'that is the water a fired brick gains when boiled, and the brick weighed '+p.d.toLocaleString('en-US')+' grams dry: find the water it drinks as a per cent of its dry mass',
  (p,x)=>qm(x,Q(100,p.d)),
  (p,x)=>[[qd(qm(x,Q(100)),qa(Q(p.d),x)),'the gain is taken over the wet mass'],[qm(x,Q(1,p.d)),'the share is not made a per cent'],[qm(x,Q(100,p.d*10)),'the dry mass is read ten times too big']]);
/* melting: the tonnes of glass a tank holds to the days a part of it spends there, what it holds over what it gives each day */
T('5·chme10.tank','5·chme10','tonnes','days','the melting technique',
  q=>{ const o=pk([600,300,400].filter(o=>{ if(!nice(qd(q.v,Q(o)))||qf(q.v)===o) return false; const n=[qd(Q(o),q.v),qm(q.v,Q(24,o)),q.v,qd(q.v,Q(2*o))].filter(v=>nice(v)).length; return n>=3; })); return o?{o}:null; },
  p=>'that is the melted glass a furnace tank holds, and it gives out '+p.o+' tonnes a day: find the days a part of the glass spends in the tank',
  (p,x)=>qd(x,Q(p.o)),
  (p,x)=>[[qd(Q(p.o),x),'the output is divided by what the tank holds'],[qm(x,Q(24,p.o)),'the days are written as hours'],[x,'the tonnes the tank holds are read as days'],[qd(x,Q(2*p.o)),'the glass is taken to be melted and formed each day, counting the output twice']].filter(a=>nice(a[0])).slice(0,3));
//@src
S('5·chme10.s_lime','5·chme10','kilograms','limestone for a raw meal',()=>{ const n=pk([25,50,75,100,200,500]), w=pk(WHO); return {v:Q(n),story:w+' weighs '+n+' kilograms of crushed limestone into a raw mill at '+AT()+'.'}; });
S('5·chme10.s_load','5·chme10','tonnes','a load on a weighbridge',()=>{ const n=pk([50,100,200,300,600,1200,1800]), w=pk(WHO); return {v:Q(n),story:w+' reads a weighbridge at '+AT()+': '+n.toLocaleString('en-US')+' tonnes have crossed it today.'}; });
//@rg
/* the length out of the die against the shrinkage, for a fired piece of F mm */
K({id:'5·chme10.diecurve',step:'5·chme10',title:'sizing a die for shrinkage',make(){
  const F=pk([180,240]), s=pk([10,20,25,40,50].filter(s=>(F*100)%(100-s)===0)), right=String(F*100/(100-s));
  const o=four(right,[String(F*(100+s)/100),String(F*(100-s)/100),String(F),String(F*100/(100-s)+F*s/100)].filter(x=>!/\./.test(x)||x.split('.')[1].length<=1)); if(!o) return null;
  return card(this,{ix:F+'/'+s,fig:plot({x:[0,50],y:[0,500],sx:10,sy:100,xl:'shrinkage, per cent of the length',yl:'length out of the die, mm',key:[['a','die length'],['b','fired length']],parts:[{t:'fn',f:x=>F*100/(100-x),from:0,to:50,k:'a'},{t:'line',pts:[[0,F],[50,F]],k:'b',dash:1}]},'the length out of the die against the shrinkage, for a fired piece of '+F+' mm'),
    ask:'The curve gives how long clay ware must leave the die to be '+F+' mm long once fired. How long must it leave the die if it shrinks '+s+' per cent of its length?',right,opts:o,
    why:'Shaping technique: the fired length is what is left after the shrinkage, so the die length is the fired length divided by the share left: '+F+' ÷ '+(100-s)+'/100 = '+right+' mm. Adding '+s+' per cent to '+F+' gives too little, since the shrinkage is a share of the longer, wet length.'}); }});
