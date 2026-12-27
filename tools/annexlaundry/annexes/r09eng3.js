/* 9·eng3 How Much Protection Does a Mask or Hood Give? (engineering, rung 9). Techniques: let-through, pulse-count, fit, choosing,
   air-wall. Numbers only from the page: 2,000 particles a millilitre before a filter, 200 after, let-through a tenth, c_n = 2000 × 0.1ⁿ;
   pulses 9,000 at full strength, so about 4,500 at half if doubles are rare; fit 5,000 over 25 = 200, a filter that stops 95% or
   99.97%, protection one over the sum of the leaks; dust 2 mg a cubic metre over a limit of 0.1 mg; assigned ratios 10, 25, 50, 1000,
   10000; a cylinder of 6.8 litres at 300 times the air's pressure, 50 kept in reserve, 40 litres a minute; face speed half a metre a
   second over an opening 1.5 m wide, glass half up (0.5 m). Other filters, limits, cylinders, breathing rates and openings are
   made-up cases. Particle counts and ratios are plain numbers, so their links are number links; the breathing set and the hood have
   stations. No new units. All techniques linked. */
//@nl
const W_r09eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* let-through: passes of the same fuel round one filter multiply its let-through */
nl('9·eng3.passes',{cite:'the let-through technique',mk:()=>{ const L=pick([[Q(1,10),'a tenth'],[Q(1,2),'a half'],[Q(1,5),'a fifth'],[Q(1,4),'a quarter']]); return {l:L[0],t:L[1],n:pick([1,2,3])}; },
  say:(p,x,nm)=>'fuel holds '+nm+' grit particles a millilitre and is pumped round a loop through a filter that lets through '+p.t+' of what reaches it; give the particles a millilitre left after '+(p.n===1?'one pass':p.n+' passes'),
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const v=qm(x,qpow(p.l,p.n)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r09eng3(qm(x,qpow(p.l,p.n)),[['only one pass is counted',qm(x,p.l)],['the passes are taken to add their let-throughs',qm(x,qm(p.l,Q(p.n)))],['one pass too many is counted',qm(x,qpow(p.l,p.n+1))],['the catch is used in place of the let-through',qm(x,qpow(qa(Q(1),qn(p.l)),p.n))],['the particles caught are given',qm(x,qa(Q(1),qn(qpow(p.l,p.n))))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.l)+(p.n>1?'^'+p.n:'')+' = '+r});
/* pulse-count: once doubles are rare, halving the sample's strength halves the count */
nl('9·eng3.dilute',{cite:'the pulse-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulse counter counts '+nm+' cells in a diluted blood sample, and two cells at once in the gate are rare at this strength; give the pulses to expect from the same volume at half the strength',
  f:x=>{ const n=wh(x); return n&&n%2===0&&n>=4?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r09eng3(Q(n/2),[['the dilution is taken to change nothing',n],['halving the strength is taken to double the count',2*n],['the count is halved twice',Q(n,4)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* fit: the leaks round the edge (one over the fit ratio) and through the filter add; the protection is one over their sum */
nl('9·eng3.protect',{cite:'the fit technique',mk:()=>{ const L=pick([[Q(1,20),'95%'],[Q(1,100),'99%'],[Q(1,50),'98%'],[Q(1,10),'90%']]); return {l:L[0],t:L[1]}; },
  say:(p,x,nm)=>'a mask’s fit ratio, the count outside over the count inside, is '+nm+', and its filter stops '+p.t+' at its worst size; give the wearer’s protection',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const v=qd(Q(1),qa(qd(Q(1),x),p.l)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const r=qd(Q(1),qa(qd(Q(1),x),p.l)); return W_r09eng3(r,[['the leak through the filter is left out',x],['the edge leak is left out, so the filter alone sets it',qd(Q(1),p.l)],['the two protections are added',qa(x,qd(Q(1),p.l))],['the two leaks are multiplied, as if in a row',qd(x,p.l)],['the protections are averaged',qd(qa(x,qd(Q(1),p.l)),Q(2))]]); },
  ln:(x,p,r)=>'1 ÷ (1/'+qs(x)+' + '+qs(p.l)+') = '+r});
/* choosing: the needed ratio is the air level over the limit */
nl('9·eng3.needed',{cite:'the choosing technique',mk:()=>{ const L=pick([[Q(1,10),'0.1'],[Q(1,2),'0.5'],[Q(1),'1']]); return {l:L[0],t:L[1]}; },
  say:(p,x,nm)=>'dust in a workshop measures '+nm+' mg in each cubic metre, and the limit a worker may breathe is '+p.t+' mg; give the ratio a mask must cut the dust by',
  f:(x,p)=>{ if(!qpos(x)||!qlt(p.l,x)) return null; const v=qd(x,p.l); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r09eng3(qd(x,p.l),[['the limit is put over the air level',qd(p.l,x)],['the limit is taken off the air level',qa(x,qn(p.l))],['the air level is multiplied by the limit',qm(x,p.l)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
/* choosing: the smallest class whose assigned ratio is bigger than the needed ratio (table 10, 25, 50) */
nl('9·eng3.class',{cite:'the choosing technique',mk:()=>({}),
  say:(p,x,nm)=>'a job needs a mask that cuts the dust by '+nm+'; the classes are assigned 10 (half mask with filters), 25 (loose hood with a fan) and 50 (full face mask with filters): give the smallest assigned ratio bigger than the need',
  f:x=>{ if(!qpos(x)||!qlt(Q(10),x)||!qlt(x,Q(50))||qe(x,Q(25))) return null; return qlt(x,Q(25))?Q(25):Q(50); },
  w:x=>{ const r=qlt(x,Q(25))?25:50; return W_r09eng3(Q(r),[['the class just below the need is taken',r===50?25:10],['the needed ratio itself is given',x],['a class is skipped, as if bigger were always safer',50],['the smallest class on the list is taken whatever the need',10]]); },
  ln:(x,p,r)=>'the smallest of 10, 25, 50 bigger than '+qs(x)+' is '+r});
sd('9·eng3.counts','9·eng3','particle counts, fit ratios and dust levels',()=>pick([pick([200,500,1000,2000,640,800]),pick([20,50,100,200,25,40]),pick([2,3,4,Q(3,2),Q(5,2),Q(1,2)]),pick([4,8,20,30,15,40])]));
//@st
const F_r09eng3=a=>a.p/a.q;
const V_r09eng3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09eng3(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* choosing: a breathing set's cylinder volume to the working time, volume × (pressure ratio − reserve) ÷ breathing rate */
T('9·eng3.air','9·eng3','litres','minutes','the choosing technique',
  q=>{ if(F_r09eng3(q.v)>15||F_r09eng3(q.v)<1) return null; const c=pk([[300,40],[300,30],[200,40],[300,50],[200,30]].filter(c=>nice(qm(q.v,Q(c[0]-50,c[1]))))); return c?{P:c[0],r:c[1]}:null; },
  p=>'that is the volume of a breathing set’s cylinder, filled to '+p.P+' times the pressure of the air, so let out at room pressure it holds '+p.P+' times its volume; the wearer keeps 50 times its volume in reserve for getting out and breathes '+p.r+' litres a minute: find the working time in minutes',
  (p,x)=>qm(x,Q(p.P-50,p.r)),
  (p,x)=>V_r09eng3(qm(x,Q(p.P-50,p.r)),[[qm(x,Q(p.P,p.r)),'the cylinder is worked down to empty'],[qm(x,Q(p.P-50)),'the air is not divided by the breathing rate'],[qd(x,Q(p.r)),'the pressure ratio is left out'],[qm(x,Q(p.P+50,p.r)),'the reserve is added, not kept back']]));
/* air-wall: the opening's area to the air the hood draws, face speed half a metre a second times the area */
T('9·eng3.hood','9·eng3','square metres','cubic metres a second','the air-wall technique',
  q=>q.v.p>0&&F_r09eng3(q.v)<=10&&nice(qm(q.v,Q(1,2)))?{}:null,
  ()=>'that is the open area at the front of a laboratory hood, and air must cross it at a face speed of half a metre a second so fumes cannot drift out; the air drawn is the face speed times the open area: find it in cubic metres a second',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r09eng3(qm(x,Q(1,2)),[[qd(x,Q(1,2)),'the area is divided by the face speed'],[x,'the area is taken as the flow'],[qm(x,Q(1800)),'the flow is given for an hour, not a second']]));
/* air-wall: how far the glass front is raised to the open area, times the opening's width */
T('9·eng3.sash','9·eng3','metres','square metres','the air-wall technique',
  q=>{ if(F_r09eng3(q.v)>2||F_r09eng3(q.v)<=0) return null; const w=pk([[Q(3,2),'1.5'],[Q(6,5),'1.2'],[Q(9,5),'1.8'],[Q(1),'1']].filter(w=>nice(qm(q.v,w[0])))); return w?{w:w[0],t:w[1]}:null; },
  p=>'that is how far the sliding glass front of a laboratory hood is raised, over an opening '+p.t+' m wide: find the open area in square metres',
  (p,x)=>qm(x,p.w),
  (p,x)=>V_r09eng3(qm(x,p.w),[[qa(x,p.w),'the height and width are added'],[qm(qm(x,p.w),Q(2)),'the height and width are added and doubled, as for the edge round it'],[qm(x,x),'the height is squared']]));
//@src
S('9·eng3.s_cyl','9·eng3','litres','a breathing set’s cylinder',()=>{ const n=pk([[Q(34,5),'6.8'],[Q(6),'6'],[Q(9),'9'],[Q(3),'3'],[Q(12),'12']]), w=pk(WHO); return {v:n[0],story:w+' reads the size on a breathing set’s cylinder at '+AT()+': '+n[1]+' litres.'}; });
S('9·eng3.s_sash','9·eng3','metres','a hood’s glass front',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(2,5),'0.4'],[Q(3,10),'0.3'],[Q(3,5),'0.6'],[Q(1,4),'0.25']]), w=pk(WHO); return {v:n[0],story:w+' measures how far a laboratory hood’s glass front is raised at '+AT()+': '+n[1]+' m.'}; });
