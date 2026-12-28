/* 16·meas How Does a Microscope Measure What It Shows? (measuring instruments, rung 16). Techniques: eyepiece-scale, useful-power,
   smallest-detail, screw-and-focus, grid. Numbers only from the page: a slide ruler of 10 µm divisions, 80 eyepiece divisions = 24 slide
   divisions, 3.0 µm a division, a fibre of 7 divisions; a useful whole power of 500 to 1000 times the opening number (40×/0.65,
   100×/1.25); the smallest detail 0.61 λ over the opening number (0.55 and 0.45 µm light); a camera pixel over the power no more than
   half the smallest detail (6.5 µm, 40×); a depth through glass the focus travel times 1.52 (112 µm to 170 µm); squares of 10 µm and
   5 µm, 38 inside and 61 touching, the estimate inside plus half the edge squares. Water's bending power 4/3 is a textbook constant;
   other spans, objectives, pixels, travels and counts are made-up cases.
   All techniques linked; the like-edge rule (edge to like edge, so blur cancels) gives no amount of its own. */
//@nl
const W_r16meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* eyepiece-scale: micrometres a division, the slide-ruler span (s × 10 µm) over the eyepiece divisions it covers */
nl('16·meas.cal',{cite:'the eyepiece-scale technique',mk:()=>({s:pick([24,12,30,36,40,15,60])}),
  say:(p,x,nm)=>'under one objective, '+nm+' divisions of an eyepiece scale cover exactly '+p.s+' divisions of a slide ruler, each 10 micrometres; give the size on the slide of one eyepiece division, in micrometres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=100?Q(10*p.s,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas(Q(10*p.s,n),[['the slide divisions are not turned into micrometres',Q(p.s,n)],['the eyepiece divisions are put over the span',Q(10*n,p.s)],['each eyepiece division is taken as one micrometre',1],['the ratio is turned over and left in slide divisions',Q(n,p.s)]]); },
  ln:(x,p,r)=>p.s+' × 10 ÷ '+qs(x)+' = '+r});
/* useful-power: the largest eyepiece that adds no empty power, 1000 × opening number over the objective's power */
nl('16·meas.useful',{cite:'the useful-power technique',mk:()=>({a:pick([Q(13,20),Q(5,4),Q(1,4),Q(1,2),Q(19,20),Q(7,5),Q(1,10)])}),
  say:(p,x,nm)=>'an objective of '+nm+' times power has an opening number of '+qs(p.a)+', and a useful whole power runs up to about 1000 times the opening number: give the strongest eyepiece power that adds no empty power',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>200) return null; const r=qd(qm(p.a,Q(1000)),x); return qlt(Q(2),r)&&qlt(r,Q(60))?r:null; },
  w:(x,p)=>W_r16meas(qd(qm(p.a,Q(1000)),x),[['the bottom of the useful range, 500 times, is used',qd(qm(p.a,Q(500)),x)],['the objective’s own power is left out',qm(p.a,Q(1000))],['the opening number is left out',qd(Q(1000),x)]]),
  ln:(x,p,r)=>'1000 × '+qs(p.a)+' ÷ '+qs(x)+' = '+r});
/* grid: the usual estimate in squares, those inside plus half the edge squares */
nl('16·meas.est',{cite:'the grid technique',mk:()=>({e:pick([23,48,20,30,12,16,40])}),
  say:(p,x,nm)=>'an outline under a checked grid holds '+nm+' squares wholly inside it, and '+p.e+' more squares touch its edge without lying inside; give the usual estimate of its area, in squares',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=600?qa(x,Q(p.e,2)):null; },
  w:(x,p)=>W_r16meas(qa(x,Q(p.e,2)),[['the squares that touch are all counted',qa(x,Q(p.e))],['only the squares inside are counted',x],['half the edge squares are taken off the inside count, not added',qsub(x,Q(p.e,2))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.e+' ÷ 2 = '+r});
sd('16·meas.counts','16·meas','divisions, powers and squares counted',()=>pick([pick([20,40,60,80,100,48]),pick([4,10,20,40,60,100]),pick([38,172,50,100,120])]));
//@st
const F_r16meas=a=>a.p/a.q;
const SI_r16meas=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16meas=v=>nice(v)&&SI_r16meas(v);
const ON_r16meas=v=>nice(v); /* units the walk never writes with a front part (tonnes, square or cubic metres, degrees, hours, bending): plain nice() is enough */
const V_r16meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16meas(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16meas=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* eyepiece-scale: micrometres a checked division to micrometres across n divisions */
T('16·meas.span','16·meas','micrometres','micrometres','the eyepiece-scale technique',
  (q,c)=>{ if(F_r16meas(q.v)>50) return null; const n=pk([7,5,12,20,8,15].filter(n=>OK_r16meas(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the size on the slide of one division of an eyepiece scale, checked against a slide ruler under this objective, and a fibre spans '+p.n+' divisions with the ruler taken away: find the fibre’s width in micrometres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r16meas(qm(x,Q(p.n)),[[Q(p.n),'each division is taken as one micrometre'],[qm(x,Q(10*p.n)),'the slide ruler’s 10 micrometres are put in again'],[qd(Q(p.n),x),'the divisions are divided by the size of one']]));
/* smallest-detail: nanometres of wavelength to nanometres of smallest detail, 0.61 λ over the opening number */
T('16·meas.detail','16·meas','nanometres','nanometres','the smallest-detail technique',
  (q,c)=>{ if(F_r16meas(q.v)<300||F_r16meas(q.v)>800) return null; const a=pk([Q(5,4),Q(1,2),Q(1,4),Q(7,5),Q(1),Q(4,5)].filter(a=>OK_r16meas(qd(qm(q.v,Q(61,100)),a)))); return a?{a}:null; },
  p=>'that is the wavelength of the light under an objective with an opening number of '+D_r16meas(p.a)+'; two points closer than 0.61 times the wavelength over the opening number merge into one: find the smallest detail it can show, in nanometres',
  (p,x)=>qd(qm(x,Q(61,100)),p.a),
  (p,x)=>V_r16meas(qd(qm(x,Q(61,100)),p.a),[[qd(x,p.a),'the 0.61 is left out'],[qm(qm(x,Q(61,100)),p.a),'the opening number is multiplied, not divided'],[qd(qm(x,Q(122,100)),p.a),'the whole disc’s width is used, twice the radius']]));
/* smallest-detail: micrometres of camera pixel to micrometres on the slide, over the objective's power */
T('16·meas.pixel','16·meas','micrometres','micrometres','the smallest-detail technique',
  (q,c)=>{ if(F_r16meas(q.v)>30) return null; const M=pk([10,20,40,4,100,50].filter(M=>OK_r16meas(qd(q.v,Q(M))))); return M?{M}:null; },
  p=>'that is the size of one pixel of a camera behind a microscope whose objective has a power of '+p.M+', and the camera sees the objective’s picture with no eyepiece: find the size of one pixel on the slide, in micrometres, to set against half the smallest detail',
  (p,x)=>qd(x,Q(p.M)),
  (p,x)=>V_r16meas(qd(x,Q(p.M)),[[qm(x,Q(p.M)),'the pixel is multiplied by the power'],[qd(x,Q(10*p.M)),'an eyepiece of 10 is counted though the camera has none'],[qd(x,Q(2*p.M)),'the pixel is halved as well, mixing it up with half the smallest detail']]));
/* screw-and-focus: micrometres of focus travel to micrometres of depth seen through a clear layer, travel times its bending power */
T('16·meas.depth','16·meas','micrometres','micrometres','the screw-and-focus technique',
  (q,c)=>{ if(F_r16meas(q.v)>5000) return null; const k=pk([['glass',Q(38,25)],['water',Q(4,3)]].filter(([m,n])=>OK_r16meas(qm(q.v,n)))); return k?{m:k[0],n:k[1]}:null; },
  p=>'that is how far the fine focus knob turns between dust on the top and the bottom of a layer of '+p.m+', whose bending power is '+(p.m==='glass'?'1.52':'about 4/3')+', so the bottom looks nearer than it is: find the layer’s true depth in micrometres',
  (p,x)=>qm(x,p.n),
  (p,x)=>V_r16meas(qm(x,p.n),[[x,'the knob’s travel is taken as the depth, as for a step in air'],[qd(x,p.n),'the travel is divided by the bending power'],[qm(x,qm(p.n,Q(2))),'the depth is counted down and back up']]));
/* grid: micrometres of a checked square's side to the square micrometres of the usual area estimate (inside plus half the edge) */
T('16·meas.area','16·meas','micrometres','square micrometres','the grid technique',
  (q,c)=>{ if(F_r16meas(q.v)>50) return null; const k=pk([[38,61],[172,220],[20,32],[50,70],[12,24],[100,130]].filter(([a,b])=>ON_r16meas(qm(qm(q.v,q.v),Q(a+b,2))))); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is the side of each square of an eyepiece grid, checked against a slide ruler; an outline holds '+p.a+' squares wholly inside it and touches '+p.b+' squares in all: find the usual estimate of its area, the inside count plus half the edge squares, in square micrometres',
  (p,x)=>qm(qm(x,x),Q(p.a+p.b,2)),
  (p,x)=>VN_r16meas(qm(qm(x,x),Q(p.a+p.b,2)),[[qm(qm(x,x),Q(p.b)),'the touching count is used, the upper bound'],[qm(qm(x,x),Q(p.a)),'the inside count is used, the lower bound'],[qm(x,Q(p.a+p.b,2)),'the side is not squared'],[qm(qm(x,x),Q(p.a+p.b)),'the two counts are added, not averaged']]));
//@src
S('16·meas.s_light','16·meas','nanometres','a filter’s light',()=>{ const n=pk([450,500,550,600,650]), w=pk(WHO); return {v:Q(n),story:w+' sets a coloured filter under a microscope at '+AT()+': its light is '+n+' nanometres long.'}; });
S('16·meas.s_div','16·meas','micrometres','a checked scale',()=>{ const n=pk([2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' checks an eyepiece scale against a slide ruler at '+AT()+': one division is '+n+' micrometres on the slide.'}; });
