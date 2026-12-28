/* 15·inde2 How Long Does It Take to Dry a Load? (process machines, rung 15). Techniques: belt-dryer, drum-volume, floating-bed,
   spray-chamber. Numbers only from the page: 15 kg of dry chips a square metre, a steady 15 kg of water a square metre an hour from
   moisture 1.0 to 0.5; 3000 kg an hour for 1.1 h over 15 kg a square metre is 220 m², 5 m wide; water 3000 × (1.0 − 0.15); 200 W a
   cubic metre and degree, gaps by straight tops over 12 m (2137.5 ÷ 12); lift speed a ninetieth of the fall speed, fall speed as the
   width squared, plate = air ÷ chosen speed (0.3 m/s); drying time as the drop's width squared; air stay 20 to 30 s.
   Other feeds, loads, moistures, gaps and speeds are made-up cases. All techniques linked. */
//@nl
const F_r15inde2=a=>a.p/a.q;
const W_r15inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* drum-volume: the area under the gap against length, over the drum's length, is the average gap */
nl('15·inde2.gap',{cite:'the drum-volume technique',mk:()=>({L:pick([6,8,10,12,4])}),
  say:(p,x,nm)=>'strips along a drum dryer '+p.L+' m long give an area of '+nm+' degree-metres under the gap between gas and solid; give the average gap in degrees',
  f:(x,p)=>qpos(x)&&F_r15inde2(x)<=12000?qd(x,Q(p.L)):null,
  w:(x,p)=>W_r15inde2(qd(x,Q(p.L)),[['the area is multiplied by the length',qm(x,Q(p.L))],['the area is halved, as for the two ends',qd(x,Q(2))],['the length is divided by the area',qd(Q(p.L),x)],['the area is shared over the strips’ ends, one more than the length in metres',qd(x,Q(p.L+1))]]),
  ln:(x,p,r)=>'average gap = area ÷ length = '+qs(x)+' ÷ '+p.L+' = '+r});
/* belt-dryer: the steady part of the drying time, the dry load per area times the moisture to lose over the steady rate */
nl('15·inde2.box',{cite:'the belt-dryer technique',mk:()=>pick([{a:1,b:Q(1,2),R:15},{a:1,b:Q(1,2),R:10},{a:Q(4,5),b:Q(1,2),R:12},{a:Q(3,2),b:Q(1,2),R:20},{a:1,b:Q(2,5),R:12}]),
  say:(p,x,nm)=>'a belt carries '+nm+' kg of dry solids on each square metre, and they dry at a steady '+p.R+' kg of water a square metre an hour from moisture '+qs(p.a)+' down to '+qs(p.b)+'; give the hours the steady part takes',
  f:(x,p)=>qpos(x)&&F_r15inde2(x)<=100?qd(qm(x,qa(p.a,qm(p.b,Q(-1)))),Q(p.R)):null,
  w:(x,p)=>{ const d=qa(p.a,qm(p.b,Q(-1))); return W_r15inde2(qd(qm(x,d),Q(p.R)),[['the load is divided by the rate, the moisture to lose left out',qd(x,Q(p.R))],['the starting moisture is used, not the moisture lost',qd(qm(x,p.a),Q(p.R))],['the rate is divided by the load',qd(qm(Q(p.R),d),x)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.a)+' − '+qs(p.b)+') ÷ '+p.R+' = '+r});
sd('15·inde2.loads','15·inde2','belt loads and gap areas',()=>pick([pick([15,10,12,20,24,30]),pick([1200,1800,2400,960,600,720])]));
//@st
const SI_r15inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15inde2=v=>nice(v)&&SI_r15inde2(v);
const V_r15inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15inde2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* belt-dryer: the drying time in hours to the belt's area, the dry feed an hour times the time over the belt load */
T('15·inde2.belt','15·inde2','hours','square metres','the belt-dryer technique',
  (q,c)=>{ if(qf(q.v)>24) return null; const k=pk([[3000,15],[3000,20],[1500,15],[2000,10],[1200,12],[6000,24],[2400,16]].filter(([F,L])=>OK_r15inde2(qd(qm(q.v,Q(F)),Q(L))))); return k?{F:k[0],L:k[1]}:null; },
  p=>'that is the drying time of chips fed to a belt dryer at '+p.F.toLocaleString('en-US')+' kg of dry solids an hour, and every square metre of belt holds '+p.L+' kg of them for that whole time: find the belt’s area in square metres',
  (p,x)=>qd(qm(x,Q(p.F)),Q(p.L)),
  (p,x)=>V_r15inde2(qd(qm(x,Q(p.F)),Q(p.L)),[[Q(p.F,p.L),'the feed is divided by the load, the drying time left out'],[qm(qm(x,Q(p.F)),Q(p.L)),'the load multiplies instead of dividing'],[qd(Q(p.F),qm(x,Q(p.L))),'the time divides instead of multiplying']]));
/* belt-dryer: the belt's area to its length, over its width */
T('15·inde2.length','15·inde2','square metres','metres','the belt-dryer technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const b=pk([5,4,2,3,6].filter(b=>OK_r15inde2(qd(q.v,Q(b))))); return b?{b}:null; },
  p=>'that is the area of a belt dryer’s belt, '+p.b+' m wide: find how long the belt must be, in metres',
  (p,x)=>qd(x,Q(p.b)),
  (p,x)=>V_r15inde2(qd(x,Q(p.b)),[[qm(x,Q(p.b)),'the area is multiplied by the width'],[qd(x,Q(2*p.b)),'the belt is taken to have two faces'],[qa(x,qm(Q(p.b),Q(-1))),'the width is taken away']]));
/* belt-dryer: kilograms of dry solids to the water driven off, the moisture lost on each kilogram */
T('15·inde2.water','15·inde2','kilograms','kilograms','the belt-dryer technique',
  (q,c)=>{ if(qf(q.v)>50000) return null; const k=pk([[Q(1),Q(3,20)],[Q(1),Q(1,10)],[Q(1,2),Q(1,10)],[Q(3,4),Q(1,4)],[Q(1),Q(1,4)]].filter(([a,b])=>OK_r15inde2(qm(q.v,qa(a,qm(b,Q(-1))))))); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is a weight of dry solids, dried from a moisture of '+qs(p.a)+' to '+qs(p.b)+' kg of water on each kilogram of them: find the water driven off, in kilograms',
  (p,x)=>qm(x,qa(p.a,qm(p.b,Q(-1)))),
  (p,x)=>V_r15inde2(qm(x,qa(p.a,qm(p.b,Q(-1)))),[[qm(x,p.a),'the water left at the end is forgotten'],[qm(x,p.b),'the water left is given, not the water driven off'],[qm(x,qa(p.a,p.b)),'the two moistures are added']]));
/* drum-volume: kilowatts of heat to the drum's volume, the heat over 200 W a cubic metre and degree times the average gap */
T('15·inde2.drum','15·inde2','kilowatts','cubic metres','the drum-volume technique',
  (q,c)=>{ if(qf(q.v)>20000) return null; const g=pk([100,125,150,160,200,250,80,50,40,120].filter(g=>OK_r15inde2(qd(qm(q.v,Q(1000)),Q(200*g))))); return g?{g}:null; },
  p=>'that is the heat a rotary drum must pass from gas to solid, and its maker gives 200 W for each cubic metre of drum and each degree between them, the gap averaging '+p.g+' degrees along the drum by strips: find the drum’s volume in cubic metres',
  (p,x)=>qd(qm(x,Q(1000)),Q(200*p.g)),
  (p,x)=>V_r15inde2(qd(qm(x,Q(1000)),Q(200*p.g)),[[qd(x,Q(200*p.g)),'the kilowatts are taken as watts'],[qd(qm(x,Q(1000)),Q(200)),'the gap is left out'],[qd(qm(x,Q(1000)),Q(400*p.g)),'the average gap is taken as the ends averaged, twice as large here']]));
/* floating-bed: a grain's fall speed to its lift speed, a ninetieth for fine grains */
T('15·inde2.lift','15·inde2','metres a second','metres a second','the floating-bed technique',
  (q,c)=>qf(q.v)<=20&&SI_r15inde2(qd(q.v,Q(90)))?{}:null,
  ()=>'that is the fall speed of fine grains in rising air, the speed that blows them out of a floating bed, and for fine grains the speed that just lifts the bed is about a ninetieth of it: find the lift speed in metres a second',
  (p,x)=>qd(x,Q(90)),
  (p,x)=>V_r15inde2(qd(x,Q(90)),[[qd(x,Q(10)),'the ratio for coarse grains, ten, is used'],[qm(x,Q(90)),'the fall speed is multiplied'],[qd(x,Q(2)),'half the fall speed, the running speed, is given']]));
/* floating-bed: a fall speed for one grain width to the fall speed for another, as the width squared */
T('15·inde2.width','15·inde2','metres a second','metres a second','the floating-bed technique',
  (q,c)=>{ if(qf(q.v)>20) return null; const k=pk([Q(2),Q(3),Q(1,2),Q(4,3),Q(3,2),Q(2,3)].filter(k=>OK_r15inde2(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is the fall speed of a fine grain in air; a grain of the same stuff '+qs(p.k)+' times as wide falls at a speed that goes as its width squared: find its fall speed in metres a second',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r15inde2(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the speed is taken to go as the width'],[qd(x,qm(p.k,p.k)),'the square divides the speed'],[qm(x,qm(p.k,qm(p.k,p.k))),'the width is cubed']]));
/* floating-bed: the air's volume each second to the plate's area, over the chosen speed */
T('15·inde2.plate','15·inde2','cubic metres a second','square metres','the floating-bed technique',
  (q,c)=>{ if(qf(q.v)>100) return null; const u=pk([Q(3,10),Q(1,5),Q(1,4),Q(2,5),Q(1,2)].filter(u=>OK_r15inde2(qd(q.v,u)))); return u?{u}:null; },
  p=>'that is the hot air a floating bed needs each second, blown up through a plate at a chosen speed of '+qs(p.u)+' m a second: find the plate’s area in square metres',
  (p,x)=>qd(x,p.u),
  (p,x)=>V_r15inde2(qd(x,p.u),[[qm(x,p.u),'the air is multiplied by the speed'],[qd(p.u,x),'the speed is divided by the air'],[qd(x,qm(p.u,Q(2))),'the lift speed is taken as double the chosen speed']]));
/* spray-chamber: a drop's drying time to the time for a drop k times as wide, the width squared */
T('15·inde2.drop','15·inde2','seconds','seconds','the spray-chamber technique',
  (q,c)=>{ if(qf(q.v)>60) return null; const k=pk([2,3,Q(3,2),Q(1,2),Q(4,3)].map(k=>typeof k==='number'?Q(k):k).filter(k=>OK_r15inde2(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is how long a sprayed water drop takes to dry, shell by shell, each shell’s time a strip under the line of its width; a drop '+qs(p.k)+' times as wide in the same air takes a time that goes as the width squared: find its time in seconds',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r15inde2(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the time is taken to go as the width'],[qm(x,qm(p.k,qm(p.k,p.k))),'the time is taken to go as the drop’s volume'],[qd(x,qm(p.k,p.k)),'the wider drop is taken to dry faster']]));
/* spray-chamber: the air's volume each second to the chamber's volume, times the air stay */
T('15·inde2.stay','15·inde2','cubic metres a second','cubic metres','the spray-chamber technique',
  (q,c)=>{ if(qf(q.v)>200) return null; const s=pk([20,25,30].filter(s=>OK_r15inde2(qm(q.v,Q(s))))); return s?{s}:null; },
  p=>'that is the hot air going through a spray dryer each second, and the air must stay '+p.s+' seconds in the chamber, several times what the widest drops need: find the chamber’s volume in cubic metres',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r15inde2(qm(x,Q(p.s)),[[qd(x,Q(p.s)),'the air is divided by the stay'],[qm(x,Q(60*p.s)),'the air is taken as a minute’s worth, not a second’s'],[qd(Q(p.s),x),'the stay is divided by the air']]));
//@src
S('15·inde2.s_time','15·inde2','hours','a drying test',()=>{ const n=pk([Q(11,10),Q(1),Q(3,2),Q(2),Q(5,4),Q(4,5)]), w=pk(WHO); return {v:n,story:w+' times a drying test of wood chips at '+AT()+': from wet to dry takes '+String(n.p/n.q)+' hours.'}; });
S('15·inde2.s_fall','15·inde2','metres a second','a grain’s fall speed',()=>{ const n=pk([Q(9,20),Q(9,10),Q(9,5),Q(27,10),Q(9,2),Q(63,100)]), w=pk(WHO); return {v:n,story:w+' times fine grains falling through still air at '+AT()+': they fall at '+String(n.p/n.q)+' metres a second.'}; });
S('15·inde2.s_air','15·inde2','cubic metres a second','a dryer’s fan',()=>{ const n=pk([Q(13,10),Q(47,10),Q(2),Q(3),Q(6,5),Q(4)]), w=pk(WHO); return {v:n,story:w+' reads the fan of a dryer at '+AT()+': it blows '+String(n.p/n.q)+' cubic metres of hot air a second.'}; });
