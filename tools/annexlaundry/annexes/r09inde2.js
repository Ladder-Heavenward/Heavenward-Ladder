/* 9·inde2 How Do You Move Powder Through Pipes and Out of Bins? (industrial engineering). Techniques: expanding-air, push-or-pull,
   flow-pattern, outlet, outlet-flow, weigh-belt. Numbers only from the page: pickup 1.8 bar, silo 1.0 bar, 18 m/s; bore 100 to 125 mm;
   a pull line to about half the open air's pressure; cone walls about 20° to 30° from the vertical, a wedge about 10° less steep;
   outlet = shape factor (about 2 round, 1 slot) × arch strength over (bulk density × 10), 1200 Pa and 600 kg/m³; outlet width less
   one and a half grain sizes; weigh span 1.5 m reading 75 kg, belt 0.5 m/s, 25 kg/s = 90 t/h. Other pressures, bores, densities,
   spans and speeds are made-up cases.
   No link for the five-halves power of the outlet-flow rate (not a rational step); the outlet-flow link takes the grain allowance. */
//@nl
const W_r09inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* push-or-pull: a pull line from the open air's 1 bar down to p bar at its far end speeds its air by the ratio 1/p */
nl('9·inde2.pull',{cite:'the push-or-pull technique',mk:()=>({}),
  say:(p,x,nm)=>'a pull line draws powder in at the open air’s full pressure of 1 bar, and its pump end is held at '+nm+' bar; give the ratio of full pressures that sets how much its air speeds up',
  f:x=>qpos(x)&&qlt(x,Q(1))&&!qlt(x,Q(1,2))&&x.q<=12?qi(x):null,
  w:x=>W_r09inde2(qi(x),[['the drop in bar is taken for the ratio',qsub(Q(1),x)],['the ratio is put upside down',x],['the drop is added to 1, as for a line blown above the open air',qsub(Q(2),x)],['the drop is divided by the far pressure',qd(qsub(Q(1),x),x)]]),
  ln:(x,p,r)=>'ratio = 1 ÷ '+qs(x)+' = '+r});
/* flow-pattern: a wedge hopper with a slot outlet may be about 10° less steep than a cone for the same powder and wall */
nl('9·inde2.wedge',{cite:'the flow-pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'for whole flow, a cone for a powder on one polished steel may have its wall at most '+nm+' degrees from the vertical; give the most a wedge-shaped hopper with a slot outlet may lean, in degrees from the vertical',
  f:x=>{ const n=wh(x); return n&&n>=15&&n<=35?Q(n+10):null; },
  w:x=>W_r09inde2(Q(x.p+10),[['the wedge is made 10° steeper, not less steep',x.p-10],['the wedge is given the cone’s angle',x.p],['the angle is read from the level, not the vertical',90-x.p]]),
  ln:(x,p,r)=>'wedge: '+qs(x)+' + 10 = '+r});
/* outlet-flow: the width the rate uses is the outlet less one and a half grain sizes */
nl('9·inde2.grain',{cite:'the outlet-flow technique',mk:()=>({g:pick([2,4,6])}),
  say:(p,x,nm)=>'a round outlet '+nm+' mm across lets out free-running grains '+p.g+' mm across; give the width, in mm, that the outlet-flow rule raises to the power five halves',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8*p.g&&n<=999?Q(n-3*p.g/2):null; },
  w:(x,p)=>W_r09inde2(Q(x.p-3*p.g/2),[['one grain size is taken off, not one and a half',x.p-p.g],['one and a half grain sizes are taken off each side',x.p-3*p.g],['the grains’ size is left out',x.p]]),
  ln:(x,p,r)=>qs(x)+' − 1.5 × '+p.g+' = '+r});
sd('9·inde2.counts','9·inde2','pressures, wall angles and outlet widths',()=>pick([pick([Q(1,2),Q(2,3),Q(3,4),Q(3,5)]),pick([20,25,30]),pick([60,80,100,150,200])]));
//@st
const V_r09inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>9999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* expanding-air: the pickup speed to the end speed, speed times full pressure kept */
T('9·inde2.expand','9·inde2','metres a second','metres a second','the expanding-air technique',
  q=>{ const x=qf(q.v); if(x<10||x>30) return null; const c=pk([[Q(9,5),'1.8',Q(1),'1'],[Q(2),'2',Q(1),'1'],[Q(3,2),'1.5',Q(1),'1'],[Q(1),'1',Q(1,2),'0.5']].filter(c=>{ const v=qm(q.v,qd(c[0],c[2])); return nice(v)&&qf(v)<=60; })); return c?{a:c[0],as:c[1],b:c[2],bs:c[3]}:null; },
  p=>'that is the air’s speed at the pickup of a pneumatic line of one bore, where the full pressure is '+p.as+' bar; the line ends at '+p.bs+' bar, and the air’s speed times its full pressure stays the same along it: find the speed at the end in metres a second',
  (p,x)=>qm(x,qd(p.a,p.b)),
  (p,x)=>{ const r=qd(p.a,p.b); return V_r09inde2(qm(x,r),[[qd(x,r),'the ratio is put upside down, as if the air slowed'],[x,'the pickup speed is taken to hold all along the pipe'],[qm(x,qm(r,r)),'the ratio is squared, as for a change of bore'],[qm(x,qa(Q(1),qa(p.a,qn(p.b)))),'the drop in bar is added to 1 and used as the ratio']]); });
/* expanding-air: stepping the bore up divides the speed by the square of the bores' ratio */
T('9·inde2.step','9·inde2','metres a second','metres a second','the expanding-air technique',
  q=>{ const x=qf(q.v); if(x<5||x>60) return null; const c=pk([[100,125],[100,150],[80,100],[100,200],[50,75]].filter(([a,b])=>nice(qm(q.v,Q(a*a,b*b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the air’s speed in a pneumatic line just before its bore is stepped up from '+p.a+' mm to '+p.b+' mm; the same air through the wider bore runs slower by the square of the bores’ ratio: find the speed just after the step in metres a second',
  (p,x)=>qm(x,Q(p.a*p.a,p.b*p.b)),
  (p,x)=>V_r09inde2(qm(x,Q(p.a*p.a,p.b*p.b)),[[qm(x,Q(p.a,p.b)),'the bores’ ratio is not squared'],[qm(x,Q(p.b*p.b,p.a*p.a)),'the square is multiplied, as if the wider pipe sped the air'],[x,'the speed is taken to stay the same through the step']]));
/* outlet: arch strength in kilopascals to the narrowest outlet in metres, H × strength ÷ (density × 10) */
T('9·inde2.outlet','9·inde2','kilopascals','metres','the outlet technique',
  q=>{ if(qf(q.v)>10) return null; const c=pk([500,600,750,800,1000,1200].flatMap(d=>[[d,2],[d,1]]).filter(([d,H])=>{ const v=qm(q.v,Q(100*H,d)); return nice(v)&&qf(v)>=0.05&&qf(v)<=3; })); return c?{d:c[0],H:c[1]}:null; },
  p=>'that is the arch strength of a damp powder where it reaches a bin’s outlet, measured in a shear tester, and a kilopascal is 1000 pascals; the powder weighs '+p.d+' kg a cubic metre, and the narrowest outlet no arch can span is the strength in pascals over the bulk density times 10, times about '+p.H+(p.H===2?' for a round outlet: find its diameter':' for a long slot: find its width')+' in metres',
  (p,x)=>qm(x,Q(100*p.H,p.d)),
  (p,x)=>V_r09inde2(qm(x,Q(100*p.H,p.d)),[[qm(x,Q(1000*p.H,p.d)),'the 10 for gravity is left out'],[qm(x,Q(100*(3-p.H),p.d)),'the shape factor of the other kind of outlet is used'],[qm(x,Q(p.H,10*p.d)),'the kilopascals are taken as pascals'],[qm(x,Q(10000*p.H,p.d)),'the 10 is put on top, multiplying the strength']]));
/* weigh-belt: the weighed span's reading (tare off) to the rate, load a metre times belt speed */
T('9·inde2.belt','9·inde2','kilograms','kilograms a second','the weigh-belt technique',
  q=>{ if(qf(q.v)>500||qf(q.v)<5) return null; const c=pk([[Q(3,2),'1.5',Q(1,2),'0.5'],[Q(2),'2',Q(1,2),'0.5'],[Q(2),'2',Q(3,2),'1.5'],[Q(3,2),'1.5',Q(3,4),'0.75'],[Q(2),'2',Q(3,4),'0.75']].filter(c=>nice(qm(q.v,qd(c[2],c[0]))))); return c?{L:c[0],Ls:c[1],u:c[2],us:c[3]}:null; },
  p=>'that is the load on the weighed span of a weigh belt, the tare already taken off; the span is '+p.Ls+' m long and the belt runs at '+p.us+' m a second, and the rate is the load a metre times the belt speed: find the rate in kilograms a second',
  (p,x)=>qm(x,qd(p.u,p.L)),
  (p,x)=>V_r09inde2(qm(x,qd(p.u,p.L)),[[qm(x,p.u),'the span’s length is left out, as if the reading were a metre’s load'],[qm(x,qm(p.u,p.L)),'the reading is multiplied by the span, not divided'],[qd(x,p.L),'the belt speed is left out'],[qd(x,p.u),'the reading is divided by the speed']]));
SING['tonnes an hour']='tonne an hour';
/* weigh-belt: a rate in kilograms a second to tonnes an hour, 3600 seconds an hour and 1000 kg a tonne */
T('9·inde2.tph','9·inde2','kilograms a second','tonnes an hour','the weigh-belt technique',
  q=>{ const v=qm(q.v,Q(18,5)); return nice(v)&&qf(v)<=5000?{}:null; },
  ()=>'that is the rate a weigh belt feeds a mill, and feeds of this size are set in tonnes an hour; an hour is 3600 seconds and a tonne 1000 kg: find the rate in tonnes an hour',
  (p,x)=>qm(x,Q(18,5)),
  (p,x)=>V_r09inde2(qm(x,Q(18,5)),[[qm(x,Q(3600)),'the seconds are turned to hours but the kilograms are not turned to tonnes'],[qm(x,Q(5,18)),'the 3600 and the 1000 are used the wrong way round'],[qm(x,Q(3,50)),'a minute’s 60 seconds is used for the hour']]));
//@src
S('9·inde2.s_pickup','9·inde2','metres a second','the air at a pellet line’s pickup',()=>{ const n=pk([12,15,16,18,20,24,25]), w=pk(WHO); return {v:Q(n),story:w+' measures the air at the pickup of a pellet line at '+AT()+': it runs at '+n+' metres a second.'}; });
S('9·inde2.s_arch','9·inde2','kilopascals','a powder’s arch strength',()=>{ const c=pk([[Q(6,5),'1.2'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3),'3'],[Q(12,5),'2.4']]), w=pk(WHO); return {v:c[0],story:w+' squeezes and shears a sample of damp powder in a tester at '+AT()+': its arch strength is '+c[1]+' kilopascals.'}; });
S('9·inde2.s_span','9·inde2','kilograms','a weigh belt’s reading',()=>{ const n=pk([45,60,75,90,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the weighed span of a feed belt at '+AT()+', tare taken off: '+n+' kilograms.'}; });
