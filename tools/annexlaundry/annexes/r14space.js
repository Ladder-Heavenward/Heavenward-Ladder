/* 14·space How Is a Spacecraft Powered? (spacecraft, rung 14). Techniques: wing, shadow-sizing, drain-depth, decay-power, steady-trickle.
   Numbers only from the page: sunlight figure 1,361 W a square metre, about 295 W a square metre at the end of the mission; light falls as
   one over the distance squared (Mars about 1.5 times as far, Jupiter 5.2, Saturn 9.5); a 95-minute orbit with 36 in shadow, through share
   about 0.85, storage share about 0.65; drain depth about a quarter (low orbit) or seven tenths (high), 0.9 of what the battery gives
   reaching the line; the drain-depth table (20, 40, 60, 80 percent for 40,000, 15,000, 6,000, 3,000 cycles); a decay unit turns about a
   twentieth of its heat, half-life 88 years; 110 W over a Mars day of about 24.66 hours (taken as 24⅔), 1,200 Wh for heaters and quiet
   running, 450 W of work. Other orbits, shares and loads are made-up cases, said as cases.
   Every technique linked. */
//@nl
const W_r14space=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OR_r14space=[[60,36,Q(4,5),Q(3,5)],[54,36,Q(9,10),Q(3,5)],[64,32,Q(4,5),Q(2,3)],[60,30,Q(3,4),Q(3,5)]];
/* shadow-sizing: a load in watts to the power the wings must give in the sun */
nl('14·space.wings',{cite:'the shadow-sizing technique',mk:()=>{ const c=pick(OR_r14space); return {l:c[0],s:c[1],t:c[2],g:c[3]}; },
  say:(p,x,nm)=>'a satellite draws '+nm+' W day and night on an orbit with '+p.l+' sunlit minutes and '+p.s+' in shadow; '+qs(p.t)+' of the wings’ power reaches the load straight and '+qs(p.g)+' of it when stored; give the watts the wings must give in the sun',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(qm(x,qa(qd(Q(p.s),p.g),qd(Q(p.l),p.t))),Q(p.l)):null,
  w:(x,p)=>{ const r=qd(qm(x,qa(qd(Q(p.s),p.g),qd(Q(p.l),p.t))),Q(p.l)); return W_r14space(r,[['the wings are sized for the load alone',x],['the losses of the two paths are left out',qd(qm(x,Q(p.s+p.l)),Q(p.l))],['the energy is shared over the whole orbit, not the sunlit part',qd(qm(x,qa(qd(Q(p.s),p.g),qd(Q(p.l),p.t))),Q(p.l+p.s))],['the stored energy is given the through share',qd(qm(x,qd(Q(p.s+p.l),p.t)),Q(p.l))]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.s+' ÷ '+qs(p.g)+' + '+p.l+' ÷ '+qs(p.t)+') ÷ '+p.l+' = '+r});
/* decay-power: watts of heat to watts of electricity, about a twentieth */
nl('14·space.couple',{cite:'the decay-power technique',mk:()=>({}),
  say:(p,x,nm)=>'a decay power unit’s pellets give '+nm+' W of heat, and its couples turn about a twentieth of it into electricity; give the electric power, in watts',
  f:x=>qpos(x)?qd(x,Q(20)):null,
  w:x=>W_r14space(qd(x,Q(20)),[['all the heat is taken as electricity',x],['the heat the fins shed is given instead',qm(x,Q(19,20))],['a tenth is taken, not a twentieth',qd(x,Q(10))],['the heat is multiplied by twenty',qm(x,Q(20))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 20 = '+r});
/* decay-power: the heat after k half-lives of 88 years */
nl('14·space.halves',{cite:'the decay-power technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a decay power unit’s pellets give '+nm+' W of heat today, and the metal’s half-life is 88 years; give the heat, in watts, after '+(88*p.k)+' years',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W_r14space(qd(x,Q(Math.pow(2,p.k))),[['the heat is halved once, whatever the years',qd(x,Q(2))],['the heat lost is given, not the heat left',qsub(x,qd(x,Q(Math.pow(2,p.k))))],['the heat is divided by twice the half-lives, not halved each one',qd(x,Q(2*p.k))],['the heat is taken not to fall',x]]),
  ln:(x,p,r)=>(88*p.k)+' years is '+p.k+' half-li'+(p.k===1?'fe':'ves')+': '+qs(x)+' ÷ 2'+(p.k>1?(p.k===2?'²':'³'):'')+' = '+r});
/* drain-depth: the passes a mission brings to the deepest drain depth the table allows, in percent */
nl('14·space.depth',{cite:'the drain-depth technique',mk:()=>({}),
  say:(p,x,nm)=>'a satellite’s battery must last '+nm+' shadow passes; its cells last about 40,000 cycles drained 20 percent, 15,000 drained 40, 6,000 drained 60 and 3,000 drained 80; give the deepest drain depth in that table, in percent, it may use',
  f:x=>{ const n=wh(x); if(!(n>0)||n<100||n>40000) return null; return Q(n<=3000?80:n<=6000?60:n<=15000?40:20); },
  w:x=>{ const n=wh(x), R=[[40000,20],[15000,40],[6000,60],[3000,80]], i=R.findIndex((z,j)=>j===3||n>R[j+1][0]), r=R[i][1]; return W_r14space(Q(r),[['the battery is drained fully each pass',100],['the row past the passes is read, too deep for them',i<3?R[i+1][1]:null],['the row before is read, shallower than needed',i>0?R[i-1][1]:null],['the cycles are read as if more passes allowed a deeper drain',100-r]]); },
  ln:(x,p,r)=>qs(x)+' passes: the deepest row lasting that many is '+r+' percent'});
sd('14·space.counts','14·space','loads in watts and passes in a mission',()=>pick([pick([400,300,200,120,240,60]),pick([2000,1600,400,110]),pick([1350,5500,27000,12000,4000,2500])]));
//@st
const SI_r14space=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r14space=v=>nice(v)&&SI_r14space(v);
const V_r14space=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r14space(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r14space=(a,b)=>qa(a,qn(b));
/* wing: square metres of wing to watts at the end of the mission */
T('14·space.wing','14·space','square metres','watts','the wing technique',
  q=>{ const e=pk([295,300,250,240,200].filter(e=>OK_r14space(qm(q.v,Q(e))))); return e?{e}:null; },
  p=>'that is the area of a spacecraft’s solar wing near the Earth, turned to face the Sun, and each square metre of it gives '+p.e+' W at the end of the mission, once the cells’ share, the share covered and the wear are taken from the sunlight figure: find the power the wing gives, in watts',
  (p,x)=>qm(x,Q(p.e)),
  (p,x)=>V_r14space(qm(x,Q(p.e)),[[qm(x,Q(1361)),'the whole sunlight figure is taken, with none of the shares'],[qm(x,Q(4083,10)),'only the cells’ share is taken from the sunlight figure'],[qd(x,Q(p.e)),'the area is divided by the watts a square metre'],[qm(x,Q(p.e*2)),'both wings are counted again on top of the area']]));
/* wing: wing area near the Earth to the area for the same power d times as far from the Sun, the light falling as 1/d² */
T('14·space.far','14·space','square metres','square metres','the wing technique',
  q=>{ const d=pk([[Q(3,2),'about one and a half times as far from the Sun, as Mars is'],[Q(2),'twice as far from the Sun'],[Q(3),'three times as far from the Sun'],[Q(5),'five times as far from the Sun']].filter(d=>OK_r14space(qm(q.v,qm(d[0],d[0]))))); return d?{d:d[0],t:d[1]}:null; },
  p=>'that is the wing area a craft needs near the Earth; it is to go '+p.t+', where light falls as one over the distance squared: find the area that gives the same power there, in square metres',
  (p,x)=>qm(x,qm(p.d,p.d)),
  (p,x)=>V_r14space(qm(x,qm(p.d,p.d)),[[qm(x,p.d),'the light is taken to fall as one over the distance'],[qd(x,qm(p.d,p.d)),'the area is made smaller, as if light grew further out'],[qm(x,qm(Q(2),p.d)),'the distance is doubled, not squared'],[x,'the area is kept, as if light did not fall off']]));
/* shadow-sizing: a load in watts to the watt hours the wings must earn in each orbit's sunlit part */
T('14·space.orbit','14·space','watts','watt hours','the shadow-sizing technique',
  q=>{ const c=pk([[60,36,Q(4,5),Q(3,5)],[54,36,Q(9,10),Q(3,5)],[64,32,Q(4,5),Q(2,3)],[60,30,Q(3,4),Q(3,5)]].filter(c=>OK_r14space(qd(qm(q.v,qa(qd(Q(c[1]),c[3]),qd(Q(c[0]),c[2]))),Q(60))))); return c?{l:c[0],s:c[1],t:c[2],g:c[3]}:null; },
  p=>'that is the load a satellite draws day and night, on an orbit with '+p.l+' sunlit minutes and '+p.s+' in shadow; '+qs(p.t)+' of the wings’ power reaches the load straight and '+qs(p.g)+' when it is stored for the shadow pass: find the energy the wings must earn in each orbit’s sunlit part, in watt hours',
  (p,x)=>qd(qm(x,qa(qd(Q(p.s),p.g),qd(Q(p.l),p.t))),Q(60)),
  (p,x)=>V_r14space(qd(qm(x,qa(qd(Q(p.s),p.g),qd(Q(p.l),p.t))),Q(60)),[[qd(qm(x,Q(p.s+p.l)),Q(60)),'the losses of storing and of the straight path are left out'],[qd(qm(x,qd(Q(p.s),p.g)),Q(60)),'only the shadow pass is counted'],[qd(qm(x,qd(Q(p.s+p.l),p.t)),Q(60)),'the stored energy is given the through share'],[qm(x,qa(qd(Q(p.s),p.g),qd(Q(p.l),p.t))),'the minutes are not turned into hours']]));
/* drain-depth: the energy of the longest shadow pass to the battery's store, over the drain depth times the share delivered */
T('14·space.store','14·space','watt hours','watt hours','the drain-depth technique',
  q=>{ const c=pk([[Q(1,4),Q(9,10),'a quarter, for the thousands of passes of a low orbit'],[Q(7,10),Q(9,10),'seven tenths, for the few passes of a high orbit'],[Q(1,4),Q(4,5),'a quarter'],[Q(1,2),Q(4,5),'a half'],[Q(3,5),Q(5,6),'three fifths'],[Q(2,5),Q(5,6),'two fifths']].filter(c=>OK_r14space(qd(q.v,qm(c[0],c[1]))))); return c?{d:c[0],e:c[1],t:c[2]}:null; },
  p=>'that is the energy a satellite’s load takes through its longest shadow pass; its battery may be drained no deeper than '+p.t+', and '+qs(p.e)+' of what the battery gives reaches the supply line: find the battery’s store, in watt hours',
  (p,x)=>qd(x,qm(p.d,p.e)),
  (p,x)=>V_r14space(qd(x,qm(p.d,p.e)),[[qd(x,p.d),'the share lost on the way to the line is left out'],[qd(x,p.e),'the drain depth is left out, as if the battery were drained fully'],[qm(x,qm(p.d,p.e)),'the energy is multiplied by the shares, not divided'],[qm(qd(x,p.d),p.e),'the delivered share is multiplied in, not divided']]));
/* steady-trickle: a steady power in watts to the day's store in watt hours */
T('14·space.day','14·space','watts','watt hours','the steady-trickle technique',
  q=>{ const c=pk([[Q(74,3),'a Mars day, taken as 24⅔ hours',Q(24)],[Q(24),'an Earth day of 24 hours',Q(12)]].filter(c=>OK_r14space(qm(q.v,c[0])))); return c?{h:c[0],t:c[1],o:c[2]}:null; },
  p=>'that is the steady power of a decay power unit, given day and night, and the craft’s day is '+p.t+': find the day’s store of energy, in watt hours',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r14space(qm(x,p.h),[[qm(x,p.o),qe(p.o,Q(24))?'an Earth day is used for a Mars day':'only the daylight half is counted, as for wings'],[qd(x,p.h),'the power is divided by the hours'],[qm(x,qm(p.h,Q(60))),'the day is counted in minutes'],[qm(x,Q(12)),'only the daylight half is counted, as for wings']]));
/* steady-trickle: the day's store to the hours of work left after the heaters and quiet running */
T('14·space.work','14·space','watt hours','hours','the steady-trickle technique',
  (q,c)=>{ const E=qf(q.v), extra=[]; [1200,1000,800,600,400,300,200].forEach(r=>[1,2,3,4,5,6,8,10].forEach(h=>{ const l=(E-r)/h; if(Number.isInteger(l)&&l>=50&&l<=2000&&l%5===0) extra.push([r,l]); })); const k=pk([[1200,450],[1200,300],[1000,400],[800,500],[600,250],[1000,600],[1200,600],[800,400]].concat(extra).filter(k=>qlt_r14space(Q(k[0]),q.v)&&OK_r14space(qd(sub_r14space(q.v,Q(k[0])),Q(k[1])))&&qf(qd(sub_r14space(q.v,Q(k[0])),Q(k[1])))<=24)); return k?{r:k[0],l:k[1]}:null; },
  p=>'that is the day’s store of energy of a craft on a steady source; the heaters and quiet running take '+p.r.toLocaleString('en-US')+' Wh of it, and driving and arm work draw '+p.l+' W: find the hours of work the rest allows',
  (p,x)=>qd(sub_r14space(x,Q(p.r)),Q(p.l)),
  (p,x)=>V_r14space(qd(sub_r14space(x,Q(p.r)),Q(p.l)),[[qd(x,Q(p.l)),'the heaters and quiet running are left out'],[qd(qa(x,Q(p.r)),Q(p.l)),'the heaters’ share is added, not taken off'],[qd(Q(p.r),Q(p.l)),'the heaters’ share, not what is left, is shared out to work']]));
const qlt_r14space=(a,b)=>a.p*b.q<b.p*a.q;
//@src
S('14·space.s_load','14·space','watts','a satellite’s load',()=>{ const n=pk([400,300,240,200,120]), w=pk(WHO); return {v:Q(n),story:w+' adds up what a small satellite draws, day and night, at '+AT()+': '+n+' watts.'}; });
S('14·space.s_wing','14·space','square metres','a folded solar wing',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' measures a satellite’s solar wing, unfolded on the bench at '+AT()+': '+n+' square metres.'}; });
S('14·space.s_shade','14·space','watt hours','a shadow pass',()=>{ const n=pk([240,480,180,300]), w=pk(WHO); return {v:Q(n),story:w+' works out, at '+AT()+', what a satellite’s load takes through its longest pass in the Earth’s shadow: '+n+' watt hours.'}; });
