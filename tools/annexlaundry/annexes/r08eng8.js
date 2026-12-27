/* 8·eng8 Why Run Two Streams Against Each Other? (design methods, rung 8: fractions as answers). Techniques: counterflow,
   counter-wash, recycle, heat-uphill. Numbers only from the page: milk in at 35 °C, water at 10 °C, equal flows: the same way the milk
   falls at most half the inlet gap (d ≤ 12.5), opposite ways the whole gap (d ≤ 25), water out = water in + d; n stages against the
   flow leave 1/(n + 1), one pot 1/2, fresh to two pots 4/9; a quarter used each pass: F = 100 ÷ 1/4 = 400, 300 sent round; idle gas
   in at 1 an hour, share s = 1/P, at most a tenth, so P ≥ 10; heat delivered = heat taken in + work, 2 + 1 = 3, heat ratio 3.
   Other temperatures, shares, works and stage counts in the links are made-up cases.
   All techniques linked. */
//@nl
const W3_r08eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08eng8=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* counterflow: flowing the same way with equal flows, the hot stream falls at most half the gap between the inlets */
nl('8·eng8.same',{cite:'the counterflow technique',mk:()=>({}),
  say:(p,x,nm)=>'a hot stream comes into a cooler '+nm+' degrees warmer than the cold stream, the flows equal and running the same way; give the most degrees the hot stream can fall',
  f:x=>qpos(x)&&qlt(x,Q(201))?OK_r08eng8(qd(x,Q(2))):null,
  w:x=>W3_r08eng8(qd(x,Q(2)),[['the opposite-way limit, the whole gap, is used',x],['the gap is halved twice, once for each stream',qd(x,Q(4))],['the gap is doubled, as if both streams added to it',qm(x,Q(2))]]),
  ln:(x,p,r)=>'outlets side by side: hot − d ≥ cold + d, so 2d ≤ '+qs(x)+', d ≤ '+r});
/* counterflow: opposite ways with equal flows, the cold stream rises as much as the hot one falls */
nl('8·eng8.cross',{cite:'the counterflow technique',mk:()=>({h:pick([35,40,50,60,80]),c:pick([5,10,15,20])}),
  say:(p,x,nm)=>'a hot stream comes in at '+p.h+' °C and cooling water at '+p.c+' °C, the flows equal and running opposite ways, and the hot stream falls '+nm+' degrees; give the temperature the water leaves at, in °C',
  f:(x,p)=>qpos(x)&&!qlt(Q(p.h-p.c),x)&&x.q<=12?qa(Q(p.c),x):null,
  w:(x,p)=>W3_r08eng8(qa(Q(p.c),x),[['the hot stream’s outlet is given',qsub(Q(p.h),x)],['the fall is taken off the water, not added',qsub(Q(p.c),x)],['the water is taken to rise half as much',qa(Q(p.c),qd(x,Q(2)))],['the fall is added to the hot inlet',qa(Q(p.h),x)]]),
  ln:(x,p,r)=>'equal flows: water rises as much as the hot falls: '+p.c+' + '+qs(x)+' = '+r});
/* counter-wash: n stages against the flow with equal flows leave one part in n + 1 */
nl('8·eng8.left',{cite:'the counter-wash technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid is washed in '+nm+' stages against the flow, the wash and the liquid the solid carries out equal; give the share of the stuff left in the spent solid',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=wh(x); return W3_r08eng8(Q(1,n+1),[['the stages are counted, not the stages plus one',Q(1,n)],['the share drawn out is given, not the share left',Q(n,n+1)],['each stage is taken to halve what is left, as a fresh pot does',n<=3?Q(1,Math.pow(2,n)):null],['all the wash is taken as one pot',Q(1,2)],['one stage too many is counted',Q(1,n+2)]]); },
  ln:(x,p,r)=>qs(x)+' stages against the flow leave 1/('+qs(x)+' + 1) = '+r});
/* recycle: what is sent round the loop is the feed over the share used, less the feed */
nl('8·eng8.loop',{cite:'the recycle technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a reactor loop takes '+nm+' units of fresh feed an hour, and a '+['','','half','third','quarter','fifth'][p.k]+' of what passes the reactor is used each pass; give the units sent round the loop each hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(301))?OK_r08eng8(qm(x,Q(p.k-1))):null,
  w:(x,p)=>W3_r08eng8(qm(x,Q(p.k-1)),[['the whole stream passing the reactor is given',qm(x,Q(p.k))],['one pass alone is taken, the feed times the share',qd(x,Q(p.k))],['the feed is taken as what goes round',x]]),
  ln:(x,p,r)=>'passing = '+qs(x)+' ÷ 1/'+p.k+' = '+qs(qm(x,Q(p.k)))+'; round the loop = that − '+qs(x)+' = '+r});
/* recycle: the least purge is the idle gas coming in over the largest share the loop can stand */
nl('8·eng8.purge',{cite:'the recycle technique',mk:()=>({k:pick([5,10,20])}),
  say:(p,x,nm)=>'an idle gas comes into a loop at '+nm+' units an hour, and the loop works only while its idle share is at most one part in '+p.k+'; give the least purge, in units an hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(41))?OK_r08eng8(qm(x,Q(p.k))):null,
  w:(x,p)=>W3_r08eng8(qm(x,Q(p.k)),[['the rate in is multiplied by the share, not divided',qd(x,Q(p.k))],['the purge is taken equal to the rate in',x],['the share’s number is added to the rate in',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'s · P = '+qs(x)+', s ≤ 1/'+p.k+', so P ≥ '+qs(x)+' · '+p.k+' = '+r});
/* heat-uphill: the heat ratio is heat taken in plus work, over the work */
nl('8·eng8.ratio',{cite:'the heat-uphill technique',mk:()=>({w:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a heat pump takes in '+nm+' kJ of heat outdoors while its compressor spends '+p.w+' kJ of work; give its heat ratio, the heat delivered over the work',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?OK_r08eng8(qd(qa(x,Q(p.w)),Q(p.w))):null,
  w:(x,p)=>W3_r08eng8(qd(qa(x,Q(p.w)),Q(p.w)),[['the heat taken in is used, not the heat delivered',qd(x,Q(p.w))],['the ratio is turned over',qd(Q(p.w),qa(x,Q(p.w)))],['the delivered heat is put over the heat taken in',qd(qa(x,Q(p.w)),x)]]),
  ln:(x,p,r)=>'delivered = '+qs(x)+' + '+p.w+' = '+qs(qa(x,Q(p.w)))+', and that ÷ '+p.w+' = '+r});
sd('8·eng8.counts','8·eng8','temperature gaps, stages and feeds',()=>pick([pick([25,20,30,40]),pick([2,3,4,5]),pick([100,200,1,2])]));
//@st
const V3_r08eng8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* counterflow: degrees a hot stream comes in at to the lowest it can leave at, cooled the same way by water at c */
T('8·eng8.cool','8·eng8','degrees','degrees','the counterflow technique',
  (q,c)=>{ if(qf(q.v)>95) return null; const w=pk([5,10,15].filter(w=>qf(q.v)>w+4&&nice(qd(qa(q.v,Q(w)),Q(2))))); return w?{w}:null; },
  p=>'that is the temperature milk comes into a long cooler at, with well water at '+p.w+' °C on the other side of the wall, the flows equal and running the same way, so the outlets leave side by side: find the lowest temperature the milk can leave at, in degrees',
  (p,x)=>qd(qa(x,Q(p.w)),Q(2)),
  (p,x)=>V3_r08eng8(qd(qa(x,Q(p.w)),Q(2)),[[Q(p.w),'the opposite-way limit, the water’s inlet, is used'],[qd(x,Q(2)),'the water’s temperature is left out of the halving'],[qd(qsub(x,Q(p.w)),Q(2)),'half the gap is given, not the outlet'],[qsub(x,Q(p.w)),'the whole gap is given as the outlet']]));
const qsub_r08eng8=(a,b)=>qa(a,qn(b));
/* counter-wash: grams of sugar the slices bring to grams left in the spent slices after n stages against the flow */
T('8·eng8.wash','8·eng8','grams','grams','the counter-wash technique',
  (q,c)=>{ const n=pk([1,2,3,4,5].filter(n=>nice(qd(q.v,Q(n+1))))); return n?{n}:null; },
  p=>'that is the sugar fresh beet slices bring in; they are washed in '+p.n+' '+(p.n===1?'stage':'stages')+' against the flow, the water equal to the liquid the slices carry out, which leaves one part in '+(p.n+1)+': find the grams left in the spent slices',
  (p,x)=>qd(x,Q(p.n+1)),
  (p,x)=>V3_r08eng8(qd(x,Q(p.n+1)),[[qd(x,Q(p.n)),'the stages are counted, not the stages plus one'],[qm(x,Q(p.n,p.n+1)),'the sugar drawn out is given, not what is left'],[qd(x,Q(2)),'all the water is taken as one pot'],[qsub_r08eng8(x,Q(p.n+1)),'one part in '+(p.n+1)+' is taken off as grams']]));
/* recycle: kilograms of fresh feed an hour to kilograms passing the reactor an hour, the feed over the share used each pass */
T('8·eng8.recycle','8·eng8','kilograms','kilograms','the recycle technique',
  (q,c)=>{ const k=pk([2,3,4,5].filter(k=>nice(qm(q.v,Q(k)))&&qf(q.v)*k<=60000)); return k?{k}:null; },
  p=>'that is the fresh gas fed each hour to a reactor loop in which a '+['','','half','third','quarter','fifth'][p.k]+' of the gas passing the reactor reacts each pass and the rest is sent round again; in steady work all the fresh gas leaves as product: find the kilograms passing the reactor each hour',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r08eng8(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the share is multiplied in, as one pass alone would use'],[qm(x,Q(p.k-1)),'only the gas sent round is counted'],[x,'the fresh feed is taken as all that passes']]));
/* heat-uphill: kilojoules of compressor work to kilojoules delivered, heat taken in plus the work */
T('8·eng8.pump','8·eng8','kilojoules','kilojoules','the heat-uphill technique',
  q=>{ const k=pk([1,2,3].filter(k=>nice(qm(q.v,Q(k+1)))&&qf(q.v)*(k+1)<=60000)); return k?{k}:null; },
  p=>'that is the work a heat pump’s compressor spends; while it does, the cold coil takes in '+(p.k===1?'the same amount of':p.k+' times as much')+' heat from outdoors, and the warm coil gives up the heat taken in plus the work: find the heat delivered, in kilojoules',
  (p,x)=>qm(x,Q(p.k+1)),
  (p,x)=>V3_r08eng8(qm(x,Q(p.k+1)),[[qm(x,Q(p.k)),'the work is left out of the heat delivered'],[x,'the pump is taken to give back only its work'],[qm(x,Q(p.k+2)),'the work is counted twice'],[qd(x,Q(p.k+1)),'the work is divided by the heat ratio']]));
//@src
S('8·eng8.s_milk','8·eng8','degrees','milk from the dairy',()=>{ const n=pk([30,35,40,45]), w=pk(WHO); return {v:Q(n),story:w+' takes the temperature of milk from the dairy at '+AT()+': '+n+' degrees.'}; });
S('8·eng8.s_beet','8·eng8','grams','sugar in a batch of beet slices',()=>{ const n=pk([120,240,360,600,720]), w=pk(WHO); return {v:Q(n),story:w+' works out the sugar in a batch of beet slices at '+AT()+': '+n+' grams.'}; });
S('8·eng8.s_feed','8·eng8','kilograms','fresh gas for a reactor',()=>{ const n=pk([60,100,120,300]), w=pk(WHO); return {v:Q(n),story:w+' sets the fresh gas fed to a reactor at '+AT()+' to '+n+' kilograms an hour.'}; });
