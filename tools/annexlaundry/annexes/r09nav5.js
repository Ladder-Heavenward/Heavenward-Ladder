/* 9·nav5 How Does Water Push on a Hull? (navigation, rung 9). Techniques: sinking-rate, tipping, draught-reading, room-tons,
   lost-room, ice-height, balance, depth-rating, ballast, endurance.
   Numbers only from the page: sea water 1.025 tonnes a cubic metre, a waterline of 1200 m², 20 cm, 246 tonnes; 100 tonnes 30 m forward,
   a tipping rate of 150; 9060 and 17,310 tonnes, the cargo less the change in tanks; 100 cubic feet a ton of room; a barge 60 m by 10 m,
   a compartment 10 m long, fill share 0.9; ice 900 and sea 1025 kg a cubic metre, 0.25 m; a tank bottom 2 m above the keel, a draught
   of 16 m; 1 bar a 10 m on top of 1 bar of air, ten bar a megapascal, steel 550 MPa, a wall 0.03 m on a radius of 3 m, safety factor 1.5;
   bottles at 200 bar; 50 kW steady, 400 kW at 10 knots going as speed cubed; 0.84 kg of oxygen a person a day.
   Fresh water 1.000 tonnes a cubic metre is a textbook constant; an oil of 0.82 or 0.9 and the other areas, loads, distances, rates,
   bottles, depths and crews are made-up cases. No new units.
   No link: the draught-reading weighted mean and density scaling (draught means in hundredths and the ratio 1.015/1.025 give
   denominators past the quiz's limits; its cargo step is linked); the chlorate a crew needs (213 over 96 kg runs past the limits). */
//@nl
const W_r09nav5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* room-tons: thousands of cubic feet of enclosed room to tons of room, 100 cubic feet a ton */
nl('9·nav5.room',{cite:'the room-tons technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship encloses '+nm+' thousand cubic feet of room, and a measured rule counts each 100 cubic feet as one ton of room; give its tons of room',
  f:x=>qpos(x)&&qlt(x,Q(99))?qm(x,Q(10)):null,
  w:x=>W_r09nav5(qm(x,Q(10)),[['the thousands are taken as tons',x],['the room is divided by 100 without turning thousands into cubic feet',qd(x,Q(100))],['each 1000 cubic feet is taken as a ton',qd(x,Q(10))],['the room is taken as tonnes of weight and multiplied by 100',qm(x,Q(100))]]),
  ln:(x,p,r)=>qs(x)+' × 1000 ÷ 100 = '+r});
/* tipping: the bow's change, the even sinking plus half the change of trim */
nl('9·nav5.bow',{cite:'the tipping technique',mk:()=>({s:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a load sinks a ship evenly by '+p.s+' cm and changes its trim by '+nm+' cm, down at the bow; give how far the bow goes down, in centimetres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qa(Q(p.s),qd(x,Q(2))):null,
  w:(x,p)=>W_r09nav5(qa(Q(p.s),qd(x,Q(2))),[['the whole change of trim is put on the bow',qa(Q(p.s),x)],['the stern’s change is given',qlt(qd(x,Q(2)),Q(p.s))?qsub(Q(p.s),qd(x,Q(2))):qsub(qd(x,Q(2)),Q(p.s))],['the even sinking is left out',qd(x,Q(2))],['the trim is left out',Q(p.s)]]),
  ln:(x,p,r)=>p.s+' + '+qs(x)+' ÷ 2 = '+r});
sd('9·nav5.counts','9·nav5','thousands of cubic feet and changes of trim',()=>pick([pick([39,20,45,12,60,8]),pick([20,10,16,24,30,6])]));
//@st
const F_r09nav5=a=>a.p/a.q, S_r09nav5=(a,b)=>qa(a,qn(b));
const V_r09nav5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09nav5(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sinking-rate: centimetres to the season's mark to the load a ship may still take, the rate being A × 0.01 × 1.025 */
T('9·nav5.sink','9·nav5','centimetres','tonnes','the sinking-rate technique',
  q=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>300) return null; const A=pk([400,800,1200,1600,2000,4000].filter(A=>nice(qm(q.v,Q(41*A,4000))))); return A?{A}:null; },
  p=>'that is how far a ship floats above its season’s mark; its upright sides enclose a waterline of '+p.A.toLocaleString('en-US')+' m², and sea water weighs 1.025 tonnes a cubic metre, so each centimetre of sinking pushes aside a slab '+p.A.toLocaleString('en-US')+' m² by 0.01 m: find the load it may still take, in tonnes',
  (p,x)=>qm(x,Q(41*p.A,4000)),
  (p,x)=>V_r09nav5(qm(x,Q(41*p.A,4000)),[[qm(x,Q(p.A,100)),'the sea is taken to weigh a tonne a cubic metre, like fresh water'],[qm(x,Q(41*p.A,400)),'the centimetre is taken as a tenth of a metre'],[qd(x,Q(41*p.A,4000)),'the gap is divided by the sinking rate'],[qm(x,Q(41*p.A,8000)),'only half the gap is counted']]));
/* tipping: a load's tonnes to its change of trim, weight times distance over the tipping rate */
T('9·nav5.trim','9·nav5','tonnes','centimetres','the tipping technique',
  q=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>20000) return null; const c=pk([[30,150],[20,100],[10,100],[40,200],[15,150],[30,250],[20,300],[25,500],[10,400],[40,600],[50,1000]].filter(([d,M])=>{ const v=qm(q.v,Q(d,M)); return nice(v)&&F_r09nav5(v)<=500; })); return c?{d:c[0],M:c[1]}:null; },
  p=>'that is a load put into a hold '+p.d+' m forward of a ship’s middle, and the ship’s book gives '+p.M+' tonne metres to change its trim by one centimetre: find the change of trim, in centimetres',
  (p,x)=>qm(x,Q(p.d,p.M)),
  (p,x)=>V_r09nav5(qm(x,Q(p.d,p.M)),[[qd(x,Q(p.M)),'the distance from the middle is left out'],[qm(x,Q(p.d,2*p.M)),'only the bow’s half of the change is given'],[qm(x,Q(p.M,p.d)),'the tipping rate is put over the distance'],[qm(x,Q(2*p.d,p.M)),'the distance is counted from the far end, twice as long'],[qm(x,Q(p.d)),'the tipping rate is left out'],[x,'each tonne is taken to tip it a centimetre']]));
/* draught-reading: the weight after loading to the cargo, less the weight before, less the change in tanks (which fell) */
T('9·nav5.cargo','9·nav5','tonnes','tonnes','the draught-reading technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>60000) return null; const B=pk([9060,4500,2000,1200,800,500,300].filter(B=>q.v.p>=B+100)); if(!B) return null; return {B,F:pk([40,60,85,120,200].filter(F=>F<B))}; },
  p=>'that is a ship’s weight after loading, read from its book by its draught marks; before loading the same sums gave '+p.B.toLocaleString('en-US')+' tonnes, and meanwhile the fuel, fresh water and ballast aboard fell by '+p.F+' tonnes: find the cargo, in tonnes',
  (p,x)=>qa(S_r09nav5(x,Q(p.B)),Q(p.F)),
  (p,x)=>V_r09nav5(qa(S_r09nav5(x,Q(p.B)),Q(p.F)),[[S_r09nav5(S_r09nav5(x,Q(p.B)),Q(p.F)),'the fall in the tanks is taken off, not added back'],[S_r09nav5(x,Q(p.B)),'the change in the tanks is left out'],[x,'the weight after loading is taken as the cargo'],[qa(x,Q(p.B)),'the weight before is added, not taken off']]),{par:1});
/* lost-room: a holed space's volume below the waterline to the room lost, times its fill share */
T('9·nav5.lost','9·nav5','cubic metres','cubic metres','the lost-room technique',
  q=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>20000) return null; const s=pk([Q(9,10),Q(4,5),Q(1,2),Q(3,5),Q(3,4)].filter(s=>nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the volume below the waterline of a holed space in a hull, and cargo and frames leave '+qs(p.s)+' of it for the sea to reach: find the room to float that is lost, in cubic metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r09nav5(qm(x,p.s),[[x,'the whole space is taken as lost'],[qm(x,S_r09nav5(Q(1),p.s)),'the share taken up by cargo and frames is used'],[qd(x,p.s),'the volume is divided by the fill share'],[qd(x,Q(2)),'half the space is taken as lost, whatever the cargo']]));
/* lost-room: the room lost to the extra sinking, over the waterline still working */
const LR_r09nav5=[[600,100,Q(1)],[400,100,Q(1,2)],[500,100,Q(1)],[800,200,Q(1,2)],[1000,200,Q(1)],[300,60,Q(1,2)],[600,100,Q(9,10)]];
T('9·nav5.holed','9·nav5','cubic metres','metres','the lost-room technique',
  (q,c)=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>20000) return null; const i=pk([0,1,2,3,4,5,6].filter(i=>{ const [A,a,s]=LR_r09nav5[i], v=qd(q.v,S_r09nav5(Q(A),qm(Q(a),s))); return nice(v)&&F_r09nav5(v)<=3; })); return i==null?null:{i}; },
  p=>{ const [A,a,s]=LR_r09nav5[p.i]; return 'that is the room to float lost when a compartment is holed; the vessel’s waterline is '+A+' m², and the holed compartment takes up '+a+' m² of it, '+(qe(s,Q(1))?'all of which the sea can reach, so none of that part works':'of which the '+qs(s)+' the sea can reach no longer works')+': find the extra sinking, in metres'; },
  (p,x)=>{ const [A,a,s]=LR_r09nav5[p.i]; return qd(x,S_r09nav5(Q(A),qm(Q(a),s))); },
  (p,x)=>{ const [A,a,s]=LR_r09nav5[p.i], W=S_r09nav5(Q(A),qm(Q(a),s)); return V_r09nav5(qd(x,W),[[qd(x,Q(A)),'the lost room is shared over the whole waterline'],[qd(x,Q(A-a)),'the fill share is left out of the waterline lost'],[qd(x,Q(a)),'the lost room is shared over the holed compartment alone'],[qm(qd(x,W),Q(2)),'the sinking is doubled for the water coming in']]); });
/* ice-height: the height floating ice stands above the water to its thickness, sea's density over the gap */
T('9·nav5.ice','9·nav5','metres','metres','the ice-height technique',
  q=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>5) return null; const c=pk([['sea water of 1025 kg a cubic metre',1025],['a fresh lake, its water 1000 kg a cubic metre',1000]].filter(([t,w])=>nice(qm(q.v,Q(w,w-900))))); return c?{t:c[0],w:c[1]}:null; },
  p=>'that is how high the top of floating ice without snow stands above '+p.t+'; ice weighs 900 kg a cubic metre, and the water it pushes aside weighs what the whole slab weighs: find the ice’s thickness, in metres',
  (p,x)=>qm(x,Q(p.w,p.w-900)),
  (p,x)=>V_r09nav5(qm(x,Q(p.w,p.w-900)),[[x,'the height above the water is taken as the thickness'],[qm(x,Q(900,p.w-900)),'the ice’s density is put on top, which gives only the part under water'],[qm(x,Q(p.w===1025?1000:1025,(p.w===1025?1000:1025)-900)),p.w===1025?'fresh water’s density is used for the sea':'sea water’s density is used for a lake'],[qm(x,Q(8)),'the thickness is taken as eight times the height, rounded']]));
/* balance: a draught to the highest oil level a tank may hold, the sea's depth at the tank bottom times sea over oil */
const BL_r09nav5=[['sea water of 1.025 tonnes a cubic metre','an oil of 0.82',Q(5,4)],['fresh water of 1.000 tonne a cubic metre','an oil of 0.8',Q(5,4)],['fresh water of 1.000 tonne a cubic metre','an oil of 0.9',Q(10,9)]];
T('9·nav5.oil','9·nav5','metres','metres','the balance technique',
  (q,c)=>{ if(!(F_r09nav5(q.v)>3)||F_r09nav5(q.v)>30) return null; const b=pk([1,2,3]), i=pk([0,1,2].filter(i=>nice(qm(S_r09nav5(q.v,Q(b)),BL_r09nav5[i][2])))); return i==null?null:{b,i}; },
  p=>{ const L=BL_r09nav5[p.i]; return 'that is how deep a tanker floats in '+L[0]+', and its tanks have bottoms '+p.b+' m above the keel; it carries '+L[1]+' tonnes a cubic metre, and a hole in a tank bottom lets no oil out while the oil’s push there is below the sea’s: find the highest the oil may stand above the tank bottom, in metres'; },
  (p,x)=>qm(S_r09nav5(x,Q(p.b)),BL_r09nav5[p.i][2]),
  (p,x)=>{ const k=BL_r09nav5[p.i][2], d=S_r09nav5(x,Q(p.b)); return V_r09nav5(qm(d,k),[[qm(x,k),'the tank bottom’s height above the keel is not taken off'],[d,'the oil is kept to the sea’s level outside'],[qd(d,k),'the densities are put the wrong way up']]); });
/* depth-rating: steel strength to the push a round hull can take, times wall thickness over radius */
T('9·nav5.hull','9·nav5','megapascals','megapascals','the depth-rating technique',
  q=>{ if(!(F_r09nav5(q.v)>=10)||F_r09nav5(q.v)>10000) return null; const c=pk([['0.03','3',Q(1,100)],['0.04','2',Q(1,50)],['0.05','4',Q(1,80)],['0.06','3',Q(1,50)],['0.02','2',Q(1,100)],['0.05','2',Q(1,40)],['0.05','3',Q(1,60)],['0.08','2',Q(1,25)]].filter(c=>nice(qm(q.v,c[2]))&&F_r09nav5(qm(q.v,c[2]))<=50)); return c?{t:c[0],r:c[1],k:c[2]}:null; },
  p=>'that is the strength of a round hull’s steel; its wall is '+p.t+' m thick on a radius of '+p.r+' m, and it can take a push of the strength times the thickness over the radius: find that push, in megapascals',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09nav5(qm(x,p.k),[[qm(x,qm(p.k,Q(100))),'the thickness is used in centimetres'],[qm(x,qd(p.k,Q(2))),'the radius is taken as the width across'],[qd(x,qd(Q(1),p.k)),'the radius is put over the thickness, then divided'],[qm(x,qm(p.k,Q(10))),'the thickness is read ten times too large'],[x,'the steel’s strength is taken as the push the hull can take']]));
/* depth-rating: the push a hull can take to its working depth, ten bar a megapascal, one bar of air, 10 m a bar, over the safety factor */
T('9·nav5.depth','9·nav5','megapascals','metres','the depth-rating technique',
  (q,c)=>{ if(!(F_r09nav5(q.v)>=1/5)||F_r09nav5(q.v)>20) return null; const s=pk([Q(3,2),Q(2),Q(5,4),Q(3)].filter(s=>nice(qd(qm(S_r09nav5(qm(q.v,Q(10)),Q(1)),Q(10)),s)))); return s?{s}:null; },
  p=>'that is the push a submarine’s round hull can take before it gives way; ten bar make a megapascal, the sea adds 1 bar for every 10 m on top of 1 bar of air at the surface, and the builder divides by a safety factor of '+qs(p.s)+': find the working depth, in metres',
  (p,x)=>qd(qm(S_r09nav5(qm(x,Q(10)),Q(1)),Q(10)),p.s),
  (p,x)=>{ const g=qm(S_r09nav5(qm(x,Q(10)),Q(1)),Q(10)); return V_r09nav5(qd(g,p.s),[[g,'the safety factor is left out: that is the giving-way depth'],[qd(qm(x,Q(100)),p.s),'the bar of air at the surface is not taken off'],[qm(g,p.s),'the depth is multiplied by the safety factor'],[qd(qm(x,Q(10)),p.s),'a megapascal is taken as one bar a metre']]); });
/* ballast: a depth to the push there, 100 kPa of air and 10 kPa a metre (a bar is 100 kilopascals) */
T('9·nav5.push','9·nav5','metres','kilopascals','the ballast technique',
  (q,c)=>F_r09nav5(q.v)>0&&F_r09nav5(q.v)<=1000&&nice(q.v)?{}:null,
  ()=>'that is the depth of a submarine below the surface; the sea adds 1 bar for every 10 m on top of the 1 bar of air at the surface, a bar being 100 kilopascals: find the push on the hull there, in kilopascals',
  (p,x)=>qa(Q(100),qm(x,Q(10))),
  (p,x)=>V_r09nav5(qa(Q(100),qm(x,Q(10))),[[qm(x,Q(10)),'the bar of air at the surface is left out'],[qa(Q(100),x),'a kilopascal is added for each metre'],[qa(Q(100),qm(x,Q(100))),'a bar is added for each metre, not each 10 m']]),{par:1});
/* ballast: the volume of a tank to blow to the volume of bottles it needs, P · V over the bottles' drop in push */
const BB_r09nav5=[[200,190],[200,240],[220,190],[250,240],[210,290]];
T('9·nav5.bottle','9·nav5','cubic metres','cubic metres','the ballast technique',
  (q,c)=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>2000) return null; const i=pk([0,1,2,3,4].filter(i=>{ const [B,d]=BB_r09nav5[i], P=1+d/10; return nice(qm(q.v,Q(P,B-P))); })); return i==null?null:{i}; },
  p=>{ const [B,d]=BB_r09nav5[p.i]; return 'that is the volume of a ballast tank to be blown at '+d+' m, where the push is 1 bar and 1 more for every 10 m; the air needed is the push times the tank’s volume, and bottles at '+B+' bar give up air only down to the depth’s push: find the bottles’ volume needed, in cubic metres'; },
  (p,x)=>{ const [B,d]=BB_r09nav5[p.i], P=1+d/10; return qm(x,Q(P,B-P)); },
  (p,x)=>{ const [B,d]=BB_r09nav5[p.i], P=1+d/10; return V_r09nav5(qm(x,Q(P,B-P)),[[qm(x,Q(P,B)),'the bottles are taken to empty right down'],[qd(x,Q(B-P)),'the tank is blown with its volume of surface air'],[qm(x,Q(d/10,B-d/10)),'the bar of air at the surface is left out of the push'],[qm(x,Q(B-P,P)),'the pushes are put the wrong way up'],[x,'the bottles are taken to need the tank’s own volume']]); });
/* endurance: hours under water at a speed to the battery's kilowatt-hours needed, times the steady load plus the cube-law drive (walked back: hours on a battery) */
const EN_r09nav5=[[5,50],[10,400],[15,1350]];
T('9·nav5.battery','9·nav5','hours','kilowatt-hours','the endurance technique',
  q=>{ if(!(F_r09nav5(q.v)>0)||F_r09nav5(q.v)>200) return null; const i=pk([0,1,2].filter(i=>{ const v=qm(q.v,Q(50+EN_r09nav5[i][1])); return nice(v)&&F_r09nav5(v)<=60000; })); return i==null?null:{i}; },
  p=>'that is how long a submarine must stay under water on its battery; its lights, air and pumps take 50 kW all the time, and driving it takes 400 kW at 10 knots, going as the cube of the speed, and the hours on a battery are its energy over the total power: find the energy the battery must hold to go '+EN_r09nav5[p.i][0]+' knots, in kilowatt-hours',
  (p,x)=>qm(x,Q(50+EN_r09nav5[p.i][1])),
  (p,x)=>{ const [s,D]=EN_r09nav5[p.i]; return V_r09nav5(qm(x,Q(50+D)),[[qm(x,Q(D)),'the steady 50 kW is left out'],[qm(x,Q(50+40*s)),'the drive is taken to go in step with the speed'],[qm(x,Q(50+4*s*s)),'the drive is taken to go as the square of the speed'],[qm(x,Q(450)),'the power at 10 knots is used whatever the speed'],[qd(x,Q(50+D)),'the hours are divided by the power']]); });
/* endurance: a crew to the oxygen it breathes over some days, 0.84 kg a person a day */
T('9·nav5.oxygen','9·nav5','people','kilograms','the endurance technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p>500) return null; const D=pk([1,5,10,25,50].filter(D=>nice(qm(q.v,Q(21*D,25))))); return D?{D}:null; },
  p=>'that is the crew of a submarine under water for '+(p.D===1?'a day':p.D+' days')+', each person breathing about 0.84 kg of oxygen a day: find the oxygen they need, in kilograms',
  (p,x)=>qm(x,Q(21*p.D,25)),
  (p,x)=>V_r09nav5(qm(x,Q(21*p.D,25)),[[qm(x,Q(21,25)),'one day is counted'],[Q(21*p.D,25),'one person is counted'],[qm(x,Q(p.D)),'each person is taken to need a kilogram a day'],[qd(qm(x,Q(p.D)),Q(21,25)),'the days are divided by the need, not multiplied']]));
//@src
S('9·nav5.s_mark','9·nav5','centimetres','a ship above its mark',()=>{ const n=pk([10,20,40,8,12,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the marks on a cargo ship at '+AT()+': it floats '+n+' cm above its summer mark.'}; });
S('9·nav5.s_battery','9·nav5','kilowatt-hours','a submarine’s battery',()=>{ const n=pk([5000,4500,9000,2000,2800,7000]), w=pk(WHO); return {v:Q(n),story:w+' reads the charge of a small submarine’s battery before a dive from '+AT()+': '+n.toLocaleString('en-US')+' kilowatt-hours.'}; });
