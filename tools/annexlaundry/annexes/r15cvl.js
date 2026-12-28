/* 15·cvl How Hard Does Water Push on a Dam? (civil engineering, rung 15). Techniques: pressure-with-depth, push-is-an-area,
   centre-of-push, sliding, tipping, running-backwards. The tipping link takes a margin of two, the page's, and a
   wall with no water under it, a made-up case; bases are made-up cases. Numbers only from the page: fresh water 1,000 kg a cubic metre and g ≈ 9.8 m/s², so ρg = 9.8 kN a
   cubic metre; F = ½ρgWH² (490,000 N a metre for water 10 m deep); the push acts H/3 above the bed, its turning effect ρgWH³/6 (6.6 × 10⁹ N·m a metre at Shasta);
   with n strips the upper sum is ρgWH²(n + 1)/(2n). Depths, widths and strip counts are made-up cases.
   The push itself (15·cvl.wall, 15·cvl.push) and the push's height above the bed (15·cvl.dam) are already linked in the live web,
   so they are not linked again here.
   No link: sliding weighs three forces (push, weight, uplift) at once, more than one amount in hand can carry;
   running backwards from a push to the depth takes a square root that is exact only for rare pushes. */
//@nl
const W_r15cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* push-is-an-area: the upper sum with n strips, over the true push, (n + 1)/n */
nl('15·cvl.upper',{cite:'the push-is-an-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a wall’s depth is cut into '+nm+' equal strips, and each strip’s push is taken at the pressure of its bottom edge; give the upper sum as a share of the true push, ½ρgWH²',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n+1,n):null; },
  w:x=>{ const n=wh(x); return W_r15cvl(Q(n+1,n),[['the lower sum is given, each strip at its top edge',Q(n-1,n)],['the sum is taken as exact',1],['the share is taken of ρgWH², not of the push',Q(n+1,2*n)],['the gap between the sums is given',Q(2,n)]]); },
  ln:(x,p,r)=>'ρgWH²('+qs(x)+' + 1)/(2 · '+qs(x)+') ÷ ½ρgWH² = '+r});
sd('15·cvl.strips','15·cvl','strips down a wall',()=>pick([2,3,4,5,6,8,10,12]));
//@st
const SIB_r15cvl={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r15cvl=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r15cvl[b]) continue; const [lo,hi]=SIB_r15cvl[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r15cvl=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15cvl(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r15cvl=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r15cvl(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); }; /* whole answers first, so the walk can go on from them */
/* pressure-with-depth: depth to the pressure there, ρg y with ρg = 9.8 kN a cubic metre */
const F_r15cvl_p=(p,x)=>qm(x,Q(49,5)),
  W_r15cvl_p=(p,x)=>V_r15cvl(F_r15cvl_p(p,x),'kilopascals',[[qm(x,Q(49,10)),'the average over the wall, half the pressure at the bed, is given'],[qm(x,Q(9800)),'the pascals are not changed to kilopascals'],[qd(x,Q(49,5)),'the depth is divided by ρg'],[qm(x,Q(1000)),'g is left out, the density alone taken as the pressure']]);
T('15·cvl.bed','15·cvl','metres','kilopascals','the pressure-with-depth law',
  q=>qf(q.v)<=200&&C_r15cvl([{}],F_r15cvl_p,W_r15cvl_p,'kilopascals',q),
  p=>'that is the depth of still fresh water at a dam’s bed, its density 1,000 kg a cubic metre and g about 9.8 m/s², so each metre down adds 9.8 kPa above the air’s pressure: find the pressure at the bed, in kilopascals',
  F_r15cvl_p,W_r15cvl_p);
SING['kilonewton metres of turning']='kilonewton metre of turning';
/* centre-of-push: depth to the push's turning effect about the bed for each metre of wall, ρgH³/6 */
const F_r15cvl_turn=(p,x)=>qm(Q(49*p.W,30),qm(x,qm(x,x))),
  W_r15cvl_turn=(p,x)=>V_r15cvl(F_r15cvl_turn(p,x),'kilonewton metres of turning',[[qm(Q(49*p.W,20),qm(x,qm(x,x))),'the push is taken to act at half the depth'],[qm(Q(49*p.W,10),qm(x,qm(x,x))),'the push is given the whole depth as its arm'],[qm(Q(49*p.W,15),qm(x,qm(x,x))),'the arm is taken as two thirds of the depth, measured from the top'],[qm(Q(49*p.W,30),qm(x,x)),'the depth is squared, not cubed'],[qm(Q(49,30),qm(x,qm(x,x))),'the wall’s width is left out']]);
T('15·cvl.turn','15·cvl','metres of water','kilonewton metres of turning','the centre-of-push technique',
  (q,c)=>qf(q.v)<=20&&C_r15cvl([30,60,15,10,6,3].map(W=>({W})).filter(p=>F_r15cvl_turn(p,q.v).q===1),F_r15cvl_turn,W_r15cvl_turn,'kilonewton metres of turning',q),
  p=>'that is the depth of still fresh water against a straight dam wall '+p.W+' m wide; the push ½ρgWH², with ρg = 9.8 kN a cubic metre, acts a third of the way up: find its turning effect about the bed, in kilonewton metres',
  F_r15cvl_turn,W_r15cvl_turn);
/* tipping: the water's turning effect about the toe to the least weight that turns the dam back twice as hard, its weight acting
   two thirds of the base from the toe: weight = 2 × turning ÷ (2b/3) */
const F_r15cvl_tip=(p,x)=>qd(qm(x,Q(3)),Q(p.b)),
  W_r15cvl_tip=(p,x)=>V_r15cvl(F_r15cvl_tip(p,x),'kilonewtons',[[qd(qm(x,Q(3)),Q(2*p.b)),'the margin of two is left out'],[qd(qm(x,Q(6)),Q(p.b)),'the weight is placed a third of the base from the toe, not two thirds'],[qd(qm(x,Q(2)),Q(p.b)),'the whole base is taken as the weight’s arm'],[qm(x,Q(4*p.b,3)),'the turning effect is multiplied by the arm, not divided']]);
T('15·cvl.tip','15·cvl','kilonewton metres of turning','kilonewtons','the tipping technique',
  q=>C_r15cvl([24,30,15,12,9].map(b=>({b})),F_r15cvl_tip,W_r15cvl_tip,'kilonewtons',q),
  p=>'that is the turning effect of the water’s push about the toe, the downstream foot, of a dam wall with no water seeping under it; the wall’s weight acts two thirds of its base of '+p.b+' m from the toe, and its turning effect must be at least twice the water’s: find the least weight the wall needs, in kilonewtons',
  F_r15cvl_tip,W_r15cvl_tip);
//@src
S('15·cvl.s_toe','15·cvl','kilonewton metres of turning','the water’s turning effect on a wall',()=>{ const n=pk([245,490,735,980,1470]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that the water behind a small dam wall turns it about its toe with '+n.toLocaleString('en-US')+' kilonewton metres.'}; });
S('15·cvl.s_depth','15·cvl','metres of water','water against a wall',()=>{ const n=pk([3,4,5,6,10,12]), w=pk(WHO); return {v:Q(n),story:w+' sounds the water behind a small dam at '+AT()+': it is '+n+' metres deep at the wall.'}; });
