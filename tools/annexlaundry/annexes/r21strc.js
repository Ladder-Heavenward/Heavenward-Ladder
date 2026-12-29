/* 21·strc How Is a Curved Vault Laid Out From Flat Drawings? (structural, rung 21). Techniques: corner-sail, corner-arch,
   pushed-triangle, one-length, fold-flat, winding-course, square-crossing. Numbers only from the page: the corner-sail sphere has
   radius s/√2, so R² = s²/2 (36/2 = 18 for the 6 m room); each round of corner arches doubles the sides (4, 8, 16); twenty triangles
   each cut in four; a strut is a chord c = 2R sin(θ/2); one-length depth j L cos β, 10 + 4 · 20 = 90 struts (n² − n for n round the
   top); a tilted face drawn short by the cosine of its tilt; an arc rolled out is rθ; the face's wave height R tan φ; skew span W/cos φ,
   sideways move W sin φ + 2R(1 − cos φ). Rooms, radii, struts, tilts, slants and stone angles are made-up cases; trig only at exact
   values (60° and the 3-4-5 and 5-12-13 triangles); a stone's angle in radians is a made-up fraction, never π.
   No link: the corner-arch leg s/(2 + √2) and side s(√2 − 1), the chord factors A and B (golden ratio), the rhombus angle, the course
   slope 2 tan φ/π and the S road's extra length 2R(φ − sin φ) are never exact. */
//@nl
const W_r21strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* corner-sail: the sphere through a square room's corners has radius half the diagonal, so its square is s²/2 */
nl('21·strc.sphere',{cite:'the corner-sail technique',mk:()=>({}),
  say:(p,x,nm)=>'a square room has walls '+nm+' m long, and a dome is carried on corner sails cut from the sphere centred over the middle of the room at the top of the walls and passing through its corners; give the square of that sphere’s radius, in square metres',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40&&n*n%2===0?Q(n*n/2):null; },
  w:x=>{ const n=wh(x); return W_r21strc(Q(n*n/2),[['the ring’s radius, half the side, is taken for the sphere’s',Q(n*n,4)],['the side is taken as the radius',Q(n*n)],['the whole diagonal is taken as the radius, not half of it',Q(2*n*n)]]); },
  ln:(x,p,r)=>'R = half the diagonal: R² = ('+qs(x)+'² + '+qs(x)+'²) ÷ 4 = '+r});
/* corner-arch: each round of arches across every corner doubles the sides of the room's top */
nl('21·strc.sides',{cite:'the corner-arch technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the top of a room has '+nm+' equal sides, and each round of small arches built across every corner doubles the sides; give the sides after '+p.k+' round'+(p.k===1?'':'s'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n*Math.pow(2,p.k)<=999?Q(n*Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const n=wh(x), r=n*Math.pow(2,p.k); return W_r21strc(Q(r),[['four sides are taken to be added each round',Q(n+4*p.k)],['the sides are multiplied by one more than the rounds',Q(n*(p.k+1))],['one round too many is counted',Q(2*r)],['one round too few is counted',Q(r/2)]]); },
  ln:(x,p,r)=>qs(x)+' × 2'+['','','²','³'][p.k]+' = '+r});
/* pushed-triangle: a solid of F triangles, each cut in four, has 3 · 4F ÷ 2 = 6F struts, each strut shared by two small triangles */
nl('21·strc.struts',{cite:'the pushed-triangle technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid has '+nm+' triangle faces with its corners on one sphere, and each face is cut into four by joining the midpoints of its sides before they are pushed out; give the struts of the whole round dome, each strut a side shared by two small triangles',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&6*n<=999?Q(6*n):null; },
  w:x=>{ const n=wh(x); return W_r21strc(Q(6*n),[['each small triangle’s three sides are counted, the shared ones twice',Q(12*n)],['the struts of the uncut solid are counted',Q(3*n/2)],['the small triangles are counted, not their sides',Q(4*n)]]); },
  ln:(x,p,r)=>'3 × 4 × '+qs(x)+' ÷ 2 = '+r});
/* one-length: n struts round the top built down to the widest ring, n/2 runs down: n + (n/2 − 1) · 2n = n² − n struts */
nl('21·strc.zome',{cite:'the one-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a dome of one strut length has '+nm+' struts round its top; each band of rhombi below adds twice that many, and it is built down to its widest ring, reached by runs of half that many struts; give all its struts',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=30?Q(n*n-n):null; },
  w:x=>{ const n=wh(x); return W_r21strc(Q(n*n-n),[['one band too many is counted',Q(n*n+n)],['each band is taken to add only as many struts as the top',Q(n*n/2)],['the top’s struts are counted again as a band',Q(n*n)]]); },
  ln:(x,p,r)=>qs(x)+' + ('+qs(x)+' ÷ 2 − 1) × 2 × '+qs(x)+' = '+r});
sd('21·strc.counts','21·strc','room sides, faces and struts',()=>pick([pick([4,6,8,10,12]),pick([4,8,20]),pick([6,8,10,12])]));
//@st
const D_r21strc=v=>{ let m=v.p/v.q; if(!(m>0)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const ok_r21strc=v=>nice(v)&&D_r21strc(v)&&v.p/v.q<=99999;
const V_r21strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!ok_r21strc(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const TRI_r21strc=[[3,4,5],[4,3,5],[5,12,13],[12,5,13]];
/* pushed-triangle: metres of dome radius to metres of strut, a chord c = 2R sin(θ/2) */
T('21·strc.chord','21·strc','metres','metres','the pushed-triangle technique',
  q=>{ const t=pk(TRI_r21strc.filter(([a,b,h])=>qf(q.v)<=100&&ok_r21strc(qm(q.v,Q(2*a,h))))); return t?{a:t[0],b:t[1],h:t[2]}:null; },
  p=>'that is the radius of a dome of straight struts, every joint on one sphere; one strut faces an angle at the centre whose half has sine '+p.a+'/'+p.h+' and cosine '+p.b+'/'+p.h+', and a chord is twice the radius times the sine of half the angle it faces: find the strut’s length in metres',
  (p,x)=>qm(x,Q(2*p.a,p.h)),
  (p,x)=>V_r21strc(qm(x,Q(2*p.a,p.h)),[[qm(x,Q(p.a,p.h)),'the 2 is left out'],[qm(x,Q(2*p.b,p.h)),'the cosine of the half angle is used for its sine'],[qm(x,Q(2)),'the strut is taken across the whole sphere'],[x,'pushing out is taken to keep every strut the radius long']]));
/* one-length: metres of strut to metres of depth of the ring reached by a run of j struts, j L cos β */
T('21·strc.depth','21·strc','metres','metres','the one-length technique',
  q=>{ const o=[]; [[Q(1,2),'60°, so its cosine is 1/2',null],[Q(3,5),'an angle whose cosine is 3/5',Q(4,5)],[Q(4,5),'an angle whose cosine is 4/5',Q(3,5)]].forEach(([c,cs,s])=>[2,3,4,5].forEach(j=>{ const v=qm(q.v,qm(c,Q(j))); if(!qe(qm(c,Q(j)),Q(1))&&qf(q.v)<=20&&ok_r21strc(v)) o.push({c,cs,s,j}); })); return o.length?pk(o):null; },
  p=>'that is the length of every strut of a dome of one strut length; each strut is tilted from upright by '+p.cs+', and runs of '+p.j+' consecutive struts from the top reach one level ring: find how far below the top that ring lies, in metres',
  (p,x)=>qm(x,qm(p.c,Q(p.j))),
  (p,x)=>V_r21strc(qm(x,qm(p.c,Q(p.j))),[[qm(x,Q(p.j)),'the tilt is forgotten, each strut taken as upright'],[qm(x,p.c),'only one strut of the run is counted'],[p.s?qm(x,qm(p.s,Q(p.j))):null,'the sine of the tilt is used, which gives the outward reach'],[qm(x,qm(p.c,Q(p.j+1))),'one strut too many is counted in the run']]));
/* fold-flat: metres a tilted face is drawn across its tilt to its true metres, drawn ÷ cos of the tilt */
T('21·strc.fold','21·strc','metres','metres','the fold-flat technique',
  q=>{ const c=pk([[Q(1,2),'60°, whose cosine is 1/2',null],[Q(3,5),'an angle whose cosine is 3/5',Q(4,5)],[Q(4,5),'an angle whose cosine is 4/5',Q(3,5)],[Q(5,13),'an angle whose cosine is 5/13',Q(12,13)],[Q(12,13),'an angle whose cosine is 12/13',Q(5,13)]].filter(c=>qf(q.v)<=50&&ok_r21strc(qd(q.v,c[0])))); return c?{c:c[0],cs:c[1],s:c[2]}:null; },
  p=>'that is the width of a stone’s joint as drawn from above, across its tilt; the joint is tilted from level by '+p.cs+', and a tilted face is drawn short by the cosine of its tilt (21b5): fold it flat and find its true width in metres',
  (p,x)=>qd(x,p.c),
  (p,x)=>V_r21strc(qd(x,p.c),[[qm(x,p.c),'the cosine multiplies, drawing it shorter still'],[x,'the drawn width is taken as the true width'],[p.s?qd(x,p.s):null,'the sine of the tilt is used for its cosine'],[qd(x,qm(p.c,p.c)),'the cosine is divided out twice']]));
/* fold-flat: metres of a stone's inner radius to metres of its inner face rolled out, an arc rθ, θ in radians */
T('21·strc.roll','21·strc','metres','metres','the fold-flat technique',
  q=>{ const c=pk([[Q(1,5),'1/5'],[Q(1,4),'1/4'],[Q(1,3),'1/3'],[Q(1,2),'1/2'],[Q(3,10),'3/10'],[Q(2,5),'2/5']].filter(c=>qf(q.v)<=50&&ok_r21strc(qm(q.v,c[0])))); return c?{t:c[0],ts:c[1]}:null; },
  p=>'that is the inner radius of an arch whose stones each fill '+p.ts+' of a radian of the turn; the inner face curves one way only, so it rolls out flat and its arc becomes a straight length rθ (21j3): find that length in metres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21strc(qm(x,p.t),[[qm(x,qm(p.t,Q(2))),'the diameter is used, not the radius'],[qd(x,p.t),'the radius is divided by the angle'],[qm(x,qm(p.t,Q(1,2))),'half the angle is used, as for a chord'],[qa(x,p.t),'the angle is added to the radius']]));
/* winding-course: metres of arch radius to metres of the face's wave height on the rolled-out vault, R tan φ */
T('21·strc.wave','21·strc','metres','metres','the winding-course technique',
  q=>{ const t=pk(TRI_r21strc.filter(([a,b,h])=>qf(q.v)<=100&&ok_r21strc(qm(q.v,Q(a,b))))); return t?{a:t[0],b:t[1],h:t[2]}:null; },
  p=>'that is the radius of a half-circle arch that crosses its canal at a slant from square whose tangent is '+p.a+'/'+p.b+'; rolled out flat, the arch’s face edge is the wave −R tan φ cos(s/R): find the wave’s height in metres',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r21strc(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the tangent is turned over'],[qm(x,Q(2*p.a,p.b)),'the whole rise from one foot to the other is given'],[qm(x,Q(p.a,p.h)),'the sine of the slant is used for its tangent'],[x,'the slant is left out']]));
/* square-crossing: metres of stream width to metres of skew span along the road, W ÷ cos φ */
T('21·strc.skew','21·strc','metres','metres','the square-crossing technique',
  q=>{ const t=pk(TRI_r21strc.filter(([a,b,h])=>qf(q.v)<=100&&ok_r21strc(qm(q.v,Q(h,b))))); return t?{a:t[0],b:t[1],h:t[2]}:null; },
  p=>'that is the width of a stream, measured square across it, that a road meets at a slant from square whose cosine is '+p.b+'/'+p.h+': find the span of a skew arch measured along the road, in metres',
  (p,x)=>qm(x,Q(p.h,p.b)),
  (p,x)=>V_r21strc(qm(x,Q(p.h,p.b)),[[qm(x,Q(p.b,p.h)),'the cosine multiplies instead of dividing'],[x,'the span is taken as the stream’s width'],[qm(x,Q(p.h,p.a)),'the sine of the slant is used for its cosine']]));
/* square-crossing: metres of stream width to metres the S road moves sideways, W sin φ + 2R(1 − cos φ) */
T('21·strc.side','21·strc','metres','metres','the square-crossing technique',
  (q,c)=>{ const o=[]; [[3,4,5],[4,3,5],[5,12,13]].forEach(([a,b,h])=>[20,30,40,50,60].forEach(R=>{ const v=qa(qm(q.v,Q(a,h)),Q(2*R*(h-b),h)); if(qf(q.v)<=60&&ok_r21strc(v)) o.push({a,b,h,R}); })); return o.length?pk(o):null; },
  p=>'that is the width of a stream that a road meets at a slant from square whose sine is '+p.a+'/'+p.h+' and cosine '+p.b+'/'+p.h+'; the road is bent on two curves of radius '+p.R+' m to cross square and bent back, so it moves sideways by the width times the sine plus twice the radius times one less the cosine: find that sideways move in metres',
  (p,x)=>qa(qm(x,Q(p.a,p.h)),Q(2*p.R*(p.h-p.b),p.h)),
  (p,x)=>V_r21strc(qa(qm(x,Q(p.a,p.h)),Q(2*p.R*(p.h-p.b),p.h)),[[qm(x,Q(p.a,p.h)),'the curves are left out'],[Q(2*p.R*(p.h-p.b),p.h),'the bridge is left out'],[qa(qm(x,Q(p.a,p.h)),Q(p.R*(p.h-p.b),p.h)),'only one curve is counted'],[qa(qm(x,Q(p.a,p.h)),Q(2*p.R*p.b,p.h)),'the cosine is used where one less the cosine belongs']]),{par:1});
//@src
S('21·strc.s_room','21·strc','metres','a square room to roof',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' draws a square garden pavilion at '+AT()+': its walls are '+n+' m long.'}; });
S('21·strc.s_stream','21·strc','metres','a stream to bridge',()=>{ const n=pk([5,6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' measures a stream where an old road meets it at '+AT()+': it is '+n+' m wide, square across.'}; });
