/* 9·inde7 How Fast Can a Laser, a Water Jet or an Arc Cut Plate? (industrial engineering). Techniques: beam-speed, assist-gas,
   water-jet, cutter-choice, part-time, layout. Numbers only from the page: speed × thickness about 48 (2 mm at 24 m/min) and 40
   (4 mm at 10) in thin plate; cut width 0.2 mm, path half a width outside an edge (ø200 to ø200.2) and inside a hole (ø80 to ø79.8);
   water jet speed as one over thickness times grade, 800 at 10 mm grade 1; path 860 + 6 × 60 mm at 10 m/min, a pierce of half a
   second for each contour; cells of the part plus 10 mm, 3000 mm sheet, 300 mm cells. Other products, widths, grades, paths and
   part sizes are made-up cases.
   No link: the cutter-choice technique picks a machine by material, thickness and edge, a judgement with no amount to carry. */
//@nl
const W_r09inde7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* part-time: pierces, one for each contour, the outer edge and every hole, times the pierce time */
nl('9·inde7.pierce',{cite:'the part-time technique',mk:()=>{ const s=pick([[Q(1,2),'half a second'],[Q(1),'1 second'],[Q(2),'2 seconds'],[Q(3,2),'1.5 seconds']]); return {s:s[0],ss:s[1]}; },
  say:(p,x,nm)=>'a part cut from plate has an outer edge and '+nm+' holes, and the cutter waits '+p.ss+' over each pierce; give the seconds spent piercing',
  f:(x,p)=>{ const n=wh(x); return n&&n<=60?qm(Q(n+1),p.s):null; },
  w:(x,p)=>W_r09inde7(qm(Q(x.p+1),p.s),[['the outer edge is forgotten, only the holes pierced',qm(x,p.s)],['one pierce is taken for the whole part',p.s],['the holes are counted, not timed',Q(x.p+1)],['the outer edge is counted twice',qm(Q(x.p+2),p.s)]]),
  ln:(x,p,r)=>'('+qs(x)+' + 1) × '+qs(p.s)+' = '+r});
/* layout: parts in a grid along a sheet, each cell the part plus 10 mm, whole cells only */
nl('9·inde7.fit',{cite:'the layout technique',mk:()=>({a:pick([90,140,190,240,290])}),
  say:(p,x,nm)=>'rectangular parts '+p.a+' mm long are laid in a row along a sheet '+nm+' mm long, 10 mm between parts and at the edges, so each takes a cell of the part plus 10 mm; give how many fit along it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*(p.a+10)&&n<=99999&&Math.floor(n/(p.a+10))<=999?Q(Math.floor(n/(p.a+10))):null; },
  w:(x,p)=>{ const n=x.p, c=p.a+10, r=Math.floor(n/c); return W_r09inde7(Q(r),[['the gap is left out, the part’s length used for the cell',Math.floor(n/p.a)],['the count is rounded up',n%c?r+1:null],['the gap is counted twice for each part',Math.floor(n/(c+10))],['a part is taken off for the edge gaps',r-1],['the count is left as a fraction, not rounded down',Q(n,c)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.a+' + 10) = '+qs(x)+' ÷ '+(p.a+10)+', rounded down = '+r});
sd('9·inde7.counts','9·inde7','holes and sheet lengths',()=>pick([pick([1,2,4,6,8,12]),pick([1000,1500,2000,2500,3000])]));
//@st
const V_r09inde7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>9999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* beam-speed: thin plate's thickness to the cutting speed, a fixed product over the thickness (one over: not walked back) */
T('9·inde7.beam','9·inde7','millimetres','metres a minute','the beam-speed technique',
  (q,c)=>{ const t=qf(q.v); if(t<1/2||t>6) return null; const k=pk([48,40,60,24,36].filter(k=>nice(qd(Q(k),q.v)))); return k?{k}:null; },
  p=>'that is the thickness of a thin plate on a thermal cutter whose maker’s chart gives speed times thickness about '+p.k+' in thin plate, the speed in metres a minute and the thickness in mm, since the melt a second is about fixed: find the cutting speed in metres a minute',
  (p,x)=>qd(Q(p.k),x),
  (p,x)=>V_r09inde7(qd(Q(p.k),x),[[qm(Q(p.k),x),'the thickness is multiplied, not divided'],[qd(x,Q(p.k)),'the thickness is put over the product'],[qd(Q(p.k),qm(x,x)),'the speed is taken to fall as the thickness squared'],[qm(qd(Q(p.k),x),Q(1,60)),'the chart’s metres a minute are turned to metres a second'],[qm(qd(Q(p.k),x),Q(60)),'the chart is read as metres a second and turned to a minute']]));
/* assist-gas: a drawn diameter to the head's path, half a cut width outward on an outer edge, inward in a hole */
T('9·inde7.offset','9·inde7','millimetres','millimetres','the assist-gas technique',
  q=>{ if(q.v.q!==1||q.v.p<10||q.v.p>2000) return null; const w=pk([[Q(1,5),'0.2','a laser'],[Q(1,10),'0.1','a laser'],[Q(1),'1','a water jet'],[Q(3),'3','a plasma torch']]), o=pk([1,-1]); return {w:w[0],ws:w[1],m:w[2],o}; },
  p=>'that is the drawn diameter of '+(p.o>0?'a round part’s outer edge':'a round hole in a part')+', cut by '+p.m+' whose cut is '+p.ws+' mm wide; the head runs half a cut width toward the scrap, '+(p.o>0?'outward on an outer edge':'inward in a hole')+': find the diameter of the head’s path in millimetres',
  (p,x)=>qa(x,qm(p.w,Q(p.o))),
  (p,x)=>V_r09inde7(qa(x,qm(p.w,Q(p.o))),[[qa(x,qm(p.w,Q(-p.o))),'the offset is made the wrong way, into the part'],[qa(x,qm(p.w,Q(p.o,2))),'half a width is put on the diameter, not on each side'],[x,'the head is run along the drawn line']]),{par:1});
/* water-jet: the speed at grade 1 in one plate to the speed at a finer grade in another, as one over thickness times grade */
T('9·inde7.jet','9·inde7','metres a minute','metres a minute','the water-jet technique',
  q=>{ if(qf(q.v)>10) return null; const c=pk([[3,10,10],[3,10,20],[2,10,10],[5,10,10],[2,20,10],[4,10,20]].filter(([g,a,b])=>nice(qm(q.v,Q(a,b*g))))); return c?{g:c[0],a:c[1],b:c[2]}:null; },
  p=>'that is the speed of an abrasive water jet cutting '+p.a+' mm plate at edge grade 1, just parted; its speed goes about as one over the thickness times the edge grade, and the cut is now asked '+(p.a===p.b?'in the same plate':'in '+p.b+' mm plate')+' at grade '+p.g+': find the new speed in metres a minute',
  (p,x)=>qm(x,Q(p.a,p.b*p.g)),
  (p,x)=>V_r09inde7(qm(x,Q(p.a,p.b*p.g)),[[qm(x,Q(p.a*p.g,p.b)),'a finer grade is taken to cut faster'],[qm(x,Q(p.b,p.a*p.g)),'the thickness ratio is put upside down'],[qd(x,Q(p.g)),'the change of thickness is left out'],[qm(x,Q(p.a,p.b)),'the grade is left out'],[qm(x,Q(p.a,p.b*p.g*p.g)),'the grade is squared']]));
/* part-time: the cutting speed to a part's time, path over speed plus pierces times the pierce time (not walked back) */
T('9·inde7.time','9·inde7','metres a minute','seconds','the part-time technique',
  (q,c)=>{ if(qf(q.v)>40||qf(q.v)<1/2) return null; const k=pk([[1000,3,Q(1,2),'half a second'],[1500,5,Q(1,2),'half a second'],[2000,7,Q(1),'1 second'],[500,2,Q(2),'2 seconds'],[1220,7,Q(1,2),'half a second']].filter(k=>{ const v=qa(qd(Q(3*k[0],50),q.v),qm(Q(k[1]),k[2])); return nice(v)&&qf(v)<=600; })); return k?{L:k[0],n:k[1],s:k[2],ss:k[3]}:null; },
  p=>'that is the cutting speed for a part whose path, outer edge and holes together, is '+p.L.toLocaleString('en-US')+' mm with '+p.n+' contours, each needing one pierce of '+p.ss+'; a metre a minute is 1000 mm in 60 seconds, and moves between contours are left out: find the part’s time in seconds',
  (p,x)=>qa(qd(Q(3*p.L,50),x),qm(Q(p.n),p.s)),
  (p,x)=>{ const c=qd(Q(3*p.L,50),x); return V_r09inde7(qa(c,qm(Q(p.n),p.s)),[[c,'the pierces are left out'],[qa(c,p.s),'one pierce is taken for the whole part'],[qa(qd(Q(p.L),x),qm(Q(p.n),p.s)),'metres a minute are taken as millimetres a second'],[qa(qd(Q(p.L,1000),x),qm(Q(p.n),p.s)),'the 60 seconds in a minute are left out']]); });
//@src
S('9·inde7.s_plate','9·inde7','millimetres','a plate to cut',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' loads a stainless sheet onto a cutting bed at '+AT()+': it is '+n+' mm thick.'}; });
S('9·inde7.s_jet','9·inde7','metres a minute','a water jet’s speed',()=>{ const c=pk([[Q(4,5),'0.8'],[Q(6,5),'1.2'],[Q(3,5),'0.6'],[Q(1),'1'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' reads off a chart at '+AT()+' that an abrasive water jet just parts a stone plate at '+c[1]+' metre'+(c[1]==='1'?'':'s')+' a minute.'}; });
