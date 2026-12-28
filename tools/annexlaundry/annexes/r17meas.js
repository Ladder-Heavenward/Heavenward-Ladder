/* 17·meas How Hard and How Strong Is a Material? (measuring instruments, rung 17). Techniques: dent, scale, strength, dent-power,
   unloading, bend-test, spaced-panel, bend-over, split, stiffness-turning, ring. Numbers only from the page: depth test 100 less the extra
   depth over 0.002 mm (0.08 mm gives 60); bounce test 1000 × speed back over speed in; breaking stress about 3.45 times the ball-test
   number for steels; dent power from two dents, ln(load ratio) ÷ ln(width ratio); bend test 3PL/(2bd²) for one load in the middle
   (850 N, 160 mm span, 20 by 10 mm, 102 MPa) and PL/(bd²) for two loads a third in; spaced panel 2 × skin × distance² (220.5);
   bend-over power from two stretches that stay, by a ratio of logs; G = E/(2(1 + ν)) and K = E/(3(1 − 2ν)). Narrowing shares 1/4, 1/3,
   1/5 and 1/10, other spans and sections, speeds, ratios and distances are made-up cases, so the answers stay exact.
   No link: the dent technique's areas need π or 1.854 and its kg-to-MPa step 9.81, the split technique's 2P/(πDt) needs π, the
   unloading technique's stiffness a root of an area, and the ring technique's 0.9465 and a root; none comes out exact. The scale
   technique's scratch order is an order only, so only its depth and bounce rules are linked. */
//@nl
const W_r17meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r17meas=(n,b)=>{ if(!(n>1)) return null; let k=0, m=n; while(m%b===0){ m/=b; k++; } return m===1?k:null; };
/* scale: the depth test, 100 less one step for each 0.002 mm the cone sits deeper */
nl('17·meas.depth',{cite:'the scale technique',mk:()=>({}),
  say:(p,x,nm)=>'in a depth test the diamond cone sits '+nm+' thousandths of a millimetre deeper after the large load comes off; each two thousandths deeper is one step down from 100: give the hardness number',
  f:x=>{ const n=wh(x); return n&&n%2===0&&n>=10&&n<=180?Q(100-n/2):null; },
  w:x=>{ const n=wh(x); return W_r17meas(Q(100-n/2),[['each thousandth is taken as one step',100-n],['the steps are not taken from 100',n/2],['deeper is taken as harder, the steps added to 100',100+n/2]]); },
  ln:(x,p,r)=>'100 − '+qs(x)+' ÷ 2 = '+r});
/* scale: the bounce test, 1000 times speed back over speed in */
nl('17·meas.bounce',{cite:'the scale technique',mk:()=>({v:pick([1,2,3,Q(3,2),Q(5,2)])}),
  say:(p,x,nm)=>'in a bounce test a hard-tipped body is fired at a casting at '+nm+' metres a second and comes back at '+qs(Q(p.v))+' metres a second; give the bounce number, 1000 times the speed back over the speed in',
  f:(x,p)=>qpos(x)&&qlt(Q(p.v),x)?qd(qm(Q(p.v),Q(1000)),x):null,
  w:(x,p)=>W_r17meas(qd(qm(Q(p.v),Q(1000)),x),[['the speed lost is used, not the speed back',qd(qm(qsub(x,Q(p.v)),Q(1000)),x)],['100 is used instead of 1000',qd(qm(Q(p.v),Q(100)),x)],['the speeds are taken the wrong way up',qd(qm(x,Q(1000)),Q(p.v))],['the speeds are subtracted, not divided',qm(qsub(x,Q(p.v)),Q(1000))]]),
  ln:(x,p,r)=>'1000 × '+qs(Q(p.v))+' ÷ '+qs(x)+' = '+r});
/* strength: breaking stress in a pull about 3.45 times the ball-test number, for steels */
nl('17·meas.strength',{cite:'the strength technique',mk:()=>({}),
  say:(p,x,nm)=>'a steel shaft’s ball-test number is '+nm+'; by the fitted rule for steels give its breaking stress in a pull, in MPa',
  f:x=>{ const n=wh(x); return n&&n>=50&&n<=280&&n%10===0?Q(n*69,20):null; },
  w:x=>{ const n=wh(x); return W_r17meas(Q(n*69,20),[['the held-in factor of 3 is taken as the fitted rule',3*n],['the number is read as MPa',n],['the flow stress, a third of the number, is given',Q(n,3)]]); },
  ln:(x,p,r)=>'3.45 × '+qs(x)+' = '+r});
/* dent-power: load ratio bᵃ and width ratio bᶜ give the power a/c */
nl('17·meas.dentpow',{cite:'the dent-power technique',mk:()=>{ const b=pick([2,3]); return {b,c:pick([1,1,2])}; },
  say:(p,x,nm)=>'two dents with one ball: the larger load is '+nm+' times the smaller and its dent '+Math.pow(p.b,p.c)+' times as wide; give the dent power, the log of the load ratio over the log of the width ratio',
  f:(x,p)=>{ const n=wh(x); const a=n&&n<=729?LG_r17meas(n,p.b):null; return a&&a>p.c?Q(a,p.c):null; },
  w:(x,p)=>{ const a=LG_r17meas(wh(x),p.b); return W_r17meas(Q(a,p.c),[['the ratios are divided, not their logs',Q(wh(x),Math.pow(p.b,p.c))],['the power is turned over',Q(p.c,a)],['the logs are subtracted, not divided',a-p.c],['the power is taken as 2, as if load over width squared held',2]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln '+Math.pow(p.b,p.c)+' = '+LG_r17meas(wh(x),p.b)+' ÷ '+p.c+' = '+r});
/* bend-over: the stretch that stays grows by bᵃ when the stress grows by bᶜ; the power is a/c */
nl('17·meas.bendover',{cite:'the bend-over technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'on a bend-over curve the stress is '+(p.b===2?'doubled':'tripled')+' and the stretch that stays grows '+nm+' times; give the power of the curve, by a ratio of logs',
  f:(x,p)=>{ const n=wh(x); const a=n&&n<=729?LG_r17meas(n,p.b):null; return a&&a>=2?Q(a):null; },
  w:(x,p)=>{ const a=LG_r17meas(wh(x),p.b); return W_r17meas(Q(a),[['the stretch ratio over the stress ratio is taken',Q(wh(x),p.b)],['the logs are subtracted, not divided',a-1],['the power is turned over',Q(1,a)],['the stretch ratio is halved',Q(wh(x),2)]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln '+p.b+' = '+r});
/* spaced-panel: two skins of thickness t at distance h from the middle add 2 t h² to the bending sum per mm of width */
nl('17·meas.panel',{cite:'the spaced-panel technique',mk:()=>({t:pick([Q(1),Q(1,2),Q(2)])}),
  say:(p,x,nm)=>'two skins '+qs(p.t)+' mm thick sit on a light core with their middles '+nm+' mm from the panel’s middle; give the bending sum the skins add, in mm⁴ per mm of width',
  f:(x,p)=>qpos(x)&&qlt(x,Q(16))&&x.q<=2?qm(Q(2),qm(p.t,qm(x,x))):null,
  w:(x,p)=>W_r17meas(qm(Q(2),qm(p.t,qm(x,x))),[['the distance is not squared',qm(Q(2),qm(p.t,x))],['only one skin is counted',qm(p.t,qm(x,x))],['the spacing, twice the distance, is squared',qm(Q(8),qm(p.t,qm(x,x)))]]),
  ln:(x,p,r)=>'2 × '+qs(p.t)+' × '+qs(x)+'² = '+r});
sd('17·meas.counts','17·meas','depths, readings, ratios and distances',()=>pick([pick([40,60,80,120]),pick([200,220,240,260]),pick([4,8,16,32,9,27]),pick([5,Q(21,2),10,8,3])]));
//@st
const F_r17meas=a=>a.p/a.q;
const SI_r17meas=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas(v);
const V_r17meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* bend-test: the breaking load of a strip to its breaking stress, 3PL/(2bd²) for one load in the middle, PL/(bd²) for two a third in */
const BC_r17meas=[[160,20,10],[100,20,10],[200,25,10],[150,25,10],[120,20,6],[300,50,10]];
T('17·meas.bend','17·meas','newtons','megapascals','the bend-test technique',
  q=>{ if(!OK_r17meas(q.v)||F_r17meas(q.v)>20000) return null; const m=pk(BC_r17meas.flatMap(([L,b,d])=>[[L,b,d,1],[L,b,d,2]]).filter(([L,b,d,two])=>{ const v=qm(q.v,two===2?Q(L,b*d*d):Q(3*L,2*b*d*d)); return OK_r17meas(v)&&F_r17meas(v)>=1&&F_r17meas(v)<=1000; })); return m?{L:m[0],b:m[1],d:m[2],two:m[3]===2}:null; },
  p=>'that is the load at which a strip '+p.b+' mm wide and '+p.d+' mm deep breaks across supports '+p.L+' mm apart, '+(p.two?'pressed at two points, each a third of the span from a support, so the breaking stress is PL/(bd²)':'pressed once in the middle, so the breaking stress is 3PL/(2bd²)')+': find the breaking stress in megapascals',
  (p,x)=>qm(x,p.two?Q(p.L,p.b*p.d*p.d):Q(3*p.L,2*p.b*p.d*p.d)),
  (p,x)=>V_r17meas(qm(x,p.two?Q(p.L,p.b*p.d*p.d):Q(3*p.L,2*p.b*p.d*p.d)),[[qm(x,p.two?Q(3*p.L,2*p.b*p.d*p.d):Q(p.L,p.b*p.d*p.d)),p.two?'the rule for one load in the middle is used':'the rule for two loads a third in is used'],[qm(x,p.two?Q(p.L,p.b*p.d):Q(3*p.L,2*p.b*p.d)),'the depth is not squared'],[qm(x,p.two?Q(p.L,p.b*p.b*p.d):Q(3*p.L,2*p.b*p.b*p.d)),'the width and depth are swapped'],[qm(x,p.two?Q(p.L,2*p.b*p.d*p.d):Q(3*p.L,p.b*p.d*p.d)),p.two?'the load is shared between the two points and halved':'the 2 below is left out']]));
/* stiffness-turning: the stretch stiffness E to the sideways stiffness G = E/(2(1 + ν)) */
const NU_r17meas=[Q(1,4),Q(1,3),Q(1,5),Q(1,10),Q(3,10)];
const WG_r17meas=(p,x)=>V_r17meas(qd(x,qm(Q(2),qa(Q(1),p.n))),[[qd(x,qm(Q(2),qa(Q(1),qm(p.n,Q(-1))))),'the narrowing share is taken off, not added'],[qd(x,Q(2)),'the narrowing share is left out'],[qd(x,qa(Q(1),p.n)),'the 2 is left out'],[qd(x,qm(Q(3),qa(Q(1),qm(p.n,Q(-2))))),'the squeeze stiffness is worked instead'],[qd(x,Q(4)),'the 1 + ν is taken as 2, as if the narrowing share were 1']]);
const WK_r17meas=(p,x)=>V_r17meas(qd(x,qm(Q(3),qa(Q(1),qm(p.n,Q(-2))))),[[qd(x,Q(3)),'the narrowing share is left out, K = E/3 for every solid'],[qd(x,qm(Q(3),qa(Q(1),qm(p.n,Q(2))))),'twice the narrowing share is added, not taken off'],[qd(x,qa(Q(1),qm(p.n,Q(-2)))),'the 3 is left out'],[qd(x,qm(Q(2),qa(Q(1),p.n))),'the sideways stiffness is worked instead']]);
T('17·meas.twist','17·meas','megapascals','megapascals','the stiffness-turning technique',
  q=>{ if(!OK_r17meas(q.v)||F_r17meas(q.v)<2000) return null; const n=pk(NU_r17meas.filter(n=>OK_r17meas(qd(q.v,qm(Q(2),qa(Q(1),n))))&&WG_r17meas({n},q.v).length>=3)); return n?{n}:null; },
  p=>'that is the stretch stiffness E of a material that behaves the same every way, with a narrowing share of '+qs(p.n)+'; the sideways stiffness is E/(2(1 + ν)): find it in megapascals',
  (p,x)=>qd(x,qm(Q(2),qa(Q(1),p.n))),
  WG_r17meas);
T('17·meas.squeeze','17·meas','megapascals','megapascals','the stiffness-turning technique',
  q=>{ if(!OK_r17meas(q.v)||F_r17meas(q.v)<2000) return null; const n=pk(NU_r17meas.filter(n=>!qe(n,Q(1,3))&&OK_r17meas(qd(q.v,qm(Q(3),qa(Q(1),qm(n,Q(-2))))))&&WK_r17meas({n},q.v).length>=3)); return n?{n}:null; },
  p=>'that is the stretch stiffness E of a material that behaves the same every way, with a narrowing share of '+qs(p.n)+'; the stiffness against a squeeze on every side is E/(3(1 − 2ν)): find it in megapascals',
  (p,x)=>qd(x,qm(Q(3),qa(Q(1),qm(p.n,Q(-2))))),
  WK_r17meas);
}
//@src
S('17·meas.s_strip','17·meas','newtons','a strip broken in a bend test',()=>{ const n=pk([400,500,600,800,850,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' bends a test strip of wood to breaking at '+AT()+': it gives way at '+n.toLocaleString('en-US')+' newtons.'}; });
S('17·meas.s_stiff','17·meas','megapascals','a stiffness off a maker’s sheet',()=>{ const n=pk([10000,12000,70000,45000,90000,60000,30000]), w=pk(WHO); return {v:Q(n),story:w+' reads a material’s stretch stiffness off a maker’s sheet at '+AT()+': '+n.toLocaleString('en-US')+' megapascals.'}; });
