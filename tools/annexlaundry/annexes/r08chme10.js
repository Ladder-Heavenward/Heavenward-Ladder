/* 8·chme10 How Can Steam Be Recompressed and Boiled Again? (chemical engineering, rung 8). Techniques: squeeze, lift, falling-film,
   pumped-loop, steam-gate, return. Numbers only from the page: squeeze from 1.013 to 1.43 bar, 100 °C to 110 °C, about 85 kJ of work
   a kilogram, heat to boil 2257 and 2230 kJ/kg, heat ratio about 26; heater area = duty ÷ (2.5 × gap), gaps 5, 10, 20 (2, 4 and 15, within a few to
   about fifteen degrees, are cases), compressor about 24 kW a degree of gap at the picture's 6200 kW duty; pumped loop about 4 kJ/kg a degree,
   about 3 degrees a pass (2 and 4 are cases); a gate blowing 10 kg an hour, 24 × 365 hours a year; condensate 377 kJ/kg at 90 °C,
   town water 63 kJ/kg at 15 °C, 314 saved; the column's push 1000 × 10 × depth pascals (milk taken as water, as the page does).
   All techniques linked (falling-film through the push of the standing column it avoids). */
//@st
const V_r08chme10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qf(v)>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* squeeze: kilograms of vapour squeezed to the work it costs, about 85 kJ a kilogram for a lift from 100 °C to 110 °C */
T('8·chme10.work','8·chme10','kilograms','kilojoules of work','the squeeze technique',
  q=>q.v.p>0&&qf(q.v)<=44&&nice(qm(q.v,Q(85)))?{}:null,
  ()=>'that is vapour boiled off a liquid at 100 °C and squeezed by a compressor until it condenses at 110 °C, hot enough to boil the same liquid again; the maker’s chart gives about 85 kilojoules of work for each kilogram squeezed: find the work, in kilojoules',
  (p,x)=>qm(x,Q(85)),
  (p,x)=>V_r08chme10(qm(x,Q(85)),[[qm(x,Q(2230)),'the heat the vapour gives back as it condenses is taken as the work'],[qm(x,Q(2257)),'the heat to boil off plain steam is taken as the work'],[qm(x,Q(26)),'the heat ratio is used as the work for each kilogram'],[qd(x,Q(85)),'the vapour is divided by 85, not multiplied']]));
/* squeeze: kilojoules of compressor work to the heat it returns, heat ratio about 26 */
T('8·chme10.ratio','8·chme10','kilojoules of work','kilojoules of heat','the squeeze technique',
  q=>q.v.p>0&&qf(q.v)<=1100&&nice(qm(q.v,Q(26)))?{}:null,
  ()=>'that is the work a compressor spends squeezing vapour back into its own evaporator’s heater, and the heat ratio, the heat the vapour gives over the work it costs, is about 26: find the heat it gives back, in kilojoules',
  (p,x)=>qm(x,Q(26)),
  (p,x)=>V_r08chme10(qm(x,Q(26)),[[qd(x,Q(26)),'the ratio is turned round, work over heat'],[x,'the work is taken to come back as the same heat, as in a plain electric heater'],[qm(x,Q(85)),'the 85 kilojoules of work for each kilogram is used as the ratio'],[qm(x,Q(25)),'the work is taken off the heat given']]));
/* lift: kilowatts of heater duty to the heater's area, duty ÷ (2.5 × gap) */
T('8·chme10.area','8·chme10','kilowatts','square metres','the lift technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const g=pk([2,4,5,10,15,20].filter(g=>{ const v=qd(q.v,Q(5*g,2)); return nice(v)&&qf(v)>=1&&qf(v)<=9999; })); return g?{g}:null; },
  p=>'that is the duty of a vapour squeezer’s heater, whose squeezed vapour condenses '+p.g+' degrees hotter than the liquid boils; the heater passes about 2.5 kilowatts for each square metre and each degree of gap, so its area is the duty over 2.5 times the gap: find the area in square metres',
  (p,x)=>qd(x,Q(5*p.g,2)),
  (p,x)=>V_r08chme10(qd(x,Q(5*p.g,2)),[[qd(x,Q(5,2)),'the gap is left out'],[qd(x,Q(p.g)),'the 2.5 for each square metre and degree is left out'],[qd(x,qa(Q(5,2),Q(p.g))),'the 2.5 and the gap are added, not multiplied'],[qm(qd(x,Q(5,2)),Q(p.g)),'the area is taken to grow with the gap']]));
/* lift: degrees of gap to the compressor's work, about 24 kW a degree at the picture's duty */
T('8·chme10.lift','8·chme10','degrees','kilowatts','the lift technique',
  q=>q.v.p>0&&qf(q.v)<=40&&nice(qm(q.v,Q(24)))?{}:null,
  ()=>'that is the lift of a vapour squeezer whose heater has a duty of 6,200 kilowatts: the squeezed vapour condenses that many degrees hotter than the liquid boils, and for small lifts its compressor’s work grows in step with the lift, about 24 kilowatts for each degree: find the work in kilowatts',
  (p,x)=>qm(x,Q(24)),
  (p,x)=>V_r08chme10(qm(x,Q(24)),[[qd(Q(2400),x),'the work is taken to shrink as the lift grows, as the heater’s area does'],[qm(x,Q(240)),'the 240 kilowatts at a 10 degree gap is used for each degree'],[qm(qm(x,x),Q(24)),'the work is taken to grow as the square of the lift'],[qa(x,Q(24)),'the 24 kilowatts is added, not multiplied'],[qd(x,Q(24)),'the lift is divided by 24']]));
/* falling-film: metres of liquid standing in a tube to the extra push at its foot, 1000 × 10 × depth pascals */
T('8·chme10.column','8·chme10','metres','kilopascals','the falling-film technique',
  q=>q.v.p>0&&qf(q.v)<=20&&nice(qm(q.v,Q(10)))?{}:null,
  ()=>'that is the depth of milk standing in an old evaporator’s tubes, the very column a falling film avoids; milk weighs about 1000 kilograms a cubic metre, and the push of a column is the density times 10 times the depth, in pascals: find the extra push at the foot, in kilopascals',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r08chme10(qm(x,Q(10)),[[x,'the 10 is left out'],[qd(x,Q(100)),'the density is left out'],[qm(x,Q(10000)),'the pascals are not turned to kilopascals'],[qm(x,Q(100)),'the push is put in hundredths of a bar and read as kilopascals']]));
/* pumped-loop: kilowatts of duty to the flow round the loop, duty ÷ (4 × warming) */
T('8·chme10.loop','8·chme10','kilowatts','kilograms a second','the pumped-loop technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const w=pk([2,3,4].filter(w=>{ const v=qd(q.v,Q(4*w)); return nice(v)&&qf(v)>=1; })); return w?{w}:null; },
  p=>'that is the duty of a pumped-loop evaporator for a brine that crusts; the liquid may warm only '+p.w+' degrees each pass through the heater, or it would boil in the tubes, and each kilogram takes about 4 kilojoules for each degree: find the flow round the loop, in kilograms a second',
  (p,x)=>qd(x,Q(4*p.w)),
  (p,x)=>V_r08chme10(qd(x,Q(4*p.w)),[[qd(x,Q(4)),'the few degrees of warming are left out'],[qd(x,Q(p.w)),'the 4 kilojoules for each kilogram and degree are left out'],[qd(x,Q(4+p.w)),'the 4 and the degrees are added, not multiplied'],[qd(x,Q(2257)),'the heat to boil is used, as if the liquid boiled in the tubes']]));
/* steam-gate: kilograms of steam a gate stuck open blows in an hour to the kilograms in a year, 24 × 365 hours */
T('8·chme10.gate','8·chme10','kilograms','kilograms','the steam-gate technique',
  q=>q.v.p>0&&qf(q.v)<=11&&nice(qm(q.v,Q(8760)))?{}:null,
  ()=>'that is the steam a steam gate stuck open blows through its seat in one hour, every hour of the year, 24 hours a day for 365 days: find the steam it wastes in a year, in kilograms',
  (p,x)=>qm(x,Q(8760)),
  (p,x)=>V_r08chme10(qm(x,Q(8760)),[[qm(x,Q(24)),'only one day is counted'],[qm(x,Q(365)),'only one hour a day is counted'],[qm(x,Q(720)),'a month is counted, not the year'],[qm(x,Q(8760,1000)),'the year’s hours are taken as 8.76']]));
/* return: kilograms of condensate brought home to the heat saved, 377 − 63 = 314 kJ a kilogram */
T('8·chme10.home','8·chme10','kilograms','kilojoules of heat','the return technique',
  q=>q.v.p>0&&qf(q.v)<=220&&nice(qm(q.v,Q(314)))?{}:null,
  ()=>'that is condensate piped back from the steam gates to a boiler’s feed tank, where water at 90 °C holds about 377 kilojoules a kilogram and fresh town water at 15 °C holds 63: find the heat saved, in kilojoules',
  (p,x)=>qm(x,Q(314)),
  (p,x)=>V_r08chme10(qm(x,Q(314)),[[qm(x,Q(377)),'the fresh water’s heat is not taken off'],[qm(x,Q(63)),'the fresh water’s heat is taken as the saving'],[qm(x,Q(440)),'the two heats are added, not taken one from the other'],[qm(x,Q(75)),'the drop in temperature, 90 less 15, is used as the heat']]));
//@src
S('8·chme10.s_duty','8·chme10','kilowatts','an evaporator heater’s duty',()=>{ const n=pk([1200,2000,2400,3000,6000,6200]), w=pk(WHO); return {v:Q(n),story:w+' reads the duty of an evaporator’s heater off the plant’s sheet at '+AT()+': '+n.toLocaleString('en-US')+' kilowatts.'}; });
S('8·chme10.s_gate','8·chme10','kilograms','a steam gate stuck open',()=>{ const n=pk([2,3,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' listens to a steam gate stuck open at '+AT()+': it blows about '+n+' kilograms of steam through its seat in an hour.'}; });
