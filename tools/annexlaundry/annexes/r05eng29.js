/* 5·eng29 Why Avoid a Loss Instead of Recovering It? (engineering, rung 5). Techniques: avoid-first, expand-fully, slow-not-choke,
   keep-the-store, small-at-the-start, apart.
   Numbers only from the page: 300 kJ at a stop, 6/10 into the store and 8/10 back out (144 won, 156 lost); coast 2/3 and brake 1/3,
   52 lost; a gas whose room grows k times presses k times less (6, 3, 2, 1.5 bar); fan power goes as the speed cubed (8 kW, half
   speed 1 kW); 50 J of motion a kilogram at 10 m/s, about 10 J a kilogram a metre; a bank 4 times the tank settles at
   (4 × bank + tank) ÷ 5; twice the voltage, a quarter of the wire's loss; boxes of 5 kWh giving 2.5 kW (made-up on the page), 80 kWh
   at 10 kW for 8 hours. Other amounts and shares are stated cases. Every technique linked; the fan and wire losses are number links,
   as a power-to-power station is shut. */
//@nl
const W_r05eng29=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* expand-fully: held at one warmth, a gas whose room grows k times presses k times less */
nl('5·eng29.expand',{cite:'the expand-fully technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'steam at '+nm+' bar is shut off in a cylinder and expands, held at one warmth, until its room is '+p.k+' times as large; give its pressure then, in bar',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.k)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng29(qd(x,Q(p.k)),[['the pressure is taken to grow with the room',qm(x,Q(p.k))],['the growth is taken off the pressure',qsub(x,Q(p.k))],['the pressure is taken to stay as it was, as with the valve left open',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* slow-not-choke: a fan slowed to a share s of its speed draws s³ of its power */
nl('5·eng29.fan',{cite:'the slow-not-choke technique',mk:()=>pick([{a:1,b:2},{a:1,b:3},{a:2,b:3},{a:3,b:4}]),
  say:(p,x,nm)=>'a fan draws '+nm+' kW at full speed and is slowed to '+qs(Q(p.a,p.b))+' of its speed, moving '+qs(Q(p.a,p.b))+' of the air; the power goes as the speed cubed: give the kW it draws now',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.a*p.a*p.a,p.b*p.b*p.b)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng29(qm(x,Q(p.a*p.a*p.a,p.b*p.b*p.b)),[['the power is taken to go as the air',qm(x,Q(p.a,p.b))],['the power is taken to go as the speed squared',qm(x,Q(p.a*p.a,p.b*p.b))],['the fan is taken to be held at full speed and choked',x],['the share is cubed in the top only',qm(x,Q(p.a*p.a*p.a,p.b))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(Q(p.a,p.b))+')³ = '+r});
/* keep-the-store: an empty-ish tank opened to a bank 4 times its size settles at (4 × bank + tank) ÷ 5 */
nl('5·eng29.bank',{cite:'the keep-the-store technique',mk:()=>({B:pick([100,200,300])}),
  say:(p,x,nm)=>'a tank at '+nm+' bar is opened to a bank 4 times its size at '+p.B+' bar, the warming as gas is squeezed left aside; give the bar they settle at',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.B))) return null; const r=qd(qa(Q(4*p.B),x),Q(5)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng29(qd(qa(Q(4*p.B),x),Q(5)),[['the two pressures are averaged as if the bank and tank were the same size',qd(qa(Q(p.B),x),Q(2))],['the tank’s gas is left out',Q(4*p.B/5)],['the bank is taken to fill the tank to its own pressure',Q(p.B)],['the sizes are swapped, the tank counted 4 times',qd(qa(qm(x,Q(4)),Q(p.B)),Q(5))]]),
  ln:(x,p,r)=>'(4 × '+p.B+' + '+qs(x)+') ÷ 5 = '+r});
/* small-at-the-start: the same power sent at k times the voltage needs a k-th of the current, and the wire loses a k²-th */
nl('5·eng29.wire',{cite:'the small-at-the-start technique',mk:()=>({k:pick([2,3,4,10])}),
  say:(p,x,nm)=>'a wire wastes '+nm+' watts as heat carrying a load’s power; the same power is sent at '+p.k+' times the voltage: give the watts the wire wastes now',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.k*p.k)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng29(qd(x,Q(p.k*p.k)),[['the loss is taken to fall as the current, not its square',qd(x,Q(p.k))],['the loss is taken to grow with the voltage',qm(x,Q(p.k*p.k))],['the same power is taken to waste the same',x]]),
  ln:(x,p,r)=>'current ÷ '+p.k+', loss ÷ '+p.k+'²: '+qs(x)+' ÷ '+(p.k*p.k)+' = '+r});
sd('5·eng29.counts','5·eng29','pressures in bar, kilowatts and watts',()=>pick([pick([6,12,24,30,50,80]),pick([8,16,27,54,64]),pick([40,80,100,160,200])]));
//@st
const V_r05eng29=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* avoid-first: kilojoules thrown at the brakes to kilojoules won back, the product of the shares into and out of the store */
T('5·eng29.won','5·eng29','kilojoules','kilojoules','the avoid-first technique',
  q=>{ const c=pk([[6,10,8,10],[1,2,4,5],[3,4,2,3],[4,5,3,4],[2,3,3,4]].filter(([a,b,c,d])=>nice(qm(q.v,Q(a*c,b*d))))); return c?{a:Q(c[0],c[1]),b:Q(c[2],c[3])}:null; },
  p=>'that is the motion a van throws at its brakes at a stop; a store takes in '+qs(p.a)+' of it and gives back '+qs(p.b)+' of what it took at the next start: find the kilojoules won back',
  (p,x)=>qm(qm(x,p.a),p.b),
  (p,x)=>V_r05eng29(qm(qm(x,p.a),p.b),[[qm(x,p.a),'only the share into the store is taken'],[qm(x,p.b),'only the share back out is taken'],[qm(x,qa(qn(qm(p.a,p.b)),Q(1))),'the share lost is found, not the share won back'],[x,'the motion is taken to come back whole, as if avoided']]));
/* avoid-first: kilojoules of motion at a stop to kilojoules lost, a share c spent coasting and the rest braked and part won back */
T('5·eng29.lost','5·eng29','kilojoules','kilojoules','the avoid-first technique',
  (q,c)=>{ const k=pk([[2,3,12,25],[1,2,12,25],[3,4,1,2],[1,2,1,2],[2,3,1,2]].filter(([a,b,r,s])=>nice(qm(q.v,Q((b-a)*(s-r),b*s))))); return k?{c:Q(k[0],k[1]),r:Q(k[2],k[3])}:null; },
  p=>'that is the motion a van has at each stop; '+qs(p.c)+' of it is spent coasting to the stop, the rest goes to the brakes, and a store wins back '+qs(p.r)+' of what reaches them: find the kilojoules lost',
  (p,x)=>qm(qm(x,qa(Q(1),qn(p.c))),qa(Q(1),qn(p.r))),
  (p,x)=>{ const rest=qm(x,qa(Q(1),qn(p.c))); return V_r05eng29(qm(rest,qa(Q(1),qn(p.r))),[[qm(x,qa(Q(1),qn(p.r))),'the coasting is forgotten, so every stop is braked'],[rest,'the store is forgotten, so all that reaches the brakes is lost'],[qm(rest,p.r),'what is won back is given, not what is lost'],[qm(x,qm(qa(Q(1),qn(p.c)),p.r)),'the share won back is taken as the share lost']]); });
/* apart: kilowatt-hours of stored energy bought as boxes of 5 kWh, each giving 2.5 kW, to the power bought */
T('5·eng29.boxes','5·eng29','kilowatt-hours','kilowatts','the apart technique',
  q=>q.v.q===1&&q.v.p%5===0&&q.v.p>0&&q.v.p<=5000?{}:null,
  ()=>'that is the stored energy a night’s need takes, bought as battery boxes of one size, each holding 5 kWh and able to give 2.5 kW: find the power bought with them, in kW',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r05eng29(qd(x,Q(2)),[[qd(x,Q(5)),'the boxes are counted, not the power they give'],[qm(x,Q(5,2)),'each kilowatt-hour is taken to need a box'],[qd(x,Q(25,2)),'the energy is divided by the power of one box as well']]));
/* apart: kilowatt-hours a store holds to the hours it runs at full power P kW */
T('5·eng29.hours','5·eng29','kilowatt-hours','hours','the apart technique',
  q=>{ const P=pk([2,5,10,20,40].filter(P=>{ const v=qd(q.v,Q(P)); return nice(v)&&qf(v)>=1/2&&qf(v)<=100; })); return P?{P}:null; },
  p=>'that is the energy a store holds, and it can give at most '+p.P+' kW; the hours it can run at full power are the energy over the power: find them',
  (p,x)=>qd(x,Q(p.P)),
  (p,x)=>V_r05eng29(qd(x,Q(p.P)),[[qm(x,Q(p.P)),'the energy is multiplied by the power'],[qd(Q(p.P),x),'the power is divided by the energy'],[qd(x,Q(2*p.P)),'the power is counted twice']]));
/* keep-the-store: metres a second of arrival to the height the motion alone could climb, ½v² over 10 J a kilogram a metre */
T('5·eng29.hump','5·eng29','metres a second','metres','the keep-the-store technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const v=qd(qm(q.v,q.v),Q(20)); return nice(v)?{}:null; },
  ()=>'that is how fast a train arrives at a station on a hump; each kilogram carries half the speed squared in joules, and lifting a kilogram a metre takes about 10 joules: find the most height its motion alone could climb, in metres',
  (p,x)=>qd(qm(x,x),Q(20)),
  (p,x)=>V_r05eng29(qd(qm(x,x),Q(20)),[[qd(qm(x,x),Q(10)),'the half in the energy is left out'],[qd(x,Q(20)),'the speed is not squared'],[qd(qm(x,x),Q(2)),'the energy a kilogram is given, not the height']]));
//@src
S('5·eng29.s_van','5·eng29','kilojoules','a van’s motion at a stop',()=>{ const n=pk([150,300,600,900]), w=pk(WHO); return {v:Q(n),story:w+' drives a delivery van at '+AT()+' that carries '+n+' kJ of motion at its usual speed.'}; });
S('5·eng29.s_night','5·eng29','kilowatt-hours','a night’s energy',()=>{ const n=pk([40,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' works out a store for the nights at '+AT()+': it must hold '+n+' kWh.'}; });
