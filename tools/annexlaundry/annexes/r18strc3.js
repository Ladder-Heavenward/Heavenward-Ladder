/* 18·strc3 How Were Arches, Columns and Walls Laid Out With Compass and Rule? (structural engineering, rung 18). Techniques:
   two-centre, one-centre, smooth-join, touching-circle, ring, module, swell. Numbers only from the page: a pointed arch rising
   upright has R = (s²/4 + h²)/s (span 1.6, rise 1.2: R 1.3); one centre on the middle line, R = (s²/4 + h²)/(2h) (3 and 0.5: 2.5,
   centre 2 m below the springing line); arcs joined without a kink have centres the difference of the radii apart; six equal lobes in a
   circle of radius R have r = R/3; a front of width W with n columns and gaps of g diameters sets D = W/(n + (n − 1)g), gaps close-set
   1½, two-wide 2, well-set 2¼, wide-set 3, far-set 4; heights about 7, 8, 9 and 10 diameters. Other rises as shares of the span are
   made-up cases. Units: metres only (no new unit).
   No link: touching-circle (its one exact case, the eye a quarter of the span, belongs to one layout; others give roots); the swell
   (half-widths are square roots); the ring for three and four lobes (roots of 3 and 2). */
//@st
const B_r18strc3=BigInt, PR_r18strc3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18strc3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18strc3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18strc3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18strc3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18strc3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18strc3(Math.round(v.p)), d=B_r18strc3(v.q); if(k>=0) n*=B_r18strc3(10)**B_r18strc3(k); else d*=B_r18strc3(10)**B_r18strc3(-k); if(n%d!==B_r18strc3(0)) continue; const t=n/d; if(t>=B_r18strc3(10)&&t<B_r18strc3(10000)) return true; } return false; };
const V_r18strc3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18strc3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18strc3=v=>v.p/v.q;
/* two-centre: a pointed arch's span to the radius of each half, R = (s²/4 + h²)/s, with the rise a set share of the span (walked back too) */
T('18·strc3.point','18·strc3','metres','metres','the two-centre technique',
  q=>{ if(!(q.v.p>0)||F_r18strc3(q.v)>200) return null; const c=pk([Q(3,4),Q(1),Q(2,3),Q(5,6),Q(5,8)].filter(c=>OK_r18strc3(qm(q.v,qa(Q(1,4),qm(c,c))),'metres'))); return c?{c,k:qa(Q(1,4),qm(c,c))}:null; },
  p=>'that is the span of a pointed arch rising upright from its two walls, its rise '+(qe(p.c,Q(1))?'equal to the span':qs(p.c)+' of the span')+'; each half is an arc centred on the springing line, of radius R = (span²/4 + rise²)/span: find R in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r18strc3(qm(x,p.k),[[qm(x,Q(1,2)),'the half circle’s radius, half the span, is used for a pointed arch'],[qm(x,qd(p.k,qm(Q(2),p.c))),'the one-centre rule is used, with twice the rise below'],[x,'the centres are put on the springing points, as for the equilateral arch'],[qm(x,qa(Q(1,2),qm(p.c,p.c))),'the span is halved but not squared with the rise']],'metres'));
/* one-centre: a low arch's span to the radius of its single arc, R = (s²/4 + h²)/(2h) (walked back too) */
T('18·strc3.low','18·strc3','metres','metres','the one-centre technique',
  q=>{ if(!(q.v.p>0)||F_r18strc3(q.v)>200) return null; const c=pk([Q(1,6),Q(1,4),Q(1,3),Q(1,8),Q(3,8)].filter(c=>OK_r18strc3(qm(q.v,qd(qa(Q(1,4),qm(c,c)),qm(Q(2),c))),'metres'))); return c?{c,k:qd(qa(Q(1,4),qm(c,c)),qm(Q(2),c))}:null; },
  p=>'that is the span of a low arch drawn as one arc through both springing points and the crown, its rise '+qs(p.c)+' of the span; the centre is on the middle line, R = (span²/4 + rise²)/(2 × rise) below the crown: find R in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r18strc3(qm(x,p.k),[[qm(x,qa(Q(1,4),qm(p.c,p.c))),'the two-centre rule is used, with the span below'],[qm(x,Q(1,2)),'half the span is taken, as for a half circle'],[qm(x,qa(p.k,qn(p.c))),'the centre’s depth below the springing line is given, not the radius'],[qm(x,qd(qa(Q(1,4),qm(p.c,p.c)),p.c)),'the rise is not doubled below']],'metres'));
/* smooth-join: a large arc's radius to the distance between its centre and a small arc's that joins it without a kink */
T('18·strc3.join','18·strc3','metres','metres','the smooth-join technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18strc3(q.v)>100) return null; const r=pk([Q(1,2),Q(1),Q(2),Q(3,2),Q(2,5),Q(3)].filter(r=>F_r18strc3(q.v)>2*F_r18strc3(r)&&OK_r18strc3(qa(q.v,qn(r)),'metres'))); return r?{r}:null; },
  p=>'that is the radius of a large flat arc of a doorway head; a small arc of radius '+qs(p.r)+' m turns into it without a kink, so the join lies on the line through both centres, at each centre’s own radius from it: find how far apart the two centres are, in metres',
  (p,x)=>qa(x,qn(p.r)),
  (p,x)=>V_r18strc3(qa(x,qn(p.r)),[[qa(x,p.r),'the radii are added, as for arcs touching from outside'],[x,'the small arc’s radius is left out'],[qa(x,qn(qm(p.r,Q(2)))),'the small radius is taken off twice']],'metres'),{par:1});
/* ring: a round window's radius to the radius of six equal lobes touching in a ring inside it, r = R/3 (walked back too) */
T('18·strc3.ring','18·strc3','metres','metres','the ring technique',
  q=>{ if(!(q.v.p>0)||F_r18strc3(q.v)>100) return null; return OK_r18strc3(qd(q.v,Q(3)),'metres')?{}:null; },
  p=>'that is the radius of a round window filled with six equal round lobes in a ring, each touching its two neighbours and the rim; their centres sit at the corners of a hexagon of side twice a lobe’s radius, as far from the middle as the side: find a lobe’s radius in metres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r18strc3(qd(x,Q(3)),[[qd(x,Q(2)),'the lobes are taken to reach the middle'],[qd(x,Q(6)),'the radius is shared among the six lobes'],[qm(x,Q(2,3)),'the distance from the middle to a lobe’s centre is given, not its radius']],'metres'));
/* module: a front's width to the lower diameter of its columns, W/(n + (n − 1)g) */
T('18·strc3.module','18·strc3','metres','metres','the module technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18strc3(q.v)>100) return null; const m=pk([[4,Q(2),'two-wide'],[4,Q(3),'wide-set'],[2,Q(3),'wide-set'],[6,Q(2),'two-wide'],[4,Q(3,2),'close-set'],[3,Q(2),'two-wide'],[5,Q(3,2),'close-set'],[2,Q(4),'far-set'],[4,Q(9,4),'well-set'],[3,Q(4),'far-set']].filter(([n,g])=>OK_r18strc3(qd(q.v,qa(Q(n),qm(Q(n-1),g))),'metres'))); return m?{n:m[0],g:m[1],nm:m[2]}:null; },
  p=>'that is the width of a porch front from the outside of the first column to the outside of the last; it has '+p.n+' columns, '+p.nm+', with gaps of '+qs(p.g)+' lower diameters between the shafts: find the lower diameter in metres',
  (p,x)=>qd(x,qa(Q(p.n),qm(Q(p.n-1),p.g))),
  (p,x)=>V_r18strc3(qd(x,qa(Q(p.n),qm(Q(p.n-1),p.g))),[[qd(x,qm(Q(p.n-1),p.g)),'the shafts themselves are left out'],[qd(x,qm(Q(p.n),qa(Q(1),p.g))),'a gap is counted for every column'],[qd(x,qa(Q(1),qm(Q(p.n-1),p.g))),'the gaps are measured centre to centre'],[qd(x,qa(Q(p.n),p.g)),'only one gap is counted']],'metres'));
/* module: a column's lower diameter to its height, by its kind (walked back too) */
T('18·strc3.height','18·strc3','metres','metres','the module technique',
  q=>{ if(!(q.v.p>0)||F_r18strc3(q.v)>10) return null; const m=pk([[7,'the plainest kind'],[8,'the next kind'],[9,'a kind with scrolls at the top'],[10,'a kind with leaves at the top']].filter(([k])=>OK_r18strc3(qm(q.v,Q(k)),'metres'))); return m?{k:m[0],nm:m[1]}:null; },
  p=>'that is the lower diameter of a column of '+p.nm+', '+p.k+' diameters high, every size of it set as a multiple of that diameter: find its height in metres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r18strc3(qm(x,Q(p.k)),[[qm(x,Q(p.k,2)),'the radius is taken as the unit'],[qd(x,Q(p.k)),'the diameter is divided by the ratio'],[qm(x,Q(p.k+1)),'the next kind’s ratio is read']],'metres'));
//@src
S('18·strc3.s_span','18·strc3','metres','an opening for an arch',()=>{ const n=pk([1.2,1.6,2,2.4,3,3.6,4.8]), w=pk(WHO); return {v:Q(Math.round(n*10),10),story:w+' measures an opening for a new brick arch at '+AT()+': '+n+' metres between the walls.'}; });
S('18·strc3.s_front','18·strc3','metres','a porch front',()=>{ const n=pk([2.6,3.4,4,5.2,6,7]), w=pk(WHO); return {v:Q(Math.round(n*10),10),story:w+' marks out the front of a new porch at '+AT()+': '+n+' metres from end to end.'}; });
