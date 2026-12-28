/* 20·math What Does One Extra Line or Move Reveal? (mathematics, rung 20). Techniques: extra-line, placing, area-split,
   quarter-turn, third-turn, grid-of-two-lines, midpoint-line, stretch-from-a-corner, shortest-through-a-point.
   Numbers only from the page: the bend 30° + 50° = 80°; the hall PA² + PC² = PB² + PD² (13 + 65 = 53 + 25); walks 3 + 5 + 4 = 12,
   the garden's height; legs 3 and 4, long side 5, height onto it 12/5; the tile s = ah/(a + h) (60 · 40 / 100 = 24 cm);
   the ladder m³ = b/a, wall top (0.25, 2), m = 2, foot 1.25 m from the house. Other cases are made up, kept to cubes for b/a.
   No link: quarter-turn and third-turn (coordinates and the third turn's √3, no rational to carry), grid-of-two-lines (an identity
   that comes out 0), midpoint-line (a line or a point, no number). */
//@nl
const W3_r20math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r20math=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* placing: in a rectangle, PA² + PC² = PB² + PD², so the fourth square is PA² + PC² − PB² */
nl('20·math.hall',{cite:'the placing technique',mk:()=>({c:pick([25,41,45,53,65,85]),b:pick([13,17,20,25,29])}),
  say:(p,x,nm)=>'a spot in a rectangular hall is at squared distance '+nm+' from one corner A and '+p.c+' from the opposite corner C, and '+p.b+' from a third corner B; give the squared distance to the last corner D',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(qa(x,Q(p.c)),Q(-p.b)); return OK_r20math(r)?r:null; },
  w:(x,p)=>W3_r20math(qa(qa(x,Q(p.c)),Q(-p.b)),[['the corners are paired the wrong way, B with A',qa(qa(x,Q(p.b)),Q(-p.c))],['the opposite pair’s sum is given as the answer',qa(x,Q(p.c))],['all three squares are added',qa(qa(x,Q(p.c)),Q(p.b))]]),
  ln:(x,p,r)=>'PD² = PA² + PC² − PB² = '+qs(x)+' + '+p.c+' − '+p.b+' = '+r});
/* area-split: a right triangle with legs a and 4a/3 has its height onto the long side ab/c = 4a/5 */
nl('20·math.height',{cite:'the area-split technique',mk:()=>({}),
  say:(p,x,nm)=>'a square-cornered triangle has its legs in the ratio 3 to 4, the shorter leg '+nm+' long; read its area on the legs and on the long side, and give the height onto the long side',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,Q(4,5)); return OK_r20math(r)?r:null; },
  w:x=>W3_r20math(qm(x,Q(4,5)),[['the long side is given, not the height onto it',qm(x,Q(5,3))],['the longer leg is given',qm(x,Q(4,3))],['the area is not shared out on the long side',qm(qm(x,x),Q(2,3))],['the fraction is turned over',qm(x,Q(5,4))]]),
  ln:(x,p,r)=>'legs '+qs(x)+' and '+qs(qm(x,Q(4,3)))+', long side '+qs(qm(x,Q(5,3)))+': h = ab ÷ c = '+r});
sd('20·math.sq','20·math','squared distances and legs',()=>pick([3,6,9,12,15,20,13,25,40]));
//@st
const V3_r20math=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r20math=(a,b)=>qa(a,qm(b,Q(-1)));
/* extra-line: the bend between two parallel shelves is the sum of the two alternate angles */
T('20·math.bend','20·math','degrees of angle','degrees of angle','the extra-line technique',
  (q,c)=>{ const b=pk([20,30,40,45,50,60].filter(b=>qf(q.v)>0&&qf(q.v)+b<180&&nice(qa(q.v,Q(b))))); return b?{b}:null; },
  p=>'that is the angle at which a wire leaves the upper of two parallel shelves; it bends once and meets the lower shelf at '+p.b+' degrees, and one extra line through the bend, parallel to the shelves, cuts the bend into two alternate angles (18f6): find the bend’s angle in degrees',
  (p,x)=>qa(x,Q(p.b)),
  (p,x)=>V3_r20math(qa(x,Q(p.b)),[[SUB_r20math(Q(180-p.b),x),'the bend is taken as the third angle of a triangle'],[qf(x)>p.b?SUB_r20math(x,Q(p.b)):SUB_r20math(Q(p.b),x),'the alternate angles are taken away, not added'],[SUB_r20math(Q(360-p.b),x),'the angle round the outside of the bend is given']]),{par:1});
/* area-split: the three square-on walks from a spot in an equal-sided garden add to its height */
T('20·math.walks','20·math','metres','metres','the area-split technique',
  (q,c)=>{ const o=[[3,5],[2,3],[1,4],[2,2],[4,5],[1,1]].filter(([a,b])=>{ const v=SUB_r20math(q.v,Q(a+b)); return v.p>0&&nice(v)&&qf(q.v)<=60; }); const c0=pk(o); return c0?{a:c0[0],b:c0[1]}:null; },
  p=>'that is the height of a garden whose three sides are equal; from a spot inside it, the walks square-on to two of its fences are '+p.a+' m and '+p.b+' m, and joining the spot to the corners splits the garden into three triangles whose areas add to the whole: find the walk to the third fence in metres',
  (p,x)=>SUB_r20math(x,Q(p.a+p.b)),
  (p,x)=>V3_r20math(SUB_r20math(x,Q(p.a+p.b)),[[SUB_r20math(x,Q(p.a)),'only one walk is taken off the height'],[qa(x,Q(p.a+p.b)),'the walks are added to the height'],[qd(x,Q(3)),'the height is shared equally among the three walks'],[qd(SUB_r20math(x,Q(p.a+p.b)),Q(2)),'the half in half base times height is kept on one side only']]),{par:1});
/* stretch-from-a-corner: the largest square with a side on the base a of a triangle of height h has side ah/(a + h) */
T('20·math.tile','20·math','centimetres','centimetres','the stretch-from-a-corner technique',
  (q,c)=>{ const h=pk([10,20,30,40,60].filter(h=>!qe(q.v,Q(h))&&qf(q.v)<=200&&nice(qd(qm(q.v,Q(h)),qa(q.v,Q(h)))))); return h?{h}:null; },
  p=>'that is the base of a triangular offcut whose height above that base is '+p.h+' cm; the largest square tile with one side along the base is found by a stretch from the top corner by the ratio of heights, and its side s has 1/s = 1/base + 1/height: find the side in centimetres',
  (p,x)=>qd(qm(x,Q(p.h)),qa(x,Q(p.h))),
  (p,x)=>V3_r20math(qd(qm(x,Q(p.h)),qa(x,Q(p.h))),[[qd(qa(x,Q(p.h)),Q(2)),'the side is taken as the average of base and height'],[qd(Q(p.h),Q(2)),'the square is taken to reach half way up'],[qd(x,Q(2)),'the side is taken as half the base'],[qa(x,Q(p.h)),'the reciprocals are not taken: base and height are added']]));
/* shortest-through-a-point: a wall b high, a in front of the house, b/a a cube: steepness m = ∛(b/a), foot a + b/m from the house */
T('20·math.ladder','20·math','metres','metres','the shortest-through-a-point technique',
  (q,c)=>{ const m=pk([2,3].filter(m=>{ const a=qd(q.v,Q(m*m*m)); return nice(a)&&qf(q.v)<=60; })); return m?{m,a:qd(q.v,Q(m*m*m))}:null; },
  p=>'that is the height of a garden wall whose top is '+qs(p.a)+' m in front of a house; the shortest ladder standing on the ground, clearing the wall top and leaning on the house has steepness the cube root of the height over that distance, here '+p.m+', and its foot is the distance plus the height over the steepness from the house: find how far its foot is from the house, in metres',
  (p,x)=>qa(p.a,qd(x,Q(p.m))),
  (p,x)=>V3_r20math(qa(p.a,qd(x,Q(p.m))),[[qa(p.a,x),'the steepness is taken as 1, as if the ladder sat at half a right angle'],[qd(x,Q(p.m)),'the wall’s distance from the house is left out'],[qa(p.a,qm(x,Q(p.m))),'the height is multiplied by the steepness, not divided'],[qa(p.a,qd(x,Q(p.m*p.m*p.m))),'the cube root is not taken']]),{});
//@src
S('20·math.s_wire','20·math','degrees of angle','a wire between two shelves',()=>{ const n=pk([20,25,30,35,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' fixes a wire to the upper shelf of a bracket at '+AT()+': it leaves the shelf at '+n+' degrees.'}; });
S('20·math.s_wall','20·math','metres','a garden wall by a house',()=>{ const n=pk([2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' measures a garden wall that stands in front of a house at '+AT()+': it is '+n+' metres high.'}; });
