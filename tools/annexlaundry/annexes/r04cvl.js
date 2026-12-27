/* 4·cvl How Do You Carry a Height Across a Site? (civil engineering, rung 4: whole numbers; adding, taking away, comparing, splitting).
   Techniques: water-tube, sight, book, closing, sight-height, two-bank, copy, sighting. Numbers only from the page: corner measures
   1000, 985, 1012 mm; back-sights 1420, 635, 1960 and fore-sights 870, 2105, 1043; the town’s mark at 50000 mm; points read 870, 1210,
   1555; misclosure 3 mm shared 1, 2, 3 over three set-ups; two-bank differences 188 and 212 (readings 1500, 1312, 1632, 1420);
   a course of 65 + 10 = 75 mm; floors 2720 mm apart, risers no taller than 190 (16 of 170); a fall of so many units each hundred
   paces. Errors per course, falls per hundred paces, tilt errors other than 12 mm, wall heights and the smaller staff readings
   (120, 250, 400, 535) are made-up cases, said as cases.
   No link: the book technique checks sums of the readings the sight technique already takes apart, and makes no new amount
   (its last height is the sight-height link’s sum over a whole run). */
//@st
const SUB_r04cvl=(a,b)=>qa(a,qn(b));
const V3_r04cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['courses of brick']='course of brick';
SING['paces']='pace';
/* water-tube: the base under two level marks; the smaller measure down is the higher base */
T('4·cvl.tube','4·cvl','millimetres','millimetres','the water-tube technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||x.p<60||x.p>4000) return null; const d=pk([3,5,8,12,15,20,25,40].filter(d=>d<x.p/2)); return d?{M:x.p-d}:null; },
  p=>'that is the measure down from a level mark to a lumpy base at one corner of a room, the marks carried round by a tube of still water; at another corner the measure down is '+p.M+' millimetres: find how much higher the base is there, in millimetres',
  (p,x)=>SUB_r04cvl(x,Q(p.M)),
  (p,x)=>V3_r04cvl(SUB_r04cvl(x,Q(p.M)),[[qa(x,Q(p.M)),'the two measures are added'],[Q(p.M),'the second measure is taken as the height'],[x,'the first measure is taken as the height'],[SUB_r04cvl(Q(2*p.M),x),'the difference is taken from the second measure']]),{par:1});
/* sight: the back-sight less the fore-sight is the rise to the next point */
T('4·cvl.rise','4·cvl','millimetres','millimetres','the sight technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||x.p<300||x.p>6000) return null; const F=pk([870,1043,1210,635,1312,1420,1555,1632,120,250,400,535].filter(F=>F<x.p-20)); return F?{F}:null; },
  p=>'that is a back-sight, the staff reading on a point of known height through a level’s sight line; the fore-sight on the next point is '+p.F+' millimetres, and the staff reads down from the sight line: find the rise to the next point in millimetres',
  (p,x)=>SUB_r04cvl(x,Q(p.F)),
  (p,x)=>V3_r04cvl(SUB_r04cvl(x,Q(p.F)),[[qa(x,Q(p.F)),'the readings are added'],[Q(p.F),'the fore-sight is taken as the rise'],[x,'the back-sight is taken as the rise']]),{par:1});
/* sight-height: the known height plus the back-sight is the sight height; a later reading taken from it gives a point's height */
T('4·cvl.hi','4·cvl','millimetres','millimetres','the sight-height technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||x.p<1000||x.p>58000) return null; return {B:pk([1420,1960,635,1500]),R:pk([870,1210,1555,1043,2105])}; },
  p=>'that is the height of a mark above a town’s base height; a level’s back-sight on it reads '+p.B+' millimetres, and a later reading from the same set-up on a point of a new slab is '+p.R+' millimetres: find the point’s height in millimetres',
  (p,x)=>qa(x,Q(p.B-p.R)),
  (p,x)=>V3_r04cvl(qa(x,Q(p.B-p.R)),[[qa(x,Q(p.B)),'the sight height is taken as the point’s height'],[qa(x,Q(p.R-p.B)),'the back-sight is taken away and the reading added'],[qa(x,Q(p.B+p.R)),'the reading is added to the sight height']]),{par:1});
/* closing: a misclosure shared one equal part a set-up, k parts to the point after set-up k */
T('4·cvl.close','4·cvl','millimetres','millimetres','the closing technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||x.p<2||x.p>40) return null; const nk=pk([[3,2],[4,3],[5,2],[5,3],[5,4],[6,2],[6,4],[6,5]].filter(([n,k])=>x.p*k%n===0)); return nk?{n:nk[0],k:nk[1]}:null; },
  p=>'that is the misclosure of a run of levelling of '+p.n+' set-ups that came back to its known mark, shared out one equal part a set-up, more to each point the further along it is: find the correction to the height reached after set-up '+p.k+', in millimetres',
  (p,x)=>qd(qm(x,Q(p.k)),Q(p.n)),
  (p,x)=>V3_r04cvl(qd(qm(x,Q(p.k)),Q(p.n)),[[x,'the whole misclosure is put on this point'],[qm(x,Q(p.k)),'the misclosure is not shared out'],[qd(qm(x,Q(p.n-p.k)),Q(p.n)),'the set-ups are counted from the far end'],[qd(x,Q(p.n)),'every point is given one part']]));
/* two-bank: the difference read from near each bank, one too small and one too large by the tilt, halved after adding */
T('4·cvl.bank','4·cvl','millimetres','millimetres','the two-bank technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||x.p<20||x.p>3000) return null; return {D:x.p+2*pk([4,6,8,10,12])}; },
  p=>'that is the difference between two staffs across a river, read from a set-up near the first staff; read again from a set-up near the second, the difference is '+p.D+' millimetres: find the true difference in millimetres',
  (p,x)=>qd(qa(x,Q(p.D)),Q(2)),
  (p,x)=>V3_r04cvl(qd(qa(x,Q(p.D)),Q(2)),[[x,'the reading from the first bank is trusted alone'],[Q(p.D),'the reading from the second bank is trusted alone'],[qa(x,Q(p.D)),'the sum is not halved']]),{par:1});
/* copy: a height between floors split into the fewest equal risers no taller than m */
T('4·cvl.risers','4·cvl','millimetres','millimetres','the copy technique',
  (q,c)=>{ const x=q.v; if(x.q!==1||x.p<1500||x.p>4500) return null; const m=pk([180,190]); for(let n=Math.ceil(x.p/m);n<=Math.ceil(x.p/m)+3;n++) if(x.p%n===0) return {m,n}; return null; },
  p=>'that is the height from one floor to the next, to be climbed by risers all of one height and none taller than '+p.m+' millimetres; try counts of risers until one divides the height, the fewest that do: find the riser height in millimetres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r04cvl(qd(x,Q(p.n)),[[Q(p.m),'the most a riser may be is taken as the riser'],[Q(p.n),'the count of risers is given, not their height'],[x.p%(p.n-1)===0?qd(x,Q(p.n-1)):null,'one riser too few is used, so each is too tall'],[Q(x.p%p.m),'the remainder over '+p.m+' is taken'],[x.p%(p.n+1)===0?qd(x,Q(p.n+1)):null,'one riser more than needed is used']]),{});
/* copy: a wall's height to courses of brick, a 65 mm brick on a 10 mm joint */
T('4·cvl.courses','4·cvl','millimetres','courses of brick','the copy technique',
  (q,c)=>{ const x=q.v; return x.q===1&&x.p>=150&&x.p<=9000&&x.p%75===0?{}:null; },
  ()=>'that is the height of a brick wall, laid in courses of a brick 65 millimetres tall on a joint of 10, every course marked on a pole from one foot: find how many courses it holds',
  (p,x)=>qd(x,Q(75)),
  (p,x)=>V3_r04cvl(qd(x,Q(75)),[[x.p%65===0?qd(x,Q(65)):null,'the joint is left out'],[qa(qd(x,Q(75)),Q(1)),'the marks on the pole are counted, the foot included'],[SUB_r04cvl(qd(x,Q(75)),Q(1)),'the bottom course is left out'],[qm(qd(x,Q(75)),Q(2)),'the brick and the joint are counted as two courses']]));
/* copy: courses measured each from the last let an error a course add up */
T('4·cvl.adds','4·cvl','courses of brick','millimetres','the copy technique',
  (q,c)=>{ const x=q.v; return x.q===1&&x.p>=2&&x.p<=200?{k:pk([1,2,3])}:null; },
  p=>'those courses are laid with each one measured from the last instead of from one foot, and each comes out '+p.k+' millimetre'+(p.k===1?'':'s')+' too tall: find how far out the top is, in millimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r04cvl(qm(x,Q(p.k)),[[Q(p.k),'the errors are taken not to add up'],[qa(x,Q(p.k)),'the error is added to the count of courses'],[qm(x,Q(75*p.k)),'each error is taken as a whole course of 75 millimetres'],[qm(x,Q(2*p.k)),'each course is counted twice, brick and joint']]));
/* sighting: a channel that falls u millimetres every hundred paces falls (paces ÷ 100) · u in all */
T('4·cvl.fall','4·cvl','paces','millimetres','the sighting technique',
  (q,c)=>{ const x=q.v; return x.q===1&&x.p>=100&&x.p<=6000&&x.p%100===0?{u:pk([20,25,30,50,100])}:null; },
  p=>'that is the length of a channel set out with hanging lines and still water to fall '+p.u+' millimetres for every hundred paces along: find its whole fall in millimetres',
  (p,x)=>qm(qd(x,Q(100)),Q(p.u)),
  (p,x)=>V3_r04cvl(qm(qd(x,Q(100)),Q(p.u)),[[qm(x,Q(p.u)),'the hundred is forgotten'],[Q(p.u),'the whole channel is taken as one hundred paces'],[qa(qd(x,Q(100)),Q(p.u)),'the hundreds and the fall are added'],[qm(qd(x,Q(10)),Q(p.u)),'the paces are counted in tens']]));
//@src
S('4·cvl.s_stair','4·cvl','millimetres','floors of a new house',()=>{ const n=pk([2720,2700,2550,3000,3150,2400,2625]), w=pk(WHO); return {v:Q(n),story:w+' measures from one floor to the next in a house going up at '+AT()+': '+n.toLocaleString('en-US')+' millimetres.'}; });
S('4·cvl.s_wall','4·cvl','millimetres','a brick wall to set out',()=>{ const n=pk([900,1200,1500,1800,2250,2700]), w=pk(WHO); return {v:Q(n),story:w+' sets out a brick wall at '+AT()+' that is to stand '+n.toLocaleString('en-US')+' millimetres tall.'}; });
S('4·cvl.s_courses','4·cvl','courses of brick','a brick wall going up',()=>{ const n=pk([12,20,24,30,36,40]), w=pk(WHO); return {v:Q(n),story:w+' counts the courses of a brick wall going up at '+AT()+': '+n+' courses.'}; });
S('4·cvl.s_canal','4·cvl','paces','a channel to set out',()=>{ const n=pk([300,500,800,1200,2000]), w=pk(WHO); return {v:Q(n),story:w+' paces out the line of a new drainage channel at '+AT()+': '+n.toLocaleString('en-US')+' paces.'}; });
