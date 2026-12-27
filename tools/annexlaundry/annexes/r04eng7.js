/* 4·eng7 How Do a Few Standard Units Build Many Machines? (engineering, rung 4: whole numbers, powers as the page uses them).
   Techniques: stacking, swapping, kit, joint. Numbers only from the page: radiator sections of 100 W, 1 to 12 sections, a room of
   750 W needing 8; pieces of 1, 2, 4 and 8 (sizes 0 to 15); own cells 2 + 2 + 2 = 6 spares, one standard cell 2; 3 kinds in 3 bays,
   3 to the 3 = 27; 2 bases and 4 tools, stock 6, machines 8; a stove of 2 units, 4 − 1 = 3; boards in a line n − 1 joints, panels
   3 rows of 4, 9 + 8 = 17 joints. Sections of 50, 150 or 200 W are made-up cases, said as such.
   New unit: standard units (singular standard unit), the page's own word for a standard piece made the same every time (radiator
   sections, boiler units, cells); no live unit means a count of such pieces ("units" in the web is a generic amount, of signal or
   on a prime clock). It joins watts both ways: the stacking station out, the need station (and the stacking walk back) in.
   All techniques linked. */
//@nl
const W3_r04eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!(Number.isInteger(v)&&v>0&&v<=999)||(r&&v===r)||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* swapping: places that each take their own odd cell need a pile of spares each; the piles add */
nl('4·eng7.spares',{cite:'the swapping technique',mk:()=>({s:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a household has '+nm+' lamps and radios, each taking its own odd size of cell, and '+p.s+' spares are kept for each size; give the spares on the shelf',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n!==p.s&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng7(n*p.s,[['one pile is taken to serve every place, as a standard cell would',p.s],['the places and the spares are added',n+p.s],['one spare is counted for each place',n],['the piles are multiplied as if they were stages',Math.pow(p.s,n)]]); },
  ln:(x,p,r)=>'separate piles add: '+qs(x)+' · '+p.s+' = '+r});
/* kit: k kinds in n places give k to the n builds */
nl('4·eng7.builds',{cite:'the kit technique',mk:()=>({k:pick([2,3,3,4])}),
  say:(p,x,nm)=>'a frame has '+nm+' bays, and each bay takes any one of '+p.k+' kinds of unit made to the same size; give the builds the frame allows',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>9) return null; const r=Math.pow(p.k,n); return r<=999&&W3_r04eng7(r,[['',p.k*n],['',Math.pow(n,p.k)],['',p.k+n],['',p.k],['',Math.pow(p.k,n-1)]]).length===3?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng7(Math.pow(p.k,n),[['the kinds are multiplied by the places',p.k*n],['the power is turned round, the bays taken to the power of the kinds',Math.pow(n,p.k)],['the kinds and the bays are added',p.k+n],['the kinds stocked are counted, not the builds',p.k],['one bay is left out',Math.pow(p.k,n-1)]]); },
  ln:(x,p,r)=>p.k+' to the '+qs(x)+' = '+r});
/* kit: bases and tools are separate piles on the shelf, but each pairing is a machine */
nl('4·eng7.pairs',{cite:'the kit technique',mk:()=>({t:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a maker stocks '+nm+' bases and '+p.t+' tools, and any tool goes on any base; give how many machines can be made',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n!==p.t&&n*p.t<=999&&!(n===2&&p.t===2)?Q(n*p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04eng7(n*p.t,[['the stock is counted: bases and tools added',n+p.t],['only the bases are counted',n],['only the tools are counted',p.t],['each tool is counted on one base only, and the bases are added',n+p.t-1]]); },
  ln:(x,p,r)=>'stages multiply: '+qs(x)+' · '+p.t+' = '+r});
/* kit: n units each in or out give 2 to the n builds, and the build with none does no work */
nl('4·eng7.inout',{cite:'the kit technique',mk:()=>({}),
  say:(p,x,nm)=>'a stove is made of '+nm+' fuel units that hook together, and each unit is in or out; the build with no unit is no stove at all; give the stoves that can be built',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W3_r04eng7(Math.pow(2,n)-1,[['the empty build is not taken away',Math.pow(2,n)],['the units are doubled, not two taken to their power',2*n],['each unit is taken as one stove',n],['the units are doubled and the empty build taken away',2*n-1]]); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' − 1 = '+r});
/* joint: n units in a line meet at one joint fewer than their count */
nl('4·eng7.line',{cite:'the joint technique',mk:()=>({}),
  say:(p,x,nm)=>'a path is laid of '+nm+' identical boards end to end in a line; give how many joints there are between them',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r04eng7(n-1,[['the boards are taken to meet in a ring, the last meeting the first',n],['a joint is counted at each end as well',n+1],['the first board and the last are each taken to lose a joint, so two are taken off',n-2]]); },
  ln:(x,p,r)=>qs(x)+' boards in a line: '+qs(x)+' − 1 = '+r});
/* joint: panels in r rows of c meet at r·(c − 1) joints across and c·(r − 1) joints down */
nl('4·eng7.grid',{cite:'the joint technique',mk:()=>({c:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a floor is laid of square panels in '+nm+' rows of '+p.c+'; give the joints between neighbours, across and down',
  f:(x,p)=>{ const r=wh(x); if(r===null||r<2||r>40) return null; const v=r*(p.c-1)+p.c*(r-1); return W3_r04eng7(v,[['',r*p.c],['',r*(p.c-1)],['',(r-1)*(p.c-1)],['',2*r*p.c]]).length===3?Q(v):null; },
  w:(x,p)=>{ const r=wh(x); return W3_r04eng7(r*(p.c-1)+p.c*(r-1),[['the panels are counted, not the joints',r*p.c],['only the joints across are counted',r*(p.c-1)],['the joints are taken as rows less one times columns less one',(r-1)*(p.c-1)],['each panel is taken to bring a joint on each side',2*r*p.c]]); },
  ln:(x,p,r)=>qs(x)+' · '+(p.c-1)+' across + '+p.c+' · '+(wh(x)-1)+' down = '+r});
sd('4·eng7.counts','4·eng7','bays, boards and units',()=>pick([2,3,4,5,6,7,8,10,12]));
//@st
SING['standard units']='standard unit';
const V3_r04eng7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stacking: standard units to watts, each section giving w watts */
T('4·eng7.stack','4·eng7','standard units','watts','the stacking technique',
  q=>{ if(q.v.q!==1||q.v.p<2||q.v.p>40) return null; const w=pk([100,100,50,150,200]); return {w}; },
  p=>'that is a count of radiator sections, standard units each the same, bolted side by side into one radiator; each section gives '+p.w+' watts: find the watts the radiator gives',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>V3_r04eng7(qm(x,Q(p.w)),[[qa(x,Q(p.w)),'the sections and the watts are added'],[Q(p.w),'one section’s watts are taken for the whole stack'],[qm(qa(x,Q(1)),Q(p.w)),'one section too many is counted']]));
/* stacking: watts needed to standard units, a remainder needing one unit more */
T('4·eng7.need','4·eng7','watts','standard units','the stacking technique',
  (q,c)=>{ if(q.v.q!==1) return null; const W=q.v.p, w=pk([100,50,150,200].filter(w=>W%w!==0&&W/w>=2&&W/w<=40)); return w?{w}:null; },
  p=>'that is the heat a room needs, and it is made by bolting together radiator sections, standard units of '+p.w+' watts each: find how many sections it takes',
  (p,x)=>Q(Math.ceil(x.p/p.w)),
  (p,x)=>{ const f=Math.floor(x.p/p.w); return V3_r04eng7(Q(f+1),[[Q(f),'the need is divided by the section and the rest dropped'],[Q(f+2),'one more section is added on top of the rounding up'],[Q(x.p%p.w),'the remainder is taken as the count'],[Q(Math.floor(x.p/100)),'the watts are counted in hundreds whatever the section gives'],[Q((f+1)*p.w),'the watts the sections give are found, not their count']]); });
//@src
S('4·eng7.s_sections','4·eng7','standard units','a radiator of sections',()=>{ const n=pk([4,5,6,7,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' bolts together a radiator at '+AT()+' from '+n+' sections, each the same.'}; });
S('4·eng7.s_room','4·eng7','watts','a room to heat',()=>{ const n=pk([450,750,950,1150,1350,1650]), w=pk(WHO); return {v:Q(n),story:w+' works out the heat a room at '+AT()+' needs: '+n.toLocaleString('en-US')+' watts.'}; });
