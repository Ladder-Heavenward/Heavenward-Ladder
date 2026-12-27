/* 8·chme11 How Does Vapour Condense, and How Is Heat Handed to Air or Stored in Brick? (chemical engineering, rung 8; the page uses
   fourth roots, 8i2). Techniques: film, condenser-layout, fan-cooler, switched-store, heat-wheel. Numbers only from the page: the
   film's coefficient goes as one over the fourth root of width times gap, so heat per square metre goes as the gap to three quarters
   (a gap made 16 times as large, or a sixteenth, is a case); a stack of rows cuts the coefficient by the fourth root of the rows
   (16 rows by half; 81 rows, a third, is a case); air takes about 1 kJ/kg a degree and warms about 20 degrees (15 and 25 are cases), 1.2 kg a cubic metre;
   cooling water's 10 degrees; brick 1 kJ/kg a degree, swing about 100 degrees (50 and 200 are cases), twenty minutes a turn (10 and
   30 are cases), air over 1000 °C; wheel 2 kg/s, share three quarters, gap 20 degrees (3, 4, 5 kg/s, two thirds and four fifths are cases).
   All techniques linked. */
//@nl
const W_r08chme11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* condenser-layout: a stack of n rows does on average as one tube cut by the fourth root of n (16 rows: half; 81 rows: a third) */
nl('8·chme11.rows',{cite:'the condenser-layout technique',mk:()=>({n:pick([16,81])}),
  say:(p,x,nm)=>'one lying condenser tube alone has a film coefficient of '+nm+' kilowatts a square metre a degree; in a stack of '+p.n+' rows the liquid off each row falls on the next, and by the film rule the stack does on average as if each tube were as wide as the stack, so the coefficient is cut by the fourth root of the rows: give the stack’s average coefficient',
  f:(x,p)=>qpos(x)?qd(x,Q(p.n===16?2:3)):null,
  w:(x,p)=>{ const r=p.n===16?2:3; return W_r08chme11(qd(x,Q(r)),[['a square root is taken, not a fourth root',qd(x,Q(r*r))],['the stack is taken to multiply the coefficient',qm(x,Q(r))],['each row is taken to cut it in full',qd(x,Q(p.n))],['the half found for sixteen rows is used for every stack',qd(x,Q(2))],['the three quarters of the heat rule are used for the rows',qd(x,Q(r*r*r))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ⁴√'+p.n+' = '+qs(x)+' ÷ '+(p.n===16?2:3)+' = '+r});
/* film: heat through each square metre goes as the gap to three quarters (coefficient down by the fourth root, times the gap) */
nl('8·chme11.film',{cite:'the film technique',mk:()=>({up:pick([1,0])}),
  say:(p,x,nm)=>'a condenser tube passes '+nm+' kilowatts through each square metre; the gap between vapour and wall is '+(p.up?'made 16 times as large':'cut to a sixteenth')+', and by the film rule the coefficient goes as one over the fourth root of the gap: give the kilowatts through each square metre now',
  f:(x,p)=>qpos(x)?qm(x,p.up?Q(8):Q(1,8)):null,
  w:(x,p)=>{ const up=p.up; return W_r08chme11(qm(x,up?Q(8):Q(1,8)),[['the coefficient is taken to stay the same',qm(x,up?Q(16):Q(1,16))],['the heat is taken to change as the coefficient alone, the gap forgotten',qm(x,up?Q(1,2):Q(2))],['the coefficient is taken to rise with the gap',qm(x,up?Q(32):Q(1,32))],['the gap is left out and the coefficient’s change turned round',qm(x,up?Q(2):Q(1,2))]]); },
  ln:(x,p,r)=>'heat goes as gap ÷ ⁴√gap: '+qs(x)+' × '+(p.up?'16 ÷ 2':'(1/16) × 2')+' = '+r});
sd('8·chme11.counts','8·chme11','film coefficients and heat through a square metre',()=>pick([2,3,4,6,8,10,12,16,20,32,40,50]));
//@st
const V_r08chme11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qf(v)>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fan-cooler: kilowatts of duty to kilograms of air a second, duty ÷ (1 × rise) */
T('8·chme11.fan','8·chme11','kilowatts','kilograms a second','the fan-cooler technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const r=pk([15,20,25].filter(r=>{ const v=qd(q.v,Q(r)); return nice(v)&&qf(v)>=1; })); return r?{r,sub:'air'}:null; },
  p=>'that is the duty a fan cooler must throw into the air; the air warms by '+p.r+' degrees on its way through and each kilogram takes about 1 kilojoule for each degree: find the air’s mass, in kilograms a second',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r08chme11(qd(x,Q(p.r)),[[x,'the air’s rise is left out'],[qm(x,Q(p.r)),'the duty is multiplied by the rise'],[qd(x,Q(10)),'the cooling water’s 10 degrees is used for the air'],[qd(x,Q(2*p.r)),'the rise is counted twice, in and out']]));
/* fan-cooler: kilograms of air a second to cubic metres a second, air at 1.2 kg a cubic metre */
T('8·chme11.airvol','8·chme11','kilograms a second','cubic metres a second','the fan-cooler technique',
  q=>(!q.sub||q.sub==='air')&&q.v.p>0&&qf(q.v)<=50000&&nice(qm(q.v,Q(5,6)))?{}:null,
  ()=>'that is the air a fan cooler blows through its finned tubes, and air weighs about 1.2 kilograms a cubic metre: find the volume of air, in cubic metres a second',
  (p,x)=>qm(x,Q(5,6)),
  (p,x)=>V_r08chme11(qm(x,Q(5,6)),[[qm(x,Q(6,5)),'the mass is multiplied by the density'],[x,'the mass is taken as the volume, as for water in tonnes'],[qd(x,Q(1000)),'water’s 1000 kilograms a cubic metre is used for the air'],[qm(x,Q(5,12)),'the density is taken as 2.4']]));
/* switched-store: kilowatts the exhaust gives a chamber to the megajoules stored in one turn of m minutes */
T('8·chme11.turn','8·chme11','kilowatts','megajoules','the switched-store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const m=pk([10,20,30].filter(m=>{ const v=qm(q.v,Q(3*m,50)); return nice(v)&&qf(v)<=50000; })); return m?{m}:null; },
  p=>'that is the heat a furnace’s hot exhaust gives one brick chamber of a switched store, for a turn of '+p.m+' minutes before the flows are switched: find the heat stored in one turn, in megajoules',
  (p,x)=>qm(x,Q(3*p.m,50)),
  (p,x)=>V_r08chme11(qm(x,Q(3*p.m,50)),[[qm(x,Q(p.m,1000)),'the minutes are not turned to seconds'],[qm(x,Q(18,5)),'an hour is used for the turn'],[qm(x,Q(60*p.m)),'the kilojoules are left as kilojoules, not turned to megajoules'],[qm(x,Q(3*p.m,50000)),'the thousand is taken off twice']]));
/* switched-store: megajoules stored in a turn to kilograms of brick, heat ÷ (1 × swing) */
T('8·chme11.brick','8·chme11','megajoules','kilograms','the switched-store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const s=pk([50,100,200].filter(s=>{ const v=qm(q.v,Q(1000,s)); return nice(v)&&qf(v)<=99999; })); return s?{s}:null; },
  p=>'that is the heat a brick chamber stores in one turn of a switched store; each kilogram of brick holds about 1 kilojoule more for each degree it warms, and the bricks may swing only '+p.s+' degrees, so the air they warm stays nearly steady: find the mass of brick, in kilograms',
  (p,x)=>qm(x,Q(1000,p.s)),
  (p,x)=>V_r08chme11(qm(x,Q(1000,p.s)),[[qd(x,Q(p.s)),'the megajoules are taken as kilojoules'],[x,'the air’s 1000 °C is used in place of the swing'],[qm(x,Q(500,p.s)),'the swing is counted twice, once warming and once cooling'],[qm(x,Q(p.s,1000)),'the heat is multiplied by the swing, not divided']]));
/* heat-wheel: degrees between the streams to kilowatts saved, mass × 1 × share × full gap */
T('8·chme11.wheel','8·chme11','degrees','kilowatts','the heat-wheel technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const all=[]; [[3,4],[2,3],[4,5]].forEach(([a,b])=>[2,3,4,5].forEach(m=>{ const v=qm(q.v,Q(a*m,b)); if(nice(v)&&qf(v)>=1) all.push({a,b,m}); })); return all.length?pk(all):null; },
  p=>'that is how much warmer the stale air going out is than the fresh air coming in, the full gap across a heat wheel that turns through both; '+p.m+' kilograms of fresh air come in each second, each kilogram takes about 1 kilojoule for each degree, and the wheel manages '+(p.a===3?'three quarters':p.a===2?'two thirds':'four fifths')+' of the most it could: find the heat saved, in kilowatts',
  (p,x)=>qm(x,Q(p.a*p.m,p.b)),
  (p,x)=>V_r08chme11(qm(x,Q(p.a*p.m,p.b)),[[qm(x,Q(p.m)),'the share is left out, as if the wheel did the most it could'],[qm(x,Q((p.b-p.a)*p.m,p.b)),'the share it misses is used'],[qm(x,Q(p.b*p.m,p.a)),'the gap is divided by the share, not multiplied'],[qm(x,Q(p.a,p.b)),'the air’s mass is left out']]));
//@src
S('8·chme11.s_cool','8·chme11','kilowatts','a stream to cool with air',()=>{ const n=pk([1500,2000,3000,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads off a refinery’s sheet at '+AT()+' that a stream must be cooled, with no water to spare, at a duty of '+n.toLocaleString('en-US')+' kilowatts.'}; });
S('8·chme11.s_gap','8·chme11','degrees','stale air warmer than fresh',()=>{ const n=pk([10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the two ducts of an office block’s air at '+AT()+': the stale air going out is '+n+' degrees warmer than the fresh air coming in.'}; });
