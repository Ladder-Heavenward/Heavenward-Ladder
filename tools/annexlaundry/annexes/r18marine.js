/* 18·marine How Does a Rudder Turn a Ship? (boats and ships, rung 18). Techniques: rudder-push, stall, advance, steady-circle,
   side-thruster, station-keeping, draw-section. Numbers only from the page: sea water 1025 kg a cubic metre, speed push ½ρv² (2 m/s gives
   2050 Pa), rudder 40 m², lift figure 0.04 a degree (0.8 at 20°) and 1.25 at 35° from tank tests, stall near 35° to 40°; push acting 1.7 m
   back, shaft 1.5 m back; ship 200 m, advance 700 m = 3.5 lengths, limit 4.5; steady circle through (660, 340) and (60, 340), centre
   x = 360; thrusters 0.13 kN a kW, bow 85 m ahead, stern 80 m behind, eased so the turning effects cancel; 20 kN a metre of offset, an
   offset (3, −4) of 5 m; a floating section's winch pull mass × speed ÷ time (0.2 m/s in 60 s). Other areas, arms, gains and ship
   lengths are cases.
   No new units. */
//@nl
const W3_r18marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only for a positive amount in hand, and only when three distinct slips survive */
const NL_r18marine=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||!(R.q>=1)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const PQ_r18marine=v=>v.q>1?'('+qs(v)+')':qs(v);
const RT_r18marine=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* stall: the lift figure below stall, 0.04 a degree; refused from 35°, where the tank tests take over */
NL_r18marine('18·marine.lift',{cite:'the stall technique',mk:()=>({}),
  say:(p,x,nm)=>'a rudder is turned to '+nm+' degrees, below its stall near 35°, and its lift figure grows by 0.04 for each degree; give the lift figure',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<35?qm(x,Q(1,25)):null; },
  w:x=>W3_r18marine(qm(x,Q(1,25)),[['0.4 is taken for each degree',qm(x,Q(2,5))],['the angle is read as hundredths',qm(x,Q(1,100))],['the figure is taken to fall past 20°, as at stall',qlt(Q(20),x)?qm(qsub(Q(40),x),Q(1,25)):null],['0.04 is added to the angle',qa(x,Q(1,25))]]),
  ln:(x,p,r)=>'0.04 × '+qs(x)+' = '+r});
/* steady-circle: two points of the steady turn on one line of y; the centre lies on the line halfway across */
NL_r18marine('18·marine.centre',{cite:'the steady-circle technique',mk:()=>({a:pick([6,10,12,20,24,30])}),
  say:(p,x,nm)=>'two points of a ship’s steady turn lie on the same line of y, at x = '+p.a+' and x = '+nm+' in tens of metres; the centre is equally far from both: give its x, in tens of metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a+1&&n<=120?Q(n+p.a,2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18marine(Q(n+p.a,2),[['half the distance between them is given, the radius',Q(n-p.a,2)],['the two are added and not halved',n+p.a],['the far point is halved alone',Q(n,2)],['the distance between them is given, the width',n-p.a]]); },
  ln:(x,p,r)=>'x = ('+p.a+' + '+qs(x)+') ÷ 2 = '+r});
/* station-keeping: the offset from the wanted spot, by the distance in the plane, east and south parts */
NL_r18marine('18·marine.offset',{cite:'the station-keeping technique',mk:()=>pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]).reduce((o,v,i)=>(o['abc'[i]]=v,o),{}),
  say:(p,x,nm)=>'a fix puts a ship '+nm+' metres east of its wanted spot and '+qs(Q(p.b,p.a))+' times as far south; give how far off the spot it is, in metres',
  f:(x,p)=>qlt(x,Q(100))?qm(x,Q(p.c,p.a)):null,
  w:(x,p)=>W3_r18marine(qm(x,Q(p.c,p.a)),[['the two parts are added',qm(x,Q(p.a+p.b,p.a))],['the squares are added and the root not taken',qm(qm(x,x),Q(p.c*p.c,p.a*p.a))],['the south part is taken off, its sign kept',p.a>p.b?qm(x,Q(p.a-p.b,p.a)):qm(x,Q(p.b-p.a,p.a))],['only the larger part is taken',qm(x,Q(Math.max(p.a,p.b),p.a))]]),
  ln:(x,p,r)=>'√('+PQ_r18marine(x)+'² + '+PQ_r18marine(qm(x,Q(p.b,p.a)))+'²) = '+r});
/* advance: a turning trial's advance in metres, stated in ship lengths as the rules state it */
NL_r18marine('18·marine.adv',{cite:'the advance technique',mk:()=>({L:pick([100,120,150,200,250])}),
  say:(p,x,nm)=>'a ship '+p.L+' m long goes '+nm+' metres ahead in its turning trial before its heading has changed by a quarter turn; give that advance in ship lengths, as the rules state it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.L/2&&n<=6*p.L?Q(n,p.L):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18marine(Q(n,p.L),[['the length is divided by the advance',Q(p.L,n)],['the advance is read in hundreds of metres',Q(n,100)],['the advance is taken over twice the length, as for a turning width',Q(n,2*p.L)],['the rules’ limit of 4.5 is taken off',qsub(Q(9,2),Q(n,p.L))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' = '+r});
sd('18·marine.counts','18·marine','angles, offsets and places on a grid',()=>pick([pick([5,10,15,20,25,30]),pick([3,4,6,8,9,12,16]),pick([36,40,48,66,60]),pick([300,450,500,600,700,750,900])]));
//@st
const B_r18marine=BigInt, PR_r18marine=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18marine={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: an SI unit 1.0 to 999.9 with a front part, any other unit nice() and four figures at most */
const S4_r18marine=v=>{ if(v.q!==1) return true; return String(v.p).replace(/0+$/,'').length<=4; };
const OK_r18marine=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18marine){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18marine[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&S4_r18marine(v); const [lo,hi]=BS_r18marine[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18marine(Math.round(v.p)), d=B_r18marine(v.q); if(k>=0) n*=B_r18marine(10)**B_r18marine(k); else d*=B_r18marine(10)**B_r18marine(-k); if(n%d!==B_r18marine(0)) continue; const t=n/d; if(t>=B_r18marine(10)&&t<B_r18marine(10000)) return true; } return false; };
const V_r18marine=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18marine(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r18marine=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r18marine(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r18marine=(a,b)=>qa(a,qn(b)), DS_r18marine=v=>String(+(v.p/v.q).toFixed(4));
/* rudder-push: the flow's speed over the rudder to its speed push, half of 1025 times the speed squared */
const F_r18marine_q=(p,x)=>qm(qm(x,x),Q(41,80)),
  W_r18marine_q=(p,x)=>V_r18marine(F_r18marine_q(p,x),[[qm(x,Q(41,80)),'the speed is not squared'],[qm(qm(x,x),Q(41,40)),'the half is left off'],[qm(qm(x,x),Q(1,2)),'fresh water’s 1000 is used for sea water’s 1025']],'kilopascals');
T('18·marine.qpush','18·marine','metres a second','kilopascals','the rudder-push technique',
  (q,c)=>qf(q.v)>=1/5&&qf(q.v)<=20&&q.v.q<=10?PK_r18marine([{}],F_r18marine_q,W_r18marine_q,'kilopascals',q):null,
  ()=>'that is the speed of the propeller’s stream over a ship’s rudder, and its speed push is half the sea water’s density, 1025 kg a cubic metre, times the speed squared, in pascals: find it in kilopascals',
  F_r18marine_q,W_r18marine_q);
/* rudder-push: the speed push times the blade's area times its lift figure */
const F_r18marine_push=(p,x)=>qm(x,qm(Q(p.A),p.c)),
  W_r18marine_push=(p,x)=>V_r18marine(F_r18marine_push(p,x),[[qm(x,Q(p.A*p.g)),'the angle in degrees is used as the lift figure'],[qm(x,p.c),'the area is left out'],[p.g===35?qm(x,Q(p.A*7,5)):qm(x,Q(p.A,25)),p.g===35?'0.04 a degree is run on past where it holds, to 1.4':'the figure for one degree, 0.04, is used'],[qd(qm(x,p.c),Q(p.A)),'the push is divided by the area']],'kilonewtons');
T('18·marine.push','18·marine','kilopascals','kilonewtons','the rudder-push technique',
  q=>PK_r18marine([{A:40,g:10,c:Q(2,5)},{A:40,g:20,c:Q(4,5)},{A:40,g:35,c:Q(5,4)},{A:20,g:20,c:Q(4,5)},{A:30,g:10,c:Q(2,5)},{A:20,g:35,c:Q(5,4)}],F_r18marine_push,W_r18marine_push,'kilonewtons',q),
  p=>'that is the speed push of the stream over a rudder of '+p.A+' square metres turned to '+p.g+'°, where '+(p.g===35?'tank tests give a lift figure of 1.25, near stall':'its lift figure grows by 0.04 a degree, to '+qs(p.c))+'; the push is the speed push times the area times the lift figure: find the push in kilonewtons',
  F_r18marine_push,W_r18marine_push);
/* stall: a balanced blade's push to the turning effect the steering gear holds, push × (where it acts − where the shaft is) */
const F_r18marine_shaft=(p,x)=>qm(x,qsub_r18marine(Q(17,10),p.s)),
  W_r18marine_shaft=(p,x)=>V_r18marine(F_r18marine_shaft(p,x),[[qm(x,Q(17,10)),'the shaft is taken at the front edge'],[qm(x,p.s),'the shaft’s place is used as the lever'],[qm(x,qa(Q(17,10),p.s)),'the two places are added']],'kilonewton metres of turning');
const qsub_r18marine=(a,b)=>qa(a,qn(b));
T('18·marine.shaft','18·marine','kilonewtons','kilonewton metres of turning','the stall technique',
  q=>PK_r18marine([Q(3,2),Q(7,5),Q(6,5),Q(1,1)].map(s=>({s})),F_r18marine_shaft,W_r18marine_shaft,'kilonewton metres of turning',q),
  p=>'that is the push on a balanced rudder blade, acting 1.7 m back from its front edge, and the blade’s shaft runs down '+DS_r18marine(p.s)+' m back; the steering gear holds the push times the gap between the two: find that turning effect, in kilonewton metres',
  F_r18marine_shaft,W_r18marine_shaft);
/* side-thruster: a tunnel thruster's power to its sideways push, about 0.13 kN a kW */
const F_r18marine_thrust=(p,x)=>qm(x,Q(13,100)),
  W_r18marine_thrust=(p,x)=>V_r18marine(F_r18marine_thrust(p,x),[[qm(x,Q(13)),'the figure is taken as 13 kN a kW'],[qd(x,Q(13,100)),'the power is divided by 0.13'],[qm(x,Q(13,10)),'the figure is taken as 1.3 kN a kW'],[qm(x,Q(13,1000)),'the figure is taken as 0.013 kN a kW']],'kilonewtons');
T('18·marine.thrust','18·marine','kilowatts','kilonewtons','the side-thruster technique',
  q=>PK_r18marine([{}],F_r18marine_thrust,W_r18marine_thrust,'kilonewtons',q),
  ()=>'that is the power of a side thruster, a propeller in a tube through the hull, and makers’ sheets give about 0.13 kN of sideways push for each kW: find its push in kilonewtons',
  F_r18marine_thrust,W_r18marine_thrust);
/* side-thruster: the stern push, and the bow eased so the turning effects about the middle cancel */
const F_r18marine_ease=(p,x)=>qm(x,Q(p.s,p.b)),
  W_r18marine_ease=(p,x)=>V_r18marine(F_r18marine_ease(p,x),[[qm(x,Q(p.b,p.s)),'the arms are used the wrong way round'],[x,'the two pushes are made equal'],[qm(x,Q(p.s,p.s+p.b)),'the stern’s arm is put over both arms'],[qm(x,Q(p.s*p.s,p.b*p.b)),'the ratio of the arms is used twice']],'kilonewtons');
T('18·marine.ease','18·marine','kilonewtons','kilonewtons','the side-thruster technique',
  q=>PK_r18marine([[60,80],[80,100],[60,90],[80,120],[75,100]].map(([s,b])=>({s,b})),F_r18marine_ease,W_r18marine_ease,'kilonewtons',q),
  p=>'that is the push of a stern thruster '+p.s+' m behind a ship’s middle, and the bow thruster sits '+p.b+' m ahead; to move the ship straight sideways both push the same way and their turning effects must cancel: find the bow’s push, in kilonewtons',
  F_r18marine_ease,W_r18marine_ease);
/* side-thruster: a thruster's push to its turning effect about the ship's middle */
const F_r18marine_arm=(p,x)=>qm(x,Q(p.a)),
  W_r18marine_arm=(p,x)=>V_r18marine(F_r18marine_arm(p,x),[[qd(x,Q(p.a)),'the push is divided by the arm'],[qa(x,Q(p.a)),'the arm is added to the push'],[qm(x,Q(2*p.a)),'the arm is counted from the far end, twice as far']],'kilonewton metres of turning');
T('18·marine.arm','18·marine','kilonewtons','kilonewton metres of turning','the side-thruster technique',
  q=>PK_r18marine([50,60,80,85,90,100].map(a=>({a})),F_r18marine_arm,W_r18marine_arm,'kilonewton metres of turning',q),
  p=>'that is the sideways push of a thruster '+p.a+' m from a ship’s middle, and its turning effect about the middle is the push times that arm: find it in kilonewton metres',
  F_r18marine_arm,W_r18marine_arm);
/* station-keeping: the offset from the wanted spot to the push back, so many kN a metre */
const F_r18marine_hold=(p,x)=>qm(x,Q(p.g)),
  W_r18marine_hold=(p,x)=>V_r18marine(F_r18marine_hold(p,x),[[qd(x,Q(p.g)),'the offset is divided by the gain'],[qa(x,Q(p.g)),'the gain is added to the offset'],[qm(x,Q(400)),'the drift’s 400 kN a m/s is used for the offset']],'kilonewtons');
T('18·marine.hold','18·marine','metres','kilonewtons','the station-keeping technique',
  q=>qf(q.v)>0&&qf(q.v)<=50?PK_r18marine([10,20,30,40].map(g=>({g})),F_r18marine_hold,W_r18marine_hold,'kilonewtons',q):null,
  p=>'that is how far a ship has been pushed off its wanted spot, and its station-keeping computer pushes back '+p.g+' kN for each metre of offset: find the push back, in kilonewtons',
  F_r18marine_hold,W_r18marine_hold);
/* draw-section: a floating section's mass to the winch pull to start it, mass × speed ÷ time */
const F_r18marine_winch=(p,x)=>qd(qm(x,p.v),Q(p.t)),
  W_r18marine_winch=(p,x)=>V_r18marine(F_r18marine_winch(p,x),[[qm(x,p.v),'the time to start it is left out'],[qd(x,Q(p.t)),'the speed is left out'],[qm(qm(x,p.v),Q(p.t)),'the time multiplies instead of divides']],'newtons');
T('18·marine.winch','18·marine','kilograms','newtons','the draw-section technique',
  q=>PK_r18marine([{v:Q(1,5),t:60},{v:Q(1,5),t:40},{v:Q(3,10),t:60},{v:Q(1,10),t:50},{v:Q(1,5),t:50}],F_r18marine_winch,W_r18marine_winch,'newtons',q),
  p=>'that is the mass of a floating bridge section winched aside to let ships through, brought from rest to '+DS_r18marine(p.v)+' m/s in '+p.t+' s; the winch must pull its mass times the speed over the time: find that pull, in newtons',
  F_r18marine_winch,W_r18marine_winch);
//@src
S('18·marine.s_thr','18·marine','kilowatts','a bow thruster',()=>{ const n=pk([500,600,800,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s papers at '+AT()+': its bow thruster is rated at '+n.toLocaleString('en-US')+' kilowatts.'}; });
S('18·marine.s_flow','18·marine','metres a second','the stream over a rudder',()=>{ const n=pk([4,8]), w=pk(WHO); return {v:Q(n),story:w+' logs a ship’s trial at '+AT()+': the propeller’s stream passes the rudder at '+n+' metres a second.'}; });
S('18·marine.s_off','18·marine','metres','a ship off its spot',()=>{ const n=pk([2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' watches a diving-support ship’s screen at '+AT()+': a fix puts it '+n+' metres off its wanted spot.'}; });
