/* 21·inde7 How Do Machines Bend Tube and Punch Sheet? (industrial engineering, rung 21). Techniques: draw-bend, wall, water-swell,
   turret, nibbling. Numbers only from the page: tube 25 mm across, wall 1.5 mm, bend radius 50 mm; stretch D/(2R), outside wall t R/(R + D/2),
   inside t R/(R − D/2), tightest radius D/(2e) (e = 0.3); swelling starts at 2tS/D and fills a corner of radius r at tS/r (t = 2 mm,
   S = 400 N/mm², D = 60 mm, r = 5 mm); the press holds the pressure times the shadow area (1200 by 80 mm); a hit needs outline × thickness ×
   shear strength (350 N/mm², sheet 1.5 mm, slot 100 by 10 has an outline of 220 mm), ram limit 200 kN; time = hits × 0.25 s + tools × 1.5 s;
   nibbling ridge r(1 − cos φ) with sin φ = s/(2r), hits = outline ÷ step. Other radii, widths, walls and steps are cases; nibbling steps are
   taken where sin φ is 3/5, 4/5, 5/13 or 12/13 so the ridge comes out exact.
   No link: the draw-bend arc Rθ needs π at every angle the page uses, so the bend's length is never exact; the draw-bend's own count
   (three numbers set for each bend) is linked as a number link; round punches and the round opening need π. */
//@nl
const W_r21inde7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* draw-bend: each bend is set on the machine as three numbers, feed, turn and bend */
nl('21·inde7.sets',{cite:'the draw-bend technique',mk:()=>({}),
  say:(p,x,nm)=>'a tube frame has '+nm+' bends, and a rotary draw bender is set with a feed, a turn and a bend for each bend; give how many numbers the program holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=40?Q(3*n):null; },
  w:x=>{ const n=wh(x); return W_r21inde7(Q(3*n),[['one number is set for each bend',n],['the straights are counted, one more than the bends, three numbers each',3*(n+1)],['only feed and bend are set, the turn forgotten',2*n]]); },
  ln:(x,p,r)=>'3 numbers × '+qs(x)+' bend'+(wh(x)===1?'':'s')+' = '+r});
/* wall: a bend radius k tube widths across stretches the outside by D/(2R) = 1/(2k) */
nl('21·inde7.stretch',{cite:'the wall technique',mk:()=>({}),
  say:(p,x,nm)=>'a tube is bent round a radius '+nm+' times its own width; give the share by which its outside wall stretches, whatever the angle',
  f:x=>qpos(x)&&x.p<=12&&x.q<=6?qd(Q(1),qm(Q(2),x)):null,
  w:x=>W_r21inde7(qd(Q(1),qm(Q(2),x)),[['the width is taken over the radius, without the half',qd(Q(1),x)],['the radius is put over the width',qm(Q(2),x)],['the stretch is doubled, outside and inside added',qd(Q(2),x)],['the half is put on the wrong side',qd(x,Q(2))]]),
  ln:(x,p,r)=>'stretch = D/(2R) = 1/(2 × '+qs(x)+') = '+r});
/* turret: time for a panel, hits × 0.25 s plus turret turns × 1.5 s */
nl('21·inde7.time',{cite:'the turret technique',mk:()=>({k:pick([2,3,4,6,8])}),
  say:(p,x,nm)=>'a panel on a turret punch takes '+nm+' hits at a quarter of a second each, strike and move, and '+p.k+' tools, each a turret turn of 1.5 s; give the punching time in seconds, before loading',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=2000?qa(qm(x,Q(1,4)),Q(3*p.k,2)):null; },
  w:(x,p)=>W_r21inde7(qa(qm(x,Q(1,4)),Q(3*p.k,2)),[['the turret turns are left out',qm(x,Q(1,4))],['a turret turn is counted for every hit, as if the holes were punched in order across the sheet',qm(x,Q(7,4))],['the hits are counted as a second each',qa(x,Q(3*p.k,2))]]),
  ln:(x,p,r)=>qs(x)+' × 0.25 + '+p.k+' × 1.5 = '+r});
/* nibbling: hits round an outline, its length over the step */
nl('21·inde7.hits',{cite:'the nibbling technique',mk:()=>({s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'an outline '+nm+' mm long is nibbled with hits stepped '+p.s+' mm apart; give how many hits it takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=20&&n%p.s===0&&n/p.s<=999?Q(n/p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21inde7(Q(n/p.s),[['the outline is multiplied by the step',n*p.s<=999?n*p.s:null],['the hits are spaced a punch width apart, double the step',n%(2*p.s)===0?n/(2*p.s):null],['one hit is added for the start, though the outline closes on itself',n/p.s+1],['the step is halved',2*n/p.s]]); },
  ln:(x,p,r)=>'hits = outline ÷ step = '+qs(x)+' ÷ '+p.s+' = '+r});
sd('21·inde7.counts','21·inde7','bends, hits and outlines',()=>pick([pick([3,4,5,6,8]),pick([2,3,4,Q(3,2),Q(5,2)]),pick([60,120,180,240,360]),pick([60,120,180,240,360])]));
//@st
const PR_r21inde7=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21inde7={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21inde7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21inde7){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21inde7[b]) continue; const [lo,hi]=BS_r21inde7[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21inde7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21inde7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r21inde7=a=>{ let n=a.p, d=a.q, k=0; while(k<4&&n%d!==0){ n*=10; k++; } if(n%d!==0) return qs(a); const t=String(Math.abs(n/d)).padStart(k+1,'0'); return (a.p<0?'−':'')+(k?t.slice(0,t.length-k)+'.'+t.slice(t.length-k):t); };
const F_r21inde7=a=>a.p/a.q;
/* wall: millimetres of tube width to millimetres of tightest bend radius, R = D/(2e) */
T('21·inde7.tight','21·inde7','millimetres','millimetres','the wall technique',
  q=>{ if(F_r21inde7(q.v)<5||F_r21inde7(q.v)>200) return null; const C=pk([[Q(3,10),'0.3'],[Q(1,4),'a quarter'],[Q(1,5),'0.2'],[Q(2,5),'0.4']].filter(([e])=>OK_r21inde7(qd(q.v,qm(Q(2),e)),'millimetres'))); return C?{e:C[0],es:C[1]}:null; },
  p=>'that is the width of a steel tube to be bent, and the steel can be stretched by at most '+p.es+' before it tears; the outside stretches by the width over twice the bend radius: find the tightest bend radius in millimetres',
  (p,x)=>qd(x,qm(Q(2),p.e)),
  (p,x)=>V_r21inde7(qd(x,qm(Q(2),p.e)),'millimetres',[[qd(x,p.e),'the 2 is left out, the whole width taken as stretching'],[qm(x,qm(Q(2),p.e)),'the width is multiplied by twice the stretch'],[qd(x,qm(Q(4),p.e)),'the radius is halved again, as if to the inside wall'],[qm(qd(x,qm(Q(2),p.e)),Q(2)),'the tube’s width is doubled']]));
/* wall: millimetres of wall to millimetres of wall after bending, t R/(R ± D/2) */
T('21·inde7.thin','21·inde7','millimetres','millimetres','the wall technique',
  (q,c)=>{ if(F_r21inde7(q.v)<1/2||F_r21inde7(q.v)>6) return null; const C=pk([[50,25,1],[50,25,0],[75,50,1],[75,50,0],[60,40,1],[100,50,1],[100,40,0],[45,30,1]].filter(([R,D,o])=>OK_r21inde7(qm(q.v,Q(R,o?R+D/2:R-D/2)),'millimetres'))); return C?{R:C[0],D:C[1],o:C[2]}:null; },
  p=>'that is the wall of a tube '+p.D+' mm across, bent round a radius of '+p.R+' mm at its middle; the wall keeps its volume, so the '+(p.o?'outside':'inside')+' wall, at '+(p.o?'R + D/2':'R − D/2')+' from the die’s centre, ends about t R/('+(p.o?'R + D/2':'R − D/2')+') thick: find that wall in millimetres',
  (p,x)=>qm(x,Q(p.R,p.o?p.R+p.D/2:p.R-p.D/2)),
  (p,x)=>V_r21inde7(qm(x,Q(p.R,p.o?p.R+p.D/2:p.R-p.D/2)),'millimetres',[[qm(x,Q(p.R,p.o?p.R-p.D/2:p.R+p.D/2)),'the other side’s rule is used, '+(p.o?'thickening':'thinning')+' the wall'],[x,'the wall is taken to keep its thickness'],[qm(x,Q(p.R,p.o?p.R+p.D:p.R-p.D)),'the whole width is used, not its half'],[qm(x,Q(p.o?p.R+p.D/2:p.R-p.D/2,p.R)),'the ratio is put upside down']]));
/* water-swell: megapascals of the tube's strength to megapascals of water pressure, to start (2tS/D) or to fill a corner (tS/r) */
T('21·inde7.swell','21·inde7','megapascals','megapascals','the water-swell technique',
  q=>{ if(F_r21inde7(q.v)<50||F_r21inde7(q.v)>1500) return null; const C=pk([[2,60,0],[2,40,0],[3,60,0],[2,0,5],[2,0,4],[3,0,5],[2,0,8],[2,0,10]].filter(([t,D,r])=>OK_r21inde7(qm(q.v,D?Q(2*t,D):Q(t,r)),'megapascals'))); return C?{t:C[0],D:C[1],r:C[2]}:null; },
  p=>'that is the strength of steel tube with a '+p.t+' mm wall, '+(p.D?p.D+' mm across, sealed in a die and swelled by water; the wall is a pipe in hoop pull and gives way at 2tS/D: find the pressure at which it starts to swell, in megapascals':'swelled by water into a die whose smallest corner has a radius of '+p.r+' mm; a corner is a piece of a pipe of width 2r, so it fills at tS/r: find that pressure in megapascals'),
  (p,x)=>qm(x,p.D?Q(2*p.t,p.D):Q(p.t,p.r)),
  (p,x)=>V_r21inde7(qm(x,p.D?Q(2*p.t,p.D):Q(p.t,p.r)),'megapascals',p.D?[[qm(x,Q(p.t,p.D)),'the 2 is left out'],[qm(x,Q(4*p.t,p.D)),'the width is halved to a radius and the 2 kept'],[qm(x,Q(p.D,2*p.t)),'the rule is put upside down'],[qd(qm(x,Q(2*p.t)),Q(p.D*10)),'the width is taken in centimetres']]
    :[[qm(x,Q(2*p.t,p.r)),'the start rule 2tS/D is used with the corner’s radius for D, doubling it'],[qm(x,Q(p.t,2*p.r)),'the corner’s width 2r is used where its radius belongs'],[qm(x,Q(p.r,p.t)),'the rule is put upside down'],[qm(x,Q(p.t)),'the corner’s radius is left out']]));
/* water-swell: megapascals of water pressure to newtons the press must hold, pressure × shadow area */
T('21·inde7.hold','21·inde7','megapascals','newtons','the water-swell technique',
  q=>{ if(F_r21inde7(q.v)<5||F_r21inde7(q.v)>500) return null; const C=pk([[1200,80],[1000,80],[1500,100],[800,60],[1000,50],[600,40]].filter(([L,W])=>OK_r21inde7(qm(q.v,Q(L*W)),'newtons'))); return C?{L:C[0],W:C[1]}:null; },
  p=>'that is the water pressure inside a part being swelled to its die, and seen from the press the part is '+p.L.toLocaleString('en-US')+' mm long and '+p.W+' mm wide; a megapascal is a newton on each square millimetre, and the press must hold the pressure times that shadow area: find the force in newtons',
  (p,x)=>qm(x,Q(p.L*p.W)),
  (p,x)=>V_r21inde7(qm(x,Q(p.L*p.W)),'newtons',[[qm(x,Q(p.L+p.W)),'the length and width are added, not multiplied'],[qm(x,Q(p.L*p.W,1000)),'the area is taken in square metres as if it were thousandths'],[qm(x,Q(2*(p.L+p.W))),'the outline is used, not the area'],[qm(x,Q(p.L*p.W*2)),'both die halves are counted, though one pressure pushes them apart']]));
/* turret: millimetres of sheet to kilonewtons a hit, outline × thickness × shear strength */
T('21·inde7.punch','21·inde7','millimetres','kilonewtons','the turret technique',
  q=>{ if(F_r21inde7(q.v)<1/2||F_r21inde7(q.v)>6) return null; const C=pk([[220,'a slot 100 by 10 mm'],[80,'a square hole 20 mm on a side'],[120,'a square hole 30 mm on a side'],[100,'a slot 40 by 10 mm'],[160,'a square hole 40 mm on a side']].filter(([L])=>{ const v=qm(q.v,Q(L*350,1000)); return OK_r21inde7(v,'kilonewtons')&&F_r21inde7(v)<=400; })); return C?{L:C[0],s:C[1]}:null; },
  p=>'that is the thickness of steel sheet of shear strength 350 N/mm², punched with '+p.s+', whose outline is '+p.L+' mm round; a hit needs the outline times the thickness times the shear strength, checked against a ram of 200 kN: find the force in kilonewtons',
  (p,x)=>qm(x,Q(p.L*350,1000)),
  (p,x)=>{ const a=p.L===220?1000:p.L===100?400:(p.L/4)*(p.L/4); return V_r21inde7(qm(x,Q(p.L*350,1000)),'kilonewtons',[[qm(x,Q(a*350,1000)),'the hole’s area is used, not its outline'],[Q(p.L*350,1000),'the thickness is left out'],[qm(x,Q(p.L*350,2000)),'only half the outline is counted, the two long sides'],[qm(x,Q(p.L*35,1000)),'the thickness is taken in centimetres']]); });
/* nibbling: millimetres of punch radius to millimetres of ridge, h = r(1 − cos φ) with sin φ = s/(2r) */
T('21·inde7.ridge','21·inde7','millimetres','millimetres','the nibbling technique',
  (q,c)=>{ if(F_r21inde7(q.v)<2||F_r21inde7(q.v)>50) return null; const C=pk([[Q(3,5),Q(4,5)],[Q(5,13),Q(12,13)]].filter(([sn,cs])=>{ const s=qm(qm(Q(2),q.v),sn), h=qm(q.v,qa(Q(1),qn(cs))); return OK_r21inde7(s,'millimetres')&&s.q<=4&&OK_r21inde7(h,'millimetres'); })); return C?{sn:C[0],cs:C[1],s:qm(qm(Q(2),q.v),C[0])}:null; },
  p=>'that is the radius of a round punch nibbling an outline in hits stepped '+DS_r21inde7(p.s)+' mm apart; half the step over the radius is the sine of the angle φ where neighbouring hits cross, '+qs(p.sn)+', so the cosine is '+qs(p.cs)+', and the ridge left is r(1 − cos φ): find the ridge in millimetres',
  (p,x)=>qm(x,qa(Q(1),qn(p.cs))),
  (p,x)=>V_r21inde7(qm(x,qa(Q(1),qn(p.cs))),'millimetres',[[qm(x,p.cs),'the radius times the cosine is taken, not what it loses'],[qm(x,qa(Q(1),qn(p.sn))),'the sine is used where the cosine belongs'],[qd(p.s,Q(2)),'the half step is taken as the ridge'],[qm(qm(Q(2),x),qa(Q(1),qn(p.cs))),'the punch’s width is used for its radius']]));
//@src
S('21·inde7.s_tube','21·inde7','millimetres','a tube to bend',()=>{ const n=pk([20,25,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' measures a steel tube to be bent into a frame at '+AT()+': it is '+n+' mm across.'}; });
S('21·inde7.s_steel','21·inde7','megapascals','a tube’s strength',()=>{ const n=pk([250,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' reads on a mill sheet at '+AT()+' that a steel tube gives way at '+n+' megapascals.'}; });
S('21·inde7.s_sheet','21·inde7','millimetres','a sheet to punch',()=>{ const n=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']]), w=pk(WHO); return {v:n[0],story:w+' measures a steel sheet for a cabinet panel at '+AT()+': it is '+n[1]+' mm thick.'}; });
