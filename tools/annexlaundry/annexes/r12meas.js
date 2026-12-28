/* 12·meas How Is Land Measured? (measuring instruments, rung 12). Techniques: chain, tape, staff, two-hair, theodolite, loop.
   Numbers only from the page: a chain of 100 links, 66 feet; 10 square chain lengths to the acre (8.40 × 12.50 = 105, 10.5 acres); a
   chain 100.3 links long reads too small by 100.3/100; tape: steel 0.0000115 of its length a degree, standard 20 °C and 50 N, stiffness
   520 000 N, weight 0.2 N/m, sag w²L³/(24P²); two hairs: distance 100 × staff gap (0.454 → 45.4 m); angle = forward less back
   direction, 360° added when below zero; face readings add to 360°, half the miss is the zero error (12″ → 6″); a loop of n sides adds
   to n − 2 half turns, an angle misclosure shared equally (25″ over 5); east and north misclosures shared by length (0.032 m round
   600 m, AB 120 m → 0.0064). Other chains, pulls, days, sides and misclosures are made-up cases of the same rules.
   No new units: the chain technique's chain lengths and acres would be an island (feet, their only neighbour, meets nothing but two
   rung-13 tide links), so the chain technique is given as number links on the counts of chain lengths instead.
   No link: the staff technique (rock the staff and book the lowest reading: a choice among readings, not a step on an amount). */
//@nl
const D_r12meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* loop: the inside angles of an n-sided loop add to n − 2 half turns */
nl('12·meas.angsum',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a closed loop of survey stations has '+nm+' sides; give in degrees what its inside angles must add to',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=7?Q((n-2)*180):null; },
  w:x=>{ const n=wh(x); return D_r12meas(Q((n-2)*180),[['a half turn is counted for every side',n*180],['one half turn too few is taken off',(n-1)*180],['every loop is taken to add to a whole turn',360],['a whole turn is counted for each side less two',(n-2)*360]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 2) × 180 = '+r});
/* loop: an angle misclosure shared equally among the angles */
nl('12·meas.angshare',{cite:'the loop technique',mk:()=>({k:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'the inside angles of a closed loop of '+p.k+' stations add to '+(p.k-2)+' half turn'+(p.k===3?'':'s')+' and '+nm+' seconds of arc; give how many seconds come off each angle',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=120?qm(x,Q(1,p.k)):null,
  w:(x,p)=>D_r12meas(qm(x,Q(1,p.k)),[['the misclosure is shared among the half turns, not the angles',qm(x,Q(1,p.k-2))],['the whole misclosure is taken off each angle',x],['it is shared among the sides less one',qm(x,Q(1,p.k-1))],['it is shared out twice over',qm(x,Q(1,2*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* theodolite: the two face readings of the upright circle should add to 360°; half the miss is the zero error */
nl('12·meas.zero',{cite:'the theodolite technique',mk:()=>({}),
  say:(p,x,nm)=>'a target read on both faces of a theodolite gives two upright-circle readings that add to 360 degrees and '+nm+' seconds of arc; give the circle’s zero error in seconds',
  f:x=>qpos(x)&&x.q===1&&x.p<=120?qm(x,Q(1,2)):null,
  w:x=>D_r12meas(qm(x,Q(1,2)),[['the whole miss is taken as the error',x],['the miss is doubled, not halved',qm(x,Q(2))],['the miss is shared over four readings',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>qs(x)+'″ ÷ 2 = '+r});
/* chain: chain lengths to feet, 66 feet to the chain */
nl('12·meas.feet',{cite:'the chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a length is booked as '+nm+' chain lengths of an old surveyor’s chain of 100 links, 66 feet in all; give the length in feet',
  f:x=>qpos(x)?qm(x,Q(66)):null,
  w:x=>D_r12meas(qm(x,Q(66)),[['the 100 links are taken as feet',qm(x,Q(100))],['a chain is taken as 33 feet',qm(x,Q(33))],['the chain lengths are divided by 66',qm(x,Q(1,66))],['the length is read as links, not chain lengths',qm(x,Q(66,100))]]),
  ln:(x,p,r)=>qs(x)+' × 66 = '+r});
/* chain: one side times the other in chain lengths, over 10 square chain lengths to the acre */
nl('12·meas.acres',{cite:'the chain technique',mk:()=>({b:pick([Q(5),Q(8),Q(10),Q(12),Q(25,2),Q(4)])}),
  say:(p,x,nm)=>'a field shaped as a rectangle has sides of '+nm+' and '+qs(p.b)+' chain lengths, and 10 square chain lengths make an acre; give its area in acres',
  f:(x,p)=>qpos(x)?qm(x,qm(p.b,Q(1,10))):null,
  w:(x,p)=>D_r12meas(qm(x,qm(p.b,Q(1,10))),[['the square chain lengths are not turned into acres',qm(x,p.b)],['the two sides are added, not multiplied',qm(qa(x,p.b),Q(1,10))],['a hundred square chain lengths are taken to the acre',qm(x,qm(p.b,Q(1,100)))],['the sides are counted twice round the field',qm(x,qm(p.b,Q(1,5)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.b)+' ÷ 10 = '+r});
/* chain: a length read with a stretched chain, times its true length over its marked 100 links */
nl('12·meas.chain',{cite:'the chain technique',mk:()=>({L:pick([101,102,104,105])}),
  say:(p,x,nm)=>'a length is read as '+nm+' chain lengths with a chain that, laid against two marks a true chain length apart, is '+p.L+' links long; a long chain reads every length too small by its true length over its marked 100 links; give the true length in chain lengths',
  f:(x,p)=>qpos(x)?qm(x,Q(p.L,100)):null,
  w:(x,p)=>D_r12meas(qm(x,Q(p.L,100)),[['the ratio is turned over, as if a stretched chain read too long',qm(x,Q(100,p.L))],['the reading is booked as it stands',x],['the stretch is added once, not for every chain length',qa(x,Q(p.L-100,100))],['the stretch is taken off instead of added',qm(x,Q(200-p.L,100))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.L+'/100 = '+r});
sd('12·meas.counts','12·meas','stations in a loop, seconds of misclosure and chain lengths',()=>pick([pick([3,4,5,6,7]),pick([12,16,20,24,25,30,36,40]),pick([Q(25,2),Q(42,5),Q(5),Q(10),Q(20),Q(15,2)])]));
//@st
const OK_r12meas=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12meas=a=>a.p/a.q, DS_r12meas=a=>String(+(a.p/a.q).toFixed(4));
/* tape: a tape reading on a day colder than 20 °C to how much too large it reads, length × 0.0000115 × degrees, in millimetres */
T('12·meas.temp','12·meas','metres','millimetres','the tape technique',
  q=>{ const d=pk([5,8,10,12,15,20].filter(d=>OK_r12meas(qm(q.v,Q(23*d,2000)),'millimetres'))); return d&&F_r12meas(q.v)<=100?{d}:null; },
  p=>'that is a reading on a steel tape whose certificate holds at 20 °C, taken on a day of '+(20-p.d)+' °C; steel shrinks by 11.5 millionths of its length for each degree, so the cold tape reads too large: find by how much, in millimetres',
  (p,x)=>qm(x,Q(23*p.d,2000)),
  (p,x)=>V_r12meas(qm(x,Q(23*p.d,2000)),'millimetres',[[qm(x,Q(23,2000)),'the degrees are left out'],[20-p.d>0?qm(x,Q(23*(20-p.d),2000)):null,'the day’s temperature is used, not its gap from 20 °C'],[qm(x,Q(23*p.d,2)),'the millionths are taken as thousandths'],[qm(x,Q(23*(20+p.d),2000)),'the gap is added to 20 instead of taken from it']]));
/* tape: a reading to the stretch from the extra pull, extra pull × length over the tape's 520 000 N stiffness, in millimetres */
T('12·meas.pull','12·meas','metres','millimetres','the tape technique',
  q=>{ const d=pk([13,20,26,52].filter(d=>OK_r12meas(qm(q.v,Q(d,520)),'millimetres'))); return d&&F_r12meas(q.v)<=100?{d}:null; },
  p=>'that is a reading on a steel tape whose certificate holds at a pull of 50 N, pulled on the day with '+(50+p.d)+' N; the stretch is the extra pull times the length over the tape’s stiffness of 520 thousand newtons, and it makes the reading too small: find the stretch in millimetres',
  (p,x)=>qm(x,Q(p.d,520)),
  (p,x)=>V_r12meas(qm(x,Q(p.d,520)),'millimetres',[[qm(x,Q(50+p.d,520)),'the whole pull is used, not the extra over 50 N'],[qm(x,Q(50,520)),'the standard pull is used'],[qm(x,Q(p.d,52)),'the stiffness is read a place out'],[qm(x,Q(p.d,520000)),'the stretch is left in metres']]));
/* tape: a span hanging free to the sag correction, w²L³/(24P²), w = 0.2 N/m, in millimetres */
T('12·meas.sag','12·meas','metres','millimetres','the tape technique',
  (q,c)=>{ if(F_r12meas(q.v)>60) return null; const L3=qm(q.v,qm(q.v,q.v)); const P=pk([50,60,70,75,100,150].filter(P=>OK_r12meas(qm(L3,Q(5,3*P*P)),'millimetres'))); return P?{P,L3}:null; },
  p=>'that is the span of a steel tape weighing 0.2 N a metre, hanging free between its ends at a pull of '+p.P+' N; it sags, and the straight distance is shorter than the tape by the square of its weight a metre times the cube of the span over twenty-four times the square of the pull: find the sag correction in millimetres',
  (p,x)=>qm(p.L3,Q(5,3*p.P*p.P)),
  (p,x)=>V_r12meas(qm(p.L3,Q(5,3*p.P*p.P)),'millimetres',[[qm(qm(x,x),Q(5,3*p.P*p.P)),'the span is squared, not cubed'],[qm(p.L3,Q(5,3*p.P)),'the pull is not squared'],[qm(p.L3,Q(25,3*p.P*p.P)),'the weight a metre is not squared'],[qm(p.L3,Q(5*24,3*p.P*p.P)),'the twenty-four is left out']]));
/* two-hair: a staff gap in millimetres to the distance in metres, 100 × the gap */
T('12·meas.gap','12·meas','millimetres','metres','the two-hair technique',
  q=>OK_r12meas(qm(q.v,Q(1,10)),'metres')&&F_r12meas(q.v)>=50&&F_r12meas(q.v)<=2000?{}:null,
  ()=>'that is the staff gap read between the upper and lower hairs of a level’s telescope on an upright staff, and the instrument’s number is 100: find the distance to the staff, in metres',
  (p,x)=>qm(x,Q(1,10)),
  (p,x)=>V_r12meas(qm(x,Q(1,10)),'metres',[[qm(x,Q(1,1000)),'the gap is taken as the distance'],[qm(x,Q(100)),'the millimetres are not turned into metres'],[qm(x,Q(1,100)),'the instrument’s number is taken as 10'],[qm(x,Q(1,20)),'the gap is halved, as if read from the middle hair']]));
/* theodolite: a forward direction less the back direction is the angle, 360° added when the difference is below zero */
T('12·meas.angle','12·meas','degrees of angle','degrees of angle','the theodolite technique',
  q=>{ if(!(q.v.p>0)||q.v.q>12||F_r12meas(q.v)>=360) return null; const b=pk([12,30,45,60,120,150,200,240,300,330].filter(b=>!qe(Q(b),q.v))); return {b}; },
  p=>'that is the direction a theodolite’s flat circle reads with the telescope on the forward target; on the back target it read '+p.b+' degrees, and the angle is forward less back, with 360 added when that comes out below zero: find the angle in degrees',
  (p,x)=>{ const d=qa(x,Q(-p.b)); return d.p<0?qa(d,Q(360)):d; },
  (p,x)=>{ const d=qa(x,Q(-p.b)), r=d.p<0?qa(d,Q(360)):d, s=qa(x,Q(p.b)); return V_r12meas(r,'degrees of angle',[[qa(Q(360),qn(r)),'back is taken less forward'],[F_r12meas(s)<360?s:qa(s,Q(-360)),'the two directions are added'],[x,'the forward direction is taken as the angle'],[F_r12meas(r)>180?qa(r,Q(-180)):qa(r,Q(180)),'a half turn is added instead of a whole turn']]); },{par:1});
/* loop: a side's length to its share of the loop's east misclosure, misclosure × side over the loop's length */
T('12·meas.share','12·meas','metres','millimetres','the loop technique',
  q=>{ const m=pk([[32,600],[18,600],[30,500],[24,400],[20,800]].filter(([e,L])=>F_r12meas(q.v)<L/2&&OK_r12meas(qm(q.v,Q(e,L)),'millimetres'))); return m?{e:m[0],L:m[1]}:null; },
  p=>'that is the length of one side of a closed loop of survey stations '+p.L+' m round, whose changes east add to '+p.e+' mm instead of zero; the misclosure is shared among the sides in proportion to their lengths: find this side’s share in millimetres',
  (p,x)=>qm(x,Q(p.e,p.L)),
  (p,x)=>V_r12meas(qm(x,Q(p.e,p.L)),'millimetres',[[Q(p.e,5),'it is shared equally among five sides, not by length'],[qm(x,Q(p.L,p.e)),'the loop’s length is put over the misclosure'],[qm(x,Q(p.e,10*p.L)),'the share is read a place out'],[Q(p.e),'the whole misclosure is put on this side']]));
//@src
S('12·meas.s_tape','12·meas','metres','a line taped',()=>{ const n=pk([20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' tapes a line across a gully at '+AT()+': '+n+' m.'}; });

