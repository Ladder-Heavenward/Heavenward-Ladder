/* 9·mech2 How Does a Smith Count Layers and Leaf? (mechanical engineering, rung 9). Techniques: fold, slant-cut, spark, surface,
   leaf, seat, cell.
   Numbers only from the page: seven bars, layers s · 2ⁿ (or s · 3ⁿ cut in three); a fall of 3 over 15; area doubled, thickness halved;
   gold 19.3 g a cubic centimetre (silver 10.5, a textbook constant); a grain's width as the cube root of its metal.
   Other stacks, folds, falls, spreads, sheets and snips are made-up cases. No new units.
   No link: the spark technique sorts steels by a key of questions (kinds, not amounts); the seat technique holds a stone by shape and
   gives no amount. */
//@nl
const W_r09mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fold: a stack of s layers cut and restacked n times holds s · kⁿ, k = 2 for halves, 3 for thirds */
nl('9·mech2.fold',{cite:'the fold technique',mk:()=>({n:pick([1,2,3,4,5]),k:pick([2,2,2,3])}),
  say:(p,x,nm)=>'a stack of '+nm+' welded layers is drawn out, cut in '+(p.k===2?'half':'three')+' and restacked '+(p.n===1?'once':p.n+' times')+'; give the layers it holds',
  f:(x,p)=>{ const s=wh(x); return s&&s>=2&&s*Math.pow(p.k,p.n)<=999?Q(s*Math.pow(p.k,p.n)):null; },
  w:(x,p)=>{ const s=wh(x), k=p.k, n=p.n; return W_r09mech2(Q(s*Math.pow(k,n)),[['the folds are multiplied in, not raised to a power',Q(s*k*n)],['the first fold is not counted',Q(s*Math.pow(k,n-1))],['the folds are counted as the layers added each time',Q(s+k*n)],['one fold too many is counted',Q(s*Math.pow(k,n+1))],['the stack’s own layers are left out',Q(Math.pow(k,n))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+(p.n===1?'':'⁰¹²³⁴⁵'[p.n])+' = '+r});
sd('9·mech2.stacks','9·mech2','layers in a stack',()=>pick([2,3,4,5,6,7,7,8,9,10,12,15]));
//@st
const F_r09mech2=a=>a.p/a.q;
const V_r09mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09mech2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fold: layers in a stack to layers after n folds in half */
T('9·mech2.folds','9·mech2','layers','layers','the fold technique',
  q=>{ if(q.v.q!==1) return null; const n=pk([1,2,3,4,5].filter(n=>q.v.p*Math.pow(2,n)<=5000)); return n?{n}:null; },
  p=>'that is the count of layers in a welded stack, drawn out to twice its length, cut in half and restacked '+(p.n===1?'once':p.n+' times')+', each fold putting the whole stack on a copy of itself: find the layers it holds',
  (p,x)=>qm(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r09mech2(qm(x,Q(Math.pow(2,p.n))),[[qm(x,Q(2*p.n)),'each fold is taken to double once, the folds multiplied, not raised'],[qm(x,Q(Math.pow(2,p.n-1))),'the first fold is not counted'],[qa(x,Q(2*p.n)),'the folds are taken to add layers'],[qm(x,Q(Math.pow(2,p.n+1))),'one fold too many is counted']]));
/* slant-cut: a layer's thickness to the width of its band on a cut of fall d over w */
T('9·mech2.band','9·mech2','millimetres','millimetres','the slant-cut technique',
  q=>{ const c=pk([[3,15],[2,10],[1,4],[2,12],[3,9],[1,8]].filter(([d,w])=>{ const v=qm(q.v,Q(w,d)); return nice(v)&&F_r09mech2(q.v)<=20; })); return c?{d:c[0],w:c[1]}:null; },
  p=>'that is the thickness of each layer in a bar ground with a slanted face that drops '+p.d+' mm across '+p.w+' mm of width, a fall of '+qs(Q(p.d,p.w))+'; each layer shows as a band of its thickness over the fall: find the band’s width in millimetres',
  (p,x)=>qm(x,Q(p.w,p.d)),
  (p,x)=>V_r09mech2(qm(x,Q(p.w,p.d)),[[qm(x,Q(p.d,p.w)),'the thickness is multiplied by the fall'],[x,'the band is taken as the layer itself'],[qm(x,Q(p.w)),'the width across is used, not the fall'],[qd(x,Q(p.d)),'only the drop is used']]));
/* surface: a sheet's thickness to its thickness once raised so its area grows k times, no metal lost */
T('9·mech2.raise','9·mech2','millimetres','millimetres','the surface technique',
  q=>{ const c=pk([['doubles',Q(2)],['grows three times',Q(3)],['grows by half',Q(3,2)],['grows four times',Q(4)],['grows by a quarter',Q(5,4)]].filter(([t,k])=>nice(qd(q.v,k))&&F_r09mech2(q.v)<=20)); return c?{t:c[0],k:c[1]}:null; },
  p=>'that is the thickness of a copper sheet raised from behind, no metal cut away, so its area times its thickness stays the same; where it is stretched its area '+p.t+': find the thickness there in millimetres',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r09mech2(qd(x,p.k),[[qm(x,p.k),'the stretched metal is taken to thicken'],[x,'the raised dome is taken to keep its thickness'],[qd(x,qm(p.k,p.k)),'the area’s growth is squared, as if it were a length']]));
/* leaf: millilitres of a metal to its mass, volume times density; the metal rides as q.sub */
const MET_r09mech2=[['gold',Q(193,10),'19.3'],['silver',Q(21,2),'10.5']];
T('9·mech2.metal','9·mech2','millilitres','grams','the leaf technique',
  q=>{ const m=q.sub?MET_r09mech2.find(a=>a[0]===q.sub):pk(MET_r09mech2.filter(a=>nice(qm(q.v,a[1])))); if(!m||!nice(qm(q.v,m[1]))||F_r09mech2(q.v)>2000) return null; return {sub:m[0],k:m[1],t:m[2],dealt:!q.sub}; },
  p=>(p.dealt?'that is a volume of '+p.sub+'; ':'')+'a cubic centimetre of '+p.sub+' weighs '+p.t+' grams, and a cubic centimetre is a millilitre: find the mass in grams',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09mech2(qm(x,p.k),[[qd(x,p.k),'the volume is divided by the density'],[x,'the density is left out'],[qm(x,p.k===MET_r09mech2[0][1]?MET_r09mech2[1][1]:MET_r09mech2[0][1]),'the other metal’s density is used'],[qm(x,qm(p.k,Q(10))),'the density’s point is lost']]));
/* leaf: millilitres of metal beaten over A square metres to its thickness, volume over area (µm when cm³ over m²) */
T('9·mech2.leaf','9·mech2','millilitres','micrometres','the leaf technique',
  q=>{ const A=pk([1,2,4,5,10,20].filter(A=>{ const v=qd(q.v,Q(A)); return nice(v)&&F_r09mech2(v)<=500; })); return A?{A}:null; },
  p=>'that is the volume of metal beaten into a flat leaf covering '+p.A+' square metre'+(p.A===1?'':'s')+'; a thickness is the volume over the area, a square metre is 10,000 square centimetres, and a micrometre is a ten-thousandth of a centimetre: find the leaf’s thickness in micrometres',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r09mech2(qd(x,Q(p.A)),[[qm(x,Q(p.A)),'the volume is multiplied by the area'],[qm(x,Q(100,p.A)),'a square metre is taken as 100 square centimetres'],[qd(x,Q(100*p.A)),'a micrometre is taken as a millionth of a centimetre'],[qd(Q(p.A),x),'the area is put over the volume']]));
/* cell: a grain's width to the width of one melted from a snip k times as long, times the cube root of k */
T('9·mech2.grain','9·mech2','millimetres','millimetres','the cell technique',
  (q,c)=>{ const c0=pk([['8 times as long',Q(8),Q(2)],['27 times as long',Q(27),Q(3)],['64 times as long',Q(64),Q(4)],['an eighth as long',Q(1,8),Q(1,2)]].filter(([t,k,r])=>nice(qm(q.v,r))&&F_r09mech2(q.v)<=5)); return c0?{t:c0[0],k:c0[1],r:c0[2]}:null; },
  p=>'that is the width of a gold grain melted from a snip of wire; a grain’s volume goes as its width multiplied by itself three times, and a second snip is '+p.t+': find the width of its grain in millimetres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r09mech2(qm(x,p.r),[[qm(x,p.k),'the grain’s width is taken to grow as the snip'],[qm(x,qd(p.k,Q(3))),'the cube root is taken as a third'],[qm(x,qm(p.r,p.r)),'the width is taken to go as the square of the root'],[qd(x,p.r),'the root is divided in']]));
//@src
S('9·mech2.s_stack','9·mech2','layers','a stack of bars for a blade',()=>{ const n=pk([3,5,7,9,11,13,15]), w=pk(WHO); return {v:Q(n),story:w+' stacks bars of two steels for a patterned blade at '+AT()+': '+n+' layers.'}; });
S('9·mech2.s_gold','9·mech2','grams','scrap metal to beat into leaf',()=>{ const m=pk([['gold','19.3',Q(193,10)],['gold','38.6',Q(193,5)],['gold','96.5',Q(193,2)],['silver','10.5',Q(21,2)],['silver','21',Q(21)],['silver','42',Q(42)]]), w=pk(WHO); return {v:m[2],sub:m[0],story:w+' weighs the '+m[0]+' to be beaten into leaf at '+AT()+': '+m[1]+' grams.'}; });
