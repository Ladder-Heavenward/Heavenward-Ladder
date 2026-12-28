/* 12·chme How Is Natural Gas Made Ready for the Pipeline? (chemical engineering, rung 12). Techniques: envelope, water, glycol,
   dew-pointing, expander. Numbers only from the page: the dew point trapped between a clear and a misty reading, each test halving the
   trap; at 70 bar the gas holds at most 0.96 g of water a cubic metre at 38 °C, 0.54 at 27, 0.30 at 16, 0.15 at 4 and 0.11 at 0, the
   buyer allowing 0.11; 25 L of glycol for each kilogram of water; a valve chills about half a degree for each bar, a bar 100 kPa;
   about 2.5 kJ a kilogram for each degree, the wheel taking 60 kJ. Other drops and works in the sources are cases.
   No link beyond these: the envelope's greatest dropout is read off a measured table, not computed. */
//@nl
const W3_r12chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* envelope: the dew point trapped between a clear and a misty reading; each test at the middle halves the trap */
nl('12·chme.trap',{cite:'the envelope technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the first mist in a gas cell is trapped between a clear and a misty reading '+nm+' bar apart, and '+(p.k===1?'1 more test is made, at the middle of the trap;':p.k+' more tests are made, each at the middle of the trap left by the one before;')+' give the trap’s width after '+(p.k===1?'it':'them')+', in bar',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W3_r12chme(qd(x,Q(Math.pow(2,p.k))),[['one test too many is counted',qd(x,Q(Math.pow(2,p.k+1)))],['the first test is taken to halve nothing',qd(x,Q(Math.pow(2,p.k-1)))],['the trap is taken as cut into equal pieces, one more than the tests',qd(x,Q(p.k+1))],['each test is taken to take off a quarter of the first width',p.k<4?qm(x,Q(4-p.k,4)):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k===1?'':p.k===2?'²':'³')+' = '+r});
sd('12·chme.widths','12·chme','trap widths, in bar',()=>pick([10,20,25,40,50,100]));
//@st
const SI_r12chme=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r12chme=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||o.some(z=>qe(z[0],v))||(si&&!si(v))) continue; o.push([v,why]); } return o.slice(0,3); };
const kg_r12chme=v=>SI_r12chme(v,3,-6,3), L_r12chme=v=>SI_r12chme(v,0,-3,0);
/* water: thousands of cubic metres of gas to kilograms of water to take out, the most it holds less the buyer's 0.11 g a cubic metre */
T('12·chme.water','12·chme','thousand cubic metres','kilograms','the water technique',
  q=>{ const c=pk([[38,'0.96',Q(96,100)],[27,'0.54',Q(54,100)],[16,'0.30',Q(30,100)],[4,'0.15',Q(15,100)]].filter(c=>kg_r12chme(qm(q.v,qa(c[2],Q(-11,100)))))); return c?{T:c[0],t:c[1],h:c[2]}:null; },
  p=>'that is gas, counted at the open air’s pressure and 15 °C, that reaches a plant at 70 bar and '+p.T+' °C carrying all the water it can hold there, '+p.t+' g a cubic metre, and the buyer allows 0.11 g a cubic metre: find the kilograms of water to take out',
  (p,x)=>qm(x,qa(p.h,Q(-11,100))),
  (p,x)=>V3_r12chme(qm(x,qa(p.h,Q(-11,100))),[[qm(x,p.h),'all the water is taken out, the buyer’s allowance forgotten'],[qm(x,Q(11,100)),'the buyer’s allowance is taken as the water to remove'],[qm(x,qa(p.h,Q(11,100))),'the allowance is added, not taken off'],[qd(qm(x,qa(p.h,Q(-11,100))),Q(1000)),'the thousand cubic metres are taken as cubic metres']],kg_r12chme));
/* glycol: kilograms of water to take to litres of glycol to circulate, 25 L a kilogram */
T('12·chme.glycol','12·chme','kilograms','litres','the glycol technique',
  q=>L_r12chme(qm(q.v,Q(25)))?{}:null,
  ()=>'that is the water a glycol loop must take out of a gas, and the usual rule circulates 25 L of glycol for each kilogram of water: find the litres of glycol to pump',
  (p,x)=>qm(x,Q(25)),
  (p,x)=>V3_r12chme(qm(x,Q(25)),[[qd(x,Q(25)),'the water is divided by the rule'],[x,'one litre of glycol is taken for each kilogram'],[qm(x,Q(5,2)),'the rule is read as 2.5 litres']],L_r12chme));
/* dew-pointing: kilopascals of pressure let down through a valve to degrees of chilling, half a degree a bar */
T('12·chme.valve','12·chme','kilopascals','degrees','the dew-pointing technique',
  q=>nice(qd(q.v,Q(200)))&&qf(q.v)<=20000?{}:null,
  ()=>'that is the drop in pressure as gas is let down through a valve, and the gas cools by roughly half a degree for each bar, a bar being 100 kPa: find how many degrees it cools',
  (p,x)=>qd(x,Q(200)),
  (p,x)=>V3_r12chme(qd(x,Q(200)),[[qd(x,Q(100)),'a whole degree is taken for each bar'],[qd(x,Q(2)),'each kilopascal is taken as a bar'],[qd(x,Q(50)),'two degrees are taken for each bar']]));
/* expander: kilojoules of work each kilogram hands to the shaft to degrees colder than a valve, 2.5 kJ a kilogram for each degree */
T('12·chme.wheel','12·chme','kilojoules','degrees','the expander technique',
  q=>nice(qm(q.v,Q(2,5)))&&qf(q.v)<=1000?{}:null,
  ()=>'that is the work each kilogram of gas hands to a turbine’s shaft as it expands, which a valve would leave in the gas; the gas gives up about 2.5 kJ a kilogram for each degree it cools: find how many degrees colder than a valve the wheel leaves it',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V3_r12chme(qm(x,Q(2,5)),[[qm(x,Q(5,2)),'the work is multiplied by the 2.5'],[x,'one kilojoule is taken for each degree'],[qm(x,Q(1,25)),'the 2.5 is read as 25']]));
//@src
S('12·chme.s_flow','12·chme','thousand cubic metres','a day’s gas',()=>{ const n=pk([100,200,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' logs a day’s wet gas into a plant at '+AT()+': '+n+' thousand cubic metres, counted at the open air’s pressure.'}; });
S('12·chme.s_drop','12·chme','kilopascals','a drop across a valve',()=>{ const n=pk([1000,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' lets gas down through a valve at '+AT()+': the pressure falls by '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('12·chme.s_work','12·chme','kilojoules','work to a wheel',()=>{ const n=pk([30,45,50,60,75]), w=pk(WHO); return {v:Q(n),story:w+' reads off a turbine at '+AT()+' that each kilogram of gas hands '+n+' kilojoules to the shaft.'}; });
