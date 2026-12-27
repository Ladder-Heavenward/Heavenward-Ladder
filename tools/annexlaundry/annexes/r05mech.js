/* 5·mech How Do Gears Change Speed? (gears and drives, rung 5). Techniques: meshing, middle-gear, chain, every-tooth, tooth-choice,
   and the bicycle's chain. The live web already links meshing (5·mech.mesh, a number link and a station), middle-gear, chain, every-tooth
   and tooth-choice's shaft distance (5·mech.apart); this file adds what those leave out.
   Numbers only from the page: chainrings of 50 and 34 teeth, cogs from 11 to 32 (16 named; 12 and 28 named on 5·mech2), pedals at about
   90 turns a minute; a row of gears has one mesh fewer than its gears; a ratio of 1/12 from one pair with no gear under 12 teeth needs 144.
   No link: the bicycle's 2.136 m a wheel turn gives no fraction a station may carry; the belt's slip of 1 to 3 percent is a measured law
   with a range, not a step. */
//@nl
const W_r05mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* middle-gear: a row of gears has one mesh fewer than its gears */
nl('5·mech.row',{cite:'the middle-gear technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' gears turns, each meshing with the next; give how many meshes there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=60?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r05mech(n-1,[['one mesh is counted for each gear',n],['the two end gears are left out as well as one mesh',n-2],['each gear is taken to mesh on both sides, the ends too',n+1]]); },
  ln:(x,p,r)=>'one mesh fewer than the gears: '+qs(x)+' − 1 = '+r});
/* tooth-choice: a ratio of 1 over n from one pair, no gear smaller than s teeth, needs a gear of s × n teeth */
nl('5·mech.onepair',{cite:'the tooth-choice technique',mk:()=>({s:pick([12,12,10,8])}),
  say:(p,x,nm)=>'a ratio of 1 over '+nm+' is to come from a single pair of gears, the smaller with '+p.s+' teeth; give the teeth the larger gear needs',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05mech(n*p.s,[['the ratio is added to the small gear’s teeth',n+p.s],['the bottom of the ratio is taken as the teeth',n],['the small gear’s own teeth are taken off',n*p.s-p.s]]); },
  ln:(x,p,r)=>p.s+' × '+qs(x)+' = '+r});
sd('5·mech.counts','5·mech','counts of gears and ratios',()=>pick([pick([3,4,5,6]),pick([3,4,6,8,12])]));
//@st
/* the bicycle's chain: a chainring's turns to the cog's, chainring over cog, the same way round */
T('5·mech.pedal','5·mech','turns','turns','the meshing technique',
  (q,_c)=>{ const c=pk([[50,11],[50,12],[50,16],[50,28],[50,32],[34,11],[34,12],[34,16],[34,28],[34,32]].filter(([f,r])=>nice(qm(q.v,Q(f,r)))&&q.v.p/q.v.q<=2000)); return c?{f:c[0],r:c[1]}:null; },
  p=>'a chain runs from a chainring of '+p.f+' teeth to a cog of '+p.r+' teeth, as on a bicycle, each link carrying one tooth at both ends, and the chainring makes that many turns: find the turns the cog makes',
  (p,x)=>qm(x,Q(p.f,p.r)),
  (p,x)=>[[qm(x,Q(p.r,p.f)),'the teeth are taken the wrong way up, cog over chainring'],[x,'the chain is taken to pass the turns on one for one'],[qm(x,Q(p.f-p.r)),'the difference of the teeth is used as the ratio']]);
//@src
S('5·mech.s_pedal','5·mech','turns','pedal turns on a ride',()=>{ const n=pk([11,22,32,44,90,180]), w=pk(WHO); return {v:Q(n),story:w+' counts the pedal turns up a short slope at '+AT()+': '+n+' turns.'}; });
