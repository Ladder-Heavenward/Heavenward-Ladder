/* 17·space What Wears a Spacecraft Down? (spacecraft, rung 17). Techniques: bumper, stopping-size, holes, settling, clean-gust.
   Numbers only from the page: the fitted stopping size d = K t^(2/3) S^(1/3) v^(−2/3); crossing count F₁d^(−s), s = 2.5, so the
   holes fall as the thickness to the power 5/3; a rover's first day 900 watt hours, each day keeping 0.998 of the last, halving in
   about 346 days; a season of N days gives E₀(1 − r^N)/(1 − r), a clean gust on day m of N adds E₀(1 − r^m)(1 − r^(N−m))/(1 − r).
   Exact only at whole halvings: a season of 346 days gives E₀ × 0.5/0.002 = 250 E₀, of 692 days 375 E₀, and a gust at mid-season
   of 692 days 125 E₀. Other first-day outputs are cases.
   No link: the chance of no hole, e to the minus N, is never rational; the holes count itself needs F₁ = 0.00001 and gives
   hundredths that the number links cannot carry. */
//@nl
const W3_r17space=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stopping-size: a wall k times as thick stops grains k^(2/3) times as wide (k a cube); the gap's power is 1/3, the speed's −2/3 */
nl('17·space.stop',{cite:'the stopping-size technique',mk:()=>pick([{w:'wall',e:2},{w:'wall',e:2},{w:'gap',e:1}]),
  say:(p,x,nm)=>'a shield’s stopping size goes as its wall’s thickness to the power two thirds and its gap to the power one third; the '+p.w+' is made '+nm+' times '+(p.w==='wall'?'as thick':'as wide')+', all else the same: give how many times as wide a grain it now stops',
  f:(x,p)=>{ const k=wh(x); if(!k||k<2) return null; const c=Math.round(Math.cbrt(k)); return c*c*c===k&&c<=9?Q(Math.pow(c,p.e)):null; },
  w:(x,p)=>{ const k=wh(x), c=Math.round(Math.cbrt(k)); return W3_r17space(Q(Math.pow(c,p.e)),[['the stopping size is taken to grow as the '+p.w+' itself',k],['the power is turned over, three halves for two thirds',p.e===2?null:null],[(p.e===2?'the gap’s power of one third is used for the wall':'the wall’s power of two thirds is used for the gap'),Math.pow(c,3-p.e)],['the ideal square law is used',k*k],['the power is taken as a share of the factor, not a root',Q(k*p.e,3)]]); },
  ln:(x,p,r)=>qs(x)+' to the power '+(p.e===2?'2/3':'1/3')+' = '+r});
/* holes: the expected holes fall as the stopping size to the power 2.5, and so as the thickness to the power 5/3 */
nl('17·space.fewer',{cite:'the holes technique',mk:()=>pick([{w:'its wall is made 8 times as thick, which raises its stopping size by 8 to the power two thirds, 4,',k:8},{w:'its stopping size is raised 4 times',k:4},{w:'its stopping size is raised 4 times',k:4}]),
  say:(p,x,nm)=>'a fleet of stations with one kind of shield expects '+nm+' holes over all its missions; '+p.w+' and the count of grains at least that big falls as the size to the power 2.5: give the holes now expected',
  f:x=>{ if(!qpos(x)) return null; const r=qd(x,Q(32)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17space(qd(x,Q(32)),[['the holes are taken to fall as the '+(p.k===8?'thickness':'stopping size')+' itself',qd(x,Q(p.k))],['the count’s power is taken as 2, not 2.5',qd(x,Q(16))],['the count’s power 2.5 is taken as a factor, not a power',qd(x,Q(10))],['the holes are taken to rise with the size, not fall',qm(x,Q(32))]]),
  ln:(x,p,r)=>'stopping size × 4, holes ÷ 4 to the power 2.5 = ÷ 32: '+qs(x)+' ÷ 32 = '+r});
/* bumper: the cloud spreads over a spot whose area grows as the square of the gap */
nl('17·space.spot',{cite:'the bumper technique',mk:()=>({}),
  say:(p,x,nm)=>'a bumper’s gap to the wall is made '+nm+' times as wide; the cloud from a broken grain spreads over a spot whose area grows as the square of the gap: give how many times as large the spot is',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=20?Q(k*k):null; },
  w:x=>{ const k=wh(x); return W3_r17space(Q(k*k),[['the spot is taken to grow as the gap',k],['the gap is doubled, not squared',2*k],['the tested power of one third is used for the area',null],['the area is cubed',k*k*k]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
sd('17·space.factors','17·space','thickness and gap factors',()=>pick([8,27,8,27,64,2,3,4,5]));
//@st
const OK_r17space=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)||v.p/v.q>99999) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  let n=BigInt(v.p); const d=BigInt(v.q); for(let i=0;i<=4;i++){ if(n%d===BigInt(0)){ let t=n/d; while(t>BigInt(0)&&t%T===BigInt(0)) t/=T; return t<BigInt(10000); } n*=T; } return false; };
const V_r17space=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r17space=(r,u,c)=>OK_r17space(r,u)&&V_r17space(r,u,c).length===3;
/* settling: watt hours on one day to watt hours k halving times (346 days each) later */
T('17·space.settle','17·space','watt hours','watt hours','the settling technique',
  q=>{ const k=pk([1,2].filter(k=>C_r17space(qd(q.v,Q(Math.pow(2,k))),'watt hours',[[qm(q.v,Q(Math.pow(2,k))),''],[qd(q.v,Q(Math.pow(2,k+1))),''],[qa(q.v,qn(qm(q.v,Q(173*k,250)))),''],[qd(q.v,Q(k+1)),'']]))); return k&&qf(q.v)<=5000?{k}:null; },
  p=>'that is a rover’s daily output from its solar panels on Mars; dust takes the same share each day, each day keeping 0.998 of the last, so the output halves every 346 days: find the daily output '+(346*p.k)+' days later, in watt hours',
  (p,x)=>qd(x,Q(Math.pow(2,p.k))),
  (p,x)=>V_r17space(qd(x,Q(Math.pow(2,p.k))),'watt hours',[[qa(x,qn(qm(x,Q(173*p.k,250)))),'the 0.2% is taken off in equal steps, not equal factors'],[qd(x,Q(Math.pow(2,p.k+1))),'one halving too many is counted'],[qd(x,Q(p.k+1)),'the halvings are added, not multiplied'],[qm(x,Q(Math.pow(2,p.k))),'the output is taken to double']]));
/* settling: watt hours on the first day to the season's total, a geometric sum E₀(1 − r^N)/(1 − r) */
T('17·space.season','17·space','watt hours','kilowatt hours','the settling technique',
  (q,c)=>{ const k=pk([1,2].filter(k=>{ const f=k===1?Q(1,4):Q(3,8); return qf(q.v)<=5000&&C_r17space(qm(q.v,f),'kilowatt hours',[[qm(q.v,Q(346*k,1000)),''],[qm(q.v,k===1?Q(519,2000):Q(865,2000)),''],[qm(q.v,Q(1,2)),''],[qm(q.v,Q(173*k,1000)),'']]); })); return k?{k}:null; },
  p=>'that is the output of a rover’s clean panels on its first day; each day keeps 0.998 of the last, so 1 − r is 0.002 and the output halves in 346 days, and a season of '+(346*p.k)+' days is a geometric sum, E₀(1 − r^N)/(1 − r): find the season’s energy, in kilowatt hours',
  (p,x)=>qm(x,p.k===1?Q(1,4):Q(3,8)),
  (p,x)=>V_r17space(qm(x,p.k===1?Q(1,4):Q(3,8)),'kilowatt hours',[[qm(x,Q(346*p.k,1000)),'the dust is forgotten and every day taken as clean'],[qm(x,p.k===1?Q(519,2000):Q(865,2000)),'the output is taken to fall in a straight line, the first and last days averaged'],[qm(x,Q(1,2)),'the season is taken as endless, the r^N left out'],[qm(x,Q(173*p.k,1000)),'the output is taken to fall to nothing in a straight line over the season']]));
/* clean-gust: watt hours on the first day to the gain from one gust at mid-season of 692 days, E₀(1 − r^m)(1 − r^(N−m))/(1 − r) */
T('17·space.gust','17·space','watt hours','kilowatt hours','the clean-gust technique',
  (q,c)=>qf(q.v)<=5000&&C_r17space(qm(q.v,Q(1,8)),'kilowatt hours',[[qm(q.v,Q(1,4)),''],[qm(q.v,Q(3,8)),''],[qm(q.v,Q(1,2)),''],[qm(q.v,Q(346,1000)),'']])?{}:null,
  ()=>'that is the output of a rover’s clean panels on its first day; each day keeps 0.998 of the last, halving every 346 days, and in a season of 692 days a gust on day 346 wipes the panels clean, adding E₀(1 − r^m)(1 − r^(N−m))/(1 − r): find the energy the gust adds, in kilowatt hours',
  (p,x)=>qm(x,Q(1,8)),
  (p,x)=>V_r17space(qm(x,Q(1,8)),'kilowatt hours',[[qm(x,Q(1,4)),'only one of the two factors one less a half is taken'],[qm(x,Q(3,8)),'the whole season with dust is given, not the gain'],[qm(x,Q(1,2)),'both brackets are left out'],[qm(x,Q(346,1000)),'the gust is taken to give back a clean half season, the dust after it forgotten']]));
//@src
S('17·space.s_panel','17·space','watt hours','a rover’s first day on Mars',()=>{ const n=pk([300,400,600,800,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads a rover’s first day of power on Mars, at '+AT()+': '+n.toLocaleString('en-US')+' watt hours from its clean panels.'}; });
