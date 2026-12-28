/* 12·auto8 How Full Is the Tank, and Why Does It Slosh? (road vehicles, rung 12). Techniques: chart, gauging, slosh, baffle.
   Numbers only from the page: the tank's chart (1 m³ 28 cm, 2 m³ 46 cm, 5 m³ 90 cm, 8 m³ 134 cm, 9 m³ 151 cm, 10 m³ 178 cm), a straight
   line between rows; waste about 1,050 kg a cubic metre; a slope falling 5 cm each metre, the tube 1.97 m behind the middle; braking 3 m/s
   each second, slope of the surface = braking ÷ 10; the balance point moves slope × length² ÷ (12 × depth); three plates make four pools
   and cut the move sixteen times. Other slopes, distances, tank lengths and depths are made-up cases, said as such (the page's 1.97 m,
   3.94 m and 0.9 m give no exact case). */
//@nl
const W3_r12auto8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* slosh: the slope of the liquid's surface under steady braking is the braking over g, 10 */
nl('12·auto8.tilt',{cite:'the slosh technique',mk:()=>({}),
  say:(p,x,nm)=>'a tank truck brakes steadily, slowing by '+nm+' metres a second each second; give the rise over run of the liquid’s surface in its part-full tank, taking g as 10',
  f:x=>qpos(x)&&qlt(x,Q(10))?qd(x,Q(10)):null,
  w:x=>W3_r12auto8(qd(x,Q(10)),[['the slope is turned upside down',qd(Q(10),x)],['the braking is taken as the slope itself',x],['the slope is halved, the rise taken to be shared front and back',qd(x,Q(20))]]),
  ln:(x,p,r)=>'slope = braking ÷ g = '+qs(x)+' ÷ 10 = '+r});
/* baffle: n plates make n + 1 equal pools, and the balance point's move is cut by the square of the pools */
nl('12·auto8.pools',{cite:'the baffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a part-full tank has '+nm+' baffle plates across it, evenly spaced; give how many times smaller they make the forward move of the liquid’s balance point under braking',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=30?Q((n+1)*(n+1)):null; },
  w:x=>{ const n=wh(x); return W3_r12auto8(Q((n+1)*(n+1)),[['the plates are counted, not the pools',Q(n*n)],['the move is cut only by the number of pools',Q(n+1)],['the pools are doubled, not squared',Q(2*(n+1))]]); },
  ln:(x,p,r)=>'pools = '+qs(x)+' + 1, cut = pools² = '+r});
sd('12·auto8.counts','12·auto8','braking rates and plates',()=>pick([1,2,3,4,5,6]));
//@st
const DS_r12auto8=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const V3_r12auto8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const ROWS_r12auto8=[[1,28],[2,46],[5,90],[8,134],[9,151],[10,178]];
/* chart: a volume between two rows of the tank's chart to its depth, by a straight line between the rows */
T('12·auto8.chart','12·auto8','cubic metres','centimetres','the chart technique',
  (q,c)=>{ const v=qf(q.v); const i=ROWS_r12auto8.findIndex((r,k)=>k<ROWS_r12auto8.length-1&&v>r[0]&&v<ROWS_r12auto8[k+1][0]); if(i<0) return null; const lo=ROWS_r12auto8[i], hi=ROWS_r12auto8[i+1];
    const d=qa(Q(lo[1]),qm(qa(q.v,Q(-lo[0])),Q(hi[1]-lo[1],hi[0]-lo[0]))); return nice(d)?{lo,hi}:null; },
  p=>'that is the liquid in a septic truck’s round drum lying on its side, standing level; its chart, made by filling it a cubic metre at a time, reads '+p.lo[0]+' m³ at '+p.lo[1]+' cm and '+p.hi[0]+' m³ at '+p.hi[1]+' cm, and between rows a straight line is close: find the depth in centimetres',
  (p,x)=>qa(Q(p.lo[1]),qm(qa(x,Q(-p.lo[0])),Q(p.hi[1]-p.lo[1],p.hi[0]-p.lo[0]))),
  (p,x)=>V3_r12auto8(qa(Q(p.lo[1]),qm(qa(x,Q(-p.lo[0])),Q(p.hi[1]-p.lo[1],p.hi[0]-p.lo[0]))),[[qm(x,Q(89,5)),'the depth is taken in proportion to the volume, 178 cm for 10 m³'],[Q(p.lo[1]),'the lower row is read without the line between'],[Q(p.hi[1]),'the upper row is read'],[qm(x,Q(p.hi[1]-p.lo[1],p.hi[0]-p.lo[0])),'the rise a cubic metre is used from the bottom, not from the lower row']]));
/* gauging: cubic metres of waste to tonnes, about 1,050 kg a cubic metre */
T('12·auto8.weigh','12·auto8','cubic metres','tonnes','the gauging technique',
  q=>qf(q.v)<=40&&nice(qm(q.v,Q(21,20)))?{}:null,
  ()=>'that is the volume of waste in a tank truck, read off the tank’s chart; the waste weighs about 1,050 kg a cubic metre and a tonne is 1,000 kg: find the load in tonnes',
  (p,x)=>qm(x,Q(21,20)),
  (p,x)=>V3_r12auto8(qm(x,Q(21,20)),[[x,'the waste is taken to weigh as water, a tonne a cubic metre'],[qd(x,Q(21,20)),'the volume is divided by the density'],[qm(x,Q(21,2)),'the kilograms are turned into tonnes one place out']]));
/* gauging: a reading from a sight tube at one end, on a slope, to the true level at the middle, reading + slope × distance */
T('12·auto8.level','12·auto8','centimetres','centimetres','the gauging technique',
  (q,c)=>{ const m=pk([[5,2],[2,2],[4,2],[3,2],[5,Q(3,2)],[4,Q(3,2)]].filter(([s,d])=>qf(q.v)>=20&&qf(q.v)<=170&&nice(qa(q.v,qm(Q(s),Q(d)))))); return m?{s:m[0],d:Q(m[1])}:null; },
  p=>'that is the level a sight tube on the back end of a tank reads with the truck parked nose down on a slope falling '+p.s+' cm in each metre; the tube is '+DS_r12auto8(p.d)+' m behind the middle of the drum, and the back end reads low by the slope times that distance: find the true level at the middle in centimetres',
  (p,x)=>qa(x,qm(Q(p.s),p.d)),
  (p,x)=>V3_r12auto8(qa(x,qm(Q(p.s),p.d)),[[qa(x,qn(qm(Q(p.s),p.d))),'the correction is taken off, as if the back end read high'],[qa(x,Q(p.s)),'the slope is added without the distance'],[qa(x,qm(Q(2*p.s),p.d)),'the whole drum’s length is used, not the distance from the middle']]),{par:1});
/* slosh: braking to the forward move of the liquid's balance point, (braking ÷ 10) × length² ÷ (12 × depth) */
T('12·auto8.slosh','12·auto8','metres a second each second','metres','the slosh technique',
  q=>{ const c=pk([[4,Q(1)],[3,Q(3,4)],[6,Q(1)],[3,Q(1,2)],[4,Q(4,5)]].filter(([L,h])=>qf(q.v)<=8&&nice(qm(q.v,qd(Q(L*L),qm(Q(120),h)))))); return c?{L:c[0],h:c[1]}:null; },
  p=>'that is how fast a tank truck slows under steady braking; its tank, '+p.L+' m long, is about half full, '+DS_r12auto8(p.h)+' m deep, and the surface tilts to the braking over 10, moving the liquid’s balance point forward by that slope times the length squared over twelve times the depth: find the move in metres',
  (p,x)=>qm(x,qd(Q(p.L*p.L),qm(Q(120),p.h))),
  (p,x)=>V3_r12auto8(qm(x,qd(Q(p.L*p.L),qm(Q(120),p.h))),[[qm(x,qd(Q(p.L*p.L),qm(Q(10),p.h))),'the twelve is left out'],[qm(x,qd(Q(p.L),qm(Q(120),p.h))),'the length is not squared'],[qm(x,qd(Q(p.L*p.L),qm(Q(12),p.h))),'the braking is used as the slope, not over 10']]));
/* baffle: the balance point's move in one long pool to the move with n equal pools, ÷ n² */
T('12·auto8.baffle','12·auto8','metres','metres','the baffle technique',
  q=>{ const n=pk([2,3,4].filter(n=>qf(q.v)<=2&&nice(qd(q.v,Q(n*n))))); return n?{n}:null; },
  p=>'that is how far braking moves the balance point of the liquid in a part-full tank with no baffles; '+(p.n-1)+' plate'+(p.n===2?'':'s')+' across it split it into '+p.n+' equal pools, each tilting on its own at the same slope: find the move with the plates in, in metres',
  (p,x)=>qd(x,Q(p.n*p.n)),
  (p,x)=>V3_r12auto8(qd(x,Q(p.n*p.n)),[[qd(x,Q(p.n)),'the move is cut only by the number of pools'],[qd(x,Q((p.n-1)*(p.n-1))),'the plates are counted, not the pools'],[x,'the plates are taken to change nothing, since the slope is the same']]));
//@src
const DS_s_r12auto8=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
S('12·auto8.s_pump','12·auto8','cubic metres','a septic truck’s load',()=>{ const n=pk([Q(3,2),Q(7,2),Q(13,2),Q(17,2),Q(19,2),Q(4),Q(7)]), w=pk(WHO); return {v:n,story:w+' pumps a septic tank into a truck at '+AT()+': '+DS_s_r12auto8(n)+' m³ of waste, by the tank’s chart.'}; });
S('12·auto8.s_brake','12·auto8','metres a second each second','a tank truck braking',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' brakes a tank truck at '+AT()+', slowing by '+n+' metres a second each second.'}; });
