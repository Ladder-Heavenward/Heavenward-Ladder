/* 17·rail How Do Computers Keep Trains Apart? (trains, rung 17). Techniques: place-stretch, cab-permission, whole-train, moving-gap,
   route, vote. Numbers only from the page: a typical allowance of 5 m plus 5% of the run since the last beacon (2,000 m gives
   105 m either way); the moving-block gap v²/2b + v·(brake build-up) + v·(report age) + both allowances + margin (20 m/s, 1 m/s²,
   1.5 s, 2 s, 10 + 10 m, 25 m: 315 m); the vote: one computer wrong with chance p in an hour, some two of three 3p².
   Other speeds, braking rates and chances are cases.
   No link: cab-permission (what is sent, by beacon or radio), whole-train (a proof that the last vehicle is attached) and route
   (an order of checks and locks) work on yes-and-no conditions, not on amounts. */
//@nl
const W3_r17rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* vote: one computer wrong in an hour with chance 1 in n; some two of three, the same hour, with chance 3/n², so 1 in n²/3 */
nl('17·rail.vote',{cite:'the vote technique',mk:()=>({}),
  say:(p,x,nm)=>'one safety computer goes wrong in a given hour with a chance of 1 in '+nm+'; three run side by side and vote two of three, and harm needs some two of them wrong in the same hour, a chance of 3 times the single chance squared: give the n for which that is 1 in n',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=54&&n%3===0?Q(n*n/3):null; },
  w:x=>{ const n=wh(x); return W3_r17rail(Q(n*n/3),[['the chance is squared but the three pairs are forgotten',n*n],['the three pairs are counted the wrong way, multiplying where they should divide',3*n*n],['the chances are added, not multiplied',Math.round(n/3)===n/3?n/3:null],['one of the three is taken to decide alone',n]]); },
  ln:(x,p,r)=>'3 × (1/'+qs(x)+')² = 1/('+qs(x)+'² ÷ 3) = 1/'+r});
/* moving-gap: the follower runs on at speed while the leader's report ages and its own brakes build up */
nl('17·rail.stale',{cite:'the moving-gap technique',mk:()=>pick([{a:2,b:Q(3,2)},{a:1,b:Q(3,2)},{a:2,b:1},{a:Q(1,2),b:2},{a:3,b:Q(3,2)}]),
  say:(p,x,nm)=>'a metro train runs at '+nm+' m/s in a moving block; the report it brakes on is '+qs(Q(p.a))+' s old, and its brakes take '+qs(Q(p.b))+' s to build up: give the metres it runs in those two times together',
  f:(x,p)=>qpos(x)&&qlt(x,Q(41))?qm(x,qa(Q(p.a),Q(p.b))):null,
  w:(x,p)=>W3_r17rail(qm(x,qa(Q(p.a),Q(p.b))),[['the report’s age is left out',qm(x,Q(p.b))],['the brake build-up is left out',qm(x,Q(p.a))],['the speed is divided by the times, not multiplied',qd(x,qa(Q(p.a),Q(p.b)))],['the two times are multiplied, not added',qm(x,qm(Q(p.a),Q(p.b)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(Q(p.a))+' + '+qs(Q(p.b))+') = '+r});
sd('17·rail.counts','17·rail','speeds and chances',()=>pick([10,12,15,20,24,30,9,21,36,45]));
//@st
const OK_r17rail=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)||v.p/v.q>99999) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  let n=BigInt(v.p); const d=BigInt(v.q); for(let i=0;i<=4;i++){ if(n%d===BigInt(0)){ let t=n/d; while(t>BigInt(0)&&t%T===BigInt(0)) t/=T; return t<BigInt(10000); } n*=T; } return false; };
const V_r17rail=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17rail(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r17rail=(r,u,c)=>OK_r17rail(r,u)&&V_r17rail(r,u,c).length===3;
/* place-stretch: metres run since the last beacon to the allowance either way, 5 m plus 5% of the run */
T('17·rail.allow','17·rail','metres','metres','the place-stretch technique',
  q=>{ const x=q.v, r=qa(Q(5),qm(x,Q(1,20))); return qf(x)>=20&&qf(x)<=20000&&C_r17rail(r,'metres',[[qm(x,Q(1,20)),''],[qa(Q(5),qm(x,Q(1,5))),''],[qm(r,Q(2)),''],[qa(Q(5),qm(x,Q(1,2))),'']])?{}:null; },
  ()=>'that is how far a train has run since its last beacon, counting wheel turns; its place allowance is 5 m plus 5% of the run: find how far its front may be from the counted place either way, in metres',
  (p,x)=>qa(Q(5),qm(x,Q(1,20))),
  (p,x)=>V_r17rail(qa(Q(5),qm(x,Q(1,20))),'metres',[[qm(x,Q(1,20)),'the fixed 5 m is left out'],[qa(Q(5),qm(x,Q(1,5))),'5% is read as a fifth'],[qm(qa(Q(5),qm(x,Q(1,20))),Q(2)),'the whole width of the stretch is given, not the allowance either way'],[qa(Q(5),qm(x,Q(1,2))),'5% is read as a half']]),{par:1});
/* moving-gap: metres a second of the follower to the gap behind the leader's safe rear */
T('17·rail.gap','17·rail','metres a second','metres','the moving-gap technique',
  (q,c)=>{ const v=q.v; if(!(qf(v)>=5&&qf(v)<=40)) return null;
    const C=pk([[Q(1),Q(3,2),Q(2),10,25],[Q(1,2),Q(3,2),Q(2),10,25],[Q(1),Q(1),Q(1),5,20],[Q(5,4),Q(3,2),Q(2),10,25],[Q(1),Q(2),Q(1),10,20]].filter(([b,t1,t2,a,m])=>{
      const r=qa(qa(qd(qm(v,v),qm(Q(2),b)),qm(v,qa(t1,t2))),Q(2*a+m)); return C_r17rail(r,'metres',[[qd(qm(v,v),qm(Q(2),b)),''],[qa(qd(qm(v,v),qm(Q(2),b)),Q(2*a+m)),''],[qa(qa(qd(qm(v,v),b),qm(v,qa(t1,t2))),Q(2*a+m)),''],[qa(qa(qd(qm(v,v),qm(Q(2),b)),qm(v,qa(t1,t2))),Q(a+m)),'']]); }));
    return C?{b:C[0],t1:C[1],t2:C[2],a:C[3],m:C[4]}:null; },
  p=>'that is the speed of a metro train following another in a moving block; it brakes at '+qs(p.b)+' m/s², its brakes take '+qs(p.t1)+' s to build up, the leader’s report is '+qs(p.t2)+' s old when used, each train’s place allowance is '+p.a+' m, and the margin is '+p.m+' m: find the gap it needs behind the leader’s safe rear, in metres',
  (p,x)=>qa(qa(qd(qm(x,x),qm(Q(2),p.b)),qm(x,qa(p.t1,p.t2))),Q(2*p.a+p.m)),
  (p,x)=>V_r17rail(qa(qa(qd(qm(x,x),qm(Q(2),p.b)),qm(x,qa(p.t1,p.t2))),Q(2*p.a+p.m)),'metres',[[qd(qm(x,x),qm(Q(2),p.b)),'the gap is taken as the braking distance alone'],[qa(qd(qm(x,x),qm(Q(2),p.b)),Q(2*p.a+p.m)),'the distance run while the report ages and the brakes build up is left out'],[qa(qa(qd(qm(x,x),p.b),qm(x,qa(p.t1,p.t2))),Q(2*p.a+p.m)),'the 2 in v²/2b is left out'],[qa(qa(qd(qm(x,x),qm(Q(2),p.b)),qm(x,qa(p.t1,p.t2))),Q(p.a+p.m)),'only one train’s allowance is counted']]));
//@src
S('17·rail.s_run','17·rail','metres','a run since the last beacon',()=>{ const n=pk([400,1000,1500,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads a cab screen at '+AT()+': '+n.toLocaleString('en-US')+' m run since the last beacon.'}; });
S('17·rail.s_speed','17·rail','metres a second','a metro train’s speed',()=>{ const n=pk([10,12,15,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' times a metro train between stations at '+AT()+': it runs at '+n+' m/s.'}; });
