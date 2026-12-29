/* 21·inde3 How Much Can a Conveyor Carry? (industrial engineering, rung 21). Techniques: belt-capacity, belt-power, screw-conveyor,
   bucket-discharge, throw. Numbers only from the page: cross-section 0.1 m² on a 1 m belt at 2.5 m/s, stone 1.6, cement 1.2, wheat
   0.75 tonnes a cubic metre; load per metre = mass rate over speed (400 over 2.5); parcels at 1.5 m/s every 0.75 m pass two a second;
   a belt rising 20 m in 200 m (sine 0.1), lift q L g sin θ, roll share 0.02 of what presses; power = pull × speed; drive keeps 0.9;
   buckets of 2.5 L filled to 0.75, every 0.3 m. Other sizes are cases.
   No link: the screw's swept ring π(D² − d²)/4 and its lean tan α = p/(2πr) carry π; the bucket throw ratio v²/(gr), where the grain
   leaves (cos θ = ratio) and the trough's throw number Aω² sin β / g, with ω = 2π f, carry π or g = 9.8 into answers that are not exact. */
//@nl
const W_r21inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const K_r21inde3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* belt-capacity: load per metre is the mass rate over the speed */
nl('21·inde3.load',{cite:'the belt-capacity technique',mk:()=>({v:pick([[Q(5,2),'2.5'],[Q(2),'2'],[Q(3,2),'1.5'],[Q(4),'4']])}),
  say:(p,x,nm)=>'a belt carries '+nm+' kilograms of stone a second and runs at '+p.v[1]+' m/s; give the load on each metre of belt, in kilograms',
  f:(x,p)=>qpos(x)?K_r21inde3(qd(x,p.v[0])):null,
  w:(x,p)=>W_r21inde3(qd(x,p.v[0]),[['the mass rate is multiplied by the speed',qm(x,p.v[0])],['the mass rate is taken as the load per metre',x],['the speed is divided by the mass rate',qd(p.v[0],x)]]),
  ln:(x,p,r)=>'load per metre = '+qs(x)+' ÷ '+p.v[1]+' = '+r});
/* belt-capacity: units at a steady spacing pass at the speed over the spacing */
nl('21·inde3.pass',{cite:'the belt-capacity technique',mk:()=>({s:pick([[Q(3,4),'0.75'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5']])}),
  say:(p,x,nm)=>'parcels ride a belt moving at '+nm+' m/s, one every '+p.s[1]+' m; give how many pass a point each second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(11))?K_r21inde3(qd(x,p.s[0])):null,
  w:(x,p)=>W_r21inde3(qd(x,p.s[0]),[['the speed is multiplied by the spacing',qm(x,p.s[0])],['the spacing is divided by the speed',qd(p.s[0],x)],['the speed alone is taken as the count',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s[1]+' = '+r});
/* bucket-discharge: buckets a second times bucket volume times fill */
nl('21·inde3.buckets',{cite:'the bucket-discharge technique',mk:()=>({b:pick([[Q(5,2),'2.5'],[Q(2),'2'],[Q(4),'4']]),f:pick([[Q(3,4),'0.75'],[Q(1,2),'0.5'],[Q(4,5),'0.8']])}),
  say:(p,x,nm)=>'an elevator empties '+nm+' buckets a second, each holding '+p.b[1]+' litres and filled to '+p.f[1]+' of that; give the litres of grain it lifts each second',
  f:(x,p)=>qpos(x)?K_r21inde3(qm(x,qm(p.b[0],p.f[0]))):null,
  w:(x,p)=>W_r21inde3(qm(x,qm(p.b[0],p.f[0])),[['the buckets are taken as full',qm(x,p.b[0])],['the fill is taken as the share left empty',qm(x,qm(p.b[0],qsub(Q(1),p.f[0])))],['the bucket’s volume is left out',qm(x,p.f[0])]]),
  ln:(x,p,r)=>qs(x)+' × '+p.b[1]+' × '+p.f[1]+' = '+r});
/* belt-power: a drive that keeps 0.9 of the motor's power */
nl('21·inde3.motor',{cite:'the belt-power technique',mk:()=>({e:pick([[Q(9,10),'0.9'],[Q(4,5),'0.8'],[Q(3,4),'0.75']])}),
  say:(p,x,nm)=>'a belt needs '+nm+' kilowatts at the head pulley, pull times speed, and its gearbox and coupling keep '+p.e[1]+' of the motor’s power; give the kilowatts the motor must give',
  f:(x,p)=>qpos(x)?K_r21inde3(qd(x,p.e[0])):null,
  w:(x,p)=>W_r21inde3(qd(x,p.e[0]),[['the efficiency multiplies instead of divides',qm(x,p.e[0])],['the losses are left out',x],['the lost share is added as kilowatts',qa(x,qsub(Q(1),p.e[0]))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.e[1]+' = '+r});
/* belt-capacity: the volume a belt carries each second, the load's cross-section times the speed */
nl('21·inde3.vol',{cite:'the belt-capacity technique',mk:()=>pick([{a:Q(1,10),s:'0.1',w:'1',wq:Q(1)},{a:Q(1,20),s:'0.05',w:'0.8',wq:Q(4,5)},{a:Q(1,5),s:'0.2',w:'1.4',wq:Q(7,5)}]),
  say:(p,x,nm)=>'a troughed belt '+p.w+' m wide runs at '+nm+' m/s, and the stone heaped on it has a cross-section of '+p.s+' m², read from the maker’s table; give the cubic metres it carries each second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(9))?K_r21inde3(qm(x,p.a)):null,
  w:(x,p)=>W_r21inde3(qm(x,p.a),[['the speed is divided by the cross-section',qd(x,p.a)],['the belt’s width is used for the load’s cross-section',qm(x,p.wq)],['the cross-section is taken as the volume a second',p.a]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+' = '+r});
sd('21·inde3.rates','21·inde3','belt speeds, mass rates and powers',()=>pick([Q(3,2),Q(5,2),2,3,100,200,400,90,36,72]));
//@st
const D4_r21inde3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D4_r21inde3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r21inde3=Q(49,5);
/* belt-capacity: a volume of bulk material to its kilograms, by the bulk density; the material rides as q.sub */
T('21·inde3.dens','21·inde3','cubic metres','kilograms','the belt-capacity technique',
  (q,c)=>{ const L=[['crushed stone',Q(1600),'1,600'],['cement',Q(1200),'1,200'],['wheat',Q(750),'750']]; const m=q.sub?L.find(a=>a[0]===q.sub):pk(L.filter(a=>D4_r21inde3(qm(q.v,a[1])))); if(!m||!D4_r21inde3(qm(q.v,m[1]))) return null; return {sub:m[0],k:m[1],s:m[2],dealt:!q.sub}; },
  p=>(p.dealt?'the cubic metres are of '+p.sub+' heaped loose; ':'')+'its bulk density, heaped, is '+p.s+' kilograms a cubic metre: find the kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21inde3(qm(x,p.k),[[qd(x,p.k),'the volume is divided by the density'],[qm(x,Q(1000)),'a cubic metre is taken as a tonne, as for water'],[qm(x,qd(p.k,Q(1000))),'the density is read as tonnes and not turned into kilograms']]));
/* belt-power: the stone's mass on a rising belt to the pull that lifts it, m g sin θ */
T('21·inde3.lift','21·inde3','kilograms','newtons','the belt-power technique',
  q=>{ const c=pk([[Q(1,10),'rises 20 m in 200 m'],[Q(1,20),'rises 10 m in 200 m'],[Q(3,20),'rises 30 m in 200 m']].filter(([s])=>qf(q.v)<=50000&&D4_r21inde3(qm(q.v,qm(G_r21inde3,s))))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the mass of stone lying on a belt that '+p.t+', so the sine of its angle is the rise over the length; the belt must pull against the weight’s part along it, with g = 9.8 m/s²: find that pull in newtons',
  (p,x)=>qm(x,qm(G_r21inde3,p.s)),
  (p,x)=>V_r21inde3(qm(x,qm(G_r21inde3,p.s)),[[qm(x,G_r21inde3),'the whole weight is taken, not its part along the belt'],[qm(x,p.s),'g is left out, so kilograms are taken for newtons'],[qm(x,qm(Q(10),p.s)),'g is taken as 10']]));
/* belt-power: the mass pressing on the idlers to the rubbing pull, roll share × m g */
T('21·inde3.roll','21·inde3','kilograms','newtons','the belt-power technique',
  q=>{ const c=pk([[Q(1,50),'0.02'],[Q(3,100),'0.03'],[Q(1,40),'0.025']].filter(([f])=>qf(q.v)<=500000&&D4_r21inde3(qm(q.v,qm(G_r21inde3,f))))); return c?{f:c[0],s:c[1]}:null; },
  p=>'that is the mass pressing on the idlers of a conveyor, stone and the belt’s two runs and the turning parts together; bearings, flexing and heaving are lumped into a roll share of '+p.s+' of that weight, with g = 9.8 m/s²: find the rubbing pull in newtons',
  (p,x)=>qm(x,qm(G_r21inde3,p.f)),
  (p,x)=>V_r21inde3(qm(x,qm(G_r21inde3,p.f)),[[qm(x,G_r21inde3),'the whole weight is taken as the pull'],[qm(x,p.f),'g is left out'],[qm(x,qm(G_r21inde3,qm(Q(2),p.f))),'the rubbing is counted once for each run']]));
/* belt-power: the drive's pull to its power, pull times speed */
T('21·inde3.power','21·inde3','newtons','watts','the belt-power technique',
  q=>{ const c=pk([[Q(5,2),'2.5'],[Q(2),'2'],[Q(3,2),'1.5'],[Q(1),'1']].filter(([v])=>qf(q.v)<=200000&&D4_r21inde3(qm(q.v,v)))); return c?{v:c[0],s:c[1]}:null; },
  p=>'that is the pull a conveyor’s drive must give, and the belt runs at '+p.s+' m/s; the power is the pull times the speed: find it in watts',
  (p,x)=>qm(x,p.v),
  (p,x)=>V_r21inde3(qm(x,p.v),[[qd(x,p.v),'the pull is divided by the speed'],[x,'the pull is taken as the power'],[qm(x,qm(p.v,Q(10,9))),'a drive efficiency of 0.9 is put in before it is asked for']]));
//@src
S('21·inde3.s_heap','21·inde3','cubic metres','a heap on a stockpile',()=>{ const n=pk([2,4,5,10,20]), m=pk(['crushed stone','cement','wheat']), w=pk(WHO); return {v:Q(n),sub:m,story:w+' measures a heap of loose '+m+' at '+AT()+': '+n+' cubic metres.'}; });
S('21·inde3.s_stone','21·inde3','kilograms','stone lying on a belt',()=>{ const n=pk([5000,10000,20000,32000]), w=pk(WHO); return {v:Q(n),story:w+' works out the stone lying on a long rising belt at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
