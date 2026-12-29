/* 21·meas6 How Is the Shape of the Earth Measured? (measuring instruments, rung 21). Techniques: wire-base, triangle-chain,
   arc-measure, flattening, wave-counting, shell, chasing-pair, anchored-station, two-dish. Numbers only from the page: 400 spans of a
   24 m wire, 0.4 mm long each; a third of a triangle's whole excess over 180° comes off each angle (2.6″, 0.87″ each); sine rule
   side = base × sin(facing) ÷ sin(base's angle); radius = arc over angle in radians; wavelength = c over frequency, read to a
   hundredth of a wave (c taken as three hundred thousand km a second); H = h − N (96.412 − 47.630); drift = change over the years
   (132.9 mm in three years); delay = B cos θ / c. Angles in links are the exact 3-4-5 and 30° values; bodies, arcs, shells and
   bases are made-up cases.
   No link: flattening (the degree lengths 110.575 and 111.512 km and the sin² values give no short exact answer, and the
   oval's 1 over 298.257 is no count); chasing-pair (the gap's growth and shrinking is read as a pattern, with no rule in numbers on
   the page). */
//@nl
const W_r21meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21meas6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* wire-base: every span gains the wire's standard error, 0.4 mm long */
nl('21·meas6.wire',{cite:'the wire-base technique',mk:()=>({}),
  say:(p,x,nm)=>'a base is laid in '+nm+' spans of a measuring wire that reads 0.4 mm long against its standard base; give the correction for the whole base, in mm',
  f:x=>{ const n=wh(x); return n&&n>=2?R_r21meas6(qm(x,Q(2,5))):null; },
  w:x=>W_r21meas6(qm(x,Q(2,5)),[['one span’s correction is given for the whole base',Q(2,5)],['the tenths are read as whole millimetres',qm(x,Q(4))],['the correction is counted at each end of each span',qm(x,Q(4,5))]]),
  ln:(x,p,r)=>qs(x)+' × 0.4 = '+r+' mm'});
/* triangle-chain: a third of the whole excess over 180° comes off each angle */
nl('21·meas6.third',{cite:'the triangle-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'the three measured angles of a large triangle add to 180° and '+nm+' seconds of arc; give how many seconds come off each angle to make the flat triangle with the same sides',
  f:x=>qpos(x)&&qlt(x,Q(60))?R_r21meas6(qd(x,Q(3))):null,
  w:x=>W_r21meas6(qd(x,Q(3)),[['the whole excess is taken off one angle',x],['the excess is shared between two angles',qd(x,Q(2))],['the excess is put on each angle in full, three times over',qm(x,Q(3))]]),
  ln:(x,p,r)=>qs(x)+'″ ÷ 3 = '+r+'″ from each angle'});
/* anchored-station: east and north parts of a drift in the ratio 4 : 3 give its size, the long side of a 3-4-5 triangle */
nl('21·meas6.size',{cite:'the anchored-station technique',mk:()=>({}),
  say:(p,x,nm)=>'a station drifts '+nm+' mm a year east and three quarters of that north; give the size of its drift in mm a year',
  f:x=>qpos(x)?R_r21meas6(qm(x,Q(5,4))):null,
  w:x=>W_r21meas6(qm(x,Q(5,4)),[['the east and north parts are added',qm(x,Q(7,4))],['the north part is taken off the east',qm(x,Q(1,4))],['the east part alone is taken as the drift',x]]),
  ln:(x,p,r)=>{ const P=v=>v.q===1?qs(v):'('+qs(v)+')'; return '√('+P(x)+'² + '+P(qm(x,Q(3,4)))+'²) = '+qs(x)+' × 5/4 = '+r; }});
sd('21·meas6.counts','21·meas6','spans, seconds of arc and drifts',()=>pick([pick([10,20,25,50,100,400]),pick([3,6,9,12]),pick([4,8,12,20,40,44])]));
//@st
const B_r21meas6=BigInt, PR_r21meas6=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21meas6={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r21meas6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||v.q>12) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21meas6){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21meas6[b]){ P={e,b}; break; } }
  if(!P) return v.p<=60000; const [lo,hi]=BS_r21meas6[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21meas6(Math.round(v.p)), d=B_r21meas6(v.q); if(k>=0) n*=B_r21meas6(10)**B_r21meas6(k); else d*=B_r21meas6(10)**B_r21meas6(-k); if(n%d!==B_r21meas6(0)) continue; const t=n/d; if(t>=B_r21meas6(10)&&t<B_r21meas6(10000)) return true; } return false; };
const V_r21meas6=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas6(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r21meas6=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r21meas6(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?Object.assign({},pk(ok)):null; };
const sub_r21meas6=(a,b)=>qa(a,qn(b)), gt_r21meas6=(a,b)=>a.p*b.q>b.p*a.q;
/* triangle-chain: the sine rule carries a known side to a new one */
const NW_r21meas6=(p,x)=>V_r21meas6(qm(x,qd(p.b,p.a)),[[qm(x,qd(p.a,p.b)),'the sines are set the wrong way up'],[qm(x,p.b),'the side is multiplied by the far sine alone'],[x,'the new side is taken as long as the known one']],'metres');
T('21·meas6.sine','21·meas6','metres','metres','the triangle-chain technique',
  q=>PK_r21meas6([{a:Q(4,5),b:Q(3,5),s:'4/5',t:'3/5'},{a:Q(3,5),b:Q(4,5),s:'3/5',t:'4/5'},{a:Q(1),b:Q(3,5),s:'1, a right angle',t:'3/5'},{a:Q(1,2),b:Q(4,5),s:'1/2',t:'4/5'},{a:Q(4,5),b:Q(1,2),s:'4/5',t:'1/2'}],(p,x)=>qm(x,qd(p.b,p.a)),NW_r21meas6,'metres',q),
  p=>'that is a side of a flat triangle in a survey chain; the angle facing it has sine '+p.s+', and the angle facing the side wanted has sine '+p.t+'; by the sine rule each side over the sine of its facing angle is the same: find the side wanted, in metres',
  (p,x)=>qm(x,qd(p.b,p.a)), NW_r21meas6);
/* arc-measure: a meridian distance over the difference of latitude in radians is the radius */
const AW_r21meas6=(p,x)=>V_r21meas6(qd(x,p.t),[[qm(x,p.t),'the arc is multiplied by the angle'],[qd(x,qm(p.t,Q(2))),'the angle is doubled, as if it were set against a diameter'],[qd(x,qd(p.t,Q(2))),'the angle is halved']],'kilometres');
T('21·meas6.arc','21·meas6','kilometres','kilometres','the arc-measure technique',
  q=>PK_r21meas6([{t:Q(1,100)},{t:Q(1,50)},{t:Q(1,40)},{t:Q(1,20)},{t:Q(1,10)}],(p,x)=>qd(x,p.t),AW_r21meas6,'kilometres',q),
  p=>'that is the distance along a meridian of a small round moon between two stations whose latitudes, read from stars, differ by '+qs(p.t)+' of a radian; an arc over its angle in radians is a radius: find the moon’s radius in kilometres',
  (p,x)=>qd(x,p.t), AW_r21meas6);
/* wave-counting: the carrier's wavelength is the speed of light over its frequency */
const LW_r21meas6=(p,x)=>V_r21meas6(qd(Q(300000),x),[[qd(Q(300),x),'the wavelength in metres is written as millimetres'],[qd(Q(150000),x),'the wavelength is halved as if the wave went out and back'],[qd(x,Q(300)),'the frequency is set over the speed'],[qd(Q(600000),x),'the wavelength is doubled'],[qd(Q(3000000),x),'a nought too many in the speed of light']],'millimetres');
T('21·meas6.wave','21·meas6','megahertz','millimetres','the wave-counting technique',
  (q,c)=>PK_r21meas6([{}],(p,x)=>qd(Q(300000),x),LW_r21meas6,'millimetres',q),
  p=>'that is the frequency of a satellite’s radio carrier; light runs three hundred thousand km a second, and the wavelength a receiver counts is the speed over the frequency: find the wavelength in millimetres',
  (p,x)=>qd(Q(300000),x), LW_r21meas6);
/* wave-counting: the fraction of a wave read finely */
const FW_r21meas6=(p,x)=>V_r21meas6(qd(x,Q(p.n)),[[qd(x,Q(10)),'a tenth of a wave is taken'],[qd(x,Q(2*p.n)),'the share is halved, as if the wave went out and back'],[qm(x,Q(p.n)),'the wavelength is multiplied by the count, not divided']],'millimetres');
T('21·meas6.frac','21·meas6','millimetres','millimetres','the wave-counting technique',
  q=>PK_r21meas6([{n:100},{n:50}],(p,x)=>qd(x,Q(p.n)),FW_r21meas6,'millimetres',q),
  p=>'that is the wavelength of a satellite carrier, and the receiver reads the fraction of a wave to 1/'+p.n+' of a wave: find the distance that is, in millimetres',
  (p,x)=>qd(x,Q(p.n)), FW_r21meas6);
/* shell: height above the sea is the satellite height less the shell height */
const HW_r21meas6=(p,x)=>V_r21meas6(sub_r21meas6(x,Q(p.N)),[[x,'the satellite height is taken as the height above the sea'],[qa(x,Q(p.N)),'the shell height is added, not taken away'],[sub_r21meas6(x,Q(2*p.N)),'the shell height is taken away twice']],'metres');
T('21·meas6.shell','21·meas6','metres','metres','the shell technique',
  (q,c)=>PK_r21meas6([{N:12},{N:25},{N:30},{N:40},{N:48}].filter(p=>gt_r21meas6(q.v,Q(2*p.N+1))),(p,x)=>sub_r21meas6(x,Q(p.N)),HW_r21meas6,'metres',q),
  p=>'that is a mark’s height above the reference oval, from satellites; the level shell of still sea lies '+p.N+' m above the oval there, by a gravity model: find the mark’s height above the sea, in metres',
  (p,x)=>sub_r21meas6(x,Q(p.N)), HW_r21meas6,{par:1});
/* anchored-station: the change between like seasons over the years between them is the drift a year */
const DW_r21meas6=(p,x)=>V_r21meas6(qd(x,Q(p.n)),[[x,'the whole change is taken as one year’s drift'],[qd(x,Q(p.n+1)),'the years are counted as the readings, one too many'],[qm(x,Q(p.n)),'the change is multiplied by the years']],'millimetres a year');
T('21·meas6.drift','21·meas6','millimetres','millimetres a year','the anchored-station technique',
  q=>PK_r21meas6([{n:2},{n:3},{n:4},{n:5},{n:6}],(p,x)=>qd(x,Q(p.n)),DW_r21meas6,'millimetres a year',q),
  p=>'that is how far a station bolted to rock has moved east between the same month '+p.n+' years apart, compared like seasons so the yearly wobble cancels: find its drift in millimetres a year',
  (p,x)=>qd(x,Q(p.n)), DW_r21meas6);
/* two-dish: the delay is the line between the dishes times the cosine of its angle to the source, over c */
const TW_r21meas6=(p,x)=>V_r21meas6(qd(qm(x,p.c),Q(300)),[[qd(x,Q(300)),'the cosine is left out'],[qd(qm(x,p.s),Q(300)),'the sine is used for the cosine'],[qd(qm(x,p.c),Q(150)),'the delay is doubled as for an echo'],[qd(qm(x,p.c),Q(600)),'the delay is halved, as if shared between the dishes'],[qd(qm(x,p.c),Q(30)),'a nought is lost from the speed of light']],'milliseconds');
T('21·meas6.dish','21·meas6','kilometres','milliseconds','the two-dish technique',
  q=>PK_r21meas6([{c:Q(3,5),s:Q(4,5),t:'3/5'},{c:Q(4,5),s:Q(3,5),t:'4/5'}],(p,x)=>qd(qm(x,p.c),Q(300)),TW_r21meas6,'milliseconds',q),
  p=>'that is the line between two radio dishes recording one far source, and the direction to the source makes an angle with cosine '+p.t+' with that line; radio runs three hundred thousand km a second: find the delay between the recordings, in milliseconds',
  (p,x)=>qd(qm(x,p.c),Q(300)), TW_r21meas6);
//@src
S('21·meas6.s_dishes','21·meas6','kilometres','a line between two dishes',()=>{ const n=pk([300,450,600,750,900]), w=pk(WHO); return {v:Q(n),story:w+' looks up the line between two radio dishes at '+AT()+': '+n+' kilometres.'}; });
S('21·meas6.s_move','21·meas6','millimetres','a station’s move east',()=>{ const n=pk([30,45,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' compares a station’s place in the same month years apart at '+AT()+': it has moved '+n+' mm east.'}; });
