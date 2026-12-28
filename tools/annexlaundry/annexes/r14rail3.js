/* 14·rail3 What Holds a Train Back? (trains, rung 14). Techniques: train-resistance, length, tunnel, pressure-wave, slipstream, tilting.
   Numbers only from the page: R = 4000 + 40v + 7v² newtons, P = Rv, P′ = A + 2Bv + 3Cv²; C = 3 for the ends and 0.02 a metre;
   the length share grows by 1/(1 − β)² (1.56 at 0.2, 2.78 at 0.4); the step at most ρcβv, 1.2 × 340 × 0.15 × 83; the bang goes with
   the slope Δp/τ; a gust pushes ½ × 1.2 × u² × shape share 1 × area 0.7. Other speeds, lengths, shares and times are made-up cases.
   No link: tilting (the quarter to a third faster is a rough range, not a rule, and the push felt waits for rung 21). */
//@nl
const W_r14rail3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* train-resistance: what one more metre a second costs, the power's slope A + 2Bv + 3Cv², in kW */
nl('14·rail3.dearer',{cite:'the train-resistance technique',mk:()=>({}),
  say:(p,x,nm)=>'a train’s pull-back is 4000 + 40v + 7v² newtons, so its power is 4000v + 40v² + 7v³ watts; at '+nm+' m/s give the slope of the power, what one more metre a second costs, in kW',
  f:x=>{ const v=wh(x); return v&&v>=5&&v<=60?Q(4000+80*v+21*v*v,1000):null; },
  w:x=>{ const v=wh(x); return W_r14rail3(Q(4000+80*v+21*v*v,1000),[['the pull-back itself is given, not the power’s slope',Q(4000+40*v+7*v*v,1000)],['the 2 on the middle term is forgotten',Q(4000+40*v+21*v*v,1000)],['the 3 on the last term is forgotten',Q(4000+80*v+7*v*v,1000)]]); },
  ln:(x,p,r)=>'4000 + 2 × 40 × '+qs(x)+' + 3 × 7 × '+qs(x)+'² = '+(4000+80*wh(x)+21*wh(x)*wh(x))+' W a m/s = '+r});
/* length: the air number is an ends share paid once and a length share paid a metre, 3 + 0.02L */
nl('14·rail3.airnum',{cite:'the length technique',mk:()=>({}),
  say:(p,x,nm)=>'a train’s air number is 3 for its nose and tail, paid once, and 0.02 for each metre of its length: give the air number of one train '+nm+' metres long',
  f:x=>qpos(x)&&qlt(Q(19),x)&&qlt(x,Q(2000))?qa(Q(3),qd(x,Q(50))):null,
  w:x=>W_r14rail3(qa(Q(3),qd(x,Q(50))),[['the ends are left out',qd(x,Q(50))],['the air number is scaled with the length from 7 at 200 metres',qd(qm(Q(7),x),Q(200))],['the ends are paid twice, as if two trains were coupled',qa(Q(6),qd(x,Q(50)))]]),
  ln:(x,p,r)=>'C = 3 + 0.02 × '+qs(x)+' = '+r});
/* tunnel: the length share grows by up to 1/(1 − β)² */
nl('14·rail3.tunnel',{cite:'the tunnel technique',mk:()=>({}),
  say:(p,x,nm)=>'a train fills a share '+nm+' of a tunnel’s cross-section, and all the air it sweeps flows back past it: give how many times its air’s length share grows, 1 over (1 − β)²',
  f:x=>qpos(x)&&qlt(x,Q(3,4))?qd(Q(1),qm(qsub(Q(1),x),qsub(Q(1),x))):null,
  w:x=>W_r14rail3(qd(Q(1),qm(qsub(Q(1),x),qsub(Q(1),x))),[['the speed past the sides is not squared',qd(Q(1),qsub(Q(1),x))],['the filled share is added on',qa(Q(1),x)],['one plus the share is squared',qm(qa(Q(1),x),qa(Q(1),x))]]),
  ln:(x,p,r)=>'1 ÷ (1 − '+qs(x)+')² = '+r});
/* pressure-wave: the bang goes with the step's slope, Δp over the time it is spread over */
nl('14·rail3.steep',{cite:'the pressure-wave technique',mk:()=>({t:pick([2,4,5,10,Q(1,2)])}),
  say:(p,x,nm)=>'a pressure step of '+nm+' kPa reaches a tunnel’s far portal spread over '+qs(Q(p.t))+' second'+(qe(Q(p.t),Q(1))?'':'s')+': give its steepness, the slope it must reach somewhere, in kPa a second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,Q(p.t)):null,
  w:(x,p)=>W_r14rail3(qd(x,Q(p.t)),[['the step is multiplied by the time',qm(x,Q(p.t))],['the size of the step is given, not its steepness',x],['the time is taken twice, there and back',qd(x,Q(2*p.t))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.t))+' = '+r});
sd('14·rail3.figures','14·rail3','speeds, lengths and filled shares',()=>pick([pick([10,20,30,40,50]),pick([150,200,250,400,500]),pick([Q(1,5),Q(2,5),Q(1,4),Q(1,2),Q(1,10)]),pick([4,5,6,8])]));
//@st
const F_r14rail3=a=>a.p/a.q;
const SI_r14rail3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14rail3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14rail3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r14rail3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* train-resistance: metres a second to the pull-back, 4000 + 40v + 7v² newtons */
T('14·rail3.resist','14·rail3','metres a second','newtons','the train-resistance technique',
  (q,c)=>{ if(F_r14rail3(q.v)>120) return null; const v=q.v, r=qa(qa(Q(4000),qm(Q(40),v)),qm(Q(7),qm(v,v))); return SI_r14rail3(r)?{a:4000}:null; },
  ()=>'that is the steady speed of a high-speed train whose maker gives its pull-back as 4000 + 40v + 7v² newtons, v in metres a second: find its pull-back, in newtons',
  (p,x)=>qa(qa(Q(4000),qm(Q(40),x)),qm(Q(7),qm(x,x))),
  (p,x)=>V_r14rail3(qa(qa(Q(4000),qm(Q(40),x)),qm(Q(7),qm(x,x))),[[qa(Q(4000),qm(Q(47),x)),'the air’s part is not squared'],[qm(Q(7),qm(x,x)),'only the air’s part is counted'],[qa(Q(4000),qm(Q(40),x)),'the air’s part is left out']]));
/* train-resistance: newtons of pull-back to the power at the speed, force times speed */
T('14·rail3.power','14·rail3','newtons','watts','the train-resistance technique',
  q=>{ if(F_r14rail3(q.v)>500000) return null; const v=pk([20,30,40,50,60].filter(v=>SI_r14rail3(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is a train’s pull-back at a steady '+p.v+' metres a second: find the power its wheels must give to hold that speed, in watts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r14rail3(qm(x,Q(p.v)),[[qd(x,Q(p.v)),'the force is divided by the speed'],[qm(x,Q(p.v*p.v)),'the speed is squared'],[qm(x,Q(p.v*18,5)),'the speed is turned into kilometres an hour first']]));
/* pressure-wave: metres a second of train to the most the step can be, ρcβv = 1.2 × 340 × β × v pascals */
T('14·rail3.wave','14·rail3','metres a second','kilopascals','the pressure-wave technique',
  q=>{ if(F_r14rail3(q.v)>120) return null; const b=pk([[Q(3,20),'0.15'],[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25']].filter(b=>SI_r14rail3(qm(q.v,qm(b[0],Q(51,125)))))); return b?{b:b[0],d:b[1]}:null; },
  p=>'that is the speed of a train whose nose fills a share '+p.d+' of a tunnel’s cross-section; it starts a pressure step that runs ahead at 340 metres a second, no larger than the air’s density, 1.2 kilograms a cubic metre, times that speed times the share times the train’s speed: find the most the step can be, in kilopascals',
  (p,x)=>qm(x,qm(p.b,Q(51,125))),
  (p,x)=>V_r14rail3(qm(x,qm(p.b,Q(51,125))),[[qm(x,Q(51,125)),'the filled share is left out'],[qm(qm(x,x),qm(p.b,Q(3,2500))),'the train’s speed is used in place of the speed of sound'],[qm(x,qm(qa(Q(1),qn(p.b)),Q(51,125))),'the open share of the tunnel is used']]));
/* slipstream: metres a second of gust to its push on a person, ½ × 1.2 × u² × shape share × area */
T('14·rail3.gust','14·rail3','metres a second','newtons','the slipstream technique',
  (q,c)=>{ if(F_r14rail3(q.v)>40) return null; const a=pk([[Q(7,10),'0.7'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5']].filter(a=>SI_r14rail3(qm(qm(q.v,q.v),qm(Q(3,5),a[0]))))); return a?{a:a[0],d:a[1]}:null; },
  p=>'that is the speed of the gust a fast train drags past a platform; it pushes with half the air’s density, 1.2 kilograms a cubic metre, times its speed squared, times a shape share of about 1 and an area of '+p.d+' square metre'+(p.d==='1'?'':'s')+': find the push in newtons',
  (p,x)=>qm(qm(x,x),qm(Q(3,5),p.a)),
  (p,x)=>V_r14rail3(qm(qm(x,x),qm(Q(3,5),p.a)),[[qm(x,qm(Q(3,5),p.a)),'the gust speed is not squared'],[qm(qm(x,x),qm(Q(6,5),p.a)),'the half is left out'],[qm(qm(x,x),Q(3,5)),'the area is left out']]));
//@src
S('14·rail3.s_speed','14·rail3','metres a second','a train’s steady speed',()=>{ const n=pk([20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' times a train running steadily past '+AT()+': '+n+' metres a second.'}; });
S('14·rail3.s_gust','14·rail3','metres a second','a gust beside the track',()=>{ const n=pk([5,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' holds a wind gauge at a platform edge at '+AT()+' as a train runs through: the gust reaches '+n+' metres a second.'}; });
