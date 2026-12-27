/* 8·chme How Much Heat Does a Stream Carry In and Out? (balances). Techniques: stream-balance, steam-table, flash, reaction-heat,
   unit-change, units-check. Numbers only from the page: liquid water 83.9 kJ/kg at 20 °C, 209.3 at 50, 251.1 at 60, 334.9 at 80,
   419 at 100; steam table rows 1.013 bar (419, 2676, 2257), 5 bar (640, 2748, 2108), 10 bar (763, 2778, 2015); 57 kJ for each mole
   of water made by acid and base; 3600 seconds an hour, a kilojoule a second a kilowatt; a British thermal unit 1.055 kJ; a rise of
   9 °F is a rise of 5 °C.
   No link: the flash technique’s shares come from the table’s heat to boil, 2257 = 37 × 61, so no share is a small fraction; the
   British thermal units are left out: 1.055 is 211/200, so no thermal-unit figure that a walk hands in converts to a nice amount
   (only a source could feed it, and a station only a source reaches is never drawn); the
   units-check technique’s weir rule takes a power three halves and a square root of a non-square (0.3048), past what the rung can
   give exactly. */
//@nl
const W3_r08chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* steam-table: between two rows, read along the straight line; the share of the way from the row below */
const ROWS_r08chme=t=>{ const R=[20,50,60,80,100], lo=R.filter(r=>r<t).pop(), hi=R.find(r=>r>t); return lo!==undefined&&hi!==undefined?[lo,hi]:null; };
nl('8·chme.between',{cite:'the steam-table technique',mk:()=>({}),
  say:(p,x,nm)=>{ const r=ROWS_r08chme(wh(x))||[0,0]; return 'a steam table lists liquid water at '+r[0]+' °C and at '+r[1]+' °C, and the heat content at '+nm+' °C is read along the straight line through those two rows; give the share of the way from the '+r[0]+' °C row to the '+r[1]+' °C row'; },
  f:x=>{ const t=wh(x), r=t?ROWS_r08chme(t):null; return r?Q(t-r[0],r[1]-r[0]):null; },
  w:x=>{ const t=wh(x), r=ROWS_r08chme(t); return W3_r08chme(Q(t-r[0],r[1]-r[0]),[['the share is measured from the upper row',Q(r[1]-t,r[1]-r[0])],['the temperature is shared by the upper row’s',Q(t,r[1])],['the gap from the lower row is shared by the lower row',Q(t-r[0],r[0])]]); },
  ln:(x,p,r)=>{ const q=ROWS_r08chme(wh(x)); return '('+qs(x)+' − '+q[0]+') ÷ ('+q[1]+' − '+q[0]+') = '+r; }});
/* reaction-heat: moles of water made from litres of waste at a strength of acid, then 57 kJ each, here as moles a litre to kJ a litre */
nl('8·chme.perlitre',{cite:'the reaction-heat technique',mk:()=>({}),
  say:(p,x,nm)=>'waste water with '+nm+' moles of strong acid in each litre is cancelled by a strong base, each mole of water made giving out about 57 kJ; give the heat given out for each litre, in kJ',
  f:x=>qpos(x)&&qlt(x,Q(11))?(qm(x,Q(57)).q<=12&&qm(x,Q(57)).p<=999?qm(x,Q(57)):null):null,
  w:x=>W3_r08chme(qm(x,Q(57)),[['the moles are divided by 57',qd(x,Q(57))],['two moles of water are counted for each mole of acid',qm(x,Q(114))],['the 57 kJ is taken as the heat for each litre',Q(57)]]),
  ln:(x,p,r)=>qs(x)+' × 57 = '+r+' kJ'});
sd('8·chme.temps','8·chme','temperatures and strengths',()=>pick([pick([55,52,58,30,40,50,90,70]),pick([Q(1,5),Q(1,2),1,2,Q(1,10)])]));
//@st
['kilowatts','kilograms of water a second','degrees risen','Fahrenheit degrees risen','kilojoules of heat','moles'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
SING['degrees risen']=SING['degrees risen']||'degree risen'; SING['Fahrenheit degrees risen']=SING['Fahrenheit degrees risen']||'Fahrenheit degree risen';
const V3_r08chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stream-balance: flow times (heat content out less heat content in) is the duty */
T('8·chme.duty','8·chme','kilograms of water a second','kilowatts','the stream-balance technique',
  q=>{ const R=[[20,'83.9',839],[50,'209.3',2093],[60,'251.1',2511],[80,'334.9',3349],[100,'419',4190]], pr=[];
    R.forEach(a=>R.forEach(b=>{ if(a[0]<b[0]) pr.push([a,b]); })); const c=pk(pr.filter(([a,b])=>{ const v=qm(q.v,Q(b[2]-a[2],10)); return nice(v)&&qf(q.v)<=20; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is a steady flow of water warmed from '+p.a[0]+' °C to '+p.b[0]+' °C in a heater, and the steam table gives liquid water '+p.a[1]+' kJ/kg at '+p.a[0]+' °C and '+p.b[1]+' at '+p.b[0]+' °C: find the heater’s duty, in kilowatts',
  (p,x)=>qm(x,Q(p.b[2]-p.a[2],10)),
  (p,x)=>V3_r08chme(qm(x,Q(p.b[2]-p.a[2],10)),[[qm(x,Q(p.b[2],10)),'only the heat carried out is counted'],[qm(x,Q(p.b[2]+p.a[2],10)),'the heat carried in is added, not taken off'],[Q(p.b[2]-p.a[2],10),'the flow is left out'],[qm(x,Q(p.b[0]-p.a[0])),'the degrees risen are taken as the kilojoules']]));
/* steam-table: steam condensing to liquid at its own pressure gives the heat to boil, for each kilogram */
T('8·chme.steam','8·chme','kilograms','kilojoules of heat','the steam-table technique',
  q=>{ const c=pk([['1.013',2676,419],['5',2748,640],['10',2778,763]].filter(c=>{ const v=qm(q.v,Q(c[1]-c[2])); return nice(v)&&qf(v)<=60000; })); return c?{bar:c[0],hs:c[1],hl:c[2]}:null; },
  p=>'that is a mass of steam at '+p.bar+' bar that condenses in a coil and leaves as liquid at the same pressure; the steam table gives the steam '+p.hs+' kJ/kg and the liquid '+p.hl+' kJ/kg: find the heat it gives, in kilojoules',
  (p,x)=>qm(x,Q(p.hs-p.hl)),
  (p,x)=>V3_r08chme(qm(x,Q(p.hs-p.hl)),[[qm(x,Q(p.hs)),'each kilogram is taken to give the steam’s whole heat content'],[qm(x,Q(p.hl)),'the liquid’s heat content is taken as the heat given'],[qm(x,Q(p.hs+p.hl)),'the two columns are added']]));
/* stream-balance: a water flow in litres a minute as kilograms a second, a litre of water weighing a kilogram */
T('8·chme.flow','8·chme','litres a minute','kilograms of water a second','the stream-balance technique',
  q=>{ const v=qd(q.v,Q(60)); return nice(v)&&qf(v)<=50?{}:null; },
  ()=>'that is a steady flow of water into a heater, a litre of water weighing a kilogram and a minute being 60 seconds; a balance on the heater counts the flow in kilograms each second: find it in kilograms of water a second',
  (p,x)=>qd(x,Q(60)),
  (p,x)=>V3_r08chme(qd(x,Q(60)),[[qm(x,Q(60)),'the minute is multiplied in, not divided'],[x,'the litres a minute are taken as kilograms a second'],[qd(x,Q(3600)),'a minute is taken as 3600 seconds']]));
/* reaction-heat: each mole of water made by strong acid and base gives out about 57 kJ */
T('8·chme.react','8·chme','moles','kilojoules of heat','the reaction-heat technique',
  q=>{ const v=qm(q.v,Q(57)); return nice(v)&&qf(v)<=60000?{}:null; },
  ()=>'that is the water made as a strong acid in a waste stream meets the strong base dosed to cancel it, each mole giving out about 57 kilojoules: find the heat given out, in kilojoules',
  (p,x)=>qm(x,Q(57)),
  (p,x)=>V3_r08chme(qm(x,Q(57)),[[qd(x,Q(57)),'the moles are divided by 57'],[qm(x,Q(114)),'two moles of water are counted for each mole of acid'],[qa(x,Q(57)),'57 is added to the moles']]));
/* reaction-heat: heat given out each hour is a duty in kilowatts, a kilojoule a second */
T('8·chme.hourly','8·chme','kilojoules of heat','kilowatts','the reaction-heat technique',
  (q,c)=>{ const t=pk([[3600,'hour','an hour is 3600 seconds'],[60,'minute','a minute is 60 seconds']].filter(t=>{ const v=qd(q.v,Q(t[0])); return nice(v)&&qf(v)>=1; })); return t?{s:t[0],u:t[1],t:t[2]}:null; },
  p=>'that is the heat a reaction gives out in a tank each '+p.u+', and a cooler must carry it off as it comes; a kilowatt is a kilojoule each second and '+p.t+': find the duty in kilowatts',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V3_r08chme(qd(x,Q(p.s)),[[qd(x,Q(p.s===3600?60:3600)),p.s===3600?'an hour is taken as 60 seconds':'a minute is taken as an hour'],[qd(x,Q(1000)),'the kilojoules are divided by 1000'],[qm(x,Q(p.s)),'the heat is multiplied by the seconds']]));
/* unit-change: a rise changes by the size of the degree alone, 9 °F for 5 °C */
T('8·chme.rise','8·chme','degrees risen','Fahrenheit degrees risen','the unit-change technique',
  q=>{ const v=qm(q.v,Q(9,5)); return nice(v)&&qf(q.v)<=500?{}:null; },
  ()=>'that is a temperature rise in Celsius degrees, to be set beside an old American chart; a rise changes by the size of the degree alone, 5 °C to 9 °F, never by the shift of zero: find it in Fahrenheit degrees risen',
  (p,x)=>qm(x,Q(9,5)),
  (p,x)=>V3_r08chme(qm(x,Q(9,5)),[[qa(qm(x,Q(9,5)),Q(32)),'32 is added, as if the rise were a temperature'],[qm(x,Q(5,9)),'the degree sizes are put the wrong way up'],[x,'the rise is taken as the same in both']]));
//@src
S('8·chme.s_warm','8·chme','degrees risen','a stream warmed',()=>{ const n=pk([5,10,15,20,30,60]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that a stream of cooling water leaves '+n+' degrees warmer than it came in.'}; });
S('8·chme.s_steam','8·chme','kilograms','steam condensed in a coil',()=>{ const n=pk([2,4,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' weighs the liquid that drained from a steam coil during a run at '+AT()+': '+n+' kilograms of condensed steam.'}; });
S('8·chme.s_heat','8·chme','kilojoules of heat','heat from a tank',()=>{ const n=pk([3600,7200,18000,36000,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the heat an effluent tank gives out as it runs: '+n.toLocaleString('en-US')+' kilojoules.'}; });
S('8·chme.s_flow','8·chme','kilograms of water a second','water through a heater',()=>{ const n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' reads the flow meter on a heater’s water line at '+AT()+': '+n+' '+(n===1?'kilogram':'kilograms')+' of water a second.'}; });
S('8·chme.s_acid','8·chme','moles','acid cancelled in a tank',()=>{ const n=pk([100,200,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' works out the acid cancelled in an effluent tank at '+AT()+' in an hour: '+n.toLocaleString('en-US')+' moles.'}; });
