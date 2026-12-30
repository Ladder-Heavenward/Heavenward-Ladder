/* 33·mech3 How Does a Weld Make Two Pieces One? (manufacturing, rung 33). Techniques: joining, the arc's power, spot, heated-band.
   Already live: 33·mech3.band, .arc, .seam, .set (heated band and arc power). Added here: the spot technique, heat made at the touch
   as current squared times resistance, the heat to melt the spot at about 1,400 joules a gram, and the time the current must flow.
   Numbers from the page: 10,000 A through one ten-thousandth of an ohm makes 10,000 W; 140 J for a tenth of a gram; 0.014 s;
   8,000 A through 0.0002 ohm (a standing question). Other currents, touches and powers are cases.
   No link: the joining technique (skin and gaps) has no amount; the heated band's √(αt) with α = 0.000012 is not exact
   (and its scaling is live already); the waiting weld's two thirds of the melting temperature needs kelvin past what a card shows. */
//@nl
const W_r33mech3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* spot: the heat goes as the current squared */
nl('33·mech3.square',{cite:'the spot technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'a spot weld made '+nm+' joules at the touch; the current is made '+(qe(Q(p.k),Q(1,2))?'half':p.k+' times')+' as large, through the same touch for the same time: give the heat it makes now, in joules',
  f:(x,p)=>x.p>0?qm(x,qm(Q(p.k),Q(p.k))):null,
  w:(x,p)=>W_r33mech3(qm(x,qm(Q(p.k),Q(p.k))),[['the heat is taken to grow as the current itself',qm(x,Q(p.k))],['the current is taken not to matter in a series line',x],['the current is taken to the third power',qm(x,qm(Q(p.k),qm(Q(p.k),Q(p.k))))]]),
  ln:(x,p,r)=>'heat ∝ I²: '+qs(x)+' × '+qs(Q(p.k))+'² = '+r});
sd('33·mech3.heats','33·mech3','heats at a spot, in joules',()=>pick([20,35,40,70,100,140,200]));
//@st
const D_r33mech3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1e-9) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r33mech3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!nice(v)||!D_r33mech3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r33mech3=(r,c)=>!!r&&nice(r)&&D_r33mech3(r)&&V_r33mech3(r,c).length===3;
/* spot: amps through the touch to watts made there, I²R */
const F_r33mech3_spot=(p,x)=>qm(qm(x,x),p.R), W_r33mech3_spot=(p,x)=>[[qm(x,p.R),'the current is not squared: that is the push across the touch, not the power'],[qm(qm(qm(x,x),p.R),Q(10)),'the resistance is read one place too large'],[qm(qm(x,Q(2)),p.R),'the current is doubled, not squared']];
T('33·mech3.spot','33·mech3','amps','watts','the spot technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1000||q.v.p>20000) return null; const r=pk([[Q(1,10000),'one ten-thousandth of an ohm'],[Q(1,5000),'two ten-thousandths of an ohm'],[Q(1,20000),'half of one ten-thousandth of an ohm']].filter(([R])=>OK_r33mech3(F_r33mech3_spot({R},q.v),W_r33mech3_spot({R},q.v)))); return r?{R:r[0],t:r[1]}:null; },
  p=>'that current is passed through two steel sheets pinched between copper tips, and the touch between the sheets, the highest resistance in the line, is '+p.t+'; the heat is made there at current squared times resistance: find that power in watts',
  F_r33mech3_spot, (p,x)=>V_r33mech3(F_r33mech3_spot(p,x),W_r33mech3_spot(p,x)));
/* spot: grams of steel to melt to joules needed, about 1,400 joules a gram from cold */
const W_r33mech3_melt=(p,x)=>[[qm(x,Q(140)),'1,400 is read as 140'],[qm(x,Q(14000)),'1,400 is read as 14,000'],[qd(x,Q(1400)),'the grams are divided by the joules a gram'],[qm(x,Q(2800)),'the heat is counted for both sheets as if each needed its own']];
T('33·mech3.melt','33·mech3','grams','joules','the spot technique',
  q=>qf(q.v)>0&&qf(q.v)<=70&&OK_r33mech3(qm(q.v,Q(1400)),W_r33mech3_melt({},q.v))?{}:null,
  ()=>'that is the weight of steel to be melted at a spot weld, and steel takes about 1,400 joules a gram to melt from cold: find the heat needed, in joules',
  (p,x)=>qm(x,Q(1400)), (p,x)=>V_r33mech3(qm(x,Q(1400)),W_r33mech3_melt(p,x)));
/* spot: joules needed to milliseconds of current at a given power */
const F_r33mech3_time=(p,x)=>qm(x,Q(1000,p.P)), W_r33mech3_time=(p,x)=>[[qd(x,Q(p.P)),'the seconds are not turned into milliseconds'],[qd(Q(1000*p.P),x),'the heat and the power are turned over'],[qm(x,Q(10000,p.P)),'the power is read one place too small']];
T('33·mech3.time','33·mech3','joules','milliseconds','the spot technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>2000) return null; const P=pk([5000,8000,10000,12800,20000].filter(P=>OK_r33mech3(F_r33mech3_time({P},q.v),W_r33mech3_time({P},q.v)))); return P?{P}:null; },
  p=>'that is the heat a spot weld needs, made at the touch between the sheets at '+p.P.toLocaleString('en-US')+' watts: find how long the current must flow, in milliseconds',
  F_r33mech3_time, (p,x)=>V_r33mech3(F_r33mech3_time(p,x),W_r33mech3_time(p,x)));
//@src
S('33·mech3.s_spot','33·mech3','amps','a spot welder’s current',()=>{ const n=pk([5000,8000,10000,12000,15000]), w=pk(WHO); return {v:Q(n),story:w+'’s spot welder on a car line at '+AT()+' passes '+n.toLocaleString('en-US')+' amps for a blink.'}; });
S('33·mech3.s_heat','33·mech3','joules','the heat for one spot weld',()=>{ const n=pk([70,140,210,280,420]), w=pk(WHO); return {v:Q(n),story:w+' sets a spot welder at '+AT()+' to make '+n+' joules at each spot.'}; });
