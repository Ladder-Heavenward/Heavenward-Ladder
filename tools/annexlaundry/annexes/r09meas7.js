/* 9·meas7 How Dense Is It? (measuring instruments, rung 9). Techniques: scale-float, warmth, bottle, hanging-weight, gas-squeeze,
   ringing-tube.
   Numbers only from the page: a float of 50 g with a stem of 0.5 cm², densities 1.000 to 1.200; a float true at 20 °C, salt brine losing
   about 0.0004 g/cm³ a degree; a 25 cm³ bottle weighing about 20 g empty; a cell of 50 cm³ and a second chamber of 25 cm³; a ringing
   tube whose swing time squared is a straight line in the density, fixed by air and water.
   Other float masses, stems, bottles, liquids, chambers, pressures and lines are made-up cases.
   New unit: grams a cubic centimetre (no density unit in the live web); the bottle link leads into it and the float link (and the
   bottle's walk back) lead out of it to millilitres and grams.
   The warmth technique is a number link counting in ten-thousandths of a gram a cubic centimetre, since corrections of 0.0004 a degree on
   readings like 1.168 need denominators far past what the web's exact fractions keep. */
//@nl
const W_r09meas7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* warmth: a float true at 20 °C read in a liquid at x °C; the correction added back is the liquid's loss a degree times the degrees */
nl('9·meas7.warm',{cite:'the warmth technique',mk:()=>({k:pick([2,3,4,4,5,6])}),
  say:(p,x,nm)=>'a scale float made true at 20 °C is read in a liquid at '+nm+' °C, and the liquid’s table says it loses '+p.k+' ten-thousandths of a gram a cubic centimetre for each degree it warms; give the correction to add back, in ten-thousandths',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>20&&t<=80&&p.k*(t-20)<=999?Q(p.k*(t-20)):null; },
  w:(x,p)=>{ const t=wh(x); return W_r09meas7(Q(p.k*(t-20)),[['the temperature itself is used, not the degrees past 20',Q(p.k*t)],['the loss for each degree is left out',Q(t-20)],['the loss a degree is added to the degrees, not multiplied',Q(p.k+t-20)],['the float’s own glass is corrected, at half the liquid’s rate',p.k%2===0?Q(p.k/2*(t-20)):null]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 20) × '+p.k+' = '+r});
/* ringing-tube: a line fixed by air (density about 0, T² = a) and water (density 1, T² = a + b), run backwards */
nl('9·meas7.ring',{cite:'the ringing-tube technique',mk:()=>({a:pick([4,5,6]),b:pick([1,2,3])}),
  say:(p,x,nm)=>'a ringing tube’s swing time squared is a straight line in the density of its filling: dry air, density near 0, gives '+p.a+' and water, density 1, gives '+(p.a+p.b)+'; a sample gives '+nm+': give its density in grams a cubic centimetre',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qsub(x,Q(p.a)),Q(p.b)); return qpos(v)&&qlt(v,Q(4))?v:null; },
  w:(x,p)=>W_r09meas7(qd(qsub(x,Q(p.a)),Q(p.b)),[['the air’s value is not taken off',qd(x,Q(p.b))],['the step from air to water is multiplied in, not divided',qm(qsub(x,Q(p.a)),Q(p.b))],['the slope is left out',qsub(x,Q(p.a))],['the water’s value is taken off, not the air’s',qd(qsub(x,Q(p.a+p.b)),Q(p.b))],['one filling is taken to fix the line through 0',qd(x,Q(p.a+p.b))]]),
  ln:(x,p,r)=>'ρ = ('+qs(x)+' − '+p.a+') ÷ '+p.b+' = '+r});
sd('9·meas7.reads','9·meas7','tube readings and temperatures',()=>pick([pick([22,23,24,25,26,28,30,32,35]),pick([5,6,7,8,9,10,11,Q(13,2),Q(15,2),Q(17,2)])]));
//@st
SING['grams a cubic centimetre']='gram a cubic centimetre';
const F_r09meas7=a=>a.p/a.q, qsub_r09meas7=(a,b)=>qa(a,qn(b));
const V_r09meas7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09meas7(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bottle: grams of sample filling a volume bottle of V cm³ to its density */
T('9·meas7.bottle','9·meas7','grams','grams a cubic centimetre','the bottle technique',
  q=>{ const c=pk([[10,15],[20,25],[25,20],[50,30]].filter(([V])=>{ const v=qd(q.v,Q(V)); return nice(v)&&F_r09meas7(v)>=0.5&&F_r09meas7(v)<=22; })); return c?{V:c[0],E:c[1]}:null; },
  p=>'that is the mass of a sample filling a volume bottle, the empty bottle’s '+p.E+' grams already taken off; the bottle’s pierced stopper fixes its volume at '+p.V+' cubic centimetres, found with water at the same temperature: find the sample’s density in grams a cubic centimetre',
  (p,x)=>qd(x,Q(p.V)),
  (p,x)=>V_r09meas7(qd(x,Q(p.V)),[[qd(Q(p.V),x),'the volume is put over the mass'],[qd(qa(x,Q(p.E)),Q(p.V)),'the empty bottle’s mass is put back in'],[qm(x,Q(p.V)),'the mass is multiplied by the volume'],[qd(qsub_r09meas7(x,Q(p.E)),Q(p.V)),'the empty bottle is taken off a second time']]));
/* scale-float: a liquid's density to the volume a float of m grams sinks under the surface, m ÷ ρ */
T('9·meas7.float','9·meas7','grams a cubic centimetre','millilitres','the scale-float technique',
  (q,c)=>{ if(F_r09meas7(q.v)<0.5||F_r09meas7(q.v)>20) return null; const m=pk([20,30,40,50,60,100,120,200].filter(m=>nice(qd(Q(m),q.v)))); return m?{m}:null; },
  p=>'that is the density of a liquid in which a sealed scale float of '+p.m+' grams floats, sinking until it pushes aside its own mass of liquid; a cubic centimetre is a millilitre: find the volume under the surface in millilitres',
  (p,x)=>qd(Q(p.m),x),
  (p,x)=>V_r09meas7(qd(Q(p.m),x),[[qm(Q(p.m),x),'the mass is multiplied by the density'],[Q(p.m),'the float is taken to push aside its own volume, as in water'],[qd(x,Q(p.m)),'the density is put over the mass']]));
/* scale-float: millilitres between two marks to the centimetres of stem between them, over the stem's area */
T('9·meas7.stem','9·meas7','millilitres','centimetres','the scale-float technique',
  q=>{ const c=pk([['0.5',Q(1,2)],['0.25',Q(1,4)],['1',Q(1)],['2',Q(2)]].filter(([t,A])=>{ const v=qd(q.v,A); return nice(v)&&F_r09meas7(v)<=40; })); return c?{t:c[0],A:c[1]}:null; },
  p=>'that is the change in a float’s volume under the surface between two marks on its stem, and the stem is '+p.t+' square centimetre'+(p.t==='1'?'':'s')+' across, a cubic centimetre being a millilitre: find how far apart the marks are, in centimetres',
  (p,x)=>qd(x,p.A),
  (p,x)=>V_r09meas7(qd(x,p.A),[[qm(x,p.A),'the volume is multiplied by the stem’s area'],[x,'the stem’s area is left out'],[qd(x,qm(p.A,p.A)),'the area is squared'],[qd(qd(x,p.A),Q(2)),'the change is halved between the two marks']]));
/* hanging-weight: the water loss in grams to the solid's volume, over the known liquid's density */
T('9·meas7.hang','9·meas7','grams','millilitres','the hanging-weight technique',
  q=>{ const c=pk([['4/5',Q(4,5)],['5/4',Q(5,4)],['6/5',Q(6,5)],['3/2',Q(3,2)],['9/10',Q(9,10)]].filter(([t,d])=>nice(qd(q.v,d))&&F_r09meas7(q.v)<=20000)); return c?{t:c[0],d:c[1]}:null; },
  p=>'that is the loss of a solid weighed in air and then hanging in a certified liquid of density '+p.t+' gram a cubic centimetre, the mass of liquid it pushes aside; a cubic centimetre is a millilitre: find the solid’s volume in millilitres',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r09meas7(qd(x,p.d),[[qm(x,p.d),'the loss is multiplied by the density'],[x,'the liquid is taken to be water'],[qd(qd(x,p.d),p.d),'the density is divided in twice']]));
/* gas-squeeze: the pressure left after spreading into the second chamber to the sample's volume, V_c − V_r p₂ ÷ (p₁ − p₂) */
T('9·meas7.gas','9·meas7','kilopascals','millilitres','the gas-squeeze technique',
  (q,c)=>{ const cs=[]; for(const [Vc,Vr] of [[50,25],[40,20],[100,50],[60,30]]) for(const p1 of [100,120,150,200,250,300,400,500]){ const d=qsub_r09meas7(Q(p1),q.v); if(!(d.p>0)) continue; const v=qsub_r09meas7(Q(Vc),qd(qm(Q(Vr),q.v),d)); if(nice(v)&&F_r09meas7(v)>=Vc/10) cs.push({Vc,Vr,p1}); } return pk(cs)||null; },
  p=>'that is the pressure above the room’s, at a steady temperature, after helium filled to '+p.p1+' kilopascals in a '+p.Vc+' cubic centimetre cell holding a powder is let spread into an empty '+p.Vr+' cubic centimetre chamber; the powder’s volume is the cell’s less the chamber’s times the new pressure over the drop: find it in millilitres',
  (p,x)=>qsub_r09meas7(Q(p.Vc),qd(qm(Q(p.Vr),x),qsub_r09meas7(Q(p.p1),x))),
  (p,x)=>{ const d=qsub_r09meas7(Q(p.p1),x); return V_r09meas7(qsub_r09meas7(Q(p.Vc),qd(qm(Q(p.Vr),x),d)),[[qsub_r09meas7(Q(p.Vc),qd(qm(Q(p.Vr),x),Q(p.p1))),'the first pressure is used for the drop'],[qd(qm(Q(p.Vr),x),d),'the cell’s empty room is given, not the powder'],[qsub_r09meas7(Q(p.Vc),qd(qm(Q(p.Vr),d),x)),'the new pressure and the drop are swapped'],[qsub_r09meas7(Q(p.Vc),Q(p.Vr)),'the pressures are left out']]); });
//@src
S('9·meas7.s_oil','9·meas7','grams','oil in a volume bottle',()=>{ const n=pk([18,20,22,23,24,25,45,46]), w=pk(WHO); return {v:Q(n),story:w+' weighs a pressed oil in a volume bottle at '+AT()+', the empty bottle taken off: '+n+' grams.'}; });
S('9·meas7.s_gas','9·meas7','kilopascals','a gas cell’s second reading',()=>{ const n=pk([40,50,60,75,80,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' lets the helium spread in a powder cell at '+AT()+' and reads the pressure above the room’s: '+n+' kilopascals.'}; });
