/* 18·nav4 How Do You Read the Land's Shape Off a Map? (navigation, rung 18). Techniques: profile, sight-line, curve, hachure,
   walking-time, reach. Numbers only from the page: 1 : 25 000, 1 cm for 250 m; a stretch of 5 (1 cm for 250 m across, 50 m up);
   sight line from 260 m to a mast 30 m lower 6 km off, ridge 2.4 km out (248 m); drop d²/(2R), R about 6371 km (here taken as
   6400 km, said in the sentence, to keep the drop exact); black : white = a : (45° − a); one hour for every 5 km and one more for
   every 600 m climbed; reach by distance on the grid ((7.2, 9.6) gives 12 km). Other scales, stretches, heights and gaps are made-up cases.
   No new units. No link: the sliding-speed half of the walking-time technique (6e^(−3.5|s + 0.05|) is never exact). */
//@nl
const W3_r18nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18nav4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* profile: a slope read off a stretched profile to the ground's slope, divided by the stretch */
nl('18·nav4.stretch',{cite:'the profile technique',mk:()=>({k:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a profile is drawn with a stretch of '+p.k+', the ground per cm across over the height per cm up, and a slope read off the drawing is '+nm+': give the slope of the ground itself',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(x,Q(p.k)); return OKN_r18nav4(r)?r:null; },
  w:(x,p)=>W3_r18nav4(qd(x,Q(p.k)),[['the drawn slope is multiplied by the stretch, not divided',qm(x,Q(p.k))],['the drawn slope is read as the ground’s',x],['the stretch is applied twice',qd(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* hachure: a slope's angle to the black share of its strip, black : white = a : (45 − a) */
nl('18·nav4.black',{cite:'the hachure technique',mk:()=>({}),
  say:(p,x,nm)=>'ground slopes at an angle of '+nm+' degrees, and on the old scale its strip of downhill strokes is black to white as the angle is to what it falls short of 45°: give the share of the strip that is black',
  f:x=>{ const n=wh(x); if(!n||n<1||n>44) return null; const r=Q(n,45); return OKN_r18nav4(r)?r:null; },
  w:x=>{ const n=wh(x); return W3_r18nav4(Q(n,45),[['the black-to-white ratio is given as the share',Q(n,45-n)],['the white share is given',Q(45-n,45)],['the angle is shared by a right angle, not by 45°',Q(n,90)]]); },
  ln:(x,p,r)=>qs(x)+' : '+(45-wh(x))+', so black is '+qs(x)+' ÷ 45 = '+r});
/* reach: the shortest map distance to ground as high, by the distance rule on the grid */
nl('18·nav4.reach',{cite:'the reach technique',mk:()=>pick([{a:3,b:4,c:5},{a:4,b:3,c:5},{a:5,b:12,c:13},{a:12,b:5,c:13},{a:3,b:4,c:5}]),
  say:(p,x,nm)=>'on a grid in km, the nearest ground as high as a summit lies '+nm+' km east of it and '+qs(Q(p.b,p.a))+' times that far north: give the summit’s reach in km',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(qm(x,Q(p.c)),Q(p.a)); return OKN_r18nav4(r)?r:null; },
  w:(x,p)=>W3_r18nav4(qd(qm(x,Q(p.c)),Q(p.a)),[['the east and north parts are added, not squared under a root',qd(qm(x,Q(p.a+p.b)),Q(p.a))],['only the longer part is taken',p.b>p.a?qd(qm(x,Q(p.b)),Q(p.a)):x],['the north part alone is taken',qd(qm(x,Q(p.b)),Q(p.a))],['the east part alone is taken',x]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + ('+qs(qd(qm(x,Q(p.b)),Q(p.a)))+')²) = '+r});
sd('18·nav4.angles','18·nav4','slopes, angles and grid distances',()=>pick([Q(1,2),Q(1,5),Q(3,10),5,9,15,27,30,36,3,6,12]));
//@st
const B_r18nav4=BigInt, PR_r18nav4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18nav4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18nav4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18nav4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18nav4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18nav4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18nav4(Math.round(v.p)), d=B_r18nav4(v.q); if(k>=0) n*=B_r18nav4(10)**B_r18nav4(k); else d*=B_r18nav4(10)**B_r18nav4(-k); if(n%d!==B_r18nav4(0)) continue; const t=n/d; if(t>=B_r18nav4(10)&&t<B_r18nav4(10000)) return true; } return false; };
const V_r18nav4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18nav4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18nav4=v=>v.p/v.q;
const qsub_r18nav4=(a,b)=>qa(a,qm(b,Q(-1)));
/* profile: centimetres along the ticked strip to metres of ground, by the map's scale */
T('18·nav4.tick','18·nav4','centimetres','metres','the profile technique',
  q=>{ if(!(q.v.p>0)||F_r18nav4(q.v)>100) return null; const s=pk([10000,25000,50000].filter(s=>OK_r18nav4(qd(qm(q.v,Q(s)),Q(100)),'metres'))); return s?{s}:null; },
  p=>'that is how far along a paper strip a contour’s tick lies from the start of a profile, the strip laid on a map of scale 1 : '+p.s.toLocaleString('en-US')+'; a metre is a hundred centimetres: find the ground distance in metres',
  (p,x)=>qd(qm(x,Q(p.s)),Q(100)),
  (p,x)=>V_r18nav4(qd(qm(x,Q(p.s)),Q(100)),[[qd(qm(x,Q(p.s)),Q(1000)),'a metre is taken as a thousand centimetres'],[qd(qm(x,Q(p.s)),Q(10)),'a metre is taken as ten centimetres'],[qd(qm(x,Q(p.s)),Q(200)),'the scale is halved']],'metres'));
/* sight-line: an eye's height to the sight line's height over a ridge, moved the ridge's share of the way to the far top */
T('18·nav4.sight','18·nav4','metres','metres','the sight-line technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav4(q.v)>3000) return null; const m=pk([[30,Q(12,5),6],[20,Q(1),4],[40,Q(3),8],[60,Q(2),5],[50,Q(3),10]].filter(([d,r,D])=>F_r18nav4(q.v)>d&&OK_r18nav4(qsub_r18nav4(q.v,qm(Q(d),qd(r,Q(D)))),'metres'))); return m?{d:m[0],r:m[1],D:m[2]}:null; },
  p=>'that is the height of an eye on a summit; a mast '+p.D+' km away has its top '+p.d+' m lower, and a ridge stands on the line between them '+qs(p.r)+' km from the eye; the sight line’s height moves that share of the way from the eye’s height to the mast top’s: find the sight line’s height over the ridge, in metres',
  (p,x)=>qsub_r18nav4(x,qm(Q(p.d),qd(p.r,Q(p.D)))),
  (p,x)=>V_r18nav4(qsub_r18nav4(x,qm(Q(p.d),qd(p.r,Q(p.D)))),[[qsub_r18nav4(x,Q(p.d)),'the mast top’s height is used all the way'],[qsub_r18nav4(x,qm(Q(p.d),qd(qsub_r18nav4(Q(p.D),p.r),Q(p.D)))),'the share is measured from the mast, not from the eye'],[qsub_r18nav4(x,Q(p.d,2)),'the sight line is taken at its halfway height']],'metres'),{par:1});
/* curve: a sight line's length to the ground's drop below a level line, d² over twice the Earth's radius */
T('18·nav4.drop','18·nav4','kilometres','metres','the curve technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav4(q.v)>120) return null; return OK_r18nav4(qd(qm(qm(q.v,q.v),Q(5)),Q(64)),'metres')?{}:null; },
  ()=>'that is how far a far point lies from the eye; taking the Earth’s radius as about 6400 km, the ground falls below a level line by the distance squared over twice the radius: find that drop in metres, a kilometre being a thousand metres',
  (p,x)=>qd(qm(qm(x,x),Q(5)),Q(64)),
  (p,x)=>V_r18nav4(qd(qm(qm(x,x),Q(5)),Q(64)),[[qd(qm(qm(x,x),Q(5)),Q(32)),'the 2 under the radius is left off'],[qd(qm(x,Q(5)),Q(64)),'the distance is not squared'],[qd(qm(qm(x,x),Q(5)),Q(128)),'the radius is doubled twice']],'metres'));
/* walking-time: a route's length to hours, one hour every 5 km and one more every 600 m climbed */
T('18·nav4.walk','18·nav4','kilometres','hours','the walking-time technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18nav4(q.v)>60) return null; const h=pk([300,450,600,900,1200].filter(h=>{ const r=qa(qd(q.v,Q(5)),Q(h,600)); return r.q<=12&&r.p<=600; })); return h?{h}:null; },
  p=>'that is the length of a day’s path in the hills, and adding every climb read off the profiles gives '+p.h+' m of ascent; the fixed-pace rule allows one hour for every 5 km and one more hour for every 600 m climbed, nothing for going down: find the time in hours, before stops',
  (p,x)=>qa(qd(x,Q(5)),Q(p.h,600)),
  (p,x)=>{ const r=qa(qd(x,Q(5)),Q(p.h,600)), o=[]; [[qd(x,Q(5)),'the climb is left out'],[qa(qd(x,Q(5)),Q(p.h,300)),'an hour is allowed for every 300 m climbed'],[qa(qm(x,Q(5)),Q(p.h,600)),'the distance is multiplied by 5, not divided'],[qd(qa(x,Q(p.h,1000)),Q(5)),'the climb is added to the distance as kilometres']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('18·nav4.s_strip','18·nav4','centimetres','a tick on a profile strip',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' ticks a paper strip laid across the contours at '+AT()+': one tick is '+n+' cm from the start.'}; });
S('18·nav4.s_top','18·nav4','metres','a summit to look out from',()=>{ const n=pk([260,300,480,500,600,840]), w=pk(WHO); return {v:Q(n),story:w+' reads off a map at '+AT()+' that a summit stands '+n+' m high.'}; });
S('18·nav4.s_path','18·nav4','kilometres','a day’s path',()=>{ const n=pk([8,10,12,15,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' measures a day’s path on a map at '+AT()+': '+n+' km.'}; });
