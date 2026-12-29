/* 26·elec8 How Far Can You Turn Up the Gain? (electrical engineering, rung 26). Techniques: gain-path, size-and-turn chart, lifting-pair,
   late-correction, sampled-loop.
   Numbers from the page: G = 1/(s(s + 1)(s + 2)): the pair crosses the upright at ω = √2, K = 6, the far paths leave from (0 − 1 − 2)/3;
   doubling the gain adds 6 dB at every pace; a lifting pair lifts the turn most at √(zp), by an angle whose sine is (α − 1)/(α + 1);
   the low-pace pair with z = 0.1 ω_c, p = 0.01 ω_c gives z/p = 10; a swing with brake 2b loses Kτ of it to a late correction;
   y(n+1) = 0.9 y(n) + 0.1 u(n): the pole 0.9 − 0.1K reaches −1 at K = 19.
   No link: the chart's margins and peaks are read in decibels that come out as logs and roots (4.8 dB, 33°, 1.31); the rate-fed
   damper's brake share needs ω₀ = 1.5 and comes out in twentieths. */
//@nl
const W_r26elec8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26elec8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* gain-path: poles at 0, −a and −b; at s = iω the floor part gives K = (a + b)ω² and the upright part ω² = ab */
nl('26·elec8.edge',{cite:'the gain-path technique',mk:()=>({a:pick([1,2,3])}),
  say:(p,x,nm)=>'a loop K/(s(s + '+p.a+')(s + b)) has b = '+nm+'; put s = iω in s(s + '+p.a+')(s + b) + K = 0, where the upright part gives ω² = '+p.a+'b and the floor part K = ('+p.a+' + b)ω²: give the gain at which the closed loop rings without end',
  f:(x,p)=>x.p>0?G_r26elec8(qm(qm(Q(p.a),x),qa(Q(p.a),x))):null,
  w:(x,p)=>W_r26elec8(qm(qm(Q(p.a),x),qa(Q(p.a),x)),[['the pace squared, ω² = ab, is given as the gain',qm(Q(p.a),x)],['only the sum of the poles is taken',qa(Q(p.a),x)],['ω² is taken as a + b, so the gain comes out as (a + b)²',qm(qa(Q(p.a),x),qa(Q(p.a),x))],['the 1 + KG = 0 is read with K on the wrong side, so the gain is halved',qm(qm(qm(Q(p.a),x),qa(Q(p.a),x)),Q(1,2))]]),
  ln:(x,p,r)=>'ω² = '+p.a+' · '+qs(x)+', K = ('+p.a+' + '+qs(x)+') · '+p.a+' · '+qs(x)+' = '+r});
/* gain-path: the far paths of a loop with poles 0, −a, −b and no zeros leave from (sum of poles)/3, a distance (a + b)/3 left of 0 */
nl('26·elec8.centre',{cite:'the gain-path technique',mk:()=>({a:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a loop with no zeros has poles at 0, at −'+p.a+' and at a third point '+nm+' to the left of 0; it sends its far paths out from a centre, the sum of the poles less the sum of the zeros over their count difference: give how far left of 0 that centre lies',
  f:(x,p)=>x.p>0?G_r26elec8(qd(qa(Q(p.a),x),Q(3))):null,
  w:(x,p)=>W_r26elec8(qd(qa(Q(p.a),x),Q(3)),[['the sum is shared by 2, the poles away from 0',qd(qa(Q(p.a),x),Q(2))],['the sum is not shared out',qa(Q(p.a),x)],['the pole at 0 is left out of the sum but kept in the count',qd(x,Q(3))]]),
  ln:(x,p,r)=>'centre = (0 + '+p.a+' + '+qs(x)+') ÷ 3 = '+r});
/* size-and-turn chart: doubling the gain adds 6 dB at every pace, so the curve slides up 6 dB a doubling */
nl('26·elec8.slide',{cite:'the size-and-turn chart technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop’s gain is multiplied by '+nm+', a power of two, and each doubling adds 6 dB at every pace and leaves every turn alone: give how many decibels the curve slides up the chart',
  f:x=>{ const n=wh(x); if(!(n>=2)||n>1024||(n&(n-1))!==0) return null; return Q(6*Math.log2(n)); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r26elec8(Q(6*k),[['ten times the log is used, as for power: 3 dB a doubling',Q(3*k)],['6 dB is added for each time, not for each doubling',Q(6*n)],['20 dB is added for each doubling, as for ten times',Q(20*k)]]); },
  ln:(x,p,r)=>qs(x)+' = 2^'+Math.round(Math.log2(wh(x)))+', so 6 · '+Math.round(Math.log2(wh(x)))+' = '+r});
/* lifting-pair: the sine of the greatest lift is (α − 1)/(α + 1) */
nl('26·elec8.lift',{cite:'the lifting-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a lifting pair (1 + s/z)/(1 + s/p) has its pole '+nm+' times as fast as its zero; give the sine of the greatest lift in turn it gives',
  f:x=>x.p>x.q?G_r26elec8(qd(qsub(x,Q(1)),qa(x,Q(1)))):null,
  w:x=>W_r26elec8(qd(qsub(x,Q(1)),qa(x,Q(1))),[['the share is put upside down',qd(qa(x,Q(1)),qsub(x,Q(1)))],['α is put on the bottom alone',qd(qsub(x,Q(1)),x)],['the 1 is left out on top',qd(x,qa(x,Q(1)))]]),
  ln:(x,p,r)=>'sin φ = ('+qs(x)+' − 1)/('+qs(x)+' + 1) = '+r});
/* late-correction: for small τ a correction of gain K that comes τ late takes Kτ of brake away; it feeds the swing past 2b/K */
nl('26·elec8.late',{cite:'the late-correction technique',mk:()=>({b:pick([Q(1,2),Q(1),Q(3,2),Q(2),Q(3)])}),
  say:(p,x,nm)=>'a made-up swing has its own brake 2b = '+qs(p.b)+' in scaled units and is corrected with gain '+nm+', each correction τ late, so the brake left is 2b − Kτ: give the lateness τ at which the swing stops dying',
  f:(x,p)=>x.p>0?G_r26elec8(qd(p.b,x)):null,
  w:(x,p)=>W_r26elec8(qd(p.b,x),[['the gain is put over the brake',qd(x,p.b)],['the brake is multiplied by the gain',qm(p.b,x)],['the brake is taken as b, halved',qd(p.b,qm(x,Q(2)))]]),
  ln:(x,p,r)=>'2b − Kτ = 0: τ = '+qs(p.b)+' ÷ '+qs(x)+' = '+r});
/* sampled-loop: y(n+1) = r y(n) + (1 − r) u(n), u = K(order − y): the pole r − (1 − r)K reaches −1 at K = (1 + r)/(1 − r) */
nl('26·elec8.sample',{cite:'the sampled-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a sampled loop keeps '+nm+' of its gap each step and gains one less that share of the push, with push K times the gap taken off the order, so its pole sits at r − (1 − r)K: give the gain at which the pole reaches −1',
  f:x=>x.p>0&&x.p<x.q?G_r26elec8(qd(qa(Q(1),x),qsub(Q(1),x))):null,
  w:x=>W_r26elec8(qd(qa(Q(1),x),qsub(Q(1),x)),[['the pole is taken to 0, not −1',qd(x,qsub(Q(1),x))],['the share is put upside down',qd(qsub(Q(1),x),qa(Q(1),x))],['the kept share is left out on top',qd(Q(1),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'r − (1 − r)K = −1: K = (1 + '+qs(x)+')/(1 − '+qs(x)+') = '+r});
sd('26·elec8.loops','26·elec8','poles, gains and kept shares',()=>pick([pick([1,2,3,4,5,6]),pick([2,4,8,16,32]),pick([Q(1,2),Q(2,3),Q(3,4),Q(4,5),Q(9,10)]),pick([4,9,3,5,7])]));
//@st
const SI_r26elec8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec8=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec8(v);
const V_r26elec8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26elec8=v=>v.p/v.q;
/* lifting-pair: from the zero's pace to the pace of greatest lift, √(zp) = z√α, α a square */
const WL_r26elec8=(x,k)=>V_r26elec8(qm(x,Q(k)),[[qm(x,Q(k*k)),'the pole’s pace is given, not the middle'],[qm(x,Q(1+k*k,2)),'the plain average of zero and pole is taken, not the middle by multiplying'],[x,'the lift is taken to be greatest at the zero']]);
T('26·elec8.peak','26·elec8','radians a second','radians a second','the lifting-pair technique',
  q=>{ const v=F_r26elec8(q.v); if(v<0.1||v>5000) return null; const k=pk([2,3,4,5].filter(k=>OK_r26elec8(qm(q.v,Q(k)))&&WL_r26elec8(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the zero of a lifting pair whose pole is '+(p.k*p.k)+' times as fast; the lift in turn is greatest at √(zp), where it should sit on the loop’s crossing pace: find that pace in radians a second',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>WL_r26elec8(x,p.k));
/* lifting-pair, the other way round: a low-pace pair with its zero a decade below the crossing and low-pace gain z/p = k */
const WG_r26elec8=(x,k)=>V_r26elec8(qd(x,Q(10*k)),[[qd(x,Q(10)),'the zero’s pace is given, not the pole’s'],[qd(qm(x,Q(k)),Q(10)),'the gain is put on the pole’s pace, above the zero'],[qd(x,Q(k)),'the decade below the crossing is forgotten']]);
T('26·elec8.lag','26·elec8','radians a second','radians a second','the lifting-pair technique',
  q=>{ const v=F_r26elec8(q.v); if(v<1||v>9999) return null; const k=pk([2,4,5,10].filter(k=>OK_r26elec8(qd(q.v,Q(10*k)))&&WG_r26elec8(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the crossing pace of a loop; a pair (s + z)/(s + p) with its zero a decade below it, z one tenth of the crossing, multiplies the low-pace gain by z/p = '+p.k+' to shrink the resting gap: find the pole’s pace in radians a second',
  (p,x)=>qd(x,Q(10*p.k)),
  (p,x)=>WG_r26elec8(x,p.k));
//@src
S('26·elec8.s_cross','26·elec8','radians a second','a loop’s crossing pace',()=>{ const n=pk([20,40,50,100,200,400,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the pace where a motor loop’s size crosses 0 dB at '+AT()+': '+n.toLocaleString('en-US')+' radians a second.'}; });
