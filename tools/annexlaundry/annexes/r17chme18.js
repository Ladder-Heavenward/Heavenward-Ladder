/* 17·chme18 How Strong a Dose of Ultraviolet or Ozone Does Water Need? (chemical engineering, rung 17).
   Techniques: light-dose, fading, ozone-count, quick-oxidiser, energy-per-tenfold, iron-and-manganese, arsenic.
   Numbers only from the page: a dose of 40 mJ a square centimetre, 10 mW a square centimetre, 0.5 m³ a second; shares let through
   0.90 and 0.75 a centimetre; ozone 0.8 mg/L decaying at 0.1 a minute (ceiling 8), 2.0 mg/L dosed, 10 kWh a kilogram, a tenth of the
   oxygen leaving as ozone; pulls: target 2 of 100; 0.4 kWh a cubic metre for each tenfold cut; 400 m³ an hour; permanganate 1.92 mg and
   chlorine 1.29 mg for each mg of manganese, 0.14 mg of oxygen for each mg of iron; arsenic 25 µg/L at 50 m³ an hour, 0.6 of the bed
   used. Other intensities, flows, rates, pulls, energies, half-lives and levels are made-up cases.
   No link: the fading technique's mean share over a gap, (1 − T^L) over L ln(1/T), is never exact, so the link takes the light left
   at a whole number of centimetres; ozone counts are linked only after whole halvings, where e to the minus the rate times the time is exact. */
//@nl
const W_r17chme18=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fading: each centimetre lets through the same share T, so after L centimetres the light is T to the power L of the light at the sleeve */
nl('17·chme18.fade',{cite:'the fading technique',mk:()=>{ const c=pick([[Q(3,4),1],[Q(3,4),2],[Q(1,2),2],[Q(1,2),3],[Q(9,10),1],[Q(4,5),2],[Q(2,3),2]]); return {T:c[0],L:c[1]}; },
  say:(p,x,nm)=>'ultraviolet reaches the water at '+nm+' mW on each square centimetre at a lamp’s sleeve, and each centimetre of water lets through '+qs(p.T)+' of what reaches it; give the light left '+p.L+' centimetre'+(p.L===1?'':'s')+' out, in mW on each square centimetre',
  f:(x,p)=>qpos(x)?qm(x,qpow(p.T,p.L)):null,
  w:(x,p)=>W_r17chme18(qm(x,qpow(p.T,p.L)),[['the share taken by the water is used, not the share let through',qm(x,qpow(qsub(Q(1),p.T),p.L))],['the light lost is given, not the light left',qm(x,qsub(Q(1),qpow(p.T,p.L)))],['the share is applied once, not once for each centimetre',qm(x,p.T)],['the share is applied once more than the centimetres',qm(x,qpow(p.T,p.L+1))],['the loss is taken as falling in a straight line',qpos(qsub(Q(1),qm(qsub(Q(1),p.T),Q(p.L))))?qm(x,qsub(Q(1),qm(qsub(Q(1),p.T),Q(p.L)))):null]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.T)+(p.L>1?(p.L===2?'²':'³'):'')+' = '+r});
/* ozone-count: a level decaying at a steady rate can never give more count than its start over its rate */
nl('17·chme18.ceiling',{cite:'the ozone-count technique',mk:()=>({k:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'dissolved ozone starts at '+nm+' mg/L in a basin and decays at a steady rate of '+qs(p.k)+' of itself a minute; give the most count, in mg·min/L, that any basin, however long, could give',
  f:(x,p)=>qpos(x)?qd(x,p.k):null,
  w:(x,p)=>W_r17chme18(qd(x,p.k),[['the level is multiplied by the rate, not divided',qm(x,p.k)],['the rate is left out, the start level given',x],['the half of the start is used',qd(x,qm(p.k,Q(2)))],['the count is taken as twice the ceiling',qd(qm(x,Q(2)),p.k)]]),
  ln:(x,p,r)=>'ceiling = start ÷ rate = '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* ozone-count: after n halvings the count is the ceiling times one less a half to the n */
nl('17·chme18.halves',{cite:'the ozone-count technique',mk:()=>({k:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)]),n:pick([1,2,3])}),
  say:(p,x,nm)=>'dissolved ozone starts at '+nm+' mg/L and decays at a steady rate of '+qs(p.k)+' of itself a minute, and the water stays in the basin until the level has halved '+(p.n===1?'once':p.n===2?'twice':'three times')+'; give the count, the area under the falling level, in mg·min/L',
  f:(x,p)=>qpos(x)?qm(qd(x,p.k),qsub(Q(1),qpow(Q(1,2),p.n))):null,
  w:(x,p)=>W_r17chme18(qm(qd(x,p.k),qsub(Q(1),qpow(Q(1,2),p.n))),[['the ceiling is given, as if the basin were endless',qd(x,p.k)],['the level still left is counted, not what has gone',qm(qd(x,p.k),qpow(Q(1,2),p.n))],['only the first halving is counted',qd(x,qm(p.k,Q(2)))],['the rate is multiplied in, not divided',qm(qm(x,p.k),qsub(Q(1),qpow(Q(1,2),p.n)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.k)+' × (1 − 1/'+Math.pow(2,p.n)+') = '+r});
/* quick-oxidiser: the share that reaches a target is its pull over the sum of every pull */
nl('17·chme18.share',{cite:'the quick-oxidiser technique',mk:()=>({S:pick([4,6,8,9,10,2])}),
  say:(p,x,nm)=>'a trace pulls on the quick oxidiser with a pull of '+nm+', its rate times its level, and the carbonate and organic matter in the water pull '+p.S+' together; give the share of the oxidiser that reaches the trace',
  f:(x,p)=>qpos(x)?qd(x,qa(x,Q(p.S))):null,
  w:(x,p)=>W_r17chme18(qd(x,qa(x,Q(p.S))),[['the trace’s own pull is left out of the sum',qd(x,Q(p.S))],['the share wasted on the others is given',qd(Q(p.S),qa(x,Q(p.S)))],['the oxidiser is shared out evenly over the three pullers',Q(1,3)],['the pulls are added, not shared',qa(x,Q(p.S))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.S+') = '+r});
sd('17·chme18.levels','17·chme18','light at a sleeve, ozone levels and pulls',()=>pick([1,2,3,4,6,8,10,12,Q(4,5),Q(8,5)]));
//@st
const DS_r17chme18=v=>String(Math.round(v.p/v.q*1000)/1000);
const SI_r17chme18=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme18=v=>!!v&&v.p>0&&nice(v)&&SI_r17chme18(v);
const V_r17chme18=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme18(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17chme18=q=>q&&q.v&&q.v.p>0&&q.v.q>=1;
/* light-dose: a dose in mJ a square centimetre to the seconds in the light, over the light power on each square centimetre */
T('17·chme18.dose','17·chme18','millijoules','seconds','the light-dose technique',
  q=>{ if(!P_r17chme18(q)||qf(q.v)>2000) return null; const i=pk([10,8,5,20,4].filter(i=>OK_r17chme18(qd(q.v,Q(i))))); return i?{i}:null; },
  p=>'that is the ultraviolet dose each square centimetre of a parcel of water must receive, and the lamps put '+p.i+' mW on each square centimetre; 1 mW on a square centimetre for 1 s gives 1 mJ: find the time the parcel must spend in the light, in seconds',
  (p,x)=>qd(x,Q(p.i)),
  (p,x)=>V_r17chme18(qd(x,Q(p.i)),[[qm(x,Q(p.i)),'the dose is multiplied by the light power'],[qd(x,Q(p.i*1000)),'the milliwatts are taken as watts'],[qd(x,Q(p.i*60)),'the time is found in minutes but called seconds'],[x,'the dose is read as the time']]));
/* light-dose: the time needed in the light to the chamber's working volume, flow times time */
T('17·chme18.chamber','17·chme18','seconds','cubic metres','the light-dose technique',
  q=>{ if(!P_r17chme18(q)||qf(q.v)>600) return null; const f=pk([Q(1,2),Q(1,4),Q(3,4),Q(3,2)].filter(f=>OK_r17chme18(qm(q.v,f)))); return f?{f}:null; },
  p=>'that is the time each parcel of water must spend in the ultraviolet light, and the works sends '+DS_r17chme18(p.f)+' m³ a second through the chamber: find the chamber’s working volume, in cubic metres',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r17chme18(qm(x,p.f),[[qd(x,p.f),'the time is divided by the flow'],[qm(qm(x,p.f),Q(60)),'the flow is taken a minute, not a second'],[x,'the time is read as the volume'],[qm(x,qm(p.f,Q(2))),'the flow is counted twice, in and out']]));
/* ozone-count: cubic metres of water to the grams of ozone dosed, mg/L being grams a cubic metre */
T('17·chme18.ozone','17·chme18','cubic metres','grams','the ozone-count technique',
  q=>{ if(!P_r17chme18(q)) return null; const d=pk([Q(2),Q(3,2),Q(5,2),Q(3)].filter(d=>OK_r17chme18(qm(q.v,d)))); return d?{d}:null; },
  p=>'that is water dosed with ozone at '+DS_r17chme18(p.d)+' mg/L, enough to cover what the water uses at once and leave the level wanted; a mg/L is a gram in each cubic metre: find the ozone dosed, in grams',
  (p,x)=>qm(x,p.d),
  (p,x)=>V_r17chme18(qm(x,p.d),[[qm(x,qm(p.d,Q(1000))),'each cubic metre is taken as a litre’s worth of milligrams a thousand times over'],[qm(x,qd(p.d,Q(1000))),'the milligrams are turned into grams but the litres are left'],[qm(x,Q(4,5)),'the level left after what is used at once, 0.8 mg/L, is dosed'],[qd(x,p.d),'the water is divided by the dose']]));
/* ozone-count: kilograms of ozone to the electricity that makes it, about 10 kWh a kilogram */
T('17·chme18.power','17·chme18','kilograms','kilowatt-hours','the ozone-count technique',
  q=>P_r17chme18(q)&&qf(q.v)<=5000&&OK_r17chme18(qm(q.v,Q(10)))?{}:null,
  ()=>'that is ozone made on site from oxygen between tubes at a high voltage, about 10 kWh for each kilogram of ozone: find the electricity it takes, in kilowatt-hours',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r17chme18(qm(x,Q(10)),[[qd(x,Q(10)),'the kilograms are divided by the energy a kilogram'],[qm(x,Q(100)),'the energy is put on the oxygen fed, ten times the ozone'],[qm(x,Q(10000)),'the kilowatt-hours are counted as watt-hours']]));
/* ozone-count: kilograms of ozone to kilograms of oxygen fed, a tenth of it by mass leaving as ozone */
T('17·chme18.oxygen','17·chme18','kilograms','kilograms','the ozone-count technique',
  q=>P_r17chme18(q)&&qf(q.v)<=5000&&OK_r17chme18(qm(q.v,Q(10)))?{}:null,
  ()=>'that is ozone a works makes, and about a tenth of the oxygen fed by mass leaves as ozone: find the oxygen fed, in kilograms',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r17chme18(qm(x,Q(10)),[[qd(x,Q(10)),'the ozone is divided by ten, not multiplied'],[qm(x,Q(9)),'only the oxygen that does not become ozone is counted'],[qm(x,Q(10,9)),'the ozone is taken as nine tenths of the feed']]));
/* energy-per-tenfold: cubic metres treated to lamp energy, the energy per tenfold times the tenfold cuts */
T('17·chme18.eeo','17·chme18','cubic metres','kilowatt-hours','the energy-per-tenfold technique',
  q=>{ if(!P_r17chme18(q)) return null; const c=pk([[Q(2,5),1,'30 parts down to 3'],[Q(2,5),2,'100 parts down to 1'],[Q(1,2),3,'1,000 parts down to 1'],[Q(3,10),2,'50 parts down to 0.5'],[Q(1,5),3,'2,000 parts down to 2']].filter(c=>OK_r17chme18(qm(q.v,qm(c[0],Q(c[1])))))); return c?{e:c[0],n:c[1],s:c[2]}:null; },
  p=>'that is water treated with ultraviolet and peroxide to cut a solvent from '+p.s+', and on the real water '+DS_r17chme18(p.e)+' kWh a cubic metre cuts it tenfold: find the lamp energy, in kilowatt-hours',
  (p,x)=>qm(x,qm(p.e,Q(p.n))),
  (p,x)=>V_r17chme18(qm(x,qm(p.e,Q(p.n))),[[qm(x,p.e),'one tenfold cut is costed, whatever the cut'],[qm(x,Q(p.n)),'the energy per tenfold is left out'],[qm(x,qm(p.e,Q(Math.pow(10,p.n)))),'the energy is taken to grow with the cut itself, not its log'],[qm(x,qm(p.e,Q(p.n+1))),'one tenfold cut too many is counted']]));
/* iron-and-manganese: the iron's half-life in minutes to the time to cut it by a power of two, half-life times the halvings */
T('17·chme18.iron','17·chme18','minutes','minutes','the iron-and-manganese technique',
  q=>{ if(!P_r17chme18(q)||qf(q.v)>120) return null; const c=pk([[2,'3 mg/L to 0.75'],[3,'2 mg/L to 0.25'],[4,'4 mg/L to 0.25'],[5,'3.2 mg/L to 0.1']].filter(c=>OK_r17chme18(qm(q.v,Q(c[0]))))); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is the time in which dissolved iron in aerated well water halves, the iron left falling by the same share in each equal time; it is to be cut from '+p.s+': find the holding time, in minutes',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17chme18(qm(x,Q(p.n)),[[qm(x,Q(Math.pow(2,p.n))),'the fold of the cut is taken as the halvings'],[qm(x,Q(p.n-1)),'one halving too few is counted'],[qm(x,Q(Math.pow(2,p.n-1))),'the iron is taken to fall in a straight line'],[qd(x,Q(p.n)),'the half-life is divided by the halvings']]));
/* iron-and-manganese: minutes of holding to the holding tank, flow in cubic metres an hour over 60 */
T('17·chme18.tank','17·chme18','minutes','cubic metres','the iron-and-manganese technique',
  q=>{ if(!P_r17chme18(q)||qf(q.v)>240) return null; const f=pk([400,300,600,120,240].filter(f=>OK_r17chme18(qm(q.v,Q(f,60))))); return f?{f}:null; },
  p=>'that is the time aerated well water must be held for its iron to turn to specks, and the plant treats '+p.f+' m³ an hour: find the holding tank’s volume, in cubic metres',
  (p,x)=>qm(x,Q(p.f,60)),
  (p,x)=>V_r17chme18(qm(x,Q(p.f,60)),[[qm(x,Q(p.f)),'the minutes are taken as hours'],[qd(Q(p.f*60),x),'the flow is divided by the time'],[qm(x,Q(p.f*60)),'the flow a minute is taken as sixty times the flow an hour']]));
/* iron-and-manganese: grams of manganese to the grams of oxidiser, permanganate 1.92 or chlorine 1.29 a gram */
T('17·chme18.mn','17·chme18','grams','grams','the iron-and-manganese technique',
  q=>{ if(!P_r17chme18(q)) return null; const m=pk([['permanganate',Q(48,25),Q(129,100)],['chlorine',Q(129,100),Q(48,25)]].filter(m=>OK_r17chme18(qm(q.v,m[1])))); return m?{s:m[0],r:m[1],o:m[2]}:null; },
  p=>'that is dissolved manganese in well water, which air hardly oxidises, so it is dosed with '+p.s+' at '+DS_r17chme18(p.r)+' mg for each mg of manganese: find the '+p.s+' dosed, in grams',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17chme18(qm(x,p.r),[[qm(x,p.o),'the other oxidiser’s ratio is used'],[qd(x,p.r),'the manganese is divided by the ratio'],[qm(x,Q(7,50)),'the 0.14 of oxygen for iron is used'],[x,'one gram of oxidiser is taken for each gram of manganese']]));
/* arsenic: grams an iron bed can hold to its life in hours, times the share used, over the arsenic arriving each hour */
T('17·chme18.bed','17·chme18','grams','hours','the arsenic technique',
  q=>{ if(!P_r17chme18(q)||qf(q.v)>50000) return null; const c=pk([[25,50],[20,50],[40,25],[10,100],[25,20],[50,40]].filter(([c,f])=>OK_r17chme18(qd(qm(q.v,Q(3,5)),Q(c*f,1000))))); return c?{c:c[0],f:c[1],a:Q(c[0]*c[1],1000)}:null; },
  p=>'that is the arsenic a bed of iron hydroxide grains can hold; the water brings '+p.c+' µg/L of arsenic at '+p.f+' m³ an hour, which is '+DS_r17chme18(p.a)+' g an hour, and about 0.6 of the bed is used before the front breaks through: find the bed’s life, in hours',
  (p,x)=>qd(qm(x,Q(3,5)),p.a),
  (p,x)=>V_r17chme18(qd(qm(x,Q(3,5)),p.a),[[qd(x,p.a),'the share used before breakthrough is left out'],[qd(qm(x,Q(2,5)),p.a),'the share left unused is taken'],[qm(qm(x,Q(3,5)),p.a),'the hold is multiplied by the arsenic arriving'],[qd(qm(x,Q(3,5)),Q(p.c*p.f)),'the micrograms are not turned into grams']]));
//@src
S('17·chme18.s_water','17·chme18','cubic metres','a day’s water treated',()=>{ const n=pk([1000,2000,5000,10000,400]), w=pk(WHO); return {v:Q(n),story:w+' reads a waterworks’ meter at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres treated today.'}; });
S('17·chme18.s_arsenic','17·chme18','grams','an iron bed’s hold',()=>{ const n=pk([14400,6000,9000,12000,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a column test at '+AT()+' that a bed of iron grains can hold '+n.toLocaleString('en-US')+' grams of arsenic.'}; });
S('17·chme18.s_half','17·chme18','minutes','iron halving in aerated water',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' samples aerated well water at '+AT()+': its dissolved iron halves every '+n+' minutes.'}; });
