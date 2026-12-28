/* 18·bio Who Is Closest to Whom? (biology, rung 18). Techniques: dance-reading, clear-ring, safe-middle, notch-count,
   height-and-thinning, deep-wood, cell-size. Numbers only from the page: the sun at 135°, a run 45° right of up gives 180°; about one
   second of run a kilometre, the scale differing a little between colonies; a clear ring of 4 m met at (−2.4, 3.2), a 3-4-5 triangle;
   neighbours at 6 m on four sides give a square patch of 36 m², at 4 m one of 16; a notch 1 cm wide at 50 cm counts a tree within
   100 radii, 1 m² a hectare each; slopes 60% and −8% at 20 m give 13.6 m; the thinning line of slope −3/2; an edge strip of 100 m,
   a square of 1,000 m keeping 64 ha; mean cell areas rising in a straight line with the sides, zero near two, the mean cell at six.
   Other distances, scales, notches and areas are cases.
   No link: the shoelace area of a cell works on a list of corners, not on one amount; the shoulder line's sign is a yes or no. */
//@nl
const W3_r18bio=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r18bio=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* clear-ring: a handler's distance from an animal's shoulder by 18a2's distance, on a right triangle whose sides are exact */
nl('18·bio.ring',{cite:'the clear-ring technique',mk:()=>pick([{a:Q(3,4),d:Q(5,4)},{a:Q(4,3),d:Q(5,3)},{a:Q(5,12),d:Q(13,12)},{a:Q(12,5),d:Q(13,5)}]),
  say:(p,x,nm)=>'a handler stands '+nm+' m out to the side of a cow’s line of travel and '+qs(p.a)+' of that distance behind her shoulder line; give the handler’s distance from her shoulder, in metres, to set against her clear ring',
  f:(x,p)=>qpos(x)?ok_r18bio(qm(x,p.d)):null,
  w:(x,p)=>W3_r18bio(qm(x,p.d),[['the two sides are added, not squared, added and rooted',qm(x,qa(Q(1),p.a))],['only the distance out to the side is taken',x],['only the distance behind the shoulder is taken',qm(x,p.a)],['the smaller side is taken off the larger',qm(x,qlt(p.a,Q(1))?qsub(Q(1),p.a):qsub(p.a,Q(1)))]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + ('+qs(p.a)+' × '+qs(x)+')²) = '+qs(x)+' × '+qs(p.d)+' = '+r});
/* notch-count: each tree counted through a notch stands for the same trunk area a hectare, (half-width over arm)² of 10,000 m² */
nl('18·bio.basal',{cite:'the notch-count technique',mk:()=>pick([{w:1,a:50},{w:2,a:50},{w:3,a:50},{w:2,a:100},{w:1,a:25}]),
  say:(p,x,nm)=>'a forester turns once round on the spot with a card whose notch is '+p.w+' cm wide held '+p.a+' cm from the eye, and counts '+nm+' trunks wider than the notch; give the trunk area of the stand, in square metres a hectare',
  f:(x,p)=>{ const n=wh(x); return n?ok_r18bio(qm(Q(n),Q(10000*p.w*p.w,4*p.a*p.a))):null; },
  w:(x,p)=>{ const F=Q(10000*p.w*p.w,4*p.a*p.a); return W3_r18bio(qm(x,F),[['each counted tree is taken as one square metre a hectare',x],['the whole notch width is used, not half',qm(x,qm(F,Q(4)))],['the ratio is not squared',qm(x,Q(100*p.w,2*p.a))],['the count is divided by the factor',qd(x,F)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.w/2+' ÷ '+p.a+')² × 10,000 = '+r});
/* height-and-thinning: trees falling by a factor on the thinning line of slope −3/2 multiply the mean tree mass by that factor to the 3/2 */
nl('18·bio.thinf',{cite:'the height-and-thinning technique',mk:()=>({}),
  say:(p,x,nm)=>'a crowded stand of trees of one age loses trees until there are '+nm+' times fewer, moving along the thinning line of slope −3/2 on log paper; give the factor by which its mean tree mass is multiplied',
  f:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n||0)); return n&&n>=4&&r*r===n?ok_r18bio(Q(n*r)):null; },
  w:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n)); return W3_r18bio(Q(n*r),[['the mass is taken to rise in step with the loss',n],['the slope is taken as −2, so the factor is squared',n*n],['the slope 3/2 is multiplied in, not raised to',Q(3*n,2)],['the slope is taken as −1/2, so the root is taken',r]]); },
  ln:(x,p,r)=>qs(x)+' to the power 3/2 = '+Math.round(Math.sqrt(wh(x)))+'³ = '+r});
/* deep-wood: a square wood of side s, in hundreds of metres, keeps (s − 2e)² hectares once a strip e deep is taken off all round */
nl('18·bio.deep',{cite:'the deep-wood technique',mk:()=>({e:pick([1,1,Q(1,2)])}),
  say:(p,x,nm)=>'a square wood is '+nm+' hundred metres a side, and birds of its deep wood keep more than '+(p.e===1?'100':'50')+' m in from the edge; give its deep wood, in hectares',
  f:(x,p)=>{ const s=qsub(x,qm(Q(2),Q(p.e))); return qpos(x)&&qpos(s)?ok_r18bio(qm(s,s)):null; },
  w:(x,p)=>{ const e=Q(p.e), s=qsub(x,qm(Q(2),e)), t=qsub(x,e); return W3_r18bio(qm(s,s),[['the edge strip is not taken off at all',qm(x,x)],['the strip is taken off one side only',qm(t,t)],['the strip is taken off as four edge pieces with no corners shared',qsub(qm(x,x),qm(Q(4),qm(e,x)))],['the side less the strip is not squared',s]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 2 × '+qs(Q(p.e))+')² = '+r});
sd('18·bio.counts','18·bio','counts of trunks, side lengths and factors',()=>pick([pick([12,16,20,23,25,30]),pick([4,9,16,25,36]),pick([3,4,5,6,8,10]),pick([4,8,12,20])]));
//@st
const OK_r18bio=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r18bio=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18bio(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* dance-reading: the seconds of a waggle run to the kilometres to the food, by the colony's scale */
T('18·bio.dist','18·bio','seconds','kilometres','the dance-reading technique',
  q=>{ const s=pk([Q(1),Q(1),Q(3,4),Q(5,4),Q(1,2),Q(3,2)].filter(s=>OK_r18bio(qm(q.v,s),'kilometres')&&qf(q.v)<=12)); return s?{s}:null; },
  p=>'that is the time of a bee’s waggle run, and in her colony each second of run stands for '+qs(p.s)+' km to the food: find the distance to the food in kilometres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r18bio(qm(x,p.s),'kilometres',[[qd(x,p.s),'the time is divided by the scale'],[qm(x,qm(p.s,Q(2))),'the whole figure of eight is taken as two runs'],[qa(x,p.s),'the scale is added, not multiplied'],[x,'every colony is taken to run one second a kilometre']]));
/* dance-reading: the sun's bearing to the food's bearing, plus the run's angle clockwise from straight up */
T('18·bio.bearing','18·bio','degrees of angle','degrees of angle','the dance-reading technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<=0||q.v.p>=360) return null; const B=q.v.p, r=pk([30,45,60,90,120,135,150,210,240,270,300].filter(r=>(B+r)%360>0&&(B+r)%360!==r&&r!==B)); return r?{B,r}:null; },
  p=>'that is the sun’s bearing, clockwise from north, as a bee dances on the upright comb, straight up standing for the sun, with her run '+p.r+' degrees clockwise from straight up: find the food’s bearing in degrees',
  (p,x)=>Q((p.B+p.r)%360),
  (p,x)=>V_r18bio(Q((p.B+p.r)%360),'degrees of angle',[[Q(p.r),'the run’s angle is taken as the food’s bearing'],[Q(((p.B-p.r)%360+360)%360),'the run is read anticlockwise from up'],[Q(p.B),'the food is taken to lie toward the sun'],[Q((p.B+p.r+180)%360),'straight up is taken to stand for the side away from the sun']]),{par:1});
/* safe-middle: the gap to four neighbours set square about an animal to the area of its patch, a square of side the gap */
T('18·bio.patch','18·bio','metres','square metres','the safe-middle technique',
  (q,c)=>OK_r18bio(qm(q.v,q.v),'square metres')&&qf(q.v)>=1&&qf(q.v)<=40?{}:null,
  ()=>'that is how far a sheep stands from each of four neighbours, set to the north, south, east and west of her; the edges of her patch are the perpendicular bisectors to them, and a hunter that takes the nearest makes her risk her patch’s area: find that area in square metres',
  (p,x)=>qm(x,x),
  (p,x)=>V_r18bio(qm(x,x),'square metres',[[qm(Q(4),qm(x,x)),'the patch is taken to reach right to the neighbours'],[qd(qm(x,x),Q(4)),'the edges are put at a quarter of the gap'],[qm(Q(4),x),'the perimeter is found, not the area'],[qm(Q(2),x),'the gap is doubled, not squared']]));
/* height-and-thinning: the distance to a trunk to its height, the distance times the slopes to its top and foot added */
T('18·bio.height','18·bio','metres','metres','the height-and-thinning technique',
  q=>{ const C=pk([[60,8],[50,10],[75,5],[40,10],[45,5],[30,10],[70,10]].filter(([t,f])=>OK_r18bio(qm(q.v,Q(t+f,100)),'metres')&&qf(q.v)>=5&&qf(q.v)<=60)); return C?{t:C[0],f:C[1]}:null; },
  p=>'that is the distance along level ground from a sighting eye to a tree; the tree’s top is sighted at a slope of '+p.t+'% and its foot at −'+p.f+'%, and the rises add, one above the eye and one below: find the tree’s height in metres',
  (p,x)=>qm(x,Q(p.t+p.f,100)),
  (p,x)=>V_r18bio(qm(x,Q(p.t+p.f,100)),'metres',[[qm(x,Q(p.t-p.f,100)),'the slope to the foot is taken off'],[qm(x,Q(p.t,100)),'the part below the eye is left out'],[qd(x,Q(p.t+p.f,100)),'the distance is divided by the slopes'],[qm(x,Q(p.t*p.f,10000)),'the slopes are multiplied']]));
/* height-and-thinning: a stand's mean tree mass to the mean mass once it has k² times fewer trees, times k³ */
T('18·bio.thin','18·bio','kilograms','kilograms','the height-and-thinning technique',
  q=>{ const k=pk([2,3,4].filter(k=>OK_r18bio(qm(q.v,Q(k*k*k)),'kilograms')&&qf(q.v)<=500)); return k?{k}:null; },
  p=>'that is the mean mass of a tree in a crowded stand of one age; it thins along the line of slope −3/2 on log paper until it has '+(p.k*p.k)+' times fewer trees: find the mean tree mass then, in kilograms',
  (p,x)=>qm(x,Q(p.k*p.k*p.k)),
  (p,x)=>V_r18bio(qm(x,Q(p.k*p.k*p.k)),'kilograms',[[qm(x,Q(p.k*p.k)),'the mass is taken to rise in step with the loss'],[qm(x,Q(3*p.k*p.k,2)),'the slope is multiplied in, not raised to'],[qm(x,Q(Math.pow(p.k,4))),'the slope is taken as −2'],[qd(x,Q(p.k*p.k*p.k)),'the trees are taken to shrink as they thin']]));
/* cell-size: the mean area of six-sided cells to the mean area of n-sided ones, on the line that reaches zero at two sides */
T('18·bio.cells','18·bio','square micrometres','square micrometres','the cell-size technique',
  q=>{ const n=pk([4,5,7,8].filter(n=>OK_r18bio(qm(q.v,Q(n-2,4)),'square micrometres')&&qf(q.v)<=2000)); return n?{n}:null; },
  p=>'that is the mean area of the six-sided cells in a leaf’s skin; the mean area rises in a straight line with the number of sides and reaches zero near two sides: find the mean area of the '+p.n+'-sided cells, in square micrometres',
  (p,x)=>qm(x,Q(p.n-2,4)),
  (p,x)=>V_r18bio(qm(x,Q(p.n-2,4)),'square micrometres',[[qm(x,Q(p.n,6)),'the line is run back to zero at no sides'],[qm(x,Q(4,p.n-2)),'cells with more sides are taken to be smaller'],[x,'every cell is taken to be the same size'],[qm(x,Q(p.n-2,6)),'the two sides are taken off one count only']]));
//@src
S('18·bio.s_run','18·bio','seconds','a waggle run',()=>{ const n=pk([1,2,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' times a forager’s waggle run through the glass side of a hive at '+AT()+': '+n+(n===1?' second.':' seconds.')}; });
S('18·bio.s_tree','18·bio','metres','the distance to a trunk',()=>{ const n=pk([10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' paces out from a tree in a wood at '+AT()+': '+n+' metres.'}; });
S('18·bio.s_sun','18·bio','degrees of angle','the sun’s bearing',()=>{ const n=pk([90,120,135,150,180,210,240]), w=pk(WHO); return {v:Q(n),story:w+' reads the sun’s bearing, clockwise from north, beside a hive at '+AT()+': '+n+' degrees.'}; });
