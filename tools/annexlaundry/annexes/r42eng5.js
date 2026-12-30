/* 42·eng5 How Do Many Paths Share a Small Space Without Crossing? (engineering: design methods). Techniques: grid, stage, layer,
   address. Numbers only from the page: a rows by b columns reach a × b lamps with a + b leads (8 × 16 = 128 lamps, 24 leads);
   a full grid of n by n needs n² crosspoints; three stages of n groups of n with k middle switches need 3n²k (300k for 10 groups
   of 10); with groups of n, 2n − 1 middle switches never block (19 for 10), n are enough if calls may be moved; V contacts all
   joined make V(V − 1)/2 links, one flat layer holds at most 3V − 6 (28 and 18 for V = 8, so 10 off the layer); r rows of
   two-way junctions reach 2^r chutes with 1 + 2 + … = 2^r − 1 junctions (16 chutes, 15 junctions).
   No amount with a real unit on the page (lamps, leads, crosspoints, chutes are counts), so no stations and no sources:
   number links on those counts. No link: the address technique's route is a string of left and right turns, not an amount. */
//@nl
const W_r42eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r42eng5=(x,lo,hi)=>{ const n=x?wh(x):null; return n!==null&&n>=lo&&n<=hi?n:null; };
/* grid: a rows of b lamps, one lead per row and per column */
nl('42·eng5.leads',{cite:'the grid technique',mk:()=>({b:pick([5,8,10,12,16,20])}),
  say:(p,x,nm)=>'a sign has '+nm+' rows of '+p.b+' lamps, each lamp at the crossing of a row wire and a column wire; give how many leads drive it, one per row and one per column',
  f:(x,p)=>{ const a=N_r42eng5(x,2,60); return a===null?null:Q(a+p.b); },
  w:(x,p)=>{ const a=wh(x); return W_r42eng5(Q(a+p.b),[['a wire is run to every lamp',a*p.b],['only the column wires are counted',p.b],['each lead is counted at both of its ends',2*(a+p.b)],['only the row wires are counted',a]]); },
  ln:(x,p,r)=>'leads = rows + columns = '+qs(x)+' + '+p.b+' = '+r});
/* grid: a full grid joining n inputs to n outputs */
nl('42·eng5.cross',{cite:'the grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a full grid of crosspoints joins every one of '+nm+' inputs to every one of as many outputs; give how many crosspoints it needs',
  f:x=>{ const n=N_r42eng5(x,4,31); return n===null?null:Q(n*n); },
  w:x=>{ const n=wh(x); return W_r42eng5(Q(n*n),[['the lines on both sides are counted, not the crossings',2*n],['each pair of lines is counted once, as if calls went one way',n*(n-1)/2],['one crosspoint is taken for each line',n],['an input is not joined to its own output',n*(n-1)]]); },
  ln:(x,p,r)=>'crosspoints = n × n = '+qs(x)+' × '+qs(x)+' = '+r});
/* stage: three stages, n groups of n lines, k middle switches */
nl('42·eng5.stages',{cite:'the stage technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a three-stage network serves '+(p.n*p.n)+' lines in '+p.n+' groups of '+p.n+', with '+nm+' middle switches; each stage then holds '+(p.n*p.n)+' crosspoints for every middle switch; give the crosspoints in all three stages',
  f:(x,p)=>{ const k=N_r42eng5(x,1,99); return k===null||3*p.n*p.n*k>999?null:Q(3*p.n*p.n*k); },
  w:(x,p)=>{ const k=wh(x), n=p.n; return W_r42eng5(Q(3*n*n*k),[['one stage is counted, not three',n*n*k],['the crosspoints of one big grid are given',n*n*n*n],['each small switch is counted as one crosspoint',3*n*k],['two stages are counted, the middle one forgotten',2*n*n*k]]); },
  ln:(x,p,r)=>'3 × '+(p.n*p.n)+' × '+qs(x)+' = '+r});
/* stage: middle switches that never block a new path */
nl('42·eng5.middle',{cite:'the stage technique',mk:()=>({}),
  say:(p,x,nm)=>'a three-stage network has '+nm+' lines in each first switch and in each last switch; give the fewest middle switches that let every new path through without moving any other',
  f:x=>{ const n=N_r42eng5(x,2,60); return n===null?null:Q(2*n-1); },
  w:x=>{ const n=wh(x); return W_r42eng5(Q(2*n-1),[['as many as a group’s lines are taken, enough only if calls may be moved',n],['the busy switches are counted but the free one is forgotten',2*n-2],['the new call’s own lines are counted among the busy ones',2*n+1],['one end only is counted',n+1]]); },
  ln:(x,p,r)=>'busy at most 2('+qs(x)+' − 1), so 2 × '+qs(x)+' − 1 = '+r});
/* layer: V contacts with every pair joined */
nl('42·eng5.pairs',{cite:'the layer technique',mk:()=>({}),
  say:(p,x,nm)=>'a block has '+nm+' contacts, and each must be joined to every other by its own wire; give how many wires there are',
  f:x=>{ const v=N_r42eng5(x,3,44); return v===null?null:Q(v*(v-1)/2); },
  w:x=>{ const v=wh(x); return W_r42eng5(Q(v*(v-1)/2),[['each wire is counted from both its ends',v*(v-1)],['each contact is counted with itself too',v*v],['each contact is given one wire',v-1],['the halving is done before taking one off',(v/2)*v]]); },
  ln:(x,p,r)=>'wires = V(V − 1) ÷ 2 = '+qs(x)+' × '+(x&&wh(x)?wh(x)-1:'(V − 1)')+' ÷ 2 = '+r});
/* layer: the most links one flat layer can hold */
nl('42·eng5.flat',{cite:'the layer technique',mk:()=>({}),
  say:(p,x,nm)=>'a flat layer of wiring joins '+nm+' contacts with no two wires crossing; give the most wires it can hold',
  f:x=>{ const v=N_r42eng5(x,3,99); return v===null?null:Q(3*v-6); },
  w:x=>{ const v=wh(x); return W_r42eng5(Q(3*v-6),[['the 6 is left off',3*v],['every pair is taken to fit flat',v*(v-1)/2],['the bound for networks with no triangle is used',2*v-4],['the 6 is added, not taken off',3*v+6]]); },
  ln:(x,p,r)=>'most = 3V − 6 = 3 × '+qs(x)+' − 6 = '+r});
/* layer: links that must leave one layer when every pair is joined */
nl('42·eng5.off',{cite:'the layer technique',mk:()=>({}),
  say:(p,x,nm)=>'a block of '+nm+' contacts has every pair joined, and one flat layer holds at most 3V − 6 wires; give the fewest wires that must leave that layer',
  f:x=>{ const v=N_r42eng5(x,5,44); return v===null?null:Q(v*(v-1)/2-(3*v-6)); },
  w:x=>{ const v=wh(x), r=v*(v-1)/2-(3*v-6); return W_r42eng5(Q(r),[['all the wires are counted',v*(v-1)/2],['the wires one layer holds are given',3*v-6],['each wire is counted from both its ends',v*(v-1)-(3*v-6)],['the 6 is left off the flat count',r-6]]); },
  ln:(x,p,r)=>qs(x)+' × '+(x&&wh(x)?wh(x)-1:'(V − 1)')+' ÷ 2 − (3 × '+qs(x)+' − 6) = '+r});
/* address: r rows of two-way junctions reach 2^r chutes */
nl('42·eng5.chutes',{cite:'the address technique',mk:()=>({}),
  say:(p,x,nm)=>'a sorting hall has '+nm+' rows of two-way junctions, each reading one digit, 0 or 1, of the code a parcel carries; give how many chutes it reaches',
  f:x=>{ const r=N_r42eng5(x,2,9); return r===null?null:Q(Math.pow(2,r)); },
  w:x=>{ const r=wh(x), c=Math.pow(2,r); return W_r42eng5(Q(c),[['each row is taken to add two places, not double them',2*r],['the junctions are counted, not the chutes',c-1],['the rows are squared',r*r],['one row too many is counted',2*c]]); },
  ln:(x,p,r)=>'chutes = 2 to the power '+qs(x)+' = '+r});
/* address: junctions for c chutes, 1 + 2 + 4 + … */
nl('42·eng5.junct',{cite:'the address technique',mk:()=>({}),
  say:(p,x,nm)=>'a sorting hall sends parcels to '+nm+' chutes through rows of two-way junctions, one junction in the first row, two in the next, and so on; give how many junctions there are',
  f:x=>{ const c=N_r42eng5(x,4,512); return c===null||(c&(c-1))!==0?null:Q(c-1); },
  w:x=>{ const c=wh(x), r=Math.round(Math.log2(c)); return W_r42eng5(Q(c-1),[['one junction is taken for each chute',c],['only the last row is counted',c/2],['the rows are counted, not the junctions',r],['every row is taken to hold as many junctions as the last',r*c/2]]); },
  ln:(x,p,r)=>'1 + 2 + 4 + … = '+qs(x)+' − 1 = '+r});
sd('42·eng5.counts','42·eng5','counts of rows, lines, contacts and chutes',()=>pick([pick([3,4,5,6,8,10]),pick([4,8,16,32,64]),pick([5,6,7,8,12,16,20])]));
