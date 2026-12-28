/* 16·marine How Do You Measure a Curved Hull? (boats and ships, rung 16). Techniques: lines-plan, offsets, Simpson's-multipliers,
   volume, float-point, float-height. Numbers only from the page: stations 10 m apart, waterlines 1.5 m apart; multipliers 1, 4, 2, …,
   4, 1 (their sum 3 times the spaces); a waterplane twice the one-side sum, 1380 m²; sinking a centimetre pushes aside the waterplane
   times 0.01 m; seawater 1.025 t a cubic metre; the float point as the sum of products times levers over the sum of products, times
   the spacing; the check formula T(5/6 − Cb/(3Cw)). Other spacings, sums, areas and shares are made-up cases.
   No link: the lines-plan technique (three views must agree) and the offsets technique (a table handed to the yard, faired first)
   give no amount to work with. */
//@nl
const W_r16marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* Simpson's multipliers: over an even count of spaces the multipliers 1, 4, 2, …, 4, 1 add to three times the spaces */
nl('16·marine.mults',{cite:'the Simpson’s-multipliers technique',mk:()=>({}),
  say:(p,x,nm)=>'a waterline is measured at stations '+nm+' equal spaces apart end to end, an even count, and each reading is given its Simpson’s multiplier 1, 4, 2, 4, …, 2, 4, 1; give the sum of all the multipliers',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=60?Q(3*n):null; },
  w:x=>{ const n=wh(x); return W_r16marine(Q(3*n),[['the shared ends are counted once, as 1, 4, 1, 4, …, 1',5*n/2+1],['every reading is given 4',4*(n+1)],['the stations are counted, not the spaces, so one pair too many is added',3*n+6],['every middle is given 4 and the ends 1, with no 2s',4*(n-1)+2]]); },
  ln:(x,p,r)=>'1 + 4 + 2 + … + 4 + 1 over '+qs(x)+' spaces = 3 × '+qs(x)+' = '+r});
/* float-point: the sum of products times levers over the sum of products, times the station spacing */
nl('16·marine.lcb',{cite:'the float-point technique',mk:()=>({S:pick([200,250,400,500,1000,2000]),h:pick([5,10,12,20])}),
  say:(p,x,nm)=>'a hull’s station areas times their Simpson’s multipliers add to '+p.S+', and those products times their levers in station spaces from midships add to '+nm+' toward the bow; the stations are '+p.h+' m apart: give how far forward of midships the float point lies, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.S))?qm(qd(x,Q(p.S)),Q(p.h)):null,
  w:(x,p)=>W_r16marine(qm(qd(x,Q(p.S)),Q(p.h)),[['the lever’s unit, one station space, is not put back',qd(x,Q(p.S))],['the sum is divided by the volume, the spacing over three times the products, not by the products',qd(qm(x,Q(3)),Q(p.S))],['the spacing is put below the line',qd(x,Q(p.S*p.h))],['the spacing over three is put back instead of the spacing',qm(qd(x,Q(p.S)),Q(p.h,3))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.S+' × '+p.h+' = '+r});
/* float-height: the same sum made with waterplanes, levers in waterline spaces up from the keel, times the waterline spacing */
nl('16·marine.kb',{cite:'the float-height technique',mk:()=>({S:pick([100,120,150,200,300]),s:pick([Q(3,2),Q(1),Q(2),Q(1,2)])}),
  say:(p,x,nm)=>'a hull’s waterplane areas times their Simpson’s multipliers add to '+p.S+', and those products times their levers in waterline spaces up from the keel add to '+nm+'; the waterlines are '+qs(p.s)+' m apart: give the float point’s height above the keel, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(4*p.S))?qm(qd(x,Q(p.S)),p.s):null,
  w:(x,p)=>W_r16marine(qm(qd(x,Q(p.S)),p.s),[['the lever’s unit, one waterline space, is not put back',qd(x,Q(p.S))],['the sum is divided by the volume, a third of the spacing times the products',qd(qm(x,Q(3)),Q(p.S))],['the spacing is put below the line',qd(qd(x,Q(p.S)),p.s)],['the products are put over the levers’ sum',qm(qd(Q(p.S),x),p.s)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.S+' × '+qs(p.s)+' = '+r});
sd('16·marine.sums','16·marine','counts of spaces and sums of products',()=>pick([pick([4,6,8,10,12]),pick([50,60,100,110,120,150,240,300,330,450])]));
//@st
const F_r16marine=a=>a.p/a.q;
const SI_r16marine=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16marine=v=>nice(v)&&SI_r16marine(v);
const ON_r16marine=v=>nice(v); /* units the walk never writes with a front part (tonnes, square or cubic metres, degrees, hours, bending): plain nice() is enough */
const V_r16marine=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16marine(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16marine=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16marine(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16marine=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* Simpson's multipliers: metres of the multiplied half-breadth sum to square metres of the whole waterplane, 2 × h/3 × sum */
T('16·marine.plane','16·marine','metres','square metres','the Simpson’s-multipliers technique',
  q=>{ if(F_r16marine(q.v)>2000) return null; const h=pk([10,12,6,9,15,5].filter(h=>ON_r16marine(qm(q.v,Q(2*h,3))))); return h?{h}:null; },
  p=>'that is the sum of a waterline’s half-breadths, each times its Simpson’s multiplier 1, 4, 2, 4, …, 2, 4, 1, at stations '+p.h+' m apart; the spacing over three times the sum gives one side: find the whole waterplane’s area in square metres',
  (p,x)=>qm(x,Q(2*p.h,3)),
  (p,x)=>VN_r16marine(qm(x,Q(2*p.h,3)),[[qm(x,Q(p.h,3)),'only one side is found; the half-breadths are not doubled'],[qm(x,Q(2*p.h)),'the spacing is not put over three'],[qm(x,Q(p.h,6)),'the pair’s length over six is used for the spacing over three, and one side only'],[qm(x,Q(2*p.h,6)),'the pair’s length over six is used for the spacing over three']]));
/* volume: square metres of the multiplied station-area sum to cubic metres of hull, h/3 × sum (the areas are already both sides) */
T('16·marine.vol','16·marine','square metres','cubic metres','the volume technique',
  q=>{ if(F_r16marine(q.v)>4000) return null; const h=pk([10,12,6,9,15,5,3].filter(h=>ON_r16marine(qm(q.v,Q(h,3))))); return h?{h}:null; },
  p=>'that is the sum of a hull’s station areas, each already doubled for both sides and times its Simpson’s multiplier 1, 4, 2, 4, …, 2, 4, 1, at stations '+p.h+' m apart along the ship: find the hull’s volume below that waterline in cubic metres',
  (p,x)=>qm(x,Q(p.h,3)),
  (p,x)=>VN_r16marine(qm(x,Q(p.h,3)),[[qm(x,Q(2*p.h,3)),'the station areas are doubled again, though each already covers both sides'],[qm(x,Q(p.h)),'the spacing is not put over three'],[qd(x,Q(3)),'the spacing is left out'],[qm(x,Q(p.h,6)),'the pair’s length over six is used for the spacing over three']]));
/* volume: cubic metres pushed aside to tonnes floated, seawater 1.025 t a cubic metre */
T('16·marine.disp','16·marine','cubic metres','tonnes','the volume technique',
  q=>{ if(F_r16marine(q.v)>9000) return null; const v=qm(q.v,Q(41,40)); return ON_r16marine(v)?{}:null; },
  ()=>'that is the volume of a hull below its waterline, and seawater weighs 1.025 tonnes a cubic metre: find the weight the hull floats, in tonnes',
  (p,x)=>qm(x,Q(41,40)),
  (p,x)=>VN_r16marine(qm(x,Q(41,40)),[[x,'fresh water’s tonne a cubic metre is used for the sea'],[qd(x,Q(41,40)),'the volume is divided by the density'],[qm(x,Q(41,4)),'the density is taken as 10.25'],[qm(x,Q(1025,10000)),'the density is taken as 0.1025']]));
/* Simpson's multipliers: square metres of whole waterplane to cubic metres pushed aside by sinking c centimetres */
T('16·marine.sink','16·marine','square metres','cubic metres','the Simpson’s-multipliers technique',
  q=>{ if(F_r16marine(q.v)>5000||F_r16marine(q.v)<20) return null; const c=pk([1,2,5,10].filter(c=>ON_r16marine(qm(q.v,Q(c,100))))); return c?{c}:null; },
  p=>'that is the area of a ship’s whole loaded waterplane, and near it her sides stand nearly upright, so sinking '+(p.c===1?'one more centimetre':p.c+' more centimetres')+' pushes aside the waterplane times that depth: find the water pushed aside, in cubic metres',
  (p,x)=>qm(x,Q(p.c,100)),
  (p,x)=>VN_r16marine(qm(x,Q(p.c,100)),[[qm(x,Q(p.c)),'the centimetres are not turned into metres'],[qm(x,Q(p.c,10)),'the centimetres are taken as tenths of a metre'],[qm(x,Q(p.c,200)),'the waterplane is halved again, as if it were one side'],[qm(x,Q(p.c,1000)),'the centimetres are taken as millimetres']]));
/* float-height: metres of draught to metres of float-point height by the check formula T(5/6 − Cb/(3Cw)) */
T('16·marine.check','16·marine','metres','metres','the float-height technique',
  (q,c)=>{ if(F_r16marine(q.v)>30||F_r16marine(q.v)<1) return null; const s=pk([[Q(3,4),Q(5,6)],[Q(2,3),Q(4,5)],[Q(1,2),Q(3,4)],[Q(3,5),Q(4,5)]].filter(([b,w])=>OK_r16marine(qm(q.v,qa(Q(5,6),qn(qd(b,qm(Q(3),w)))))))); return s?{b:s[0],w:s[1],k:qa(Q(5,6),qn(qd(s[0],qm(Q(3),s[1]))))}:null; },
  p=>'that is the draught of a hull whose block share, volume over the box of length, width and draught, is '+qs(p.b)+' and whose waterplane share is '+qs(p.w)+'; the quick check puts the float point the draught times five sixths less the block share over three times the waterplane share above the keel: find that height in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r16marine(qm(x,p.k),[[qm(x,Q(5,6)),'the shares are left out'],[qm(x,qd(p.b,qm(Q(3),p.w))),'only the shares’ part is given, not five sixths less it'],[qm(x,qa(Q(5,6),qd(p.b,qm(Q(3),p.w)))),'the shares’ part is added, not taken off'],[qm(x,qa(Q(5,6),qn(qd(p.b,p.w)))),'the three is left out under the waterplane share']]));
//@src
S('16·marine.s_hull','16·marine','cubic metres','a hull’s volume from the yard’s sums',()=>{ const n=pk([400,800,1200,2000,3600,4000,6000,7280]), w=pk(WHO); return {v:Q(n),story:w+' finishes the sums for a hull’s table of offsets at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres below the loaded waterline.'}; });
S('16·marine.s_plane','16·marine','square metres','a loaded waterplane',()=>{ const n=pk([300,600,800,1000,1200,1380,1600,2000]), w=pk(WHO); return {v:Q(n),story:w+' works out a ship’s loaded waterplane at '+AT()+': '+n.toLocaleString('en-US')+' square metres, both sides.'}; });
