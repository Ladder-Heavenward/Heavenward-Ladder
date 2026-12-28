/* 17·meas13 How Do You Count Particles of Radiation? (measuring instruments, rung 17). Techniques: tube, blind-time, count-spread,
   background, flash, trail. Numbers only from the page: plateau starting near 420 V, the tube run a third of the way along it; blind time
   a fifth of a millisecond, a shown 3000 a second standing for 7500; spread about √N (1600 counts, 40), four times the time halving the
   share; background 900 in ten minutes taken off 1600, net spread √(1600 + 900) = 50; gain grows as V⁷, so 1% more volts is 7% more
   gain; energy scale 2 keV a bin with the 662 keV ray at bin 331. Other plateau lengths, counts, blind times and drifts are made-up cases.
   No link: the trail technique reads a particle's kind from a trail's look, not from a number; the best split of a fixed time,
   √(160/90), is not exact; the catch share needs a certified activity the page does not give as a rule. */
//@nl
const W_r17meas13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r17meas13=n=>{ if(!(n>0)) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* tube: the working voltage a third of the way along the plateau */
nl('17·meas13.third',{cite:'the tube technique',mk:()=>({s:pick([400,420,450,480])}),
  say:(p,x,nm)=>'a gas tube’s plateau starts at '+p.s+' V and runs '+nm+' V further before the tube begins to fire by itself; it is run a third of the way along: give the working voltage, in volts',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1200))?qa(Q(p.s),qd(x,Q(3))):null,
  w:(x,p)=>W_r17meas13(qa(Q(p.s),qd(x,Q(3))),[['the middle of the plateau is taken',qa(Q(p.s),qd(x,Q(2)))],['the start of the plateau is left off',qd(x,Q(3))],['a third of the way is counted from the far end',qa(Q(p.s),qm(x,Q(2,3)))],['the plateau’s length is added whole',qa(Q(p.s),x)]]),
  ln:(x,p,r)=>p.s+' + '+qs(x)+' ÷ 3 = '+r});
/* count-spread: a count of N random breaks spreads by about √N */
nl('17·meas13.spread',{cite:'the count-spread technique',mk:()=>({}),
  say:(p,x,nm)=>'a counter catches '+nm+' random breaks in one count, with no repeat; give the spread that count carries',
  f:x=>{ const n=wh(x); const s=n&&n>=4?R_r17meas13(n):null; return s?Q(s):null; },
  w:x=>{ const n=wh(x), s=R_r17meas13(n); return W_r17meas13(Q(s),[['the squared spread, which is the count itself, is given as the spread',x],['the count is halved',qd(x,Q(2))],['the spread is taken as twice the root',Q(2*s)],['a tenth of the count is taken',qd(x,Q(10))]]); },
  ln:(x,p,r)=>'spread ≈ √'+qs(x)+' = '+r});
/* count-spread: to cut the share of doubt by k, count k² times as long */
nl('17·meas13.longer',{cite:'the count-spread technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a count of random breaks took '+nm+' minutes, and its share of doubt must be cut to one '+(p.k===2?'half':'third')+' of what it was; give the minutes to count instead',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k*p.k)):null,
  w:(x,p)=>W_r17meas13(qm(x,Q(p.k*p.k)),[['the time is taken to go as the share',qm(x,Q(p.k))],['the time is cut, not lengthened',qd(x,Q(p.k*p.k))],['the share is taken to go as one over the time cubed',qm(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>'share goes as 1 ÷ √(time): '+qs(x)+' × '+p.k+'² = '+r});
/* background: the net count is the gross less the background taken over the same time */
nl('17·meas13.net',{cite:'the background technique',mk:()=>({b:pick([100,225,400,900])}),
  say:(p,x,nm)=>'a counter with a source in place counts '+nm+', and in the same time with the source away it counts '+p.b+'; give the source’s own net count',
  f:(x,p)=>qpos(x)&&wh(x)&&qlt(Q(p.b),x)?qsub(x,Q(p.b)):null,
  w:(x,p)=>W_r17meas13(qsub(x,Q(p.b)),[['the background is added, not taken off',qa(x,Q(p.b))],['the background is left in',x],['the background’s root is taken off, as if it were a spread',qsub(x,Q(Math.sqrt(p.b)))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.b+' = '+r});
/* background: the net count's spread is the root of the sum of the two counts; the background is the first in a list that makes the sum a square */
const B_r17meas13=n=>[900,400,225,100,144,256,576,625,324,196,169,121,81,64,49,36].find(b=>b<n&&R_r17meas13(n+b)&&R_r17meas13(n+b)<=999)||null;
nl('17·meas13.netspread',{cite:'the background technique',mk:()=>({}),
  say:(p,x,nm)=>'a counter with a source in place counts '+nm+', and in the same time with the source away it counts '+(wh(x)&&B_r17meas13(wh(x))||900)+'; the two spreads are unrelated: give the spread of the net count',
  f:x=>{ const n=wh(x); if(!n||n<2) return null; const b=B_r17meas13(n); return b?Q(R_r17meas13(n+b)):null; },
  w:x=>{ const n=wh(x), b=B_r17meas13(n), s=R_r17meas13(n+b), a=R_r17meas13(n), c=R_r17meas13(b), d=R_r17meas13(n-b); return W_r17meas13(Q(s),[['the background’s spread is taken off the gross count’s',a&&c?a-c:null],['the two spreads are added, not by squares',a&&c?a+c:null],['the root of the net count is taken',d],['only the gross count’s root is taken',a],['the sum of the counts is halved, not rooted',(n+b)%2===0?(n+b)/2:null],['the counts are added without their root',n+b]]); },
  ln:(x,p,r)=>'√('+qs(x)+' + '+B_r17meas13(wh(x))+') = '+r});
/* flash: the gain grows as V⁷, so a small share more volts gives seven times that share more gain */
nl('17·meas13.gain',{cite:'the flash technique',mk:()=>({}),
  say:(p,x,nm)=>'a multiplier tube’s gain grows as the seventh power of its voltage, so a small share more volts gives about seven times that share more gain; its supply drifts up by '+nm+' per cent: give the per cent rise in gain',
  f:x=>qpos(x)&&!qlt(Q(3),x)?qm(x,Q(7)):null,
  w:x=>W_r17meas13(qm(x,Q(7)),[['the gain is taken to rise in step with the volts',x],['the share is divided by seven',qd(x,Q(7))],['seven is added to the share',qa(x,Q(7))],['the share is squared, not multiplied by seven',qm(x,x)]]),
  ln:(x,p,r)=>'ΔG/G ≈ 7 ΔV/V = 7 × '+qs(x)+' = '+r});
/* flash: the energy scale, 2 keV a bin through 662 keV at bin 331 */
nl('17·meas13.scale',{cite:'the flash technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulse sorter’s scale, set from two known peaks, is 2 keV a bin with the 662 keV ray at bin 331; a peak stands at bin '+nm+': give the ray’s energy in keV',
  f:x=>{ const n=wh(x); return n&&n>=100&&n<=499&&n!==331?Q(662+2*(n-331)):null; },
  w:x=>{ const n=wh(x); return W_r17meas13(Q(2*n),[['the bins are counted from the known peak without the scale',662+(n-331)],['the known peak’s energy is left off',Math.abs(2*(n-331))],['the bin is halved, not doubled',662+(n-331)/2],['the bins from the known peak are taken the wrong way',662-2*(n-331)]]); },
  ln:(x,p,r)=>'662 + 2 × ('+qs(x)+' − 331) = '+r});
sd('17·meas13.counts','17·meas13','counts, plateaus, bins and minutes',()=>pick([pick([1600,700,500,1200,2500,3600,900,1000]),pick([100,150,240,300]),pick([305,331,350,400,450]),pick([1,2,3,10,20]),pick([1,2,3])]));
//@st
const SI_r17meas13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas13=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas13(v);
const V_r17meas13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas13(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas13=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas13(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* blind-time: a shown rate m to the true rate m ÷ (1 − mτ); m in thousands a second, τ in microseconds */
T('17·meas13.blind','17·meas13','thousand counts a second','thousand counts a second','the blind-time technique',
  (q,c)=>{ const t=pk([200,100,50,25,20,10].filter(t=>{ const s=qm(q.v,Q(t,1000)); return qf(s)>0&&qf(s)<=0.5&&OK_r17meas13(qd(q.v,qa(Q(1),qn(s)))); })); return t?{t}:null; },
  p=>'that is the rate a gas tube shows, and after each count it is blind for '+p.t+' microseconds, so it is blind for the shown rate times that share of each second and counts only in the rest: find the true rate in thousand counts a second',
  (p,x)=>qd(x,qa(Q(1),qn(qm(x,Q(p.t,1000))))),
  (p,x)=>{ const s=qm(x,Q(p.t,1000)); return V_r17meas13(qd(x,qa(Q(1),qn(s))),[[qm(x,qa(Q(1),qn(s))),'the shown rate is multiplied by the open share, not divided'],[qm(x,qa(Q(1),s)),'the blind share is added on once, not divided out'],[qd(x,qa(Q(1),qn(qm(s,Q(1,1000))))),'the blind time is read in milliseconds as if microseconds were thousandths of them'],[qd(x,s),'the rate is divided by the blind share, not the open share']]); });
}
//@src
S('17·meas13.s_check','17·meas13','thousand counts a second','a tube near a check source',()=>{ const n=pk([[1,1,'1'],[2,1,'2'],[3,1,'3'],[4,1,'4'],[5,1,'5'],[5,2,'2.5'],[3,2,'1.5']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' holds a gas tube close to a check source at '+AT()+': it shows '+n[2]+' thousand counts a second.'}; });
