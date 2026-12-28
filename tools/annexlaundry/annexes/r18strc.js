/* 18·strc Why Are Bridges Built From Triangles? (structural engineering, rung 18). Techniques: rigid-triangle, add-a-joint,
   bar-force, joint, three-bar cut. Numbers only from the page: b = 2j − 3 bars for j joints; a bar's force and its run and rise
   make similar triangles (3-4-5 slants: part up 3/5 of the force, 30 kN up gives 50 kN); the tie pulls P · s/(2h) for a load P at the
   peak, half-span s, rise h (10 kN, s 4, h 2 gives 10); a cut about the top joint: 30 × 4 = T × 3, T = 40. Other slants (5-12-13,
   8-15-17), spans, rises and loads are made-up cases. Units: kilonewtons only (no new unit).
   No link: rigid-triangle (a triangle keeps its shape: a yes or no, not an amount). */
//@nl
const W3_r18strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18strc=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* add-a-joint: a frame grown from a triangle, two bars a joint, has 2j − 3 bars */
nl('18·strc.bars',{cite:'the add-a-joint technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame is grown from a triangle of bars, each new joint joined by two new bars to joints already placed, until it has '+nm+' joints; give the bars it has',
  f:x=>{ const j=wh(x); return j!==null&&j>=4&&j<=500?Q(2*j-3):null; },
  w:x=>{ const j=wh(x); return W3_r18strc(Q(2*j-3),[['the 3 for moving the whole frame is not taken off',2*j],['the turn is forgotten: only the two slides are taken off',2*j-2],['one bar a joint is taken, as in a ring of bars',j],['three bars are counted for each joint past the first three',3*j-6]]); },
  ln:(x,p,r)=>'b = 3 + 2 · ('+qs(x)+' − 3) = 2 · '+qs(x)+' − 3 = '+r});
/* add-a-joint, the other way: a grown frame of b bars has (b + 3) ÷ 2 joints */
nl('18·strc.joints',{cite:'the add-a-joint technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame grown from a triangle by adding one joint and two bars at a time has '+nm+' bars; give how many joints it has',
  f:x=>{ const b=wh(x); return b!==null&&b>=5&&b%2===1&&b<=999?Q((b+3)/2):null; },
  w:x=>{ const b=wh(x); return W3_r18strc(Q((b+3)/2),[['the 3 is taken off instead of added back',(b-3)/2],['the 3 is added back but the count is not halved',b+3],['the bars are shared out two to a joint',Q(b,2)],['one joint is taken for each bar',b]]); },
  ln:(x,p,r)=>'j = ('+qs(x)+' + 3) ÷ 2 = '+r});
sd('18·strc.counts','18·strc','joints and bars of grown frames',()=>pick([4,5,6,7,8,10,12,5,7,9,11,13,17,21]));
//@st
const B_r18strc=BigInt, PR_r18strc=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18strc={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18strc=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18strc){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18strc[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18strc[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18strc(Math.round(v.p)), d=B_r18strc(v.q); if(k>=0) n*=B_r18strc(10)**B_r18strc(k); else d*=B_r18strc(10)**B_r18strc(-k); if(n%d!==B_r18strc(0)) continue; const t=n/d; if(t>=B_r18strc(10)&&t<B_r18strc(10000)) return true; } return false; };
const V_r18strc=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18strc(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18strc=v=>v.p/v.q;
/* bar-force: the part up a slant must carry to the force in the slant, scaled by its length over its rise (walked back too) */
T('18·strc.slant','18·strc','kilonewtons','kilonewtons','the bar-force technique',
  q=>{ if(!(q.v.p>0)||F_r18strc(q.v)>9000) return null; const c=pk([[4,3,5],[3,4,5],[12,5,13],[5,12,13],[8,15,17],[15,8,17]].filter(([r,h,l])=>OK_r18strc(qm(q.v,Q(l,h)),'kilonewtons'))); return c?{r:c[0],h:c[1],l:c[2]}:null; },
  p=>'that is the part up of the force in a slanting bar of a pinned truss; the bar runs '+p.r+' m across and rises '+p.h+' m over its '+p.l+' m, and its force with its two parts is a scaled copy of the bar: find the force in the bar in kilonewtons',
  (p,x)=>qm(x,Q(p.l,p.h)),
  (p,x)=>V_r18strc(qm(x,Q(p.l,p.h)),[[x,'the part up is taken as the whole force in the slant'],[qm(x,Q(p.l,p.r)),'the run is used in place of the rise'],[qm(x,Q(p.h,p.l)),'the length and the rise are turned over'],[qm(x,Q(p.r,p.h)),'the part across is given, not the force along the bar']],'kilonewtons'));
/* joint: a load at the peak of a roof of two rafters and a tie to the tie's pull, P · s/(2h) (walked back too) */
T('18·strc.tie','18·strc','kilonewtons','kilonewtons','the joint technique',
  q=>{ if(!(q.v.p>0)||F_r18strc(q.v)>9000) return null; const c=pk([[4,1],[3,1],[6,2],[5,2],[8,2],[6,1],[3,2],[9,2]].filter(([s,h])=>OK_r18strc(qm(q.v,Q(s,2*h)),'kilonewtons'))); return c?{s:c[0],h:c[1]}:null; },
  p=>'that is a load on the peak of a roof frame of two rafters and a level tie, the peak '+p.s+' m in from each heel and '+p.h+' m above the tie, each wall pushing up half the load; at a heel the forces add to nothing, so the tie pulls the load times the half-span over twice the rise: find the tie’s pull in kilonewtons',
  (p,x)=>qm(x,Q(p.s,2*p.h)),
  (p,x)=>V_r18strc(qm(x,Q(p.s,2*p.h)),[[qm(x,Q(p.s,p.h)),'the whole load is put at the heel, not the half each wall carries'],[qm(x,Q(2*p.h,p.s)),'the half-span and the rise are turned over'],[qm(x,Q(1,2)),'the wall’s push up is taken as the tie’s pull'],[x,'the tie is taken to pull the load itself']],'kilonewtons'));
/* three-bar cut: a support's push up to the bottom bar's pull, turning about the top joint where the other two cut bars meet */
T('18·strc.cut','18·strc','kilonewtons','kilonewtons','the three-bar cut technique',
  q=>{ if(!(q.v.p>0)||F_r18strc(q.v)>9000) return null; const c=pk([[4,3],[8,3],[3,4],[6,4],[6,3],[8,6],[5,4],[9,4]].filter(([a,d])=>OK_r18strc(qm(q.v,Q(a,d)),'kilonewtons'))); return c?{a:c[0],d:c[1]}:null; },
  p=>'that is the push up of the support at one end of a truss with level chords, with no load between the support and a cut through three bars; take turning effects of the end piece about the top joint '+p.a+' m in from the support, where two of the cut bars meet, the bottom bar running '+p.d+' m below it: find the bottom bar’s pull in kilonewtons',
  (p,x)=>qm(x,Q(p.a,p.d)),
  (p,x)=>V_r18strc(qm(x,Q(p.a,p.d)),[[qm(x,Q(p.d,p.a)),'the two arms are turned over'],[qm(x,Q(p.a)),'the bar’s arm, the depth, is left out'],[x,'the support’s push is taken as the bar’s pull'],[qm(x,Q(p.a,2*p.d)),'half the support’s push is used']],'kilonewtons'));
//@src
S('18·strc.s_load','18·strc','kilonewtons','a load hung at a truss joint',()=>{ const n=pk([10,20,30,40,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' hangs a test load from a joint of a steel truss at '+AT()+': '+n+' kilonewtons.'}; });
