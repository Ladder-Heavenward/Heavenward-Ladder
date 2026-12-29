/* 24·eng4 How Do We Hold Something Up Without Touching It? (engineering, rung 24). Techniques: float, film, suspension, eddy.
   Numbers only from the page: rubbing share 0.1 on a dry pivot and 0.001 on a film (20 N gives 2 N and 0.02 N); a film push a ÷ g
   with a = 600 and weight 300 rests at g* = 2 mm; a magnet's growth of pull a = 40 against a gain K = 100, x′ = −c(K − a)x;
   an eddy drag with b ÷ m = 4, v = v₀e^(−4t). Other weights, gains and times are made-up cases.
   All techniques linked; the eddy link takes times of (ln 4) ÷ 4 and (ln 8) ÷ 4 seconds so the speed left is exact. */
//@nl
const W_r24eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* suspension: the margin K − a by which a fed-back gain beats the magnet's own growth of pull */
nl('24·eng4.margin',{cite:'the suspension technique',mk:()=>({K:pick([60,80,100,120,150])}),
  say:(p,x,nm)=>'a magnet’s pull on a hung part grows by '+nm+' newtons for each millimetre the gap closes, and the gap is read and fed back with a gain of '+p.K+' newtons a millimetre, so the gap’s excess obeys x′ = −c(K − a)x; give K − a, the margin by which the gain beats the magnet, which must be above 0 for the gap to hold',
  f:(x,p)=>{ const a=wh(x); return a&&a>0&&a<p.K&&2*a!==p.K?Q(p.K-a):null; },
  w:(x,p)=>{ const a=wh(x); return W_r24eng4(Q(p.K-a),[['the magnet’s growth is added to the gain',p.K+a],['the gain alone is taken, the magnet forgotten',p.K],['the magnet alone is read, as if nothing were fed back',a]]); },
  ln:(x,p,r)=>'K − a = '+p.K+' − '+qs(x)+' = '+r});
sd('24·eng4.gains','24·eng4','magnets’ growth of pull, in newtons a millimetre',()=>pick([20,30,40,50,70]));
//@st
const SI_r24eng4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24eng4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24eng4(v)&&qf(v)<=99999;
const V_r24eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24eng4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* float: newtons of load to newtons of rubbing, rub = μ × load, on a dry pivot or a film */
T('24·eng4.rub','24·eng4','newtons','newtons','the float technique',
  q=>{ const m=pk([[Q(1,10),'0.1','a dry pivot'],[Q(1,1000),'0.001','a film of air']].filter(([u])=>OK_r24eng4(qm(q.v,u)))); return m?{u:m[0],us:m[1],s:m[2]}:null; },
  p=>'that is the load on a part carried on '+p.s+', whose rubbing share is '+p.us+', and rubbing costs a force in proportion to the load: find the rubbing force in newtons',
  (p,x)=>qm(x,p.u),
  (p,x)=>V_r24eng4(qm(x,p.u),[[x,'the load itself is taken as the rubbing force'],[qm(x,p.us==='0.1'?Q(1,1000):Q(1,10)),'the other rubbing share is used'],[qd(x,Q(100)),'the film’s “a hundredth” is read as a hundredth of the load'],[qm(x,qm(p.u,Q(2))),'two rubbing faces are counted on one pivot']]));
/* film: newtons of weight to the rest gap in millimetres, a ÷ g = W */
T('24·eng4.restgap','24·eng4','newtons','millimetres','the film technique',
  (q,c)=>{ const a=pk([300,600,900,1200,1800,2400,3000,6000].filter(a=>{ const g=qd(Q(a),q.v); return OK_r24eng4(g)&&qf(g)>=0.2&&qf(g)<=20; })); return a?{a}:null; },
  p=>'that is the weight of a pallet on an air film whose push is '+p.a+' ÷ g newtons at a gap of g millimetres, falling as the gap grows; the rest gap is where the push equals the weight: find it in millimetres',
  (p,x)=>qd(Q(p.a),x),
  (p,x)=>V_r24eng4(qd(Q(p.a),x),[[qd(x,Q(p.a)),'the weight is put over the film’s number'],[qd(Q(p.a),qm(x,Q(2))),'the push is set to twice the weight'],[qd(Q(2*p.a),x),'the push is set to half the weight']]));
/* eddy: metres a second to metres a second, v = v₀e^(−4t) after (ln 2ⁿ) ÷ 4 seconds */
T('24·eng4.eddy','24·eng4','metres a second','metres a second','the eddy technique',
  q=>{ const n=pk([2,3].filter(n=>qf(q.v)<=200&&OK_r24eng4(qd(q.v,Q(Math.pow(2,n)))))); return n?{n}:null; },
  p=>'that is the speed of a moving part slowed by an eddy drag in proportion to its speed, with b ÷ m = 4 a second, so the speed falls as e^(−4t): find the speed after (ln '+Math.pow(2,p.n)+') ÷ 4 seconds, in metres a second',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r24eng4(qd(x,Q(Math.pow(2,p.n))),[[qd(x,Q(Math.pow(2,p.n-1))),'one halving is missed'],[qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n))),'the speed lost is given, not the speed left'],[qd(x,Q(Math.pow(2,p.n+1))),'one halving too many is taken']]));
//@src
S('24·eng4.s_part','24·eng4','newtons','a part to be floated',()=>{ const n=pk([300,600,900,1200,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a steel part to be floated with nothing touching at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
