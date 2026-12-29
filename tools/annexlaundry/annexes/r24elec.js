/* 24·elec How Does a Thermostat Hold a Room Steady? (electrical engineering, rung 24). Techniques: closing-gap, on-share, droop,
   summing, stepped-control, step-reading. Live already: closing-gap (24·elec.settle, .heater) and stepped-control (.steps, .again),
   with sources 24·elec.heater and 24·elec.room. Added here: the time constant τ = c/λ (closing-gap), the on-share, the droop and the
   summing heater's rest. Numbers only from the page: λ = 250 W a degree and c = 1.8 × 10⁷ J a degree (τ = 72 000 s, 20 hours); a 10 kW
   furnace; 6500 W to hold 20 °C on a −6 °C night, on 65% of the time; G = 2000 W a degree leaves 2.9 degrees short. Other leaks,
   gains, stores and furnaces are made-up cases. No number links: every technique here has an amount with a unit.
   No link: step-reading (rise τ ln 9, settling τ ln 50, overshoot e^(−πζ/√(1 − ζ²))) gives no exact value. */
//@st
const SI_r24elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24elec=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24elec(v);
const V_r24elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* closing-gap: the leak to the time constant τ = c/λ, in hours */
T('24·elec.tau','24·elec','watts per degree','hours','the closing-gap technique',
  (q,c)=>{ const o=pk([[18,'eighteen million'],[36,'thirty-six million'],[9,'nine million'],[72,'seventy-two million']].filter(([m])=>{ const v=qd(Q(m*1000000,3600),q.v); return qf(q.v)>=20&&qf(q.v)<=2000&&OK_r24elec(v)&&qf(v)<=200; })); return o?{m:o[0],w:o[1]}:null; },
  p=>'that is how much heat a house leaks for each degree it stands above the outside; the house stores '+p.w+' joules for each degree it is warmed, and its time constant τ = c/λ, the time in which it closes about 63% of what is left of its gap, comes out in seconds: find τ in hours',
  (p,x)=>qd(Q(p.m*1000000,3600),x),
  (p,x)=>{ const r=qd(Q(p.m*1000000,3600),x); return V_r24elec(r,[[qm(r,Q(60)),'the seconds are divided by 60 only, which gives minutes'],[qm(r,Q(63,100)),'the 63% closed in one τ is applied to τ itself'],[qm(r,Q(1000)),'the leak is read as kilowatts, not watts'],[qd(r,Q(24)),'the time is read in days']]); });
/* on-share: the heat a house needs to the share of time a switched furnace is on */
T('24·elec.onshare','24·elec','watts','percent','the on-share technique',
  (q,c)=>{ const F=pk([10000,5000,20000,8000,4000].filter(F=>{ const s=qm(q.v,Q(100,F)); return qf(q.v)<F&&qf(s)>=5&&OK_r24elec(s); })); return F?{F}:null; },
  p=>'that is the heat a house needs each second to hold its set point; a switching thermostat runs a '+p.F/1000+' kW furnace fully on or fully off across a narrow band, and over each swing it is on for the share of time that matches the heat the house needs: find that share in per cent',
  (p,x)=>qm(x,Q(100,p.F)),
  (p,x)=>{ const s=qm(x,Q(100,p.F)); return V_r24elec(s,[[qa(Q(100),qn(s)),'the share of time the furnace is off is given'],[Q(50),'the band is taken to split the time evenly between on and off'],[qd(qm(x,Q(100)),qa(x,Q(p.F))),'the need is put over the furnace and the need together'],[qm(s,Q(2)),'the furnace is taken to give half its rating']]); });
/* droop: the set point's height above outside to the gap a heater by the gap leaves, λ(Ts − To)/(λ + G) */
T('24·elec.droop','24·elec','degrees above outside','degrees short of the set point','the droop technique',
  q=>{ const o=pk([[250,2000],[250,750],[100,400],[200,1000],[250,1750],[100,1100],[200,400]].filter(([l,G])=>qf(q.v)<=50&&OK_r24elec(qm(q.v,Q(l,l+G))))); return o?{l:o[0],G:o[1]}:null; },
  p=>'that is how far the set point stands above the outside air; a heater pushing '+p.G+' watts for each degree the room is short heats a house that leaks '+p.l+' watts for each degree it stands above the outside, and the room settles short of the set point by λ(T_s − T_o)/(λ + G): find how many degrees short',
  (p,x)=>qm(x,Q(p.l,p.l+p.G)),
  (p,x)=>V_r24elec(qm(x,Q(p.l,p.l+p.G)),[[qm(x,Q(p.l,p.G)),'the leak is put over the gain alone'],[qm(x,Q(p.G,p.l+p.G)),'the rise above the outside is given, not the gap left'],[x,'the heater is taken to close none of the gap'],[qm(x,Q(p.l,2*(p.l+p.G))),'the gap is shared between the house and the heater']]));
/* summing: the set point's height above outside to the summing heater's push at rest, I* = λ(Ts − To) */
T('24·elec.sum','24·elec','degrees above outside','watts','the summing technique',
  (q,c)=>{ const o=pk([[250,2000],[100,400],[200,1000],[50,200],[150,600]].filter(([l,G])=>qf(q.v)<=50&&OK_r24elec(qm(q.v,Q(l))))); return o?{l:o[0],G:o[1]}:null; },
  p=>'that is how far the set point stands above the outside air; a heater pushes '+p.G+' watts for each degree the room is short plus a sum that grows while the room is cold and falls while it is warm, and the house leaks '+p.l+' watts for each degree it stands above the outside; the sum can rest only where the gap is 0: find the sum’s push there, in watts',
  (p,x)=>qm(x,Q(p.l)),
  (p,x)=>V_r24elec(qm(x,Q(p.l)),[[qm(x,Q(p.G)),'the gain is used, though the gap at rest is 0'],[qm(x,Q(p.l+p.G)),'the gain is added to the leak'],[qd(x,Q(p.l)),'the degrees are divided by the leak'],[qm(x,Q(p.l*p.G,p.l+p.G)),'the push of a heater by the gap alone is given']]));
//@src
S('24·elec.s_night','24·elec','degrees above outside','a cold night',()=>{ const o=pk([2,4,6,10,12]), s=pk([18,20]), w=pk(WHO); return {v:Q(s+o),story:w+' sets a thermostat to '+s+' °C at '+AT()+' on a night when the air outside is −'+o+' °C, so the set point stands '+(s+o)+' degrees above the outside.'}; });
