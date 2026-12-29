/* 21·nav14 How Does a Shadow Tell the Time? (navigation, rung 21). Techniques: noon-line, overhead, even-dial, stick-and-watch, plate,
   oval, height-dial, flash. Numbers only from the page: the sun turns 15° an hour; noon is halfway between two equal shadows (10:12 and
   13:58: 12:05); the line between day and night passes δ beyond the pole (23.2°: sun up all day north of 66.8°); a shadow crosses the
   sun's 0.53° in 0.53/15 h, about 2.1 min; at the equinox a shadow tip lies g tan φ north of the stick; the hour hand turns 30° an hour,
   so half its angle is the sun's hour turn; tan X = sin φ tan H level, cos φ tan H on a south wall; gnomon M cos φ tan δ north, oval
   M by M sin φ; drop g tan h; the flash's patch about 0.0093 D across. Latitudes, slants and heights are taken where their sines,
   cosines and tangents are exact (3-4-5 triangles, 30° and 60°); stick heights, ranges and oval sizes are cases.
   No link: the overhead technique's sin h = sin φ sin δ + cos φ cos δ cos H is exact at no date the page uses, and the flash's
   strength needs π/4. */
//@nl
const W3_r21nav14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* noon-line: the sun's noon is halfway between the times of two equal shadows */
nl('21·nav14.noon',{cite:'the noon-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a stick’s shadow tip touches a circle round its foot once in the morning and again '+nm+' minutes later; give how many minutes after the first touch the sun’s noon falls',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<=720?qm(x,Q(1,2)):null; },
  w:x=>W3_r21nav14(qm(x,Q(1,2)),[['the whole gap is taken',x],['the gap is halved twice',qm(x,Q(1,4))],['the gap is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>'halfway in time: '+qs(x)+' ÷ 2 = '+r});
/* overhead: the line between day and night passes δ beyond the pole, so the sun is up all day north of 90° − δ */
nl('21·nav14.allday',{cite:'the overhead technique',mk:()=>({}),
  say:(p,x,nm)=>'on a summer day the noon sun stands overhead at latitude '+nm+'° north, and the line between day and night is the great circle 90° from the overhead point; give the latitude, in degrees north, beyond which the sun is up all day',
  f:x=>x&&x.p>0&&x.q>=1&&(x.p/x.q)<=24?qa(Q(90),qn(x)):null,
  w:x=>W3_r21nav14(qa(Q(90),qn(x)),[['the overhead latitude is given itself',x],['the circle is taken to pass twice the slant beyond the pole',qa(Q(90),qn(qm(x,Q(2))))],['the overhead latitude is added to 45°',qa(Q(45),x)]]),
  ln:(x,p,r)=>'90 − '+qs(x)+' = '+r});
/* stick-and-watch: the hour hand turns twice as fast as the sun, so half its angle from twelve is the sun's hour turn */
nl('21·nav14.watch',{cite:'the stick-and-watch technique',mk:()=>({}),
  say:(p,x,nm)=>'a watch’s hour hand is pointed at the sun and stands '+nm+'° from twelve; the hand turns 30° an hour and the sun 15°: give the sun’s hour turn in degrees',
  f:x=>x&&x.p>0&&x.q>=1&&(x.p/x.q)<=360?qm(x,Q(1,2)):null,
  w:x=>W3_r21nav14(qm(x,Q(1,2)),[['the hand’s angle is taken as the sun’s',x],['the angle is doubled, not halved',qm(x,Q(2))],['the angle is quartered',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* plate: tan X = sin φ tan H on level ground, cos φ tan H on a wall facing due south */
nl('21·nav14.plate',{cite:'the plate technique',mk:()=>pick([{k:'level',f:Q(1,2),o:null,lat:'a latitude whose sine is 1/2'},{k:'level',f:Q(3,5),o:Q(4,5),lat:'a latitude whose sine is 3/5 and cosine 4/5'},{k:'level',f:Q(4,5),o:Q(3,5),lat:'a latitude whose sine is 4/5 and cosine 3/5'},{k:'wall',f:Q(4,5),o:Q(3,5),lat:'a latitude whose sine is 3/5 and cosine 4/5'},{k:'wall',f:Q(1,2),o:null,lat:'a latitude whose cosine is 1/2'}]),
  say:(p,x,nm)=>(p.k==='level'?'a level dial':'a dial on a wall facing due south')+' at '+p.lat+' has its gnomon along the earth’s axis; the hour turn’s tangent is '+nm+': give the tangent of the hour line’s angle from the noon line',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.f):null,
  w:(x,p)=>W3_r21nav14(qm(x,p.f),[['the hour lines are taken as evenly spaced',x],[p.o?qm(x,p.o):null,p.k==='level'?'the wall’s cosine is used on level ground':'the level dial’s sine is used on the wall'],['the tangent is divided by the '+(p.k==='level'?'sine':'cosine'),qd(x,p.f)],['the factor is squared',qm(x,qm(p.f,p.f))]]),
  ln:(x,p,r)=>'tan X = '+(p.k==='level'?'sin φ':'cos φ')+' tan H = '+qs(p.f)+' × '+qs(x)+' = '+r});
sd('21·nav14.counts','21·nav14','minutes between shadows, slants, hand angles and tangents',()=>pick([pick([120,180,226,240,300]),pick([10,15,20,23]),pick([60,90,120,150]),pick([1,Q(3,4),Q(4,3),Q(5,12)])]));
//@st
const OK_r21nav14=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav14=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav14(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav14=a=>a.p/a.q, D_r21nav14=(a,b)=>qa(a,qn(b));
/* noon-line: hours since the sun's noon to degrees of hour turn, 15° an hour */
T('21·nav14.turn','21·nav14','hours','degrees of angle','the noon-line technique',
  q=>{ const h=F_r21nav14(q.v); return h>0&&h<=12&&OK_r21nav14(qm(q.v,Q(15)),'degrees of angle')?{}:null; },
  ()=>'that is the time since the sun crossed the north-south line, and the earth turns the sun round its axis at an even 15° an hour: find the sun’s hour turn in degrees',
  (p,x)=>qm(x,Q(15)),
  (p,x)=>V_r21nav14(qm(x,Q(15)),'degrees of angle',[[qm(x,Q(30)),'the hour hand’s 30° an hour is used'],[qd(x,Q(15)),'the hours are divided by 15'],[qm(x,Q(360)),'a whole turn is taken for each hour'],[qm(x,Q(60)),'the sun is taken to turn 1° a minute']]));
/* even-dial: degrees a shadow must turn to minutes, at an even 15° an hour */
T('21·nav14.blur','21·nav14','degrees of angle','minutes','the even-dial technique',
  q=>{ const a=F_r21nav14(q.v); return a>0&&a<=90&&OK_r21nav14(qm(q.v,Q(4)),'minutes')?{}:null; },
  ()=>'that is an angle a shadow must turn through on a plate square to a rod along the earth’s axis, where it turns an even 15° an hour: find how many minutes it takes',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r21nav14(qm(x,Q(4)),'minutes',[[qd(x,Q(15)),'the hours are read as minutes'],[qm(x,Q(15)),'the angle is multiplied by 15'],[qd(x,Q(4)),'the angle is divided by 4'],[qm(x,Q(2)),'the hour hand’s 30° an hour is used']]));
/* stick-and-watch: centimetres of stick to centimetres north of the foot, g tan φ, at an equinox */
T('21·nav14.tip','21·nav14','centimetres','centimetres','the stick-and-watch technique',
  q=>{ if(F_r21nav14(q.v)<5||F_r21nav14(q.v)>1000) return null; const C=pk([[Q(3,4),Q(3,5),'whose tangent is 3/4 and sine 3/5'],[Q(4,3),Q(4,5),'whose tangent is 4/3 and sine 4/5']].filter(c=>OK_r21nav14(qm(q.v,c[0]),'centimetres'))); return C?{t:C[0],s:C[1],lat:C[2]}:null; },
  p=>'that is the height of an upright stick at a latitude '+p.lat+', on the day of an equinox, when its shadow tip runs all day along one line from west to east, the stick’s height times the tangent of the latitude north of its foot: find how far north of the foot that line lies, in centimetres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21nav14(qm(x,p.t),'centimetres',[[p.s?qm(x,p.s):null,'the sine of the latitude is used'],[qd(x,p.t),'the height is divided by the tangent'],[x,'the line is taken to lie the stick’s height away'],[qm(x,qm(p.t,p.t)),'the tangent is squared']]));
/* oval: metres of the oval's half-width to metres, the gnomon's place M cos φ tan δ or the north half-axis M sin φ */
T('21·nav14.oval','21·nav14','metres','metres','the oval technique',
  q=>{ if(F_r21nav14(q.v)<1||F_r21nav14(q.v)>20) return null; const C=pk([[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5']].flatMap(l=>[['g',Q(5,12),'5/12'],['g',Q(1,3),'1/3'],['g',Q(1,4),'1/4'],['g',Q(2,5),'2/5'],['n',null,'']].map(d=>[l,d])).filter(([l,d])=>OK_r21nav14(qm(q.v,d[0]==='g'?qm(l[1],d[1]):l[0]),'metres'))); if(!C) return null;
    const [l,d]=C; return {s:l[0],c:l[1],lat:l[2],k:d[0],t:d[1],ts:d[2]}; },
  p=>p.k==='g'?'that is how far an oval of hour points on level ground reaches east and west from its middle, at a latitude '+p.lat+', on a day when the sun stands off the equator at a slant whose tangent is '+p.ts+'; an upright gnomon goes the half-width times the cosine of the latitude times that tangent north of the middle: find how far north, in metres'
    :'that is how far an oval of hour points on level ground reaches east and west from its middle, at a latitude '+p.lat+'; the even dial’s circle seen from straight above is squashed north-south by the sine of the latitude: find how far the oval reaches north of its middle, in metres',
  (p,x)=>qm(x,p.k==='g'?qm(p.c,p.t):p.s),
  (p,x)=>p.k==='g'?V_r21nav14(qm(x,qm(p.c,p.t)),'metres',[[qm(x,p.t),'the cosine of the latitude is left out'],[qm(x,qm(p.s,p.t)),'the sine is used for the cosine'],[qm(x,p.c),'the date’s tangent is left out'],[qd(qm(x,p.c),p.t),'the tangent is divided by']])
    :V_r21nav14(qm(x,p.s),'metres',[[qm(x,p.c),'the cosine is used for the sine'],[x,'the oval is taken as a circle'],[qd(x,p.s),'the half-width is divided by the sine']]));
/* height-dial: millimetres of pin to millimetres of shadow drop, g tan h */
T('21·nav14.drop','21·nav14','millimetres','millimetres','the height-dial technique',
  q=>{ if(F_r21nav14(q.v)<5||F_r21nav14(q.v)>500) return null; const C=pk([[Q(3,4),Q(3,5),'whose tangent is 3/4, sine 3/5 and cosine 4/5',Q(4,5)],[Q(4,3),Q(4,5),'whose tangent is 4/3, sine 4/5 and cosine 3/5',Q(3,5)],[Q(5,12),Q(5,13),'whose tangent is 5/12, sine 5/13 and cosine 12/13',Q(12,13)]].filter(c=>OK_r21nav14(qm(q.v,c[0]),'millimetres'))); return C?{t:C[0],s:C[1],h:C[2],co:C[3]}:null; },
  p=>'that is the length of the pin folded out flat from the top of a pocket dial; turned to point at the sun, standing at a height '+p.h+', the pin’s tip throws its shadow the pin’s length times the tangent of the sun’s height down the side: find the drop in millimetres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21nav14(qm(x,p.t),'millimetres',[[p.s?qm(x,p.s):null,'the sine of the height is used'],[qd(x,p.t),'the pin is divided by the tangent'],[x,'the drop is taken as the pin’s length'],[qm(x,p.co),'the cosine of the height is used'],[qm(x,qm(p.t,p.t)),'the tangent is squared']]));
/* flash: kilometres of range to metres across the flash's patch, about 0.0093 of the range */
T('21·nav14.patch','21·nav14','kilometres','metres','the flash technique',
  q=>{ const d=F_r21nav14(q.v); return d>=1&&d<=100&&OK_r21nav14(qm(q.v,Q(93,10)),'metres')?{}:null; },
  ()=>'that is the range from a mirror to the hill it flashes; the sun is a disc 0.53° wide, about 0.0093 of a radian, so the flash is a cone that wide and lights a patch about 0.0093 of the range across: find the patch’s width in metres',
  (p,x)=>qm(x,Q(93,10)),
  (p,x)=>V_r21nav14(qm(x,Q(93,10)),'metres',[[qm(x,Q(530)),'the sun’s 0.53 degrees is used as radians'],[qm(x,Q(93,20)),'half the sun’s width is used'],[qm(x,Q(93,10000)),'the range is left in kilometres and read as metres'],[qm(x,Q(93)),'0.0093 is read as 0.093'],[qm(x,Q(93,100)),'a kilometre is taken as 100 metres']]));
//@src
S('21·nav14.s_hours','21·nav14','hours','time since the sun’s noon',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' marks the sun’s noon on a north-south line at '+AT()+' and looks again '+n+' hour'+(n===1?'':'s')+' later.'}; });
S('21·nav14.s_stick','21·nav14','centimetres','a stick for a shadow',()=>{ const n=pk([60,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' pushes a straight stick upright into level ground at '+AT()+': it stands '+n+' cm high.'}; });
S('21·nav14.s_range','21·nav14','kilometres','a flash across the hills',()=>{ const n=pk([5,10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' signals with a mirror from a hilltop at '+AT()+' to a hill '+n+' km off.'}; });
