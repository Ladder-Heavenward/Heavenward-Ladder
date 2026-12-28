/* 18·nav5 How Is a Map Drawn and Scaled? (navigation, rung 18). Techniques: ground-patch, built-and-open, mark-property, layer
   ranking. Numbers only from the page: patch = H × pixel / f (pixel 0.0024 mm, f 8.8 mm); a photo's width is the pixels across
   times the patch (5472 across); 400 grid squares of 100 m² in a 200 m tracing (248 and 96 black: 62% and 24%); black area over
   separate pieces is the grain (24,800 over 62 is 400 m²); at 1 : 2 000, 4 mm of paper is 8 m; circles sized by area, so the
   width goes as the root of the amount (four times the people, twice the width). Other cameras, heights, pixel counts, piece
   counts and scales are made-up cases.
   No new units. No link: the layer-ranking technique (an order of importance and contrast, a judgement, not an amount). */
//@nl
const W3_r18nav5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18nav5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* built-and-open: black squares of the 400 in a 200 m tracing to the built share in percent */
nl('18·nav5.built',{cite:'the built-and-open technique',mk:()=>({}),
  say:(p,x,nm)=>'a built-and-open plan of a 200 m square of ground has a grid of 400 squares laid over it, and '+nm+' of them '+(qe(x,Q(1))?'is':'are')+' more than half black: give the built share in percent',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=399?Q(n,4):null; },
  w:x=>{ const n=wh(x); return W3_r18nav5(Q(n,4),[['the white share is given',Q(400-n,4)],['the 200 m side is taken as the number of squares',Q(n,2)],['the count of black squares is read as the percent',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 400 × 100 = '+r});
/* mark-property: circles scaled by area, so the width grows as the root of the ratio of amounts */
nl('18·nav5.wide',{cite:'the mark-property technique',mk:()=>({}),
  say:(p,x,nm)=>'one town has '+nm+' times the people of another, and the map sizes each town’s circle by area: give how many times wider the first town’s circle is drawn',
  f:x=>{ if(!(x.p>0)||x.q<1) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); if(a*a!==x.p||b*b!==x.q||qe(x,Q(1))) return null; const r=Q(a,b); return OKN_r18nav5(r)?r:null; },
  w:x=>{ const r=Q(Math.round(Math.sqrt(x.p)),Math.round(Math.sqrt(x.q))); return W3_r18nav5(r,[['the width is put in proportion to the amount',x],['the width is squared, not rooted',qm(x,x)],['the ratio is halved, not rooted',qd(x,Q(2))]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
sd('18·nav5.counts','18·nav5','black squares and ratios of people',()=>pick([4,9,16,25,36,248,96,100,200,Q(9,4),Q(1,4)]));
//@st
const B_r18nav5=BigInt, PR_r18nav5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18nav5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18nav5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18nav5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18nav5[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18nav5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18nav5(Math.round(v.p)), d=B_r18nav5(v.q); if(k>=0) n*=B_r18nav5(10)**B_r18nav5(k); else d*=B_r18nav5(10)**B_r18nav5(-k); if(n%d!==B_r18nav5(0)) continue; const t=n/d; if(t>=B_r18nav5(10)&&t<B_r18nav5(10000)) return true; } return false; };
const V_r18nav5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18nav5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18nav5=v=>v.p/v.q;
/* ground-patch: flying height to a pixel's ground patch, H × pixel ÷ f, given in centimetres */
T('18·nav5.patch','18·nav5','metres','centimetres','the ground-patch technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav5(q.v)>1000) return null; const m=pk([['2.4','8.8',Q(3,110)],['4','8',Q(1,20)],['3','12',Q(1,40)],['2.4','12',Q(1,50)],['4.8','8',Q(3,50)]].filter(m=>OK_r18nav5(qm(q.v,m[2]),'centimetres'))); return m?{px:m[0],f:m[1],k:m[2]}:null; },
  p=>'that is the height of a drone flying level over a field, its camera looking straight down; each pixel of the sensor is '+p.px+' thousandths of a millimetre wide and the lens’s focal length is '+p.f+' mm, so by similar triangles the patch of ground one pixel sees is the height times the pixel width over the focal length: find the patch in centimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r18nav5(qm(x,p.k),[[qd(qm(x,p.k),Q(100)),'the metres are not turned into centimetres'],[qm(x,qm(p.k,Q(10))),'the answer is given in millimetres'],[qm(x,qm(p.k,Q(2))),'the pixel width is counted twice'],[qd(qm(x,p.k),Q(2)),'the patch is halved']],'centimetres'));
/* ground-patch: a pixel's patch to the width of ground one photo covers, the pixels across times the patch */
T('18·nav5.photo','18·nav5','centimetres','metres','the ground-patch technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav5(q.v)>50) return null; const n=pk([3000,4000,5000,6000].filter(n=>OK_r18nav5(qd(qm(q.v,Q(n)),Q(100)),'metres'))); return n?{n}:null; },
  p=>'that is the ground patch one pixel of a drone camera sees, and the sensor has '+p.n.toLocaleString('en-US')+' pixels across: find the width of ground one photo covers, in metres',
  (p,x)=>qd(qm(x,Q(p.n)),Q(100)),
  (p,x)=>V_r18nav5(qd(qm(x,Q(p.n)),Q(100)),[[qd(qm(x,Q(p.n)),Q(1000)),'a metre is taken as a thousand centimetres'],[qd(qm(x,Q(p.n)),Q(200)),'the width is halved, as if measured from the middle'],[qd(qm(x,Q(p.n)),Q(10)),'a metre is taken as ten centimetres']],'metres'));
/* built-and-open: the black area of a plan to its grain, the black area over the separate black pieces */
T('18·nav5.grain','18·nav5','square metres','square metres','the built-and-open technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav5(q.v)>40000) return null; const n=pk([8,10,20,25,40,50,62].filter(n=>{ const r=qd(q.v,Q(n)); return r.q<=12&&r.p<=60000&&F_r18nav5(r)>=1; })); return n?{n}:null; },
  p=>'that is the black area counted on a built-and-open plan of one district, and the black falls in '+p.n+' separate pieces: find the grain, the black area for each piece, in square metres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>{ const r=qd(x,Q(p.n)), o=[]; [[qd(x,Q(400)),'the area is shared by the 400 grid squares, not the pieces'],[qd(x,Q(100)),'the area is shared by the 100 m² of one square'],[qd(x,Q(2*p.n)),'each piece is counted twice']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* built-and-open: a white gap measured on the paper to the street's width on the ground, by the scale */
T('18·nav5.street','18·nav5','millimetres','metres','the built-and-open technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav5(q.v)>500) return null; const s=pk([1000,2000,2500,5000].filter(s=>OK_r18nav5(qd(qm(q.v,Q(s)),Q(1000)),'metres'))); return s?{s}:null; },
  p=>'that is the width of a white gap between black buildings, measured on a plan drawn at 1 : '+p.s.toLocaleString('en-US')+'; a metre is a thousand millimetres: find the street’s width on the ground, in metres',
  (p,x)=>qd(qm(x,Q(p.s)),Q(1000)),
  (p,x)=>V_r18nav5(qd(qm(x,Q(p.s)),Q(1000)),[[qd(qm(x,Q(p.s)),Q(100)),'the millimetres are taken as centimetres'],[qd(qm(x,Q(p.s)),Q(10000)),'a metre is taken as ten thousand millimetres'],[qd(qm(x,Q(p.s)),Q(2000)),'the scale is halved']],'metres'));
//@src
S('18·nav5.s_fly','18·nav5','metres','a drone over a field',()=>{ const n=pk([40,50,80,100,110,120,200,220]), w=pk(WHO); return {v:Q(n),story:w+' flies a camera drone level over a field at '+AT()+', '+n+' m up.'}; });
S('18·nav5.s_gap','18·nav5','millimetres','a street on a town plan',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' measures a white street on a black-and-white town plan at '+AT()+': it is '+n+' mm wide on the paper.'}; });
