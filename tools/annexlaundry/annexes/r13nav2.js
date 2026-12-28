/* 13·nav2 What Goes In and What Comes Out of a Lake? (navigation, rung 13). Techniques: airing, strait-balance, estuary, saltern,
   turnover, lake-breathing, choking. Numbers only from the page: smoke 50 g a second, mixing depth 1000 m or 100 m, wind 4 or 1 m/s,
   a valley 5 km wide; a net loss of 50 thousand m³ a second, salts 36.2 and 38.4 g a kilogram; a river of 100 m³ a second, 4.5 million m³ a tide, salts 15 and
   25 at top and bottom (the balances hold over a day or a tide as well as each second), bottom flow river × top ÷ (bottom − top); salt ponds: factors 2 (lime), 4 (gypsum), 11 (common salt), the sun
   taking 5 mm, 0.005 m³, a square metre a day, 1000 m³ of sea water a day; density 999.97 less 0.008 (T − 4)², slope −0.016 (T − 4);
   oxygen falling 0.15 an hour at night, the air adding 0.03, using 0.18; swell factor about 1.3, a room 2 m high, c = h ÷ (B − 1).
   Other salts, winds, swell factors and the hundredths of a milligram are cases.
   No link: none left out; the strait's flushing time (what the sea holds over the flow) needs volumes in cubic kilometres the web
   does not carry. */
//@nl
/* turnover: by the close fit near 4 °C, water is lighter than at 4 °C by 8 grams a cubic metre times the square of its degrees from 4 */
nl('13·nav2.light',{cite:'the turnover technique',mk:()=>({}),
  say:(p,x,nm)=>'by the close fit near 4 °C, water at '+nm+' °C is lighter than water at 4 °C by 8 grams a cubic metre times the square of its degrees from 4; give how many grams a cubic metre lighter it is',
  f:x=>qpos(x)&&qlt(x,Q(15))&&!qe(x,Q(4))?qm(Q(8),qm(qsub(x,Q(4)),qsub(x,Q(4)))):null,
  w:x=>{ const d=qlt(x,Q(4))?qsub(Q(4),x):qsub(x,Q(4)); return [['the degrees from 4 are not squared',qm(Q(8),d)],['the degrees are counted from 0, not from 4',qm(Q(8),qm(x,x))],['the slope’s 16 is used for the 8',qm(Q(16),qm(d,d))]]; },
  ln:(x,p,r)=>'8 × ('+(qlt(x,Q(4))?'4 − '+qs(x):qs(x)+' − 4')+')² = '+r});
/* turnover: the slope of that fit, 16 grams a cubic metre for each degree above 4, lost per degree warmer */
nl('13·nav2.slope',{cite:'the turnover technique',mk:()=>({}),
  say:(p,x,nm)=>'near 4 °C the density of water is 999.97 kilograms a cubic metre less 8 grams a cubic metre times the square of its degrees from 4; at '+nm+' °C, give the slope of density against temperature, in grams a cubic metre lost for each degree warmer',
  f:x=>qlt(Q(4),x)&&qlt(x,Q(15))?qm(Q(16),qsub(x,Q(4))):null,
  w:x=>{ const d=qsub(x,Q(4)); return [['the 2 that comes down from the square is left out',qm(Q(8),d)],['the fall in density is given, not its slope',qm(Q(8),qm(d,d))],['the degrees are counted from 0, not from 4',qm(Q(16),x)]]; },
  ln:(x,p,r)=>'slope of 8(T − 4)² is 16(T − 4) = 16 × ('+qs(x)+' − 4) = '+r});
/* lake-breathing: at night nothing is made, so the using rate is the night fall plus what the air adds */
nl('13·nav2.using',{cite:'the lake-breathing technique',mk:()=>({a:pick([1,2,3,5])}),
  say:(p,x,nm)=>'at night the oxygen in a lake’s top water falls '+nm+' hundredths of a milligram a litre each hour, and the water, below the full amount the air would give it, gains '+p.a+' hundredth'+(p.a===1?'':'s')+' each hour from the air; give the using rate, in hundredths of a milligram a litre each hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qa(x,Q(p.a)):null,
  w:(x,p)=>[['the air exchange is left out, so the night slope is taken as the using rate',x],['the air’s gain is taken off instead of added',qsub(x,Q(p.a))],['the air’s gain is counted twice',qa(x,Q(2*p.a))]],
  ln:(x,p,r)=>'using = night fall + air = '+qs(x)+' + '+p.a+' = '+r});
sd('13·nav2.temps','13·nav2','water temperatures in °C and night falls in hundredths',()=>pick([pick([1,2,3,5,6,7,8,10,12,14]),pick([10,12,15,18,20,25])]));
//@st
const SI_r13nav2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13nav2=(v,u)=>u?SI_r13nav2(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13nav2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13nav2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r13nav2=v=>v.p/v.q, sub_r13nav2=(a,b)=>qa(a,qn(b)), DZ_r13nav2=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const M_r13nav2=[0,-9,3];
/* airing: a valley's mixing depth to its airing rate, depth times wind speed */
T('13·nav2.air','13·nav2','metres','square metres a second','the airing technique',
  q=>{ if(!(F_r13nav2(q.v)>=20&&F_r13nav2(q.v)<=3000)) return null; const u=pk([2,3,4,5].filter(u=>OK_r13nav2(qm(q.v,Q(u))))); return u?{u}:null; },
  p=>'that is the mixing depth over a valley, the depth of air the ground’s stirring reaches, and the wind carries the air along the valley at '+p.u+' metres a second; the airing rate is the mixing depth times the wind speed, the air crossing each metre of the valley’s width each second: find it in square metres a second',
  (p,x)=>qm(x,Q(p.u)),
  (p,x)=>V3_r13nav2(qm(x,Q(p.u)),[[Q(p.u),'the flushing is taken as the wind speed alone'],[qd(x,Q(p.u)),'the depth is divided by the wind'],[qa(x,Q(p.u)),'the depth and the wind are added'],[x,'the wind is left out']]));
/* strait-balance: a basin's net loss to the inflow through its strait, E × S_out ÷ (S_out − S_in) */
T('13·nav2.strait','13·nav2','cubic metres','cubic metres','the strait-balance technique',
  q=>{ const c=pk([[36,38],[35,38],[36,39],[37,39],[36,40],[34,38]].filter(([a,b])=>OK_r13nav2(qm(q.v,Q(b,b-a))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is a day’s net loss of a sea joined to the ocean by one strait, the water the sun takes beyond what rain and rivers bring back; ocean water flows in at the top with '+p.a+' grams of salt a kilogram and sea water flows out along the bottom with '+p.b+', and all the salt that comes in must leave by the strait: find the day’s inflow through the strait, in cubic metres',
  (p,x)=>qm(x,Q(p.b,p.b-p.a)),
  (p,x)=>V3_r13nav2(qm(x,Q(p.b,p.b-p.a)),[[x,'the inflow is taken as the net loss'],[qm(x,Q(p.a,p.b-p.a)),'the outflow is given, not the inflow'],[qd(x,Q(p.b-p.a)),'only the difference of the salts is used'],[qm(x,Q(p.b,p.a)),'the salts’ ratio is used, not their difference']]));
/* estuary: a partly mixed estuary's river to its landward bottom flow, river × top salt ÷ (bottom − top) */
T('13·nav2.wedge','13·nav2','cubic metres','cubic metres','the estuary technique',
  q=>{ const c=pk([[15,25],[10,25],[16,24],[20,25],[15,20],[10,30],[12,20]].filter(([a,b])=>OK_r13nav2(qm(q.v,Q(a,b-a))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the river water flowing into a partly mixed estuary in one tide; at mid estuary the top water holds '+p.a+' grams of salt a kilogram and the bottom water '+p.b+', the river is the seaward top flow less the landward bottom flow, and the salt that comes in leaves: find the salt water carried landward along the bottom in that tide, in cubic metres',
  (p,x)=>qm(x,Q(p.a,p.b-p.a)),
  (p,x)=>V3_r13nav2(qm(x,Q(p.a,p.b-p.a)),[[x,'the bottom flow is taken to be no more than the river'],[qm(x,Q(p.b,p.b-p.a)),'the seaward top flow is given, not the bottom flow'],[qm(x,Q(p.a,p.b)),'the salts’ ratio is used, not their difference'],[qd(x,Q(p.b-p.a)),'the top salt is left out']]));
/* saltern: sea water let in a day to the area of ponds between two strength factors, V(1/a − 1/b) ÷ 0.005 */
T('13·nav2.ponds','13·nav2','cubic metres','square metres','the saltern technique',
  q=>{ const c=pk([[1,2,'to factor 2, where lime drops out'],[1,4,'to factor 4, where gypsum drops out'],[2,4,'from factor 2, where lime drops out, to factor 4, where gypsum does'],[4,11,'from factor 4, where gypsum drops out, to factor 11, where common salt does']].filter(([a,b])=>F_r13nav2(q.v)<=2000&&OK_r13nav2(qm(q.v,qm(sub_r13nav2(Q(1,a),Q(1,b)),Q(200)))))); return c?{a:c[0],b:c[1],t:c[2]}:null; },
  p=>'that is the sea water let into a row of salt ponds each day at strength factor 1; a brine of strength factor F holds one Fth of the water it started with, and the sun takes 5 mm, 0.005 cubic metres, from each square metre a day: find the area of the ponds that take the brine '+p.t+', in square metres',
  (p,x)=>qm(x,qm(sub_r13nav2(Q(1,p.a),Q(1,p.b)),Q(200))),
  (p,x)=>V3_r13nav2(qm(x,qm(sub_r13nav2(Q(1,p.a),Q(1,p.b)),Q(200))),[[qm(x,Q(200,p.b)),'the water kept at the end is used, not the water lost'],[qm(x,Q(200)),'all the water is taken to leave'],[qm(x,qm(sub_r13nav2(Q(1,p.a),Q(1,p.b)),Q(20))),'the 5 mm is read as 5 cm'],[qm(x,qm(Q(p.b-p.a),Q(200))),'the factors are taken away, not their one-overs']]));
/* choking: a mine room's height to how far the hole over it climbs, h ÷ (B − 1) */
T('13·nav2.choke','13·nav2','metres','metres','the choking technique',
  q=>{ if(!(F_r13nav2(q.v)<=40)) return null; const B=pk([Q(13,10),Q(3,2),Q(5,4),Q(6,5),Q(7,5)].filter(B=>OK_r13nav2(qd(q.v,sub_r13nav2(B,Q(1))),M_r13nav2))); return B?{B}:null; },
  p=>'that is the height of a room left open in an old mine; its roof falls, then the rock above, and broken rock takes '+DZ_r13nav2(p.B)+' times the room it took solid, so the hole climbs until its rubble fills the room and the fallen height: find how far the hole climbs, in metres',
  (p,x)=>qd(x,sub_r13nav2(p.B,Q(1))),
  (p,x)=>V3_r13nav2(qd(x,sub_r13nav2(p.B,Q(1))),[[qd(x,p.B),'the rubble is taken to fill the room alone, so the climb is the room over the swell'],[qm(x,sub_r13nav2(p.B,Q(1))),'the room is multiplied by the swell less 1, not divided'],[qd(qm(x,p.B),sub_r13nav2(p.B,Q(1))),'the room’s own height is added to the climb'],[qd(x,qa(p.B,Q(1))),'1 is added to the swell, not taken off']],M_r13nav2));
//@src
S('13·nav2.s_room','13·nav2','metres','a room left open in an old mine',()=>{ const n=pk([2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' reads an old mine plan at '+AT()+': a room '+n+' m high was left open under a field.'}; });
S('13·nav2.s_river','13·nav2','cubic metres','a river over one tide',()=>{ const n=pk([500,1000,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' gauges a small river where it meets the tide at '+AT()+': over one tide it brings '+n.toLocaleString('en-US')+' cubic metres.'}; });
