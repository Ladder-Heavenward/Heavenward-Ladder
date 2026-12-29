/* 26·elec5 How Much Power Can a Line Carry? (electrical engineering, rung 26). Techniques: feed-spacing, weather-rating, open-end,
   tap, nose, link, bridge-firing. Numbers only from the page: a feed serves up to sV²/(Pr), so the spacing grows as the voltage
   squared, and the heat lost each kilometre is (P/V)²r (80 A through 0.3 Ω, 2 667 A through 0.01 Ω); the open end's rise as a share
   grows as the length squared (5% at 300 km); the drop is about |I|(R cos φ + X sin φ) (200 A, 1 Ω, 2 Ω, 0.8 and 0.6: 400 V), taps
   1.25% each; the nose P ≤ V_s²/(2X); AC 1.0 and DC 0.6 million a kilometre, DC ends 300 million more, break-even 750 km. Other
   currents, lines, costs and ratios are made-up cases.
   No link: the weather rating is a square root of a heat balance and the bridge firing 1.35 V cos α needs √2 and π. */
//@nl
const W_r26elec5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* feed-spacing: a voltage k times as high lets the feeds stand k² times as far apart */
nl('26·elec5.spacing',{cite:'the feed-spacing technique',mk:()=>({}),
  say:(p,x,nm)=>'a railway line is fed at a voltage '+nm+' times another’s, for the same trains, wire resistance and share of voltage allowed to sag; give how many times as far apart its feeding stations may stand',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(32))?qm(x,x):null,
  w:x=>W_r26elec5(qm(x,x),[['the spacing is taken to grow in proportion to the voltage',x],['the voltage ratio is cubed',qm(qm(x,x),x)],['the voltage ratio is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* open-end: the rise at the open end, as a share, grows as the length squared */
nl('26·elec5.rise',{cite:'the open-end technique',mk:()=>pick([{k:Q(2)},{k:Q(3)},{k:Q(1,2)},{k:Q(3,2)}]),
  say:(p,x,nm)=>'the open far end of a short unloaded line stands '+nm+'% above its sending end; give the rise in per cent for a line '+qs(p.k)+' times as long, the rise as a share growing as ω²LCℓ²/2',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W_r26elec5(qm(x,qm(p.k,p.k)),[['the rise is taken to grow in proportion to the length',qm(x,p.k)],['the rise is taken to be the same at every length',x],['the rise is divided by the square',qd(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>qs(x)+'% × '+qs(p.k)+'² = '+r});
/* tap: each tap changes the ratio by 1.25%, so a rise of r% needs r ÷ 1.25 taps */
nl('26·elec5.taps',{cite:'the tap technique',mk:()=>({}),
  say:(p,x,nm)=>'a feeder loses '+nm+'% of its voltage on the way to a town, and the sending transformer’s taps each change its turns ratio by 1.25%; give how many taps up restore it',
  f:x=>{ if(!qpos(x)) return null; const r=qm(x,Q(4,5)); return r.q===1&&r.p>=1&&r.p<=32?r:null; },
  w:x=>W_r26elec5(qm(x,Q(4,5)),[['each tap is taken as 1%',x],['the per cent is multiplied by 1.25',qm(x,Q(5,4))],['each tap is taken as 2.5%',qm(x,Q(2,5))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 1.25 = '+r});
/* link: AC and DC cost lines cross at the extra cost of the DC ends over the saving each kilometre */
nl('26·elec5.even',{cite:'the link technique',mk:()=>pick([{a:Q(1),b:Q(3,5)},{a:Q(1),b:Q(1,2)},{a:Q(3,2),b:Q(1)},{a:Q(2),b:Q(6,5)}]),
  say:(p,x,nm)=>'a DC link’s converter stations cost '+nm+' million more than an AC line’s ends, and each kilometre of AC line costs '+qs(p.a)+' million against '+qs(p.b)+' million for DC; give the distance in km past which DC is cheaper',
  f:(x,p)=>qpos(x)?qd(x,qsub(p.a,p.b)):null,
  w:(x,p)=>W_r26elec5(qd(x,qsub(p.a,p.b)),[['the extra cost is divided by the AC line’s cost alone',qd(x,p.a)],['the extra cost is divided by the DC line’s cost alone',qd(x,p.b)],['the saving is multiplied, not divided',qm(x,qsub(p.a,p.b))],['the costs a kilometre are added',qd(x,qa(p.a,p.b))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.a)+' − '+qs(p.b)+') = '+r});
sd('26·elec5.counts','26·elec5','voltage ratios, rises, losses and extra costs',()=>pick([pick([2,3,4,10,30]),pick([1,2,5,Q(5,2),Q(15,2),10]),pick([60,100,150,200,300])]));
//@st
const SI_r26elec5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec5(v);
const V_r26elec5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tap: the current down each wire to the drop along it, |I|(R cos φ + X sin φ) */
T('26·elec5.drop','26·elec5','amps','volts','the tap technique',
  q=>{ const o=pk([[1,2,Q(4,5),Q(3,5)],[1,2,Q(3,5),Q(4,5)],[2,3,Q(4,5),Q(3,5)],[1,4,Q(4,5),Q(3,5)]].filter(([R,X,c,s])=>qf(q.v)<=2000&&OK_r26elec5(qm(q.v,qa(qm(Q(R),c),qm(Q(X),s)))))); return o?{R:o[0],X:o[1],c:o[2],s:o[3]}:null; },
  p=>'that is the current a town draws down each wire of its feeder, lagging the voltage with cos φ = '+qs(p.c)+' and sin φ = '+qs(p.s)+'; each wire resists '+p.R+' ohm'+(p.R===1?'':'s')+' and its coil opposes '+p.X+' ohms, and the drop along it is about the current times R cos φ + X sin φ: find the drop in volts',
  (p,x)=>qm(x,qa(qm(Q(p.R),p.c),qm(Q(p.X),p.s))),
  (p,x)=>V_r26elec5(qm(x,qa(qm(Q(p.R),p.c),qm(Q(p.X),p.s))),[[qm(x,Q(p.R+p.X)),'the turns are left out and the oppositions added'],[qm(x,qa(qm(Q(p.X),p.c),qn(qm(Q(p.R),p.s)))),'the upright part of the drop is used'],[qm(x,Q(p.R)),'the coil is left out'],[qm(x,qa(qm(Q(p.R),p.s),qm(Q(p.X),p.c))),'cos φ and sin φ are swapped']]));
/* feed-spacing: a train's current to the heat lost each kilometre, I²r */
T('26·elec5.heat','26·elec5','amps','watts','the feed-spacing technique',
  (q,c)=>{ const r=pk([Q(3,10),Q(1,100),Q(1,10),Q(1,20)].filter(r=>qf(q.v)<=5000&&OK_r26elec5(qm(qm(q.v,q.v),r)))); return r?{r}:null; },
  p=>'that is the current a train draws from a supply whose wire and return resist '+qs(p.r)+' ohms in each kilometre: find the heat lost in each kilometre, in watts',
  (p,x)=>qm(qm(x,x),p.r),
  (p,x)=>V_r26elec5(qm(qm(x,x),p.r),[[qm(x,p.r),'the current is not squared'],[qd(qm(x,x),p.r),'the square is divided by the resistance'],[qm(qm(x,x),qm(p.r,Q(2))),'the return is counted again']]));
/* nose: the held voltage to the largest power the line can pass, V_s²/(2X) */
T('26·elec5.nose','26·elec5','volts','watts','the nose technique',
  (q,c)=>{ const X=pk([10,20,25,40,50,100].filter(X=>qf(q.v)>=100&&OK_r26elec5(qd(qm(q.v,q.v),Q(2*X))))); return X?{X}:null; },
  p=>'that is the voltage held at the station end of a line of opposition '+p.X+' ohms feeding a city whose current is in step with its voltage; V⁴ − V_s²V² + X²P² = 0 has real roots only for P up to V_s²/(2X): find that largest power in watts',
  (p,x)=>qd(qm(x,x),Q(2*p.X)),
  (p,x)=>V_r26elec5(qd(qm(x,x),Q(2*p.X)),[[qd(qm(x,x),Q(p.X)),'the 2 is left out'],[qd(qm(x,x),Q(4*p.X)),'the voltage at the nose, V_s/√2, is squared again into the power'],[qd(x,Q(2*p.X)),'the voltage is not squared']]));
//@src
S('26·elec5.s_train','26·elec5','amps','a train’s current',()=>{ const n=pk([80,100,200,400,500]), w=pk(WHO); return {v:Q(n),story:w+' reads the current a train draws at '+AT()+': '+n+' amps.'}; });
S('26·elec5.s_station','26·elec5','volts','a station’s held voltage',()=>{ const n=pk([11000,20000,33000,66000,110000]), w=pk(WHO); return {v:Q(n),story:w+' notes the voltage a station holds on a line at '+AT()+': '+n.toLocaleString('en-US')+' volts.'}; });
