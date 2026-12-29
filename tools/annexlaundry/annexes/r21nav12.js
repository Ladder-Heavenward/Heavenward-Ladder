/* 21·nav12 Does the Survey Close? (navigation, rung 21). Techniques: mirror-square, tape, parts-sharing, detour, loop-in-space,
   wire-triangle, written-boundary, evidence, parallel, touching-line. Numbers only from the page: two mirrors 45° apart turn a ray
   2 × 45°; a reading along a slope θ is cut to L cos θ; a leg's share of the east gap is the gap times its part's size over the sum
   of sizes (0.12 × 110.04/460.06); a leg d at a off the course is d sin a off the line, and the leg back steering b off is the offset
   over sin b (55.6/sin 67.5°); east part L cos φ sin θ; the angle at the far wire is the small angle times the near distance over the
   spacing (30″ × 3.2/4 = 24″); ten square chains make an acre (80: 8); a lost corner is set at the deed's share of the measured length
   (20 × 35.35/35); a touching line from d is √(d² − r²) long; a chain one inch too long sets the corner one inch further for every
   chain (80 chains: 80 inches). Slopes, bearings and steering angles with sines and cosines from whole-number right triangles, and
   distances in such triangles, are made-up cases so the trig and the roots come out exact.
   No link: the parallel technique's offset carries R ÷ tan 40° and a root; the tape's warmth and pull corrections come out at
   tenths of a millimetre that the card writing cannot keep exactly. */
//@nl
const W3_r21nav12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav12=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* mirror-square: two mirrors fixed at an angle turn every ray that bounces off both by twice that angle */
nl('21·nav12.mirror',{cite:'the mirror-square technique',mk:()=>({}),
  say:(p,x,nm)=>'two mirrors are fixed '+nm+' degrees apart in a box; give the angle, in degrees, through which they turn a ray that bounces off both, however the box is held',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||x.p>=90*x.q) return null; const r=qm(x,Q(2)); return ok_r21nav12(r)?r:null; },
  w:x=>W3_r21nav12(qm(x,Q(2)),[['the turn is taken as the angle between the mirrors',x],['the turn is taken as what is left of a half turn',qa(Q(180),qn(qm(x,Q(2))))],['each mirror is taken to turn the ray by twice the angle',qm(x,Q(4))]]),
  ln:(x,p,r)=>'turn = 2 × '+qs(x)+' = '+r});
/* detour: to come back to the line steering b off the course, sail the offset over sin b */
nl('21·nav12.back',{cite:'the detour technique',mk:()=>pick([{s:Q(4,5),c:Q(3,5),ss:'4/5'},{s:Q(3,5),c:Q(4,5),ss:'3/5'},{s:Q(1,2),c:null,ss:'1/2'}]),
  say:(p,x,nm)=>'a ship is '+nm+' miles off the line of its wanted course and steers back toward it at an angle off the course whose sine is '+p.ss+'; give the miles it sails to reach the line',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,p.s); return ok_r21nav12(r)?r:null; },
  w:(x,p)=>W3_r21nav12(qd(x,p.s),[['the offset itself is sailed again',x],['the offset is multiplied by the sine',qm(x,p.s)],[p.c?qd(x,p.c):null,'the cosine is used in place of the sine'],['the offset is doubled, there and back',qm(x,Q(2))]]),
  ln:(x,p,r)=>'leg back = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* wire-triangle: the angle at the far wire is the small angle times the near distance over the wires' spacing */
nl('21·nav12.wire',{cite:'the wire-triangle technique',mk:()=>pick([{c:'3.2',w:'4',k:Q(4,5)},{c:'3',w:'4',k:Q(3,4)},{c:'2',w:'4',k:Q(1,2)},{c:'2.4',w:'4',k:Q(3,5)},{c:'2',w:'3',k:Q(2,3)}]),
  say:(p,x,nm)=>'an instrument set almost in line with two plumb wires '+p.w+' m apart, '+p.c+' m from the nearer, reads '+nm+' seconds of arc between them; give the angle at the far wire, in seconds of arc',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,p.k); return ok_r21nav12(r)?r:null; },
  w:(x,p)=>W3_r21nav12(qm(x,p.k),[['the spacing is set over the near distance',qd(x,p.k)],['the angle at the far wire is taken as the angle read',x],['the far distance is used in place of the near one',qm(x,qa(Q(1),p.k))]]),
  ln:(x,p,r)=>'W₁ = '+qs(x)+' × '+p.c+'/'+p.w+' = '+r});
/* written-boundary: ten square chains make an acre */
nl('21·nav12.acres',{cite:'the written-boundary technique',mk:()=>({}),
  say:(p,x,nm)=>'the corners of a written boundary enclose '+nm+' square chains; ten square chains make an acre: give the acres',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(10)); return ok_r21nav12(r)?r:null; },
  w:x=>W3_r21nav12(qd(x,Q(10)),[['the square chains are multiplied by ten',qm(x,Q(10))],['a hundred square chains are taken as an acre, from the hundred links in a chain',qd(x,Q(100))],['the square chains are taken as acres',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ 10 = '+r});
/* evidence: a lost corner between two found stones is set at the deed's share of the measured length */
nl('21·nav12.corner',{cite:'the evidence technique',mk:()=>pick([{T:40,G:41},{T:50,G:51},{T:20,G:21},{T:30,G:31},{T:60,G:61}]),
  say:(p,x,nm)=>'a deed puts a lost corner '+nm+' chains from a found stone, on a line of '+p.T+' chains to another found stone; on the ground the two stones are '+p.G+' chains apart: give the corner’s distance from the first stone, in chains',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p>=p.T*x.q) return null; const r=qm(x,Q(p.G,p.T)); return ok_r21nav12(r)?r:null; },
  w:(x,p)=>W3_r21nav12(qm(x,Q(p.G,p.T)),[['the deed’s distance is kept over the found stone',x],['the measured length is set under the deed’s',qm(x,Q(p.T,p.G))],['the whole difference is put on this one length',qa(x,Q(p.G-p.T))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.G+'/'+p.T+' = '+r});
/* touching-line: a measure too long by a share sets every point further by that share of its distance */
nl('21·nav12.chain',{cite:'the touching-line technique',mk:()=>pick([{e:Q(2)},{e:Q(3)},{e:Q(1,2)}]),
  say:(p,x,nm)=>'a surveyor’s chain is '+qs(p.e)+' inch'+(p.e.p<=p.e.q?'':'es')+' longer than it should be and every chain measured carries that error; give how many inches beyond its place a corner '+nm+' chains down the line is set',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?(ok_r21nav12(qm(x,p.e))?qm(x,p.e):null):null; },
  w:(x,p)=>W3_r21nav12(qm(x,p.e),[['one inch is taken for each chain, whatever the error',x],['the error is counted once, not for every chain',p.e],['the error is taken off at the far end only, as if shared',qd(qm(x,p.e),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' chains × '+qs(p.e)+' inch = '+r});
sd('21·nav12.counts','21·nav12','mirror angles, offsets, square chains and chains measured',()=>pick([pick([30,40,45]),pick([3,6,12,24]),pick([30,80,120]),pick([10,20,40,80])]));
//@st
const OK_r21nav12=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav12=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav12(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav12=a=>a.p/a.q, isq_r21nav12=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* tape: a reading along a slope to its level part, L cos θ, for slopes whose rise per length along the tape is given */
T('21·nav12.slope','21·nav12','metres','metres','the tape technique',
  q=>{ const c=pk([[7,25],[9,41],[11,61],[8,17]].filter(([a,h])=>F_r21nav12(q.v)>=5&&F_r21nav12(q.v)<=500&&OK_r21nav12(qm(q.v,Q(isq_r21nav12(h*h-a*a),h)),'metres'))); return c?{a:c[0],h:c[1],b:isq_r21nav12(c[1]*c[1]-c[0]*c[0])}:null; },
  p=>'that is a length taped along ground that rises '+p.a+' m for every '+p.h+' m along the tape; only the level part counts on the map, the reading times the cosine of the slope: find the level length in metres',
  (p,x)=>qm(x,Q(p.b,p.h)),
  (p,x)=>V_r21nav12(qm(x,Q(p.b,p.h)),'metres',[[qm(x,Q(p.a,p.h)),'the sine is used, giving the rise'],[x,'the reading is taken as level'],[qm(x,Q(p.h-p.a,p.h)),'the rise is taken straight off the length'],[qd(x,Q(p.b,p.h)),'the reading is divided by the cosine']]));
/* parts-sharing: a leg's east part to its share of the east gap, the gap times the part's size over the sum of all the sizes */
T('21·nav12.share','21·nav12','metres','millimetres','the parts-sharing technique',
  q=>{ const c=pk([[120,480],[80,400],[60,300],[90,360],[100,500],[120,600]].filter(([g,s])=>F_r21nav12(q.v)>=10&&F_r21nav12(q.v)<s/2&&OK_r21nav12(qm(q.v,Q(g,s)),'millimetres'))); return c?{g:c[0],s:c[1]}:null; },
  p=>'that is the size of one leg’s east part in a loop whose east parts miss by '+p.g+' mm, the sizes of all its east parts adding to '+p.s+' m; the angles are the surer readings, so each leg takes the gap times its part’s size over that sum: find this leg’s correction in millimetres',
  (p,x)=>qm(x,Q(p.g,p.s)),
  (p,x)=>V_r21nav12(qm(x,Q(p.g,p.s)),'millimetres',[[Q(p.g),'the whole gap is given to one leg'],[Q(p.g,4),'the gap is shared equally among four legs'],[qm(x,Q(p.g,2*p.s)),'the sum is taken round the loop twice'],[qm(x,Q(p.g*1000,p.s)),'the metres are taken as millimetres in the sum']]));
/* detour: a leg at an angle off the wanted course to how far off the line it carries the ship, d sin a */
T('21·nav12.off','21·nav12','nautical miles','nautical miles','the detour technique',
  q=>{ const c=pk([[Q(3,5),Q(4,5),'3/5'],[Q(4,5),Q(3,5),'4/5'],[Q(1,2),null,'1/2']].filter(([s])=>F_r21nav12(q.v)>=2&&F_r21nav12(q.v)<=500&&OK_r21nav12(qm(q.v,s),'nautical miles'))); return c?{s:c[0],c:c[1],ss:c[2]}:null; },
  p=>'that is a leg sailed at an angle off the wanted course whose sine is '+p.ss+', a headwind letting the ship steer no closer; the leg carries it its length times that sine off the line: find how far off, in nautical miles',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21nav12(qm(x,p.s),'nautical miles',[[p.c?qm(x,p.c):null,'the part along the line is found instead'],[x,'the whole leg is taken as off the line'],[qd(x,p.s),'the leg is divided by the sine'],[qm(x,qm(p.s,p.s)),'the sine is taken twice']]));
/* loop-in-space: a leg read as a length, a bearing and a slope to its east part, L cos φ sin θ */
T('21·nav12.east','21·nav12','metres','metres','the loop-in-space technique',
  q=>{ const c=pk([[Q(24,25),'7/25',Q(3,5),Q(4,5),'3/5',Q(7,25)],[Q(24,25),'7/25',Q(4,5),Q(3,5),'4/5',Q(7,25)],[Q(4,5),'3/5',Q(3,5),Q(4,5),'3/5',Q(3,5)],[Q(4,5),'3/5',Q(4,5),Q(3,5),'4/5',Q(3,5)]].filter(c=>F_r21nav12(q.v)>=2&&F_r21nav12(q.v)<=200&&OK_r21nav12(qm(q.v,qm(c[0],c[2])),'metres'))); return c?{c:c[0],ps:c[1],s:c[2],n:c[3],bs:c[4],sp:c[5]}:null; },
  p=>'that is the length of a leg in a cave, read down a slope whose sine is '+p.ps+' on a bearing east of north whose sine is '+p.bs+'; the leg goes its length times the cosine of the slope times the sine of the bearing east: find its east part in metres',
  (p,x)=>qm(x,qm(p.c,p.s)),
  (p,x)=>V_r21nav12(qm(x,qm(p.c,p.s)),'metres',[[qm(x,p.s),'the slope is not cut off'],[qm(x,qm(p.c,p.n)),'the north part is found instead'],[qm(x,p.c),'the level part is given, the bearing left out'],[qm(x,qm(p.sp,p.s)),'the sine of the slope is used in place of its cosine']]));
/* touching-line: a point's distance from a circle's centre to the line that just touches the circle, √(d² − r²) */
T('21·nav12.touch','21·nav12','kilometres','kilometres','the touching-line technique',
  (q,c)=>{ const n=wh_r21nav12(q.v); if(!n||n<5||n>300) return null; const rs=[]; for(let r=2;r<n;r++){ const t=isq_r21nav12(n*n-r*r); if(t&&t>0) rs.push([r,t]); } const r=pk(rs); return r?{r:r[0],t:r[1]}:null; },
  p=>'that is the distance from a point to a town, and a boundary is to run from the point straight to just touch a circle of '+p.r+' km round the town; the touching line is square to the radius where it touches: find its length in kilometres',
  (p,x)=>Q(p.t),
  (p,x)=>V_r21nav12(Q(p.t),'kilometres',[[Q(x.p-p.r),'the radius is taken straight off the distance'],[x,'the distance to the town is taken as the line'],[Q(x.p+p.r),'the radius is added'],[Q(p.r),'the radius is taken as the line']]),{par:1});
const wh_r21nav12=a=>a&&a.q===1&&a.p>0?a.p:null;
//@src
S('21·nav12.s_tape','21·nav12','metres','a taped length on a slope',()=>{ const n=pk([25,30,50,100]), w=pk(WHO); return {v:Q(n),story:w+' tapes a line down a hillside at '+AT()+': '+n+' m along the tape.'}; });
S('21·nav12.s_leg','21·nav12','nautical miles','a leg against a headwind',()=>{ const n=pk([10,20,25,50,100]), w=pk(WHO); return {v:Q(n),story:w+' logs a leg sailed off course against a headwind near '+AT()+': '+n+' nautical miles.'}; });
