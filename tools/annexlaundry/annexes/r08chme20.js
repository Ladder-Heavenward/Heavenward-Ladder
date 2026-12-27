/* 8·chme20 Why Does a Reaction That Behaves in a Flask Run Hot in a Plant? (reactors and catalysis, rung 8). Techniques:
   wall-to-volume, ratios, polymer-kettle, water-carried, loop, light-reactor, current-reactor. Numbers only from the page: the size
   ratio is the cube root of the volume ratio and the wall a litre falls by it; power a cubic metre held means N³D² held, so N goes as
   D^(−2/3); 670 kJ a kg joined over 1.8 kJ a kg a degree; a round pipe has 4 over its width of wall a cubic metre (0.6 m gives 6.7);
   half the light taken in each millimetre; 6 kA a square metre of electrode, two electrons for each 71 g of chlorine.
   No link: the water-carried technique adds water's 4.18 kJ a kg a degree, which leaves no exact warming (670 ÷ 10.16); the light
   reactor's moles of light (1000 ÷ 330 000) and the current reactor's 26.8 ampere-hours a mole are not exact either, so the light
   link counts the share absorbed and the current links stop at amps and start again at moles of electrons. */
//@nl
const W3_r08chme20=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CR_r08chme20=n=>{ const r=Math.round(Math.cbrt(n)); return r*r*r===n?r:null; };
/* wall-to-volume: a vessel of the same shape with v times the volume has 1 over the cube root of v of the wall a litre */
nl('8·chme20.wall',{cite:'the wall-to-volume technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant vessel has the same shape as a flask and '+nm+' times its volume; give its wall a litre as a share of the flask’s',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const a=CR_r08chme20(x.p), b=CR_r08chme20(x.q); return a&&b&&a<=12?Q(b,a):null; },
  w:x=>{ const a=CR_r08chme20(x.p), b=CR_r08chme20(x.q); if(!a||!b) return []; return W3_r08chme20(Q(b,a),[['the wall ratio is taken for the wall a litre',Q(a*a,b*b)],['the share is taken as one over the volume ratio',Q(x.q,x.p)],['the share is taken as one over the square of the size ratio',Q(b*b,a*a)],['the size ratio itself is given',Q(a,b)]]); },
  ln:(x,p,r)=>'size ratio ∛'+qs(x)+' = '+qs(Q(CR_r08chme20(x.p),CR_r08chme20(x.q)))+', wall a litre one over that = '+r});
/* ratios: power a cubic metre held, the turns a second go as the blade width to the power −2/3 */
nl('8·chme20.turns',{cite:'the ratios technique',mk:()=>pick([{k:8,c:4},{k:27,c:9},{k:64,c:16}]),
  say:(p,x,nm)=>'a flask’s stirrer runs at a speed of '+nm+' in turns a second, and the plant blade is '+p.k+' times as wide, the power a cubic metre held; give the plant blade’s turns a second',
  f:(x,p)=>qpos(x)?qd(x,Q(p.c)):null,
  w:(x,p)=>W3_r08chme20(qd(x,Q(p.c)),[['the tip speed is held instead, so the turns fall as the width',qd(x,Q(p.k))],['the turns are divided by the width ratio squared',qd(x,Q(p.k*p.k))],['the power is put the wrong way up, so the turns grow',qm(x,Q(p.c))],['the turns are divided by the cube root of the width ratio',qd(x,Q(Math.round(Math.cbrt(p.k))))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'^(−2/3) = '+qs(x)+' ÷ '+p.c+' = '+r});
/* light-reactor: half the light taken in each millimetre, so after n mm the share absorbed is 1 − (1/2)ⁿ */
nl('8·chme20.light',{cite:'the light-reactor technique',mk:()=>({}),
  say:(p,x,nm)=>'a light reactor has a gap of '+nm+' mm, and its liquid takes up half the light in each millimetre it passes; give the share of the light absorbed across the gap',
  f:x=>{ const n=wh(x); return n&&n<=3?qsub(Q(1),Q(1,Math.pow(2,n))):null; },
  w:x=>{ const n=wh(x); return W3_r08chme20(qsub(Q(1),Q(1,Math.pow(2,n))),[['the share left is given, not the share absorbed',Q(1,Math.pow(2,n))],['half is taken up once, whatever the gap',Q(1,2)],['the share taken is counted on the first light each time, so the halves are added',Q(n,2)],['the gap is taken as one layer of n halves',Q(1,2*n)]]); },
  ln:(x,p,r)=>'1 − (1/2)^'+qs(x)+' = '+r});
sd('8·chme20.ratios','8·chme20','volume ratios, turns a second and gaps',()=>pick([pick([Q(8),Q(27),Q(64),Q(125),Q(1000),Q(27,8),Q(64,27)]),pick([4,8,10,12,16,36]),pick([1,2,3])]));
//@st
const V3_r08chme20=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['square metres of wall a cubic metre']='square metre of wall a cubic metre';
/* polymer-kettle: heat given out as a kilogram joins to the no-loss warming, over the heat to warm a kilogram a degree */
T('8·chme20.warm','8·chme20','kilojoules','degrees','the polymer-kettle technique',
  q=>{ const f=q.v.p/q.v.q; if(f<=0||f>2000) return null; const c=pk([Q(9,5),Q(2),Q(5,2)].filter(c=>nice(qd(q.v,c)))); return c?{c}:null; },
  p=>'that is the heat given out as one kilogram of a small molecule joins into chains, and the batch takes '+(p.c.p/p.c.q)+' kJ to warm a kilogram one degree: find the no-loss warming, how far it would warm if no heat left, in degrees',
  (p,x)=>qd(x,p.c),
  (p,x)=>V3_r08chme20(qd(x,p.c),[[qm(x,p.c),'the heat is multiplied by the heat to warm a degree'],[qd(p.c,x),'the heat to warm a degree is divided by the heat given out'],[qd(x,qa(p.c,Q(209,25))),'twice its mass of water is counted in, as for beads, though the batch has none']]));
/* loop: a loop pipe's width in metres to its wall for each cubic metre, four over the width */
T('8·chme20.loop','8·chme20','metres','square metres of wall a cubic metre','the loop technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<=0||f>3) return null; const v=qd(Q(4),q.v); return nice(v)?{}:null; },
  p=>'that is the width of a round jacketed pipe in a loop reactor, and like a square channel a round pipe has four over its width of wall for each cubic metre: find its wall in square metres of wall a cubic metre',
  (p,x)=>qd(Q(4),x),
  (p,x)=>V3_r08chme20(qd(Q(4),x),[[qd(Q(2),x),'the width is taken as the radius'],[qm(x,Q(4)),'the four is multiplied by the width'],[qd(Q(1),x),'the four is left out'],[qd(Q(5),x),'the five faces of a cube tank are counted']]));
/* current-reactor: electrode area to the current, 6 kA for each square metre */
T('8·chme20.amps','8·chme20','square metres','amps','the current-reactor technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=16&&nice(qm(q.v,Q(6000)))?{}:null; },
  p=>'that is the electrode area of a membrane cell making chlorine from brine, and the current follows the area at 6 kA for each square metre: find the current in amps',
  (p,x)=>qm(x,Q(6000)),
  (p,x)=>V3_r08chme20(qm(x,Q(6000)),[[qm(x,Q(6)),'the kiloamps are left as amps'],[qd(Q(6000),x),'the current a square metre is divided by the area'],[qm(x,Q(12000)),'both electrodes’ areas are counted']]));
/* current-reactor: moles of electrons through a cell to grams of chlorine, two electrons for each 71 g */
T('8·chme20.cl','8·chme20','moles of electrons','grams','the current-reactor technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=2000&&nice(qm(q.v,Q(71,2)))?{}:null; },
  p=>'that is the moles of electrons passed through a brine cell, and each chlorine molecule, 71 g a mole, takes two electrons: find the chlorine made in grams',
  (p,x)=>qm(x,Q(71,2)),
  (p,x)=>V3_r08chme20(qm(x,Q(71,2)),[[qm(x,Q(71)),'one electron is taken for each chlorine molecule'],[qm(x,Q(142)),'the two electrons are multiplied in, not divided'],[qd(x,Q(71,2)),'the moles are divided by the weight']]));
//@src
S('8·chme20.s_cell','8·chme20','square metres','a membrane cell',()=>{ const c=pk([[Q(27,10),'2.7'],[Q(2),'2'],[Q(3),'3'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:c[0],story:w+' reads the plate on a chlorine cell at '+AT()+': each of its electrodes is '+c[1]+' square metres.'}; });
S('8·chme20.s_loop','8·chme20','metres','a loop reactor’s pipe',()=>{ const c=pk([[Q(3,5),'0.6'],[Q(1,2),'0.5'],[Q(4,5),'0.8']]), w=pk(WHO); return {v:c[0],story:w+' walks the loop reactor at '+AT()+': its jacketed pipe is '+c[1]+' m wide.'}; });
S('8·chme20.s_charge','8·chme20','moles of electrons','a brine cell’s hour',()=>{ const n=pk([100,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' reads a brine cell’s meter at '+AT()+': in an hour it passed '+n+' moles of electrons.'}; });
