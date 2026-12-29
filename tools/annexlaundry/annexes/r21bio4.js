/* 21·bio4 How Do You Locate a Point From Two Angles? (lab and field methods, rung 21). Techniques: drop-angle, two-angle depth,
   dot-field, agreeing-curve, same-gap, time-left, seen-size, fade, height-in-view. Numbers only from the page: marks 4 by 8 mm and
   6 by 8.5 mm, sin α = width over length, strings 50 tan α and 30 tan α cm; eyes 6.5 cm apart, difference aΔ/D², twice as far a
   quarter; a slide of 4 mm at 50 cm, sD/(a + s) in front and sD/(a − s) behind; wrongly paired pins at 2pq/(p + q); ears 0.2 m
   apart, sound 343 m/s, path difference ct, cos θ = ct/a; a ball 0.22 m at 11 m closing at 5.5 m/s, time left θ/θ′ = 2 s; an
   afterimage of 0.02 rad on a page at 30 cm and a wall at 300 cm; contrast falling by equal factors over equal distances; an eye
   1.6 m up, d = h/tan δ (0.08 gives 20 m). Marks are cases with exact sides (3-4-5, 5-12-13, 8-15-17); halving lengths, slides,
   pins, gaps and tangents are cases.
   No link: the agreeing circle itself (it compares angles on one arc, no amount beyond the wrong pairing linked here); the fade
   technique's e-based log (ln of a contrast ratio is not exact; the link uses halvings instead, the same equal-factor rule). */
//@nl
const W3_r21bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const SQ_r21bio4=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* two-angle depth: the difference falls with the square of the distance, so k times smaller means √k times as far */
nl('21·bio4.far',{cite:'the two-angle depth technique',mk:()=>({}),
  say:(p,x,nm)=>'one depth gap is seen from two places, and at the second its two-eye difference is '+nm+' times smaller than at the first; give how many times as far off the gap is at the second',
  f:x=>{ const n=wh(x); const s=n&&n>=4?SQ_r21bio4(n):null; return s?Q(s):null; },
  w:x=>{ const n=wh(x), s=n?SQ_r21bio4(n):null; return s?W3_r21bio4(Q(s),[['the difference is taken to fall as the distance, not its square',x],['the difference is taken to fall as the cube of the distance',null],['the distance is taken to be the square of the ratio',Q(n*n)],['the ratio is halved, as if a square meant twice',Q(n,2)]]):[]; },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* agreeing-curve: two pins at p and q, wrongly paired, are seen side by side at 2pq/(p + q) */
nl('21·bio4.pair',{cite:'the agreeing-curve technique',mk:()=>({q:pick([2,3,4,6,12,60])}),
  say:(p,x,nm)=>'two pins stand straight ahead, one '+nm+' and one '+p.q+' units from the eyes; paired the wrong way, they are seen side by side at the depth 2pq over (p + q): give that depth',
  f:(x,p)=>qpos(x)&&!qe(x,Q(p.q))?qd(qm(Q(2*p.q),x),qa(x,Q(p.q))):null,
  w:(x,p)=>W3_r21bio4(qd(qm(Q(2*p.q),x),qa(x,Q(p.q))),[['the plain average of the two depths is given',qd(qa(x,Q(p.q)),Q(2))],['the 2 is left out',qd(qm(Q(p.q),x),qa(x,Q(p.q)))],['the nearer pin’s depth is given',qlt(x,Q(p.q))?x:Q(p.q)]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × '+p.q+' ÷ ('+qs(x)+' + '+p.q+') = '+r});
/* same-gap: far off, cos θ is the path difference over the receivers' spacing */
nl('21·bio4.cos',{cite:'the same-gap technique',mk:()=>({a:pick([200,150,180,240,300])}),
  say:(p,x,nm)=>'a click’s paths to two ears '+p.a+' mm apart differ by '+nm+' mm; far from the head, give cos θ for the angle θ of the same-gap cone from the line through the ears',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.a))?qd(x,Q(p.a)):null,
  w:(x,p)=>W3_r21bio4(qd(x,Q(p.a)),[['the fraction is turned over',qd(Q(p.a),x)],['the spacing is halved, as from the middle of the head',qd(x,Q(p.a,2))],['the cosine is taken as one less the share',qsub(Q(1),qd(x,Q(p.a)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.a+' = '+r});
/* time-left: the angle an image fills over the rate it grows is the time left */
nl('21·bio4.left',{cite:'the time-left technique',mk:()=>({g:pick([1,2,4,5])}),
  say:(p,x,nm)=>'a ball coming steadily nearer fills '+nm+' hundredths of a radian and that angle grows by '+p.g+' hundredth'+(p.g===1?'':'s')+' of a radian each second; give the time left until it arrives, in seconds',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,Q(p.g)):null,
  w:(x,p)=>W3_r21bio4(qd(x,Q(p.g)),[['the rate is divided by the angle',qd(Q(p.g),x)],['the angle is multiplied by the rate',qm(x,Q(p.g))],['the angle is taken off the rate’s time, as for a gap closing',null],['half the angle is used, as if the ball’s radius mattered',qd(x,Q(2*p.g))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.g+' = '+r});
/* fade: in even haze contrast falls by equal factors over equal distances; k halvings at h km each lie k·h km off */
nl('21·bio4.fade',{cite:'the fade technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'in even haze a dark hill’s contrast against the sky halves over each stretch of '+nm+' km, and a far hill shows '+['','a half','a quarter','an eighth','a sixteenth','a thirty-second'][p.k]+' of the contrast of the same hill close by; give how far off it is, in km',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W3_r21bio4(qm(x,Q(p.k)),[['the share is used as the number of halvings',qm(x,Q(Math.pow(2,p.k)))],['the halving length is divided by the halvings',qd(x,Q(p.k))],['the contrast is taken to fall by equal steps, not equal factors',qm(x,qd(qsub(Q(1),Q(1,Math.pow(2,p.k))),Q(1,2)))],['one halving too many is counted',qm(x,Q(p.k+1))]]),
  ln:(x,p,r)=>qs(x)+' × log₂ '+Math.pow(2,p.k)+' = '+qs(x)+' × '+p.k+' = '+r});
sd('21·bio4.counts','21·bio4','ratios, depths and angles',()=>pick([pick([4,9,16,25,36,100]),pick([1,2,3,4,5,6,8,10,12]),pick([50,100,150])]));
//@st
const OK_r21bio4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21bio4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21bio4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21bio4=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21bio4(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
/* drop-angle: a mark's distance from the crossing to the source's distance out from the wall, times tan α, sin α = width/length */
const F_r21bio4_drop=(p,x)=>qm(x,Q(p.w,p.c)),
  W_r21bio4_drop=(p,x)=>V_r21bio4(F_r21bio4_drop(p,x),'centimetres',[[qm(x,Q(p.w,p.l)),'the sine, width over length, is used for the tangent'],[qm(x,Q(p.c,p.w)),'the tangent is turned over'],[qm(x,Q(p.l,p.w)),'the sine is read as length over width'],[qm(x,Q(p.c,p.l)),'the cosine is used']]);
T('21·bio4.drop','21·bio4','centimetres','centimetres','the drop-angle technique',
  q=>q&&q.v&&qf(q.v)>=5&&qf(q.v)<=300?P_r21bio4(q,[[3,5,4],[6,10,8],[4,5,3],[5,13,12],[12,13,5],[8,17,15],[15,17,8]].map(([w,l,c])=>({w,l,c})),F_r21bio4_drop,W_r21bio4_drop,'centimetres'):null,
  p=>'that is how far a paint drop’s mark lies from the spot where the marks’ long axes cross; the mark is '+p.w+' mm wide and '+p.l+' mm long, so the sine of its landing angle is '+p.w+'/'+p.l+', and the brush stands out from that spot by the distance times the tangent of the landing angle: find how far out, in centimetres',
  F_r21bio4_drop,W_r21bio4_drop);
/* dot-field: the viewing distance D to the patch's distance from the page, sD/(a + s) in front or sD/(a − s) behind */
const F_r21bio4_dot=(p,x)=>qm(x,Q(p.s,p.a+p.c*p.s)),
  W_r21bio4_dot=(p,x)=>V_r21bio4(F_r21bio4_dot(p,x),'centimetres',[[qm(x,Q(p.s,p.a-p.c*p.s)),p.c>0?'the copies are taken as not crossing, so the patch is put behind':'the copies are taken as crossing, so the patch is put in front'],[qm(x,Q(p.s,p.a)),'the slide is left out of the bottom'],[qm(x,Q(p.a,p.a+p.c*p.s)),'the distance of the crossing from the eyes is given, not from the page'],[qm(x,Q(p.a+p.c*p.s,p.s)),'the fraction is turned over']]);
T('21·bio4.dot','21·bio4','centimetres','centimetres','the dot-field technique',
  q=>q&&q.v&&qf(q.v)>=20&&qf(q.v)<=300?P_r21bio4(q,[[66,6,1],[64,8,1],[65,13,1],[60,12,1],[66,6,-1],[65,5,-1],[64,8,-1],[60,10,-1]].map(([a,s,c])=>({a,s,c})),F_r21bio4_dot,W_r21bio4_dot,'centimetres'):null,
  p=>'that is the distance from the eyes to a dot-field pair, the eyes '+p.a+' mm apart; a patch is slid '+p.s+' mm in one copy, '+(p.c>0?'so the copies cross and the patch floats in front of the page by sD/(a + s)':'so the copies do not cross and the patch sinks behind the page by sD/(a − s)')+': find how far it stands from the page, in centimetres',
  F_r21bio4_dot,W_r21bio4_dot);
/* seen-size: the distance of the surface an afterimage is seen on to its seen size, the angle times the distance */
const F_r21bio4_seen=(p,x)=>qm(x,p.t),
  W_r21bio4_seen=(p,x)=>V_r21bio4(F_r21bio4_seen(p,x),'centimetres',[[qd(x,p.t),'the distance is divided by the angle'],[qd(p.t,x),'the angle is divided by the distance'],[qm(x,qm(p.t,Q(2))),'the angle is taken as the half-angle and doubled'],[qm(x,qd(p.t,Q(2))),'the angle is halved, as if measured from the middle']]);
T('21·bio4.seen','21·bio4','centimetres','centimetres','the seen-size technique',
  q=>q&&q.v&&qf(q.v)>=20&&qf(q.v)<=2000?P_r21bio4(q,[Q(1,50),Q(1,100),Q(1,20),Q(1,25),Q(3,100),Q(1,40)].map(t=>({t})),F_r21bio4_seen,W_r21bio4_seen,'centimetres'):null,
  p=>'that is the distance of a surface on which an afterimage is seen, the tired patch of the eye filling an angle of '+qs(p.t)+' radian; a thing filling an angle θ at distance D is about θD across: find the afterimage’s seen size in centimetres',
  F_r21bio4_seen,W_r21bio4_seen);
/* same-gap: a time gap between the ears to the difference of the two paths, the speed of sound times the gap, 343 m/s */
const F_r21bio4_path=(p,x)=>qm(x,Q(343,1000)),
  W_r21bio4_path=(p,x)=>V_r21bio4(F_r21bio4_path(p,x),'millimetres',[[qm(x,Q(343,100)),'the microseconds are taken as hundred-thousandths of a second'],[qd(x,Q(343,1000)),'the gap is divided by the speed'],[qm(x,Q(343,2000)),'the gap is halved, as if each ear took half'],[qm(x,Q(343,500)),'both paths are counted, so the gap is doubled'],[qm(x,Q(343)),'the gap is read as milliseconds']]);
T('21·bio4.path','21·bio4','microseconds','millimetres','the same-gap technique',
  q=>q&&q.v&&qf(q.v)>=20&&qf(q.v)<=20000?P_r21bio4(q,[{}],F_r21bio4_path,W_r21bio4_path,'millimetres'):null,
  ()=>'that is the gap between a click’s arrival at one of two ears or microphones and at the other; sound covers 343 metres each second, which is 343 thousandths of a millimetre each microsecond, and the difference of the two paths is the speed times the gap: find that path difference in millimetres',
  F_r21bio4_path,W_r21bio4_path);
/* height-in-view: an eye's height above flat ground to the distance of a post seen δ below the horizon, h over tan δ */
const F_r21bio4_view=(p,x)=>qd(x,p.t),
  W_r21bio4_view=(p,x)=>V_r21bio4(F_r21bio4_view(p,x),'metres',[[qm(x,p.t),'the height is multiplied by the tangent'],[qd(p.t,x),'the tangent is divided by the height'],[qd(x,qm(p.t,Q(2))),'the tangent is doubled'],[qd(qm(x,Q(2)),p.t),'the eye’s height is counted twice, up and back down']]);
T('21·bio4.view','21·bio4','metres','metres','the height-in-view technique',
  q=>q&&q.v&&qf(q.v)>=1/2&&qf(q.v)<=20?P_r21bio4(q,[Q(2,25),Q(1,20),Q(1,10),Q(1,50),Q(1,100),Q(1,40),Q(1,25)].map(t=>({t})),F_r21bio4_view,W_r21bio4_view,'metres'):null,
  p=>'that is the height of an eye above a flat field, and the foot of a fence post is seen below the level line to the horizon by an angle whose tangent is '+qs(p.t)+': find the post’s distance in metres',
  F_r21bio4_view,W_r21bio4_view);
//@src
S('21·bio4.s_mark','21·bio4','centimetres','a paint mark on a wall',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' measures a paint mark on a sheet pinned to a studio wall at '+AT()+': it lies '+n+' centimetres from where the marks’ long axes cross.'}; });
S('21·bio4.s_gap','21·bio4','microseconds','a click heard by two ears',()=>{ const n=pk([200,300,400,500,500]), w=pk(WHO); return {v:Q(n),story:w+' records a click with a small microphone in each ear at '+AT()+': it reaches one '+n+' microseconds before the other.'}; });
S('21·bio4.s_mics','21·bio4','microseconds','a clap heard by two microphones',()=>{ const n=pk([1000,2000,4000,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets two microphones some metres apart on a field at '+AT()+' and claps: the sound reaches one '+n.toLocaleString('en-US')+' microseconds before the other.'}; });
S('21·bio4.s_eye','21·bio4','metres','an eye above a field',()=>{ const c=pk([[Q(3,2),'1.5'],[Q(8,5),'1.6'],[Q(9,5),'1.8'],[Q(2),'2'],[Q(6,5),'1.2']]), w=pk(WHO); return {v:c[0],story:w+' stands on a flat field at '+AT()+' with an eye '+c[1]+' metres above the ground.'}; });
