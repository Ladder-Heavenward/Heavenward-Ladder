/* 15·chme How Is a Crude Oil Assayed, and Its Heaviest Part Used? (materials and energy, rung 15). Techniques: true-boiling,
   flask-curve, average-boiling, slice, deasphalting, solvent-base-oil, hydrogen-base-oil. Numbers only from the page: the true boiling
   curve 20, 95, 160, 220, 280, 340, 400, 460, 530, 620, 750 °C at every 10% boiled off; cuts at 180, 240, 350 and 550 °C giving petrol 23,
   kerosene 10, diesel 18, heavy gas oil 31 and residue 18 percent (23, 33, 51 and 82 boiled off at the cuts, the yields added up); left readings adding to
   3125 over strips of 10%, 312.5 °C; the family number, the cube root of the absolute Fahrenheit-sized boiling point over the density,
   12.5 for chains and 10 to 11 for rings; propane at six to eight times the residue; 200 ppm metals, 40% taken as oil at 10 ppm, 98% left in
   the asphalt; heat index 100(L − U)/(L − H), 80, 45 and 50 giving 86. Other volumes, readings, densities and oils are made-up cases.
   No link: the flask-curve technique compares the shapes of two curves; the hydrogen-base-oil technique grades by limits, not by working
   an amount. */
//@nl
const W_r15chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const TB_r15chme=[20,95,160,220,280,340,400,460,530,620,750];
const SH_r15chme=n=>{ for(let i=0;i<10;i++){ const a=TB_r15chme[i], b=TB_r15chme[i+1]; if(n>=a&&n<b) return {i,a,b,v:qa(Q(10*i),Q(10*(n-a),b-a))}; } return null; };
/* true-boiling: the share boiled off at a cut temperature, straight between the readings either side */
nl('15·chme.cut',{cite:'the true-boiling technique',mk:()=>({}),
  say:(p,x,nm)=>'a crude’s true boiling curve reads 20, 95, 160, 220, 280, 340, 400, 460, 530, 620 and 750 °C at every tenth boiled off, from none to all; give the share boiled off at a cut of '+nm+' °C, drawing straight between readings, in percent',
  f:x=>{ const n=wh(x); const s=n?SH_r15chme(n):null; return s?s.v:null; },
  w:x=>{ const s=SH_r15chme(x.p); return W_r15chme(s.v,[['the reading below is used, with no straight line',10*s.i],['the reading above is used',10*s.i+10],['the share is taken as the temperature over the top reading, as if the curve were straight from none',Q(100*x.p,750)],['the step is measured from the reading above',qsub(Q(10*s.i+10),Q(10*(x.p-s.a),s.b-s.a))]]); },
  ln:(x,p,r)=>{ const s=SH_r15chme(x.p); return 10*s.i+' + 10 × ('+qs(x)+' − '+s.a+') ÷ ('+s.b+' − '+s.a+') = '+r; }});
/* average-boiling: the lower bound of the average, the left readings' sum times the strip width over the whole width of 100 */
nl('15·chme.avg',{cite:'the average-boiling technique',mk:()=>({w:pick([10,5,20,25])}),
  say:(p,x,nm)=>'a rising true boiling curve is cut into strips '+p.w+'% wide, and its readings at the left of each strip add to '+nm+' °C; give the lower bound of the average boiling point, the lower sum over the width of 100%, in °C',
  f:(x,p)=>qpos(x)&&qlt(Q(100/p.w*20),x)?qd(qm(x,Q(p.w)),Q(100)):null,
  w:(x,p)=>W_r15chme(qd(qm(x,Q(p.w)),Q(100)),[['the lower sum is not divided by the width',qm(x,Q(p.w))],['the strip width is left out',qd(x,Q(100))],['the readings are averaged as if there were ten strips',qd(x,Q(10))],['the sum is halved, as for a midway estimate',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.w+' ÷ 100 = '+r});
/* slice: the family number, the cube root of the absolute boiling point (Fahrenheit-sized degrees) over the density, here in hundredths */
const FD_r15chme=x=>{ if(!x||!qpos(x)) return null; if(x.q===1) return x.p>=40&&x.p<=125?Q(x.p,100):null; return qlt(Q(1,2),x)&&qlt(x,Q(5,4))?x:null; };
nl('15·chme.fam',{cite:'the slice technique',mk:()=>({c:pick([8,9,10,11,12])}),
  say:(p,x,nm)=>'a slice substance boils at '+(p.c*p.c*p.c).toLocaleString('en-US')+' degrees above absolute zero on the Fahrenheit-sized scale, and its density is '+(x&&x.q===1?nm+' hundredths that of water':nm+' that of water')+'; give its family number, the cube root of that boiling point over the density',
  f:(x,p)=>{ const d=FD_r15chme(x); return d?qd(Q(p.c),d):null; },
  w:(x,p)=>{ const d=FD_r15chme(x); return d?W_r15chme(qd(Q(p.c),d),[['the cube root is multiplied by the density',qm(Q(p.c),d)],['the density is left out',p.c],['the density is divided by the cube root',qd(d,Q(p.c))],['the boiling point is divided by three, not cube-rooted',qd(Q(p.c*p.c*p.c,3),d)],['the root is divided by the density twice',qd(Q(p.c),qm(d,d))]]):[]; },
  ln:(x,p,r)=>'∛'+(p.c*p.c*p.c)+' ÷ '+qs(FD_r15chme(x))+' = '+p.c+' ÷ '+qs(FD_r15chme(x))+' = '+r});
/* deasphalting: the share of a residue's metals left in the asphalt, in percent */
nl('15·chme.metal',{cite:'the deasphalting technique',mk:()=>pick([{s:Q(2,5),m:10},{s:Q(1,2),m:10},{s:Q(2,5),m:20},{s:Q(3,5),m:20},{s:Q(1,2),m:4}]),
  say:(p,x,nm)=>'a residue holds '+nm+' ppm of metals; propane takes '+qs(p.s)+' of it as oil, and that oil holds '+p.m+' ppm; give the share of the metals left in the asphalt, in percent',
  f:(x,p)=>{ const o=qm(p.s,Q(p.m)); if(!qpos(x)||!qlt(qm(o,Q(2)),x)) return null; return qd(qm(qsub(x,o),Q(100)),x); },
  w:(x,p)=>{ const o=qm(p.s,Q(p.m)); return W_r15chme(qd(qm(qsub(x,o),Q(100)),x),[['the oil’s whole reading is taken off, not its share of the feed',qd(qm(qsub(x,Q(p.m)),Q(100)),x)],['the share in the oil is given',qd(qm(o,Q(100)),x)],['the oil’s share of the residue is taken as the metals’',qm(qsub(Q(1),p.s),Q(100))]]); },
  ln:(x,p,r)=>{ const o=qm(p.s,Q(p.m)); return qs(p.s)+' × '+p.m+' = '+qs(o)+'; ('+qs(x)+' − '+qs(o)+') ÷ '+qs(x)+' × 100 = '+r; }});
/* solvent-base-oil: the heat index from the thickness at 40 °C of the oil and its two reference oils */
const VC_r15chme=[[80,45],[120,60],[100,50],[90,40],[150,70],[60,30],[30,10],[20,8],[40,16],[12,4],[300,100],[200,120]];
const VI_r15chme=(x,p)=>{ if(!x||!qpos(x)) return null; for(let i=0;i<VC_r15chme.length;i++){ const [L,H]=VC_r15chme[(i+p.r)%VC_r15chme.length]; if(qlt(Q(H),x)&&qlt(x,Q(L))&&qd(qm(qsub(Q(L),x),Q(100)),Q(L-H)).q<=12) return {L,H}; } return null; };
nl('15·chme.vi',{cite:'the solvent-base-oil technique',mk:()=>({r:rint(0,11)}),
  say:(p,x,nm)=>{ const c=VI_r15chme(x,p)||{L:VC_r15chme[p.r][0],H:VC_r15chme[p.r][1]}; return 'an oil is '+nm+' thick at 40 °C; the reference oil that thins badly, scored 0, is '+c.L+' thick there and the one that thins little, scored 100, is '+c.H+'; give the oil’s heat index'; },
  f:(x,p)=>{ const c=VI_r15chme(x,p); return c?qd(qm(qsub(Q(c.L),x),Q(100)),Q(c.L-c.H)):null; },
  w:(x,p)=>{ const c=VI_r15chme(x,p); return c?W_r15chme(qd(qm(qsub(Q(c.L),x),Q(100)),Q(c.L-c.H)),[['the gap is measured from the good oil',qd(qm(qsub(x,Q(c.H)),Q(100)),Q(c.L-c.H))],['the gap is set against the bad oil’s thickness, not the gap between the two',qd(qm(qsub(Q(c.L),x),Q(100)),Q(c.L))],['the 100 is left off',qd(qsub(Q(c.L),x),Q(c.L-c.H))]]):[]; },
  ln:(x,p,r)=>{ const c=VI_r15chme(x,p); return '100 × ('+c.L+' − '+qs(x)+') ÷ ('+c.L+' − '+c.H+') = '+r; }});
sd('15·chme.counts','15·chme','temperatures, sums and readings',()=>pick([pick([180,240,350,550,190,250,310,370,430,166]),pick([3125,1000,80,90,75,86]),pick([200,100,50,80]),pick([50,60,55,70])]));
//@st
const SI_r15chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15chme=v=>nice(v)&&SI_r15chme(v);
const V_r15chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15chme(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* true-boiling: a volume of crude to the volume of one product, the share boiled off at its upper cut less at its lower */
const P_r15chme=[['petrol','up to 180 °C',0,23],['kerosene','from 180 to 240 °C',23,33],['diesel','from 240 to 350 °C',33,51],['heavy gas oil','from 350 to 550 °C',51,82],['residue','above 550 °C',82,100]];
T('15·chme.yield','15·chme','cubic metres','cubic metres','the true-boiling technique',
  (q,c)=>{ if((q.sub&&q.sub!=='crude oil')||qf(q.v)>50000) return null; const m=pk(P_r15chme.filter(a=>OK_r15chme(qd(qm(q.v,Q(a[3]-a[2])),Q(100))))); return m?{n:m[0],r:m[1],a:m[2],b:m[3]}:null; },
  p=>'that is a volume of crude whose true boiling curve has '+(p.a?p.a+'% boiled off at the lower cut and ':'')+p.b+'% boiled off '+(p.b===100?'in all':'at the upper cut')+', and '+p.n+' is cut '+p.r+': find the '+p.n+' it yields, in cubic metres',
  (p,x)=>qd(qm(x,Q(p.b-p.a)),Q(100)),
  (p,x)=>V_r15chme(qd(qm(x,Q(p.b-p.a)),Q(100)),[[qd(qm(x,Q(p.b)),Q(100)),'the share at the upper cut is used without taking off the lower'],[qd(qm(x,Q(p.a)),Q(100)),'the share at the lower cut is used'],[qd(qm(x,Q(100-p.b)),Q(100)),'the share still unboiled at the upper cut is used'],[qd(qm(x,Q(p.b-p.a)),Q(10)),'the percent is divided by ten, not a hundred']]));
/* deasphalting: a volume of residue to the propane it is passed against, six to eight times as much */
T('15·chme.propane','15·chme','cubic metres','cubic metres','the deasphalting technique',
  (q,c)=>{ if((q.sub&&q.sub!=='vacuum residue')||qf(q.v)>5000) return null; const k=pk([6,7,8].filter(k=>OK_r15chme(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is a volume of vacuum residue fed near the top of a deasphalting tower, and liquid propane is fed near the bottom at '+p.k+' times the residue’s volume: find the propane, in cubic metres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r15chme(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the residue is divided by the ratio'],[qm(x,Q(p.k+1)),'the residue is counted in with the propane'],[qm(x,Q(p.k-1)),'the residue is taken out of the ratio'],[qm(x,Q(p.k===6?8:6)),'the other end of the range of six to eight is used']]));
//@src
S('15·chme.s_crude','15·chme','cubic metres','a parcel of crude',()=>{ const n=pk([1000,2000,5000,10000,20000,500]), w=pk(WHO); return {v:Q(n),sub:'crude oil',story:w+' plans a parcel of crude for the refinery at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('15·chme.s_resid','15·chme','cubic metres','a tank of residue',()=>{ const n=pk([100,200,300,500,150]), w=pk(WHO); return {v:Q(n),sub:'vacuum residue',story:w+' reads the level of a tank of vacuum residue at '+AT()+': '+n+' cubic metres.'}; });
