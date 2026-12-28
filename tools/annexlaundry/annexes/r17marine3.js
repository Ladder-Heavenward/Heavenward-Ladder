/* 17·marine3 How Does a Craft Know Where It Is Under Water? (boats and ships, rung 17). Techniques: depth-gauge, beacon-net,
   ranging-head, close-mapping, water-modem. Numbers only from the page: gauge 5130 kPa less 101 kPa of air; a decibar, 10 kPa, very
   nearly a metre of seawater; a beacon's round trip 1.45 s less a fixed delay 0.05 s, sound 1500 m/s, halved (1050 m); speed off by
   10 in 1500 puts the range off by the same share (7 m); 25 kHz gives a 0.06 m wavelength, listeners half a wavelength apart; a 10
   microsecond gap is 0.015 m of extra path, a share 0.5 of the spacing; a head good to two parts in a thousand of the range (6 m at
   3000 m); a beam widening by one part in sixty (50 m at 3000 m); strip 3.5 times the height, a fifth overlapped (175 and 140 m);
   lines across a 5 km square (36); spreading 20 log₁₀ r, absorption about 1 dB a km at 10 kHz and 13 at 40 kHz; 4000 ÷ 1500 each
   way. Other readings, delays, tones, heights, overlaps and sides are cases. Logs only where exact: spreading at ranges that are powers
   of ten. Depth by the page's decibar rule, so it stays rational; seawater's density times g (10,075 Pa a metre) would not. All
   techniques linked. */
//@nl
const W3_r17marine3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* beacon-net: a share of error in the sound speed is the same share of error in the range */
nl('17·marine3.err',{cite:'the beacon-net technique',mk:()=>({e:pick([10,15,30,5,20])}),
  say:(p,x,nm)=>'a range to a seabed beacon works out to '+nm+' m with sound taken at 1500 m/s, but the water’s true sound speed is '+p.e+' m/s slower; a share of error in the speed is the same share of error in the range: give the range’s error, in metres',
  f:(x,p)=>qpos(x)?qm(x,Q(p.e,1500)):null,
  w:(x,p)=>W3_r17marine3(qm(x,Q(p.e,1500)),[['the speed’s error is taken as the range’s',p.e],['the error is doubled for the round trip',qm(x,Q(p.e,750))],['the error is halved again, as if the range were a round trip',qm(x,Q(p.e,3000))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.e+'/1500 = '+r});
/* ranging-head: the extra path as a share of the pair's spacing */
nl('17·marine3.share',{cite:'the ranging-head technique',mk:()=>({s:pick([30,20,15,25,60])}),
  say:(p,x,nm)=>'a sound reaches one listener of a pair after a further '+nm+' mm of path than the other, and the pair sits '+p.s+' mm apart; give the extra path as a share of the spacing, 0 for square across the pair’s line and 1 for straight along it',
  f:(x,p)=>qpos(x)&&!qlt(Q(p.s),x)?qd(x,Q(p.s)):null,
  w:(x,p)=>W3_r17marine3(qd(x,Q(p.s)),[['the share is turned over',qd(Q(p.s),x)],['the spacing is taken as a whole wavelength, twice itself',qd(x,Q(2*p.s))],['the share is measured from straight along the line',qsub(Q(1),qd(x,Q(p.s)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* ranging-head: a direction error of e parts in a thousand becomes a place error in proportion to the range */
nl('17·marine3.place',{cite:'the ranging-head technique',mk:()=>({e:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a ranging head under a ship is good to '+p.e+' part'+(p.e===1?'':'s')+' in a thousand of the range in direction, and a vehicle is '+nm+' m away; give about how far off its place may be, in metres',
  f:(x,p)=>qpos(x)?qm(x,Q(p.e,1000)):null,
  w:(x,p)=>W3_r17marine3(qm(x,Q(p.e,1000)),[['the error is taken as the same at any range',p.e],['the parts are read as in a hundred',qm(x,Q(p.e,100))],['the error is doubled for the round trip',qm(x,Q(p.e,500))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.e+'/1000 = '+r});
/* close-mapping: the lines across a square, its side over the line spacing, rounded up */
nl('17·marine3.lines',{cite:'the close-mapping technique',mk:()=>pick([{s:140,w:175},{s:100,w:125},{s:200,w:250},{s:120,w:150},{s:80,w:100}]),
  say:(p,x,nm)=>'a survey robot maps a square of seabed '+nm+' m on each side, its strips '+p.w+' m wide and its lines '+p.s+' m apart so each strip overlaps the last by a fifth; give how many lines it runs across the square, rounded up',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.s&&n<=60000?Q(Math.ceil(n/p.s)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.s); return W3_r17marine3(Q(r),[['the count is not rounded up',Math.floor(n/p.s)],['the strip width is used, the overlap forgotten',Math.ceil(n/p.w)],['the lines are counted both ways',2*r],['one line too many is run',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+qs(Q(wh(x),p.s))+', rounded up: '+r});
sd('17·marine3.ranges','17·marine3','ranges, paths and sides',()=>pick([pick([300,600,750,1050,1500,3000]),pick([5,10,15,20,30]),pick([500,700,1000,2000,5000])]));
//@st
const B_r17marine3=BigInt, PR_r17marine3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17marine3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17marine3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17marine3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17marine3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17marine3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17marine3(Math.round(v.p)), d=B_r17marine3(v.q); if(k>=0) n*=B_r17marine3(10)**B_r17marine3(k); else d*=B_r17marine3(10)**B_r17marine3(-k); if(n%d!==B_r17marine3(0)) continue; const t=n/d; if(t>=B_r17marine3(10)&&t<B_r17marine3(10000)) return true; } return false; };
const V_r17marine3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17marine3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17marine3=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r17marine3(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17marine3=(a,b)=>qa(a,qn(b));
/* depth-gauge: a gauge reading to the depth, less the air's push, a decibar (10 kPa) to a metre */
const F_r17marine3_depth=(p,x)=>qd(sub_r17marine3(x,Q(p.a)),Q(10)),
  W_r17marine3_depth=(p,x)=>V_r17marine3(F_r17marine3_depth(p,x),[[qd(x,Q(10)),'the air’s push is not taken off'],[qd(qa(x,Q(p.a)),Q(10)),'the air’s push is added, not taken off'],[sub_r17marine3(x,Q(p.a)),'the kilopascals are read as metres'],[qd(sub_r17marine3(x,Q(p.a)),Q(100)),'a metre is taken as 100 kPa, as for a bar']],'metres');
T('17·marine3.depth','17·marine3','kilopascals','metres','the depth-gauge technique',
  q=>q.v&&qf(q.v)>=150&&qf(q.v)<=70000?PK_r17marine3([{a:101},{a:100},{a:102}],F_r17marine3_depth,W_r17marine3_depth,'metres',q):null,
  p=>'that is a depth gauge’s reading on a craft under the sea, with '+p.a+' kPa of air pressing on the surface above; take off the air’s push and count each decibar, 10 kPa, as a metre of seawater: find the depth, in metres',
  F_r17marine3_depth,W_r17marine3_depth,{par:1});
/* beacon-net: a call-to-answer time to the range, sound speed times (time less the fixed delay), halved */
const F_r17marine3_range=(p,x)=>qd(qm(Q(p.c),sub_r17marine3(x,p.d)),Q(2)),
  W_r17marine3_range=(p,x)=>V_r17marine3(F_r17marine3_range(p,x),[[qm(Q(p.c),sub_r17marine3(x,p.d)),'the round trip is not halved'],[qd(qm(Q(p.c),x),Q(2)),'the beacon’s delay is not taken off'],[qm(Q(p.c),x),'neither the delay is taken off nor the trip halved'],[qd(qm(Q(340),sub_r17marine3(x,p.d)),Q(2)),'sound’s speed in air, 340 m/s, is used']],'metres');
T('17·marine3.range','17·marine3','seconds','metres','the beacon-net technique',
  q=>q.v&&qf(q.v)>0.2&&qf(q.v)<=12?PK_r17marine3([{c:1500,d:Q(1,20),ds:'0.05'},{c:1500,d:Q(1,10),ds:'0.1'},{c:1480,d:Q(1,20),ds:'0.05'},{c:1520,d:Q(1,10),ds:'0.1'},{c:1500,d:Q(1,5),ds:'0.2'}],F_r17marine3_range,W_r17marine3_range,'metres',q):null,
  p=>'that is the time from a craft’s call to a seabed beacon’s answer; the beacon answers after a fixed delay of '+p.ds+' s, sound runs at '+p.c+' m/s in that water, and the sound went there and back: find the range, in metres',
  F_r17marine3_range,W_r17marine3_range,{par:1});
/* water-modem: the distance to a deep craft to the wait for an answer, there and back at 1500 m/s */
const F_r17marine3_wait=(p,x)=>qd(x,Q(750)),
  W_r17marine3_wait=(p,x)=>V_r17marine3(F_r17marine3_wait(p,x),[[qd(x,Q(1500)),'only one way is counted'],[qd(x,Q(3000)),'the trip is halved, as for a range'],[qd(x,Q(170)),'sound’s speed in air, 340 m/s, is used'],[qd(x,Q(375)),'each crossing is counted as a round trip of its own']],'seconds');
T('17·marine3.wait','17·marine3','metres','seconds','the water-modem technique',
  q=>q.v&&qf(q.v)>=100&&qf(q.v)<=15000?PK_r17marine3([{}],F_r17marine3_wait,W_r17marine3_wait,'seconds',q):null,
  ()=>'that is the depth of water between a ship and a craft below it; a message through water travels as sound at about 1500 m/s, and a question and its answer each cross it once: find how long before the answer is back, in seconds',
  F_r17marine3_wait,W_r17marine3_wait);
/* ranging-head: a gap in arrival time to the extra path, 1.5 mm a microsecond */
const F_r17marine3_path=(p,x)=>qm(x,Q(3,2)),
  W_r17marine3_path=(p,x)=>V_r17marine3(F_r17marine3_path(p,x),[[qm(x,Q(1500)),'the speed in metres a second is used as millimetres a microsecond'],[qm(x,Q(3,4)),'the extra path is halved, as for a round trip'],[qm(x,Q(2,3)),'the gap is divided by the speed']],'millimetres');
T('17·marine3.path','17·marine3','microseconds','millimetres','the ranging-head technique',
  q=>q.v&&qf(q.v)<=200?PK_r17marine3([{}],F_r17marine3_path,W_r17marine3_path,'millimetres',q):null,
  ()=>'that is the gap between a sound’s arrival at the two listeners of a pair in a ranging head; sound runs at 1500 m/s, which is 1.5 mm a microsecond: find the extra path to the farther listener, in millimetres',
  F_r17marine3_path,W_r17marine3_path);
/* ranging-head: a tone in kilohertz to its wavelength in millimetres, 1500 m/s over the tone */
const F_r17marine3_wave=(p,x)=>qd(Q(1500),x),
  W_r17marine3_wave=(p,x)=>V_r17marine3(F_r17marine3_wave(p,x),[[qd(Q(750),x),'the half-wavelength spacing of a pair is given'],[qd(x,Q(1500)),'the tone is put over the speed'],[qd(Q(3,2),x),'the answer in metres is read as millimetres'],[qd(Q(1500000),x),'the kilohertz are taken as hertz']],'millimetres');
T('17·marine3.wave','17·marine3','kilohertz','millimetres','the ranging-head technique',
  (q,c)=>q.v&&qf(q.v)>=1&&qf(q.v)<=1000?PK_r17marine3([{}],F_r17marine3_wave,W_r17marine3_wave,'millimetres',q):null,
  ()=>'that is the tone a ranging head under a ship works at; sound runs at 1500 m/s in the sea, and a wavelength is the speed over the tone: find the wavelength, in millimetres',
  F_r17marine3_wave,W_r17marine3_wave);
/* close-mapping: the range to the seabed to the beam's spot, the range over k */
const F_r17marine3_spot=(p,x)=>qd(x,Q(p.k)),
  W_r17marine3_spot=(p,x)=>V_r17marine3(F_r17marine3_spot(p,x),[[qm(x,Q(p.k)),'the range is multiplied, not divided'],[qd(x,Q(2*p.k)),'the spot is halved, as for a round trip'],[qd(x,Q(p.k*p.k)),'the beam’s widening is taken twice']],'metres');
T('17·marine3.spot','17·marine3','metres','metres','the close-mapping technique',
  q=>q.v&&qf(q.v)<=12000?PK_r17marine3([60,50,100,30,40].map(k=>({k})),F_r17marine3_spot,W_r17marine3_spot,'metres',q):null,
  p=>'that is the range from a sonar to the seabed; its beam widens by one part in '+p.k+' of its range: find the width of its spot on the seabed, in metres',
  F_r17marine3_spot,W_r17marine3_spot);
/* close-mapping: the robot's height to the line spacing, a strip 3.5 times the height less the overlap */
const F_r17marine3_space=(p,x)=>qm(qm(x,Q(7,2)),sub_r17marine3(Q(1),p.o)),
  W_r17marine3_space=(p,x)=>V_r17marine3(F_r17marine3_space(p,x),[[qm(x,Q(7,2)),'the overlap is not taken off'],[qm(qm(x,Q(7,2)),p.o),'the overlap is given, not the spacing'],[qm(x,sub_r17marine3(Q(1),p.o)),'the strip is taken as the height'],[qm(qm(x,Q(7,2)),sub_r17marine3(Q(1),qm(Q(2),p.o))),'the overlap is taken off at both edges']],'metres');
T('17·marine3.space','17·marine3','metres','metres','the close-mapping technique',
  q=>q.v&&qf(q.v)<=300?PK_r17marine3([Q(1,5),Q(1,10),Q(1,4)].map(o=>({o})),F_r17marine3_space,W_r17marine3_space,'metres',q):null,
  p=>'that is a survey robot’s height above the seabed; its fan sounder covers a strip three and a half times its height, and its lines are spaced so each strip overlaps the last by '+qs(p.o)+' of a strip: find the line spacing, in metres',
  F_r17marine3_space,W_r17marine3_space);
/* water-modem: a range in kilometres to the loss in decibels, 20 log₁₀ of the range in metres plus absorption a kilometre */
const LT_r17marine3=v=>{ for(const [r,l] of [[Q(1,10),40],[Q(1),60],[Q(10),80],[Q(100),100]]) if(qe(v,r)) return l; return null; };
const F_r17marine3_loss=(p,x)=>{ const l=LT_r17marine3(x); return l==null?null:qa(Q(l),qm(x,Q(p.a))); },
  W_r17marine3_loss=(p,x)=>{ const l=LT_r17marine3(x); if(l==null) return []; return V_r17marine3(F_r17marine3_loss(p,x),[[Q(l),'the absorption is left out'],[qa(Q(l/2),qm(x,Q(p.a))),'10 log is used for spreading, not 20 log'],[qa(Q(l-60),qm(x,Q(p.a))),'the log of the range is taken in kilometres, not metres'],[qm(x,Q(p.a)),'the spreading is left out']],'decibels'); };
T('17·marine3.loss','17·marine3','kilometres','decibels','the water-modem technique',
  (q,c)=>q.v&&LT_r17marine3(q.v)!=null?PK_r17marine3([{a:1,f:10},{a:13,f:40}],F_r17marine3_loss,W_r17marine3_loss,'decibels',q):null,
  p=>'that is the distance a tone of '+p.f+' kHz must carry through the sea to a water modem; it loses 20 log₁₀ of the range in metres to spreading, and about '+p.a+' dB a kilometre to absorption: find the whole loss, in decibels',
  F_r17marine3_loss,W_r17marine3_loss);
//@src
S('17·marine3.s_tone','17·marine3','kilohertz','a ranging head’s tone',()=>{ const n=pk([10,12,15,20,25,30,50]), w=pk(WHO); return {v:Q(n),story:w+' sets the tone of a ranging head under a survey ship at '+AT()+': '+n+' kilohertz.'}; });
S('17·marine3.s_link','17·marine3','kilometres','a modem link',()=>{ const n=pk([1,1,10,10,100]), w=pk(WHO); return {v:Q(n),story:w+' plans a sound link through the sea from a ship to a robot at '+AT()+': '+n+' kilometre'+(n===1?'':'s')+' of water.'}; });
S('17·marine3.s_gauge','17·marine3','kilopascals','a depth gauge at the seabed',()=>{ const n=pk([1101,2101,3101,5130,1601,4101]), w=pk(WHO); return {v:Q(n),story:w+' reads a survey robot’s depth gauge at the seabed off '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('17·marine3.s_call','17·marine3','seconds','a beacon’s answer',()=>{ const n=pk([[Q(29,20),'1.45'],[Q(1),'1'],[Q(21,20),'1.05'],[Q(2),'2'],[Q(41,20),'2.05']]), w=pk(WHO); return {v:n[0],story:w+' times a seabed beacon’s answer to a robot’s call at '+AT()+': '+n[1]+' seconds.'}; });
S('17·marine3.s_gap','17·marine3','microseconds','a gap between two listeners',()=>{ const n=pk([4,8,10,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the gap between a sound’s arrival at two listeners of a ranging head at '+AT()+': '+n+' microseconds.'}; });
