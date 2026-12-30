/* 29·nav8 What Does the Turning Earth Do to Wind and Weight? (navigation). Techniques: course-correction, kept-spin wind,
   curved-balance, front-slope, height-curve, gap-drift, fast-deepening. Numbers only from the page: kept spin u = ΩR sin²φ/cos φ
   going out from the equator, −ΩR sin²φ coming back to it (465 × 1/4 ≈ 116 from 30°); the front's slope f T̄ Δv/(g ΔT) with
   f = 10⁻⁴, T̄ = 280 K (1 in about 90 for 20 m/s and 5 K); a storm drifts with the average of the height curve's tips;
   drift = g ΔD/(f V) (30 m at 120 m/s, about 22 km). Here g is taken as 9.8 and f as 1 × 10⁻⁴ a second, textbook values.
   No link: the course correction needs Ω = 7.29 × 10⁻⁵ and cos φ, not exact; the curved balance needs square roots; the
   fast-deepening bar scales by sin φ / sin 60°, irrational for every listed latitude but 60°. */
//@nl
/* front-slope: the slope is 1 in n, n = g ΔT/(f T̄ Δv) = 350 ΔT/Δv with g 9.8, f 10⁻⁴, T̄ 280 K */
nl('29·nav8.front',{cite:'the front-slope technique',mk:()=>({t:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'across a front the along-front wind changes by '+nm+' m/s and the warmth by '+p.t+' K; taking the mean warmth as 280 K, g as 9.8 and f as 1 × 10⁻⁴ a second, the slope is f T̄ Δv/(g ΔT): give n where the slope is 1 in n',
  f:(x,p)=>{ const v=wh(x); return v&&v>=5&&v<=40?Q(350*p.t,v):null; },
  w:(x,p)=>{ const v=wh(x), r=Q(350*p.t,v), o=[]; [['the wind change and the warmth difference are swapped',Q(350*v,p.t)],['the mean warmth is taken as 140 K, half',Q(700*p.t,v)],['the warmth difference is left out',Q(350,v)],['g is taken as 10',Q(10*2*175*p.t*10,98*v)]].forEach(([why,q])=>{ if(q.p>0&&!qe(q,r)&&!o.some(z=>qe(z[1],q))) o.push([why,q]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'n = g ΔT/(f T̄ Δv) = 9.8 × '+p.t+' ÷ (10⁻⁴ × 280 × '+qs(x)+') = '+r});
/* height-curve: a storm drifts with roughly the average of the tips; three east parts given, the fourth handed in */
nl('29·nav8.drift',{cite:'the height-curve technique',mk:()=>pick([{a:[2,8,14]},{a:[1,5,9]},{a:[4,6,10]},{a:[3,7,12]}]),
  say:(p,x,nm)=>'balloon winds at four heights have east parts '+p.a.join(', ')+' and '+nm+' m/s; give the east part, in m/s, of the drift of an ordinary storm through that depth, the average of the tips',
  f:(x,p)=>x.p>0&&qlt(x,Q(60))?qd(qa(x,Q(p.a[0]+p.a[1]+p.a[2])),Q(4)):null,
  w:(x,p)=>{ const s=Q(p.a[0]+p.a[1]+p.a[2]), r=qd(qa(x,s),Q(4)), o=[]; [['the tips are added and not averaged',qa(x,s)],['only the lowest and highest tips are averaged',qd(qa(x,Q(p.a[0])),Q(2))],['the sum is shared by three',qd(qa(x,s),Q(3))],['the change from bottom to top is taken',qsub(x,Q(p.a[0]))]].forEach(([why,q])=>{ if(q.p>0&&!qe(q,r)&&!o.some(z=>qe(z[1],q))) o.push([why,q]); }); return o.slice(0,3); },
  ln:(x,p,r)=>'('+p.a.join(' + ')+' + '+qs(x)+') ÷ 4 = '+r});
sd('29·nav8.winds','29·nav8','wind changes and east parts in m/s',()=>pick([5,10,14,15,20,25,28,30,35,40]));
//@st
const D1_r29nav8=v=>{ if(!v||!(v.p>0)||v.q<1) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r29nav8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D1_r29nav8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* kept-spin wind: the ground's speed at the equator, ΩR, to the kept-spin speed of air moved between the equator and a latitude */
T('29·nav8.kept','29·nav8','metres a second','metres a second','the kept-spin wind technique',
  (q,c)=>{ const o=pk([[Q(1,4),'comes back to the equator from 30°, where it was at rest over the ground; sin² 30° = 1/4, so it falls behind the ground by ΩR sin²φ','how fast it falls behind the ground'],[Q(3,4),'comes back to the equator from 60°, where it was at rest over the ground; sin² 60° = 3/4, so it falls behind the ground by ΩR sin²φ','how fast it falls behind the ground'],[Q(1,2),'comes back to the equator from 45°, where it was at rest over the ground; sin² 45° = 1/2, so it falls behind the ground by ΩR sin²φ','how fast it falls behind the ground'],[Q(3,2),'leaves the equator at rest over the ground and reaches 60°; sin² 60° = 3/4 and cos 60° = 1/2, so it runs east over the ground at ΩR sin²φ / cos φ','its eastward speed over the ground']].filter(([k])=>{ const v=qm(q.v,k); return qf(q.v)>=100&&qf(q.v)<=600&&D1_r29nav8(v); })); return o?{k:o[0],how:o[1],what:o[2]}:null; },
  p=>'that is ΩR, the speed of the ground at the equator; air pushed with no east part keeps its spin about the axis, and this air '+p.how+': find '+p.what+' in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29nav8(qm(x,p.k),[[x,'the air is taken to keep its speed, not its spin'],[qm(x,qa(Q(1),qn(p.k))),'one less the factor is taken, the ground’s share instead of the air’s'],[qd(x,p.k),'ΩR is divided by the factor'],[qm(x,qm(p.k,p.k)),'the factor is squared again']]));
/* gap-drift: the fall of true height less pressure height along a leg to the drift across the track, g ΔD/(f V) */
T('29·nav8.gap','29·nav8','metres','kilometres','the gap-drift technique',
  (q,c)=>{ const V=pk([98,140,196,245].filter(V=>{ const v=qm(q.v,Q(98,V)); return qf(q.v)>=2&&qf(q.v)<=100&&D1_r29nav8(v); })); return V?{V}:null; },
  p=>'that is how far the gap, true height less pressure height, fell along a leg flown at one pressure height at '+p.V+' metres a second; taking g as 9.8 and f as 1 × 10⁻⁴ a second, the drift across the track is g ΔD/(f V), whatever the leg’s length: find the drift in kilometres',
  (p,x)=>qm(x,Q(98,p.V)),
  (p,x)=>V_r29nav8(qm(x,Q(98,p.V)),[[qm(x,Q(p.V,98)),'the speed is put on top and g below'],[qm(x,Q(98,10*p.V)),'f is taken as 10⁻³'],[qm(x,Q(98,2*p.V)),'the drift is halved, as if the cross wind acted over half the leg']]));
//@src
S('29·nav8.s_gap','29·nav8','metres','the fall of a height gap',()=>{ const n=pk([10,14,20,28,30,35,49]), w=pk(WHO); return {v:Q(n),story:w+' flies a leg over the sea from '+AT()+' at one pressure height; the radio altimeter less the pressure altimeter fell by '+n+' metres along it.'}; });
S('29·nav8.s_equator','29·nav8','metres a second','the ground’s speed at the equator',()=>{ const n=pk([464,465,466]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how fast the ground at the equator is carried east by the earth’s turn: about '+n+' metres a second.'}; });
