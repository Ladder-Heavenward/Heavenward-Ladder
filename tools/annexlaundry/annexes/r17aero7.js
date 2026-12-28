/* 17·aero7 How Does a Drone Stay Level? (aircraft, rung 17). Techniques: speed-steering, mixing, blend, loop-in-loop, hover-time,
   pack-size, wind, turn-taking. Numbers only from the page: push as speed squared; mixer rows t ± r ± p ± y; rate-sensor offset
   0.05 degrees a second (3 degrees a minute); tilt dies as e^(−kt), halving every ln 2 over k; hover share 0.5, motors pass 0.75;
   four fifths of a pack usable; drag ½ × 1.2 × v² × 0.1 m²; home 1500 m at 12 − 10 m/s; packs (28 + 60) ÷ 28 rounded up; best pack
   twice the rest. Other powers, areas, offsets and halving times are cases.
   No link: the blend's step factor (1 − a) to e^(−2) is not exact; the pack-size time curve m/(m₀ + m)^(3/2) is not rational. */
//@nl
const W_r17aero7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hover-time: the ideal hover power to the power drawn from the pack, over the hover share and the motors' share */
nl('17·aero7.packpow',{cite:'the hover-time technique',mk:()=>pick([{h:Q(1,2),m:Q(3,4)},{h:Q(1,2),m:Q(4,5)},{h:Q(3,5),m:Q(5,6)},{h:Q(2,3),m:Q(3,4)}]),
  say:(p,x,nm)=>'a drone’s rotors need an ideal hover power of '+nm+' watts; their hover share is '+qs(p.h)+' and its motors and speed controllers pass on '+qs(p.m)+' of what the pack gives: give the watts drawn from the pack',
  f:(x,p)=>qpos(x)?qd(x,qm(p.h,p.m)):null,
  w:(x,p)=>W_r17aero7(qd(x,qm(p.h,p.m)),[['the shares are multiplied in, not divided out',qm(x,qm(p.h,p.m))],['the motors’ share is forgotten',qd(x,p.h)],['the hover share is forgotten',qd(x,p.m)]]),
  ln:(x,p,r)=>'pack power = '+qs(x)+' ÷ ('+qs(p.h)+' × '+qs(p.m)+') = '+r});
/* turn-taking: packs a drone needs to keep one always up, (flight + charge) over flight, rounded up */
nl('17·aero7.packs',{cite:'the turn-taking technique',mk:()=>({c:pick([30,45,60,90])}),
  say:(p,x,nm)=>'each pack keeps a drone up for '+nm+' minutes and takes '+p.c+' minutes to charge; give the fewest packs that keep it always in the air, with pack changes left out',
  f:(x,p)=>{ const n=wh(x); return n&&n>=5&&n<=120?Q(Math.ceil((n+p.c)/n)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil((n+p.c)/n); return W_r17aero7(Q(r),[['the share is rounded down, so the drone waits on the charger',Math.floor((n+p.c)/n)],['the pack in the air is forgotten: only the charge over the flight',Math.ceil(p.c/n)],['one pack too many is counted for the one in the air',r+1],['one pack is taken to fly while one charges, whatever the times',2]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.c+') ÷ '+qs(x)+', rounded up = '+r});
/* loop-in-loop: a tilt that dies as e^(−kt) halves every ln 2 over k, so after n halving times it is the tilt over 2ⁿ */
nl('17·aero7.halve',{cite:'the loop-in-loop technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'a drone let go at a tilt of '+nm+' degrees levels itself, the tilt dying away as e to the −kt; with its k the tilt halves every tenth of a second: give the tilt left after '+(p.n===1?'one tenth':p.n+' tenths')+' of a second, in degrees',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.n))):null,
  w:(x,p)=>W_r17aero7(qd(x,Q(Math.pow(2,p.n))),[['each halving time is taken to take off half the first tilt',qsub(x,qm(x,Q(p.n,2)))],['the halvings are added, not multiplied',qd(x,Q(2*p.n))],['one halving too many is counted',qd(x,Q(Math.pow(2,p.n+1)))],['only one halving is made',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' × (1/2)'+(p.n===1?'':['','','²','³'][p.n])+' = '+r});
/* mixing: one motor's command is the lift command plus or minus each steering command */
nl('17·aero7.mix',{cite:'the mixing technique',mk:()=>{ const m=pick([['front-left','+ roll, + pitch and − swing',[1,1,-1]],['front-right','− roll, + pitch and + swing',[-1,1,1]],['rear-left','+ roll, − pitch and + swing',[1,-1,1]],['rear-right','− roll, − pitch and − swing',[-1,-1,-1]]]); return {m:m[0],t:m[1],s:m[2],r:rint(1,3),p:rint(1,3),y:rint(1,3)}; },
  say:(p,x,nm)=>'a four-rotor mixer is given a lift command of '+nm+', a roll command of '+p.r+', a pitch command of '+p.p+' and a nose-swing command of '+p.y+'; the '+p.m+' motor’s row takes '+p.t+': give that motor’s command',
  f:(x,p)=>{ const t=wh(x); if(!t||t<10||t>200) return null; return Q(t+p.s[0]*p.r+p.s[1]*p.p+p.s[2]*p.y); },
  w:(x,p)=>{ const t=wh(x), r=t+p.s[0]*p.r+p.s[1]*p.p+p.s[2]*p.y; return W_r17aero7(Q(r),[['every steering command is added',t+p.r+p.p+p.y],['the nose-swing sign is turned round',r-2*p.s[2]*p.y],['the roll sign is turned round',r-2*p.s[0]*p.r],['the lift command is given alone',t]]); },
  ln:(x,p,r)=>qs(x)+' '+(p.s[0]>0?'+':'−')+' '+p.r+' '+(p.s[1]>0?'+':'−')+' '+p.p+' '+(p.s[2]>0?'+':'−')+' '+p.y+' = '+r});
/* speed-steering: a fixed propeller's push grows as the square of its speed */
nl('17·aero7.push',{cite:'the speed-steering technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed propeller’s motor is made to turn '+nm+' times as fast; its push grows as the square of its speed: give how many times the push it gives',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(30))?qm(x,x):null,
  w:x=>W_r17aero7(qm(x,x),[['the push is taken to grow as the speed',x],['the small-share line, twice the share more, is used for a large change',qsub(qm(x,Q(2)),Q(1))],['the speed is doubled, not squared',qm(x,Q(2))],['the speed is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
sd('17·aero7.counts','17·aero7','flight minutes, commands, tilts and speed ratios',()=>pick([pick([20,25,28,30,40]),pick([10,12,15,16,20,24]),pick([Q(3,2),2,3,Q(5,4)]),pick([40,60,80,100,120])]));
//@st
const SI_r17aero7=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r17aero7=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r17aero7(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r17aero7=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero7(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17aero7=(q,cs,F,W,si)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>OK_r17aero7(F(p,q.v),si)&&W(p,q.v).length>=2); return ok.length?pk(ok):null; };
const NW_r17aero7=[0,-6,9], SS_r17aero7=[0,-9,0], KG_r17aero7=[3,-6,3];
SING['degrees of angle']=SING['degrees of angle']||'degree of angle'; SING['watt hours']=SING['watt hours']||'watt hour';
/* hover-time: watt hours in a pack to minutes in a still hover, four fifths usable, over the power drawn from the pack */
const F_r17aero7_hov=(p,x)=>qm(x,Q(48,p.P)),
  W_r17aero7_hov=(p,x)=>V_r17aero7(F_r17aero7_hov(p,x),[[qm(x,Q(60,p.P)),'the whole pack is taken as usable'],[qm(x,Q(4,5*p.P)),'the time is left in hours'],[qm(x,Q(12,p.P)),'the fifth held back is used instead of the four fifths']]);
T('17·aero7.hover','17·aero7','watt hours','minutes','the hover-time technique',
  q=>P_r17aero7(q,[120,150,160,200,240,300,400,480].map(P=>({P})),F_r17aero7_hov,W_r17aero7_hov),
  p=>'that is the energy a drone’s pack holds when full; about four fifths of it is usable before the cells sag too low, and in a still hover the drone draws '+p.P+' watts from the pack: find its time in the air in minutes',
  F_r17aero7_hov,W_r17aero7_hov);
/* wind: a wind speed to the drag on a drone holding its place, ½ × 1.2 × v² × drag area */
const F_r17aero7_drag=(p,x)=>qm(qm(x,x),qm(Q(3,5),p.A)),
  W_r17aero7_drag=(p,x)=>V_r17aero7(F_r17aero7_drag(p,x),[[qm(qm(x,x),qm(Q(6,5),p.A)),'the half is left out'],[qm(x,qm(Q(3,5),p.A)),'the wind speed is not squared'],[qm(qm(x,x),qm(Q(1,2),p.A)),'the air’s density is left out']],NW_r17aero7);
T('17·aero7.drag','17·aero7','metres a second','newtons','the wind technique',
  q=>qf(q.v)>=1&&qf(q.v)<=30?P_r17aero7(q,[Q(1,10),Q(1,20),Q(1,5),Q(1,4),Q(1,2)].map(A=>({A})),F_r17aero7_drag,W_r17aero7_drag,NW_r17aero7):null,
  p=>'that is the speed of a wind blowing on a drone that holds one spot; its drag area is '+qs(p.A)+' square metres, air weighs 1.2 kilograms a cubic metre, and the drag is half the density times the wind speed squared times the drag area: find the drag in newtons',
  F_r17aero7_drag,W_r17aero7_drag);
/* wind: the distance home to the time it takes at the air speed less the wind */
const F_r17aero7_home=(p,x)=>qd(x,Q(p.a-p.w)),
  W_r17aero7_home=(p,x)=>V_r17aero7(F_r17aero7_home(p,x),[[qd(x,Q(p.a+p.w)),'the wind is taken to help on the way home'],[qd(x,Q(p.a)),'the wind is left out'],[qd(x,Q(p.w)),'the wind speed is used as the ground speed']],SS_r17aero7);
T('17·aero7.home','17·aero7','metres','seconds','the wind technique',
  (q,c)=>P_r17aero7(q,[[12,10],[15,10],[12,8],[20,15],[10,6],[16,12]].map(([a,w])=>({a,w})),F_r17aero7_home,W_r17aero7_home,SS_r17aero7),
  p=>'that is how far a drone is from home, straight into a wind of '+p.w+' m/s; it flies at '+p.a+' m/s through the air, so it makes the air speed less the wind over the ground: find the time home in seconds',
  F_r17aero7_home,W_r17aero7_home);
/* blend: seconds of adding up the rate sensor alone to the angle error its fixed offset builds */
const F_r17aero7_drift=(p,x)=>qm(x,p.b),
  W_r17aero7_drift=(p,x)=>V_r17aero7(F_r17aero7_drift(p,x),[[qm(x,qm(p.b,Q(60))),'the time is read as minutes'],[qd(x,p.b),'the time is divided by the offset'],[qm(x,qm(p.b,Q(1,2))),'the error is taken to average out to half']]);
T('17·aero7.drift','17·aero7','seconds','degrees of angle','the blend technique',
  q=>qf(q.v)<=3600?P_r17aero7(q,[Q(1,20),Q(1,10),Q(1,50),Q(1,100),Q(1,5)].map(b=>({b})),(p,x)=>{ const v=F_r17aero7_drift(p,x); return qf(v)<=180?v:null; },W_r17aero7_drift):null,
  p=>'that is how long a flight controller adds up its turn-rate sensor alone, with no gravity sensor to pull it back; the sensor reads '+qs(p.b)+' degrees a second too much, and the error adds up without end: find the angle error built up, in degrees',
  F_r17aero7_drift,W_r17aero7_drift);
/* pack-size: the mass of the rest of a drone to the best pack, twice the rest */
const F_r17aero7_pack=(p,x)=>qm(x,Q(2)),
  W_r17aero7_pack=(p,x)=>V_r17aero7(F_r17aero7_pack(p,x),[[x,'the pack is taken to weigh the same as the rest'],[qd(x,Q(2)),'the usual builders’ pack, half the rest, is taken as the best'],[qm(x,Q(3,2)),'the three halves in the slope’s equation is taken as the answer']],KG_r17aero7);
T('17·aero7.pack','17·aero7','kilograms','kilograms','the pack-size technique',
  q=>qf(q.v)<=50?P_r17aero7(q,[{}],F_r17aero7_pack,W_r17aero7_pack,KG_r17aero7):null,
  p=>'that is the mass of a drone without its pack; with the same propellers its time in the air goes as the pack’s mass over the total mass to the three halves, which is greatest when the slope is nothing: find the best pack’s mass in kilograms',
  F_r17aero7_pack,W_r17aero7_pack);
//@src
S('17·aero7.s_pack','17·aero7','watt hours','a drone’s battery pack',()=>{ const n=pk([50,60,74,80,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the label on a camera drone’s battery pack at '+AT()+': it holds '+n+' watt hours.'}; });
S('17·aero7.s_wind','17·aero7','metres a second','the wind at a launch site',()=>{ const n=pk([5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads a wind gauge before flying a drone at '+AT()+': '+n+' metres a second.'}; });
