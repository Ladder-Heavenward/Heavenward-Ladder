/* 9·chme9 How Much Crystal Does a Cooling Tank Give? (chemical engineering). Techniques: cooling-yield, wet-crystal, boil-or-cool,
   tube-and-ring, bed-growing, sun-pond, closed-pan. Numbers only from the page: sugar about 287 kg in 100 kg of water at 60 °C and
   200 at 20 °C; common salt about 36 at 20 °C and 39 at 100 °C, 0.38 kg of salt for each kg boiled off; a draw of 0.03 m³ a second
   (30 litres a second) over a ring of 6 m² rises at 5 mm a second (0.5 cm a second); a dry coast takes off about 1.5 m of water a year, a cubic metre of water about a
   tonne; each kg of steam boils about 4 kg in a row of four. The wet-crystal salts (make-up and curve) are made-up cases, said so,
   since the page's real one (64% salt, 55 to 20.7 kg) gives no exact small answer; other rows, rings, coasts and draws are cases.
   No link: bed-growing (the same draw-over-area speed as tube-and-ring, read at two heights; no new arithmetic). */
//@st
const V3_r09chme9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cooling-yield: kilograms of water in a full liquor to kilograms of crystal, (start − end) per 100 kg of water; the stuff rides as q.sub */
T('9·chme9.cool','9·chme9','kilograms','kilograms','the cooling-yield technique',
  (q,c)=>{ const M=[['sugar',287,200,60,20],['common salt',39,36,100,20]]; const m=q.sub?M.find(a=>a[0]===q.sub):pk(M); if(!m) return null; const v=qm(q.v,Q(m[1]-m[2],100)); return nice(v)?{sub:m[0],a:m[1],b:m[2],ta:m[3],tb:m[4]}:null; },
  p=>'that is the water in a full liquor of '+p.sub+', which holds about '+p.a+' kg in each 100 kg of water at '+p.ta+' °C and about '+p.b+' at '+p.tb+' °C; it is cooled from the first warmth to the second, and the crystal holds no water: find the crystal, in kilograms',
  (p,x)=>qm(x,Q(p.a-p.b,100)),
  (p,x)=>V3_r09chme9(qm(x,Q(p.a-p.b,100)),[[qm(x,Q(p.a,100)),'all that was dissolved is taken to come out'],[qm(x,Q(p.b,100)),'what the cool water still holds is given'],[qm(x,Q(p.a-p.b)),'the curve’s amount for each 100 kg is used for each kilogram']]));
/* wet-crystal: kilograms of water in a full liquor of a made-up salt to kilograms of wet crystal, x per 100 kg from c1 − s·x = c2(100 − (1 − s)x)/100 */
T('9·chme9.wet','9·chme9','kilograms','kilograms','the wet-crystal technique',
  q=>{ const c=pk([[Q(3,5),25,40],[Q(3,5),25,50],[Q(3,5),25,60],[Q(1,2),20,40],[Q(1,2),20,60],[Q(4,5),50,64],[Q(4,5),50,85]].filter(([s,b,a])=>nice(qm(q.v,Y_r09chme9(s,b,a))))); return c?{s:c[0],b:c[1],a:c[2]}:null; },
  p=>'that is the water in a full liquor of a made-up salt, which holds '+p.a+' kg in each 100 kg of water when hot and '+p.b+' kg when cooled; its crystals are '+qs(p.s)+' salt and the rest water locked inside them, so they take water from the liquor as they form: find the crystal, in kilograms',
  (p,x)=>qm(x,Y_r09chme9(p.s,p.b,p.a)),
  (p,x)=>V3_r09chme9(qm(x,Y_r09chme9(p.s,p.b,p.a)),[[qm(x,Q(p.a-p.b,100)),'the plain difference off the curve is taken, as if the crystals held no water'],[qd(qm(x,Q(p.a-p.b,100)),p.s),'the plain difference is taken as the salt and its locked-in water added on'],[qm(qm(x,Y_r09chme9(p.s,p.b,p.a)),p.s),'only the salt in the crystal is given']]));
function Y_r09chme9(s,b,a){ /* crystal per kg of water: (a − b) ÷ (100s − (1 − s)b) */ return qd(Q(a-b),qa(qm(Q(100),s),qm(qa(Q(1),qn(s)),Q(-b)))); }
/* boil-or-cool: kilograms of water boiled off a full common-salt brine to kilograms of salt, the curve's amount per 100 kg */
T('9·chme9.boil','9·chme9','kilograms','kilograms','the boil-or-cool technique',
  q=>{ const c=pk([38,39].filter(c=>nice(qm(q.v,Q(c,100))))); return c?{c}:null; },
  p=>'that is the water boiled off at one warmth from a full common-salt brine, which holds about '+p.c+' kg of salt in each 100 kg of water there; the water boiled away leaves behind all the salt it held: find the salt, in kilograms',
  (p,x)=>qm(x,Q(p.c,100)),
  (p,x)=>V3_r09chme9(qm(x,Q(p.c,100)),[[qm(x,Q(3,100)),'the cooling yield of 3 kg in each 100 kg is used instead'],[qm(x,Q(p.c)),'the curve’s amount for each 100 kg is used for each kilogram'],[qd(qm(x,Q(100)),Q(p.c)),'the water is divided by the salt it holds']]));
/* tube-and-ring: the upward speed wanted in a calm ring, in centimetres a second, to the draw in litres a second */
T('9·chme9.ring','9·chme9','centimetres a second','litres a second','the tube-and-ring technique',
  q=>{ const A=pk([2,4,5,6,8,10].filter(A=>nice(qm(q.v,Q(10*A))))); return A&&qf(q.v)<=20?{A}:null; },
  p=>'that is the upward speed wanted through the calm ring of a crystallizer, so that crystals settling slower than it are carried out; the ring is '+p.A+' square metres, the draw is the speed times the area, a litre is 1000 cubic centimetres and a square metre 10,000 square centimetres: find the draw, in litres a second',
  (p,x)=>qm(x,Q(10*p.A)),
  (p,x)=>V3_r09chme9(qm(x,Q(10*p.A)),[[qm(x,Q(p.A)),'the speed is multiplied by the square metres with no change of unit'],[qd(qm(x,Q(10)),Q(p.A)),'the speed is divided by the area, not multiplied'],[qm(x,Q(100*p.A)),'a litre is taken as 100 cubic centimetres']]));
/* sun-pond: tonnes of water to take off a year to square metres of pond, the net yearly evaporation in metres */
T('9·chme9.sun','9·chme9','tonnes','square metres','the sun-pond technique',
  q=>{ const e=pk([Q(1),Q(3,2),Q(2)].filter(e=>nice(qd(q.v,e)))); return e&&qf(q.v)<=40000?{e}:null; },
  p=>'that is the water a sea-salt works must take off each year; a cubic metre of water is about a tonne, and the coast takes off about '+qs(p.e)+' m of water a year, net of rain: find the pond area, in square metres, before any margin for strong brine drying slower',
  (p,x)=>qd(x,p.e),
  (p,x)=>V3_r09chme9(qd(x,p.e),[[qm(x,p.e),'the water is multiplied by the yearly depth'],[x,'the depth is left out, a tonne taken as a square metre'],[qd(x,qm(p.e,Q(1000))),'a cubic metre is taken as a kilogram of water']]));
/* closed-pan: kilograms of water to boil to kilograms of steam, the water over the number in the row */
T('9·chme9.steam','9·chme9','kilograms','kilograms','the closed-pan technique',
  q=>{ const n=pk([2,3,4,5,6].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the water to be boiled off a brine in a row of '+p.n+' closed crystallizers at falling pressure, the vapour of each heating the next, so each kilogram of steam boils about '+p.n+' kilograms: find the steam, in kilograms, before losses',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r09chme9(qd(x,Q(p.n)),[[x,'the steam is taken as the water to boil'],[qm(x,Q(p.n)),'the water is multiplied by the row'],[qd(x,Q(p.n+1)),'one vessel too many is counted in the row']]));
//@src
S('9·chme9.s_tank','9·chme9','kilograms','water in a cooling tank',()=>{ const n=pk([100,200,500,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' fills a cooling tank with a full liquor at '+AT()+'; it holds '+n.toLocaleString('en-US')+' kilograms of water.'}; });
S('9·chme9.s_sink','9·chme9','centimetres a second','crystals sinking in a jar',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' times the smallest crystals worth keeping sinking through liquor in a tall jar at '+AT()+': '+n+' centimetres a second.'}; });
