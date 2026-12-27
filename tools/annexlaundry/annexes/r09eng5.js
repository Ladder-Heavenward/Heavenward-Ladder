/* 9·eng5 How Does a Machine Act Before the Error Comes? (engineering, rung 9). Techniques: late-loop, acting-ahead, known-now,
   act-ahead-and-trim. Numbers only from the page: a hall losing half a kilowatt for each degree the outside is below the 20 °C wanted,
   f(t) = ½(20 − t) kW (f(10) = 5, f(0) = 10); sacks of 25 kg, 0.4 kg still in the air, shut at 24.6 kg, a sack of 25.1 kg, next shut at
   24.5 kg. Other halls' rates, sack sizes and amounts in the air are made-up cases. No new units.
   No link: the late-loop technique and the known-now technique work on order in time and on a table of words (long, shorter, none),
   not on amounts. */
//@nl
const W_r09eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* act-ahead-and-trim: shut the gate early by the grain still in the air */
nl('9·eng5.shut',{cite:'the act-ahead-and-trim technique',mk:()=>({T:pick([25,50,20])}),
  say:(p,x,nm)=>'a filler makes sacks of '+p.T+' kg, and when the gate shuts '+nm+' kg of grain is still falling in the air; give the scale reading, in kg, at which to shut the gate',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3))&&x.q<=10?qa(Q(p.T),qn(x)):null,
  w:(x,p)=>W_r09eng5(qa(Q(p.T),qn(x)),[['the grain in the air is added, not taken off',qa(Q(p.T),x)],['the gate is shut when the scale reads full',Q(p.T)],['the grain in the air is taken off twice',qa(Q(p.T),qn(qm(x,Q(2))))]]),
  ln:(x,p,r)=>p.T+' − '+qs(x)+' = '+r});
/* act-ahead-and-trim: the weighed sack nudges the shut point by its error */
nl('9·eng5.trim',{cite:'the act-ahead-and-trim technique',mk:()=>{ const a=pick([[Q(2,5),'24.6'],[Q(1,2),'24.5'],[Q(3,10),'24.7']]); return {a:a[0],t:a[1]}; },
  say:(p,x,nm)=>'a filler of 25 kg sacks shuts its gate at '+p.t+' kg, and the last sack weighed '+nm+' kg over the 25; give the scale reading, in kg, at which to shut for the next sack',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))&&x.q<=10?qa(qa(Q(25),qn(p.a)),qn(x)):null,
  w:(x,p)=>W_r09eng5(qa(qa(Q(25),qn(p.a)),qn(x)),[['the shut point is nudged the wrong way',qa(qa(Q(25),qn(p.a)),x)],['the shut point is left as it was',qa(Q(25),qn(p.a))],['the error is taken off the full mark, not the shut point',qa(Q(25),qn(x))]]),
  ln:(x,p,r)=>p.t+' − '+qs(x)+' = '+r});
sd('9·eng5.air','9·eng5','kilograms of grain in the air and over the mark',()=>pick([Q(2,5),Q(1,2),Q(1,10),Q(1,5),Q(3,10),1,Q(3,5)]));
//@st
const F_r09eng5=a=>a.p/a.q;
const V_r09eng5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09eng5(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* acting-ahead: the outside temperature to the heat set at once, k × (20 − t) kilowatts */
T('9·eng5.ahead','9·eng5','°C','kilowatts','the acting-ahead technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09eng5(q.v)>=20||q.v.q>4) return null; const k=pk([[Q(1,2),'half a kilowatt'],[Q(1),'1 kilowatt'],[Q(3,2),'1.5 kilowatts'],[Q(2),'2 kilowatts']].filter(k=>nice(qm(k[0],qa(Q(20),qn(q.v)))))); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the temperature outside a hall kept at 20 °C, which loses '+p.t+' for each degree the outside is below 20; the heater is set from the thermometer outdoors, at once, to put back what the hall loses: find the heat to put in, in kilowatts',
  (p,x)=>qm(p.k,qa(Q(20),qn(x))),
  (p,x)=>V_r09eng5(qm(p.k,qa(Q(20),qn(x))),[[qm(p.k,x),'the outside temperature itself is used, not its gap below 20'],[qa(Q(20),qn(x)),'the loss for each degree is left out'],[qm(p.k,qa(Q(20),x)),'the outside temperature is added to 20'],[qm(p.k,Q(20)),'the outside is taken as 0 °C, whatever the thermometer reads']]));
//@src
S('9·eng5.s_out','9·eng5','°C','the temperature outside',()=>{ const n=pk([2,4,5,6,8,10,12,14,16]), w=pk(WHO); return {v:Q(n),story:w+' reads the thermometer outside a hall at '+AT()+': '+n+' °C.'}; });
