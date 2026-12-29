/* 21·cvl How Do You Peg Out a Curve and a Closed Loop? (civil engineering, rung 21). Techniques: offset, drawing-board, height, loop,
   gap-sharing, two-hair, three-mark, bend, easing, crest, lane-swap. Numbers only from the page: offsets every 20 m of 0, 8, 12, 11, 6, 0
   (740 m²); 1 to 500 on the board (40 m to 8 cm); height = level distance × (tan up + tan down); a leg goes d sin θ east and d cos θ north;
   a gap shared as gap × leg ÷ loop (408 m, 0.07 and 0.26 m); level distance 100 s cos² θ, rise 50 s sin 2θ; r = AB/(2 sin θ); T = R tan(Δ/2),
   turn off the straight s/(2R); easing offset s³/(6RE) (R = 300, E = 60: 0.25 m at 30 m, 2 m at 60 m); crest top at g₁L/(g₁ − g₂)
   (4 in 100 and 2 in 100 down over 200 m). Angles are taken where their sines, cosines and tangents are exact (3-4-5 triangles);
   other offsets, scales, loops, radii and grades are cases.
   No link: the lane-swap's 2π × 4 and π(26 + 30) are never exact. */
//@st
const PR_r21cvl=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21cvl={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21cvl=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21cvl){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21cvl[b]) continue; const [lo,hi]=BS_r21cvl[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21cvl=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21cvl(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* offset: metres between square offsets to square metres between line and boundary, by the strip sum */
T('21·cvl.offset','21·cvl','metres','square metres','the offset technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>50) return null; const C=pk([[[0,8,12,11,6,0]],[[4,9,12,10,6]],[[2,5,7,6,4,2]],[[6,10,14,12,8]]].map(a=>a[0]).filter(o=>{ const t=o.slice(1,-1).reduce((a,b)=>a+b,0)+(o[0]+o[o.length-1])/2; return OK_r21cvl(qm(q.v,Q(2*t,2)),'square metres'); })); if(!C) return null;
    const inner=C.slice(1,-1).reduce((a,b)=>a+b,0), ends=C[0]+C[C.length-1]; return {o:C,inner,ends,t:Q(2*inner+ends,2)}; },
  p=>'that is the spacing along a measured line at which square offsets are taped out to a boundary, reading '+p.o.join(', ')+' m; the area between line and boundary is the strip sum, the spacing times the offsets with the two end ones halved: find it in square metres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21cvl(qm(x,p.t),'square metres',[[qm(x,Q(p.inner+p.ends)),'the end offsets are counted whole'],[qm(x,Q(p.inner)),'the end offsets are left out'],[qm(x,qd(p.t,Q(2))),'every offset is halved'],[qm(x,Q(2*p.inner+p.ends)),'each strip is taken as the spacing times the sum of its two offsets, not their average'],[qm(x,Q(Math.max(...p.o)*(p.o.length-1))),'the largest offset is taken across the whole line']]));
/* drawing-board: metres on the ground to centimetres on the sheet, at 1 to S */
T('21·cvl.board','21·cvl','metres','centimetres','the drawing-board technique',
  q=>{ if(qf(q.v)>2000) return null; const S=pk([200,250,500,1000].filter(S=>OK_r21cvl(qm(q.v,Q(100,S)),'centimetres')&&qf(q.v)*100/S>=0.5&&qf(q.v)*100/S<=60)); return S?{S}:null; },
  p=>'that is a distance taped along a sighted ray on the ground, to be drawn on a set drawing board at 1 to '+p.S+': find its length on the sheet in centimetres',
  (p,x)=>qm(x,Q(100,p.S)),
  (p,x)=>V_r21cvl(qm(x,Q(100,p.S)),'centimetres',[[qd(x,Q(p.S)),'the length is left in metres and read as centimetres'],[qm(x,Q(1000,p.S)),'millimetres are taken for centimetres'],[qm(x,Q(10,p.S)),'a metre is taken as 10 cm'],[qd(Q(p.S),x),'the scale is turned upside down']]));
/* height: metres of level distance to metres of height, distance × (tan up + tan down) */
T('21·cvl.height','21·cvl','metres','metres','the height technique',
  (q,c)=>{ if(qf(q.v)<2||qf(q.v)>500) return null; const C=[]; [[Q(3,4),Q(3,5)],[Q(4,3),Q(4,5)],[Q(1,2),null]].forEach(u=>[Q(1,12),Q(1,20),Q(1,10),Q(1,6)].forEach(d=>{ if(OK_r21cvl(qm(q.v,qa(u[0],d)),'metres')) C.push([u,d]); }));
    const c0=pk(C); return c0?{tu:c0[0][0],su:c0[0][1],td:c0[1]}:null; },
  p=>'that is the level distance to a mast; the sight to its top rises at the angle whose tangent is '+qs(p.tu)+', and the sight to its foot falls at the angle whose tangent is '+qs(p.td)+'; the height above the eye is the level distance times the tangent up, and the foot below adds the distance times the tangent down: find the mast’s height in metres',
  (p,x)=>qm(x,qa(p.tu,p.td)),
  (p,x)=>V_r21cvl(qm(x,qa(p.tu,p.td)),'metres',[[qm(x,p.tu),'the part below the eye is forgotten'],[p.su?qm(x,qa(p.su,p.td)):null,'the sine is used with a level distance'],[qm(x,qa(p.tu,qn(p.td))),'the part below the eye is taken away'],[qd(x,qa(p.tu,p.td)),'the distance is divided by the tangents']]));
/* loop: metres of a leg to metres east or north, d sin θ or d cos θ */
T('21·cvl.leg','21·cvl','metres','metres','the loop technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>2000) return null; const C=pk([[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5','east'],[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5','north'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5','east'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5','north']].filter(([s,co,b,d])=>OK_r21cvl(qm(q.v,d==='east'?s:co),'metres')));
    return C?{s:C[0],c:C[1],b:C[2],d:C[3]}:null; },
  p=>'that is the length of a leg of a loop survey, run on a bearing '+p.b+', measured from north turning toward east; the leg goes its length times the sine of the bearing east and times the cosine north: find how far it goes '+p.d+', in metres',
  (p,x)=>qm(x,p.d==='east'?p.s:p.c),
  (p,x)=>{ const k=p.d==='east'?p.s:p.c, o=p.d==='east'?p.c:p.s; return V_r21cvl(qm(x,k),'metres',[[o?qm(x,o):null,'the sine and cosine are swapped'],[x,'the whole leg is taken'],[qd(x,k),'the leg is divided by the '+(p.d==='east'?'sine':'cosine')],[p.s&&p.c?qm(x,qa(p.s,p.c)):null,'the east and north parts are added']]); });
/* gap-sharing: metres of a leg to metres of its correction, gap × leg ÷ loop */
T('21·cvl.share','21·cvl','metres','metres','the gap-sharing technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>1000) return null; const C=[]; [400,500,600,800,1000].forEach(L=>{ if(qf(q.v)>=L/2) return; [[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(3,10),'0.3'],[Q(2,5),'0.4']].forEach(g=>{ if(OK_r21cvl(qm(q.v,qd(g[0],Q(L))),'metres')) C.push([L,g]); }); });
    const c0=pk(C); return c0?{L:c0[0],g:c0[1][0],gs:c0[1][1],n:pk([4,5])}:null; },
  p=>'that is the length of one leg of a loop of '+p.n+' legs and '+p.L+' m in all, whose east parts add to '+p.gs+' m instead of nothing; the gap is shared by length, each leg taking the gap times its length over the loop’s: find this leg’s east correction in metres',
  (p,x)=>qm(x,qd(p.g,Q(p.L))),
  (p,x)=>V_r21cvl(qm(x,qd(p.g,Q(p.L))),'metres',[[qd(p.g,Q(p.n)),'the gap is shared equally among the legs'],[p.g,'the whole gap is put on this leg'],[qd(qm(p.g,Q(p.L)),x),'the ratio is turned upside down'],[qm(x,qd(p.g,Q(2*p.L))),'the gap is halved first']]));
/* two-hair: metres of staff between the hairs to metres of level distance or rise, 100 s cos² θ or 50 s sin 2θ */
T('21·cvl.hair','21·cvl','metres','metres','the two-hair technique',
  (q,c)=>{ if(qf(q.v)<0.05||qf(q.v)>4) return null; const C=pk([['level distance','on a level sight',Q(100),[[Q(1000),'the stretch is taken in millimetres'],[Q(50),'the constant is halved'],[Q(1),'the constant of 100 is left out']]],
      ['level distance','on a sight tilted up at the angle whose cosine is 4/5',Q(64),[[Q(100),'the tilt is ignored'],[Q(80),'the cosine is used once, not squared'],[Q(36),'the sine is squared, not the cosine']]],
      ['rise','on a sight tilted up at the angle whose sine is 3/5 and cosine 4/5',Q(48),[[Q(60),'the rise is taken as 100 s times the sine'],[Q(96),'the half is left off'],[Q(64),'the level distance is given, not the rise']]]].filter(a=>OK_r21cvl(qm(q.v,a[2]),'metres')));
    return C?{what:C[0],how:C[1],k:C[2],w:C[3]}:null; },
  p=>'that is the stretch of an upright staff read between the two short hairs of a levelling telescope whose constant is 100, '+p.how+'; '+(p.what==='rise'?'the rise is half the constant times the stretch times the sine of twice the tilt, sin 2θ = 2 sin θ cos θ':p.k.p===100?'the level distance is the constant times the stretch':'the level distance is the constant times the stretch times the square of the cosine of the tilt')+': find the '+p.what+' in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21cvl(qm(x,p.k),'metres',p.w.map(([k,why])=>[qm(x,k),why])));
/* three-mark: metres between two known marks to metres of radius of the circle the observer stands on, AB ÷ (2 sin θ) */
T('21·cvl.mark','21·cvl','metres','metres','the three-mark technique',
  (q,c)=>{ if(qf(q.v)<10||qf(q.v)>3000) return null; const C=pk([[Q(3,5),Q(4,5),'at an angle whose sine is 3/5'],[Q(4,5),Q(3,5),'at an angle whose sine is 4/5']].filter(([s])=>OK_r21cvl(qd(q.v,qm(Q(2),s)),'metres'))); return C?{s:C[0],c:C[1],a:C[2]}:null; },
  p=>'that is the distance between two known marks, which an observer at an unknown point sees '+p.a+'; every point that sees them so lies on one circle through them, whose chord between them is twice its radius times the sine of that angle: find the circle’s radius in metres',
  (p,x)=>qd(x,qm(Q(2),p.s)),
  (p,x)=>V_r21cvl(qd(x,qm(Q(2),p.s)),'metres',[[qd(x,p.s),'the 2 is left out'],[p.c?qd(x,qm(Q(2),p.c)):null,'the cosine is used for the sine'],[qd(qm(x,p.s),Q(2)),'the chord is multiplied by the sine'],[qd(x,Q(2)),'the chord is taken as a diameter']]));
/* bend: metres of radius to metres of tangent length, R tan(Δ/2) */
T('21·cvl.tangent','21·cvl','metres','metres','the bend technique',
  (q,c)=>{ if(qf(q.v)<20||qf(q.v)>3000) return null; const C=pk([[Q(3,4),Q(1,3)],[Q(4,3),Q(1,2)],[Q(5,12),Q(1,5)],[Q(12,5),Q(2,3)]].filter(([t,h])=>OK_r21cvl(qm(q.v,h),'metres'))); return C?{t:C[0],h:C[1]}:null; },
  p=>'that is the radius of a circular bend joining two straights that turn by the angle whose tangent is '+qs(p.t)+', so that half the turn has tangent '+qs(p.h)+'; the bend starts and ends the radius times the tangent of half the turn from where the straights meet: find that tangent length in metres',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r21cvl(qm(x,p.h),'metres',[[qm(x,p.t),'the whole turn is used, not half'],[qm(x,qm(Q(2),p.h)),'the two tangent lengths are taken together'],[qd(x,p.h),'the radius is divided by the tangent']]));
/* bend: metres along the arc to radians turned off the straight, s/(2R) */
T('21·cvl.deflect','21·cvl','metres','radians','the bend technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>500) return null; const R=pk([20,25,40,50,60,100,150,200,250,300,500].filter(R=>OK_r21cvl(qd(q.v,Q(2*R)),'radians'))); return R?{R}:null; },
  p=>'that is the distance along a circular bend of radius '+p.R+' m from its start to a peg; the chord to the peg turns off the straight by half the angle at the centre, which is the arc over the radius: find the turn off the straight in radians',
  (p,x)=>qd(x,Q(2*p.R)),
  (p,x)=>V_r21cvl(qd(x,Q(2*p.R)),'radians',[[qd(x,Q(p.R)),'the angle at the centre is used'],[qd(Q(2*p.R),x),'the arc and the radius are swapped'],[qd(x,Q(4*p.R)),'the angle is halved twice'],[qd(x,Q(p.R,2)),'the arc is doubled over the radius']]));
/* easing: metres from the start of an easing curve to metres off the straight, s³/(6RE) */
T('21·cvl.easing','21·cvl','metres','metres','the easing technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>120) return null; const s3=qm(qm(q.v,q.v),q.v); const C=pk([[300,60],[200,60],[250,48],[100,60],[400,45],[150,40]].filter(([R,E])=>qf(q.v)<=E&&OK_r21cvl(qd(s3,Q(6*R*E)),'metres'))); return C?{R:C[0],E:C[1],s3}:null; },
  p=>'that is the distance from the start of an easing curve '+p.E+' m long, whose bend grows in step with distance from 0 to that of a circle of radius '+p.R+' m; it leaves the straight by the cube of the distance over six times the radius times the length: find how far it is off the straight, in metres',
  (p,x)=>qd(p.s3,Q(6*p.R*p.E)),
  (p,x)=>V_r21cvl(qd(p.s3,Q(6*p.R*p.E)),'metres',[[qd(qm(x,x),Q(2*p.R*p.E)),'the direction, s²/(2RE), is given for the offset'],[qd(p.s3,Q(2*p.R*p.E)),'the 6 is taken as 2'],[qd(p.s3,Q(p.R*p.E)),'the 6 is left out'],[qd(qm(x,x),Q(6*p.R*p.E)),'the distance is squared, not cubed']]));
/* crest: metres of vertical curve to metres along it to the top, g₁L/(g₁ − g₂) */
T('21·cvl.crest','21·cvl','metres','metres','the crest technique',
  (q,c)=>{ if(qf(q.v)<20||qf(q.v)>2000) return null; const C=pk([[4,2],[3,3],[5,3],[2,4],[6,2],[3,1]].filter(([a,b])=>OK_r21cvl(qm(q.v,Q(a,a+b)),'metres'))); return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the length of a curve joining a road climbing at '+p.a+' in 100 to one falling at '+p.b+' in 100, its slope changing by the same amount every metre; its top is where the slope is zero, at the first grade times the length over the change of grade: find how far along the curve the top is, in metres',
  (p,x)=>qm(x,Q(p.a,p.a+p.b)),
  (p,x)=>V_r21cvl(qm(x,Q(p.a,p.a+p.b)),'metres',[[qd(x,Q(2)),'the top is taken at the middle'],[p.a>p.b?qm(x,Q(p.a,p.a-p.b)):null,'the falling grade’s sign is dropped'],[qm(x,Q(p.b,p.a+p.b)),'the grades are swapped'],[qm(x,Q(p.a+p.b,p.a)),'the fraction is turned upside down'],[qm(x,Q(p.a,2*(p.a+p.b))),'the length is halved first'],[x,'the top is taken at the end']]));
//@src
S('21·cvl.s_leg','21·cvl','metres','a taped length',()=>{ const n=pk([20,40,60,80,100,120,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' tapes a length on level ground at '+AT()+': '+n+' metres.'}; });
S('21·cvl.s_bend','21·cvl','metres','a road bend’s radius',()=>{ const n=pk([100,150,200,300,500]), w=pk(WHO); return {v:Q(n),story:w+' is given the radius of a road bend to peg out at '+AT()+': '+n+' metres.'}; });
