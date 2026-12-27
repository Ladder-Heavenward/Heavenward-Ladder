/* 5·strc2 How Is a Wall Built From Stone and Earth? (structural, rung 5). Techniques: earth, lean, band, wedge, bond, joint,
   proportion. Numbers only from the page: soil 3 of clay in 10, a fifth wanted, 5 buckets of sand; height at most eight times the
   thickness (2.4 m, 0.3 m); faces leaning 10 cm for every 70 cm, 0.7 m foot, 1.4 m high, middle width 0.5 m, 14 m³ for 20 m; a band
   5 cm wide round a 60 by 30 face (800 of 1800 cm²); holes every 15 cm on 1.2 m, one more hole than gaps; a plug 100 mm long and 5 mm
   thick, a push 20 times as large; a brick 215 long and 102.5 wide, 10 mm joints, two widths and a joint; joints raked to twice
   their height; a scarf rising 1 in 8; a fireplace 90 cm wide, a third as deep, flue at least a tenth of the opening.
   Other soils, walls, faces, plugs and widths are made-up cases.
   All techniques linked. */
//@nl
const W_r05strc2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* earth: buckets of sand to bring a soil's clay share down to a fifth: clay over (soil + sand) = 1/5 */
nl('5·strc2.sand',{cite:'the earth technique',mk:()=>({k:pick([Q(3,10),Q(1,4),Q(1,3),Q(1,2)])}),
  say:(p,x,nm)=>'a soil settles out at '+qs(p.k)+' clay, and an earth wall wants a fifth; for '+nm+' buckets of the soil, give the buckets of sand to add',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=qm(x,qa(qm(Q(5),p.k),Q(-1))); return r.p>0&&r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r05strc2(qm(x,qa(qm(Q(5),p.k),Q(-1))),[['the gap between the shares is taken as the buckets',qm(x,qa(p.k,Q(-1,5)))],['the clay in the soil is given',qm(x,p.k)],['the wanted share is taken as a quarter, not a fifth',qm(x,qa(qm(Q(4),p.k),Q(-1)))],['the sand is taken to make up a fifth of the mix',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(qm(x,p.k))+' ÷ ('+qs(x)+' + s) = 1/5, so '+qs(x)+' + s = '+qs(qm(qm(x,p.k),Q(5)))+': s = '+r});
/* band: the area of a band b wide round a square joint face, the whole face less the inner square */
nl('5·strc2.band',{cite:'the band technique',mk:()=>({b:pick([5,5,4,3])}),
  say:(p,x,nm)=>'a block’s joint face is a square '+nm+' cm on a side, and only a band '+p.b+' cm wide round its edge is dressed flat; give the band’s area in square centimetres',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<=2*p.b+2) return null; const r=a*a-(a-2*p.b)*(a-2*p.b); return r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x), r=a*a-(a-2*p.b)*(a-2*p.b); return W_r05strc2(Q(r),[['the hollow middle is given, not the band',(a-2*p.b)*(a-2*p.b)],['the band is taken off one side only each way',a*a-(a-p.b)*(a-p.b)],['the corners are counted twice: four strips of the whole side',4*a*p.b],['the whole face is given',a*a]]); },
  ln:(x,p,r)=>qs(x)+'² − '+(wh(x)-2*p.b)+'² = '+(wh(x)*wh(x))+' − '+((wh(x)-2*p.b)*(wh(x)-2*p.b))+' = '+r});
/* wedge: holes along a line, one more hole than gaps */
nl('5·strc2.holes',{cite:'the wedge technique',mk:()=>({s:pick([15,10,20,25])}),
  say:(p,x,nm)=>'a stone is to be split along a line '+nm+' cm long, with a hole drilled every '+p.s+' cm from end to end; give how many holes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.s&&n%p.s===0&&n/p.s<=200?Q(n/p.s+1):null; },
  w:(x,p)=>{ const g=wh(x)/p.s; return W_r05strc2(Q(g+1),[['the gaps are counted, not the holes',g],['a hole is left off each end',g-1],['a hole too many is put in at each end',g+2],['the spacing is taken as the holes',p.s]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+(wh(x)/p.s)+' gaps, + 1 = '+r});
/* bond: a brick's length is two widths and a joint */
nl('5·strc2.bond',{cite:'the bond technique',mk:()=>({j:pick([10,10,5])}),
  say:(p,x,nm)=>'a brick is '+nm+' mm wide and the mortar joints are '+p.j+' mm; for bricks laid along and across a wall to fit one pattern, give the brick’s length in mm',
  f:(x,p)=>qpos(x)&&x.q<=2&&x.p<=150*x.q?qa(qm(x,Q(2)),Q(p.j)):null,
  w:(x,p)=>W_r05strc2(qa(qm(x,Q(2)),Q(p.j)),[['the joint is left out',qm(x,Q(2))],['a joint is counted on each side',qa(qm(x,Q(2)),Q(2*p.j))],['one width and a joint is taken',qa(x,Q(p.j))],['the joint is taken off, not added',qa(qm(x,Q(2)),Q(-p.j))]]),
  ln:(x,p,r)=>'2 · '+qs(x)+' + '+p.j+' = '+r});
sd('5·strc2.counts','5·strc2','buckets of soil, face sides, line lengths and brick widths',()=>pick([pick([4,6,8,10,12,20]),pick([20,24,25,30]),pick([60,90,120,150,180]),pick([Q(205,2),100,90,110])]));
//@st
const V_r05strc2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* earth: metres of wall height to metres of thickness, height at most 8 times thickness */
T('5·strc2.thick','5·strc2','metres','metres','the earth technique',
  q=>nice(qd(q.v,Q(8)))&&qf(q.v)<=10?{}:null,
  ()=>'that is the height of a rammed earth wall, and the guide keeps a wall’s height to at most eight times its thickness: find the least thickness in metres',
  (p,x)=>qd(x,Q(8)),
  (p,x)=>V_r05strc2(qd(x,Q(8)),[[qm(x,Q(8)),'the ratio is turned round: thickness eight times the height'],[qd(x,Q(4)),'the ratio is halved'],[qd(x,Q(16)),'the ratio is doubled']]));
/* lean: metres of wall length to cubic metres of stone, middle width times height times length */
T('5·strc2.stone','5·strc2','metres','cubic metres','the lean technique',
  q=>{ const c=pk([[Q(7,5),Q(7,10)],[Q(7,10),Q(3,5)],[Q(7,5),Q(4,5)],[Q(7,10),Q(1,2)]].filter(([h,w])=>nice(qm(q.v,qm(h,qa(w,qm(h,Q(-1,7)))))))); return c?{h:c[0],w:c[1]}:null; },
  p=>'that is the length of a dry stone wall '+qs(p.h)+' m high and '+qs(p.w)+' m wide at its foot, each face leaning in 10 cm for every 70 cm up, so the wall narrows evenly: find the stone it takes in cubic metres',
  (p,x)=>qm(x,qm(p.h,qa(p.w,qm(p.h,Q(-1,7))))),
  (p,x)=>V_r05strc2(qm(x,qm(p.h,qa(p.w,qm(p.h,Q(-1,7))))),[[qm(x,qm(p.h,p.w)),'the foot’s width is used all the way up'],[qm(x,qm(p.h,qa(p.w,qm(p.h,Q(-2,7))))),'the top’s width is used all the way up'],[qm(x,qm(p.h,qa(p.w,qm(p.h,Q(-1,14))))),'only one face is taken to lean']]));
/* wedge: newtons along a plug to newtons sideways, by its length over its thickness */
T('5·strc2.push','5·strc2','newtons','newtons','the wedge technique',
  q=>{ const c=pk([[100,5],[60,5],[80,10],[90,6]].filter(([L,t])=>nice(qm(q.v,Q(L,t)))&&qf(q.v)*L/t<=99999)); return c?{L:c[0],t:c[1]}:null; },
  p=>'that is the push along a wedge '+p.L+' mm long and '+p.t+' mm thicker at its head than at its tip; leaving out rubbing, it pushes its sides apart harder by its length over its thickness: find the sideways push in newtons',
  (p,x)=>qm(x,Q(p.L,p.t)),
  (p,x)=>V_r05strc2(qm(x,Q(p.L,p.t)),[[qm(x,Q(p.t,p.L)),'the ratio is turned upside down'],[qm(x,Q(p.L)),'the push is multiplied by the length alone'],[qa(x,Q(p.L,p.t)),'the ratio is added to the push']]));
/* bond: millimetres of joint height to millimetres raked out, twice the height */
T('5·strc2.rake','5·strc2','millimetres','millimetres','the bond technique',
  q=>qf(q.v)<=30&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is the height of the mortar joints in an old brick wall, and before they are filled again with softer mortar they are scraped out to twice their height: find the depth scraped out in millimetres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r05strc2(qm(x,Q(2)),[[qd(x,Q(2)),'the joints are scraped to half their height'],[qa(x,Q(2)),'2 mm is added, not twice'],[qm(x,Q(10)),'the height is taken in centimetres']]));
/* joint: millimetres of board depth to millimetres of overlap, rising 1 for every 8 along */
T('5·strc2.scarf','5·strc2','millimetres','millimetres','the joint technique',
  q=>qf(q.v)<=500&&nice(qm(q.v,Q(8)))?{}:null,
  ()=>'that is the depth of a board to be lengthened by a long sloping glued overlap that rises 1 for every 8 along: find the overlap’s length in millimetres',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>V_r05strc2(qm(x,Q(8)),[[qd(x,Q(8)),'the depth is divided by 8'],[qm(x,Q(16)),'the slope is counted on both pieces'],[qa(x,Q(8)),'8 is added to the depth']]));
/* proportion: a fireplace opening's width to its least flue opening, a tenth of the square opening */
T('5·strc2.flue','5·strc2','centimetres','square centimetres','the proportion technique',
  q=>q.v.q===1&&q.v.p>=30&&q.v.p<=300?{}:null,
  p=>'that is the width of a fireplace opening that is as tall as it is wide, and the flue above must open at least a tenth of the opening’s area: find the least flue opening in square centimetres',
  (p,x)=>qd(qm(x,x),Q(10)),
  (p,x)=>V_r05strc2(qd(qm(x,x),Q(10)),[[qd(x,Q(10)),'a tenth of the width is taken as the area'],[qm(x,x),'the opening is not divided by 10'],[qd(qm(x,x),Q(100)),'the width is cut to a tenth before squaring']]));
/* proportion: a fireplace opening's width to its depth, a third */
T('5·strc2.depth','5·strc2','centimetres','centimetres','the proportion technique',
  q=>q.v.p>0&&nice(qd(q.v,Q(3)))&&qf(q.v)<=300?{}:null,
  ()=>'that is the width of a fireplace opening, and the old rule sets the shallow fire box a third as deep as the opening is wide: find the depth in centimetres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r05strc2(qd(x,Q(3)),[[qm(x,Q(3)),'the depth is taken as three times the width'],[qd(x,Q(2)),'half the width is taken'],[qm(x,Q(2,3)),'two thirds of the width are taken']]));
//@src
S('5·strc2.s_wall','5·strc2','metres','a field wall to build',()=>{ const n=pk([5,10,14,20,28,35]), w=pk(WHO); return {v:Q(n),story:w+' marks out a field wall to build at '+AT()+': '+n+' metres long.'}; });
S('5·strc2.s_fire','5·strc2','centimetres','a fireplace opening',()=>{ const n=pk([60,75,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' measures a fireplace opening at '+AT()+': '+n+' centimetres wide.'}; });
S('5·strc2.s_board','5·strc2','millimetres','a board to lengthen',()=>{ const n=pk([20,25,40,50,75]), w=pk(WHO); return {v:Q(n),story:w+' measures a board to lengthen at '+AT()+': it is '+n+' mm deep.'}; });
