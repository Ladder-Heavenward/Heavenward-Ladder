/* 21·bio2 How Do You Test Your Own Eyes? (biology, rung 21). Techniques: blind-spot, leading-eye, red-green, ring-reflection,
   two-slope. Numbers only from the page: eye 30 cm from the paper, marks at 6.6 and 9.5 cm, lines of sight crossing 17 mm in front
   of the eye's screen, gap = 17 × patch ÷ D; eyes 6.4 cm apart, hands at 0.6 m, handle at 6 m, miss = e(1 − n/f); a ring of
   radius 10 cm at 50 cm, a reflected ring 1.97 mm, R ≈ 2dh/r; smallest steps 0.5, 1, 2, 5, 20, 80 at brightness 1, 4, 16, 100,
   400, 1600: dim step 0.5√B, bright step 0.05 B, slopes 1/2 and 1 on log rulers. Other distances, sizes and brightnesses are cases.
   No link: the red-green technique (it reads which half looks sharper, no amount); the blind spot's angles (arctan is not exact). */
//@nl
const W3_r21bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const SQ_r21bio2=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
const LG_r21bio2=n=>{ let k=0; while(n>1&&n%2===0){ n/=2; k++; } return n===1?k:null; };
/* two-slope: dim light, the smallest step noticed is 0.5 √B */
nl('21·bio2.dim',{cite:'the two-slope technique',mk:()=>({}),
  say:(p,x,nm)=>'a dim wall has brightness '+nm+', below the hand-over at 100, where the smallest step noticed is half the square root of the brightness; give that smallest step',
  f:x=>{ const n=wh(x); const s=n&&n>0&&n<100?SQ_r21bio2(n):null; return s?Q(s,2):null; },
  w:x=>{ const n=wh(x), s=n?SQ_r21bio2(n):null; return s?W3_r21bio2(Q(s,2),[['the bright rule, a twentieth of the brightness, is used',Q(n,20)],['the half is left off',Q(s)],['the brightness is halved, not its square root',Q(n,2)]]):[]; },
  ln:(x,p,r)=>'0.5 × √'+qs(x)+' = '+r});
/* two-slope: bright light, the smallest step noticed is 0.05 B, a fixed share */
nl('21·bio2.bright',{cite:'the two-slope technique',mk:()=>({}),
  say:(p,x,nm)=>'a bright wall has brightness '+nm+', above the hand-over at 100, where the smallest step noticed is a fixed share, 0.05 of the brightness; give that smallest step',
  f:x=>qpos(x)&&qlt(Q(99),x)&&qlt(x,Q(20000))?qm(x,Q(1,20)):null,
  w:x=>{ const n=wh(x), s=n?SQ_r21bio2(n):null; return W3_r21bio2(qm(x,Q(1,20)),[['the share is read as 0.5',qm(x,Q(1,2))],['the share is read as 0.005',qm(x,Q(1,200))],['the dim rule, half the square root, is used',s?Q(s,2):null],['the brightness is divided by 5',qm(x,Q(1,5))]]); },
  ln:(x,p,r)=>'0.05 × '+qs(x)+' = '+r});
/* two-slope: the slope on log rulers, ln(step ratio) over ln(brightness ratio), exact for powers of two */
nl('21·bio2.slope',{cite:'the two-slope technique',mk:()=>({b:pick([4,16,64,256])}),
  say:(p,x,nm)=>'between two wall brightnesses '+p.b+' times apart, the smallest step noticed grows '+nm+' times; give the slope of the line through the two points on log rulers',
  f:(x,p)=>{ const n=wh(x), a=n&&n>1?LG_r21bio2(n):null, b=LG_r21bio2(p.b); return a&&a<=b?Q(a,b):null; },
  w:(x,p)=>{ const n=wh(x), a=n?LG_r21bio2(n):null, b=LG_r21bio2(p.b); return a?W3_r21bio2(Q(a,b),[['the slope is turned over',Q(b,a)],['the ratios themselves are divided, not their logs',Q(n,p.b)],['the step’s growth is taken as the slope',x],['the logs are taken away, not divided',a<b?Q(b-a):null]]):[]; },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln '+p.b+' = '+r});
sd('21·bio2.counts','21·bio2','wall brightnesses and step ratios',()=>pick([pick([1,4,9,16,25,36,49,64,81]),pick([4,9,16,25,36,49,64,81]),pick([100,200,400,1600,1000]),pick([2,4,8,16])]));
//@st
const OK_r21bio2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21bio2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21bio2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21bio2=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21bio2(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
/* blind-spot: the patch on the paper to the gap on the eye's screen, shrunk by the eye's depth, 17 mm, over D */
const F_r21bio2_gap=(p,x)=>qd(qm(x,Q(170)),Q(p.D)),
  W_r21bio2_gap=(p,x)=>V_r21bio2(F_r21bio2_gap(p,x),'millimetres',[[qd(qm(x,Q(17)),Q(p.D)),'the centimetres are not turned into millimetres'],[qd(qm(x,Q(p.D)),Q(17)),'the patch is grown by D over the eye’s depth, not shrunk'],[qm(x,Q(10)),'the patch is taken to be the same size inside the eye'],[qd(qm(x,Q(170)),Q(2*p.D)),'the gap is halved, as if each half of the patch were the whole']]);
T('21·bio2.gap','21·bio2','centimetres','millimetres','the blind-spot technique',
  q=>q&&q.v&&qf(q.v)>=1/2&&qf(q.v)<=30?P_r21bio2(q,[17,34,51,68,85,20,25,30,40].map(D=>({D})),F_r21bio2_gap,W_r21bio2_gap,'millimetres'):null,
  p=>'that is the width of the patch on a sheet where a pencil tip vanishes, the eye held '+p.D+' cm from the sheet; lines of sight cross 17 mm in front of the eye’s screen, so the gap there is the patch shrunk by 17 mm over the eye’s distance: find the gap on the eye’s screen in millimetres',
  F_r21bio2_gap,W_r21bio2_gap);
/* leading-eye: the eyes' spacing to how far the other eye's line misses the hole, e(1 − n/f) */
const F_r21bio2_miss=(p,x)=>qm(x,qa(Q(1),qn(p.k))),
  W_r21bio2_miss=(p,x)=>V_r21bio2(F_r21bio2_miss(p,x),'centimetres',[[qm(x,p.k),'the share n over f is used, not one less it'],[x,'the miss is taken as the whole spacing of the eyes'],[qm(x,qa(Q(1),p.k)),'the share is added, not taken away'],[qd(x,Q(2)),'the miss is taken as half the spacing']]);
T('21·bio2.miss','21·bio2','centimetres','centimetres','the leading-eye technique',
  q=>q&&q.v&&qf(q.v)>=2&&qf(q.v)<=20?P_r21bio2(q,[[60,600],[50,500],[60,300],[50,200],[60,480],[60,240],[75,300]].map(([n,f])=>({n,f,k:Q(n,f)})),F_r21bio2_miss,W_r21bio2_miss,'centimetres'):null,
  p=>'that is the spacing of a person’s eyes as they frame a far handle through a small hole held '+p.n+' cm out, the handle '+qs(Q(p.f,100))+' m away; the other eye’s line of sight misses the middle of the hole by the spacing times (1 − n/f): find that miss in centimetres',
  F_r21bio2_miss,W_r21bio2_miss);
/* ring-reflection: the reflected ring's radius h to the ball's radius, close to 2dh over r */
const F_r21bio2_ring=(p,x)=>qm(x,Q(2*p.d,p.r)),
  W_r21bio2_ring=(p,x)=>V_r21bio2(F_r21bio2_ring(p,x),'millimetres',[[qm(x,Q(p.d,p.r)),'the 2 is left out, as if the radius did not split the angle'],[qm(x,Q(p.r,2*p.d)),'the ring’s size and distance are swapped'],[qm(x,Q(4*p.d,p.r)),'the angle is halved twice'],[qd(x,Q(2*p.d,p.r)),'the reflected ring is divided by 2d over r']]);
T('21·bio2.ring','21·bio2','millimetres','millimetres','the ring-reflection technique',
  q=>q&&q.v&&qf(q.v)>=1/2&&qf(q.v)<=20?P_r21bio2(q,[[50,10],[40,10],[60,10],[30,10],[100,20],[50,20]].map(([d,r])=>({d,r})),F_r21bio2_ring,W_r21bio2_ring,'millimetres'):null,
  p=>'that is the radius of the small bright ring seen in a shiny ball when a ring lamp '+p.r+' cm in radius shines on it from '+p.d+' cm, small against its distance; the ball’s radius is close to 2dh over r: find the ball’s radius in millimetres',
  F_r21bio2_ring,W_r21bio2_ring);
//@src
S('21·bio2.s_patch','21·bio2','centimetres','a blind spot on paper',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' maps the blind spot of one eye on a sheet of paper at '+AT()+': the pencil tip is hidden over '+n+' centimetres.'}; });
S('21·bio2.s_ring','21·bio2','millimetres','a ring seen in a steel ball',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' photographs a ring lamp reflected in a steel ball at '+AT()+': the bright ring is '+n+' '+(n===1?'millimetre':'millimetres')+' in radius.'}; });
