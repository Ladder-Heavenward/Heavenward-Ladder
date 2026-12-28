/* 18·chme What Reflux, Crude or Schedule Makes the Most Money? (chemical engineering). Techniques: trade-off, best-condition,
   crude-slate, blend, batch, product-order. Numbers from the page: trays cost k over the reflux margin, steam m times it, least at the root
   of k over m and the two parts then 2√(km) (the k and m here are stated cases chosen so the root comes out exact); fuel oil 0.2 a barrel
   of light crude and 0.4 of heavy, the still full and the fuel oil market full (the other market sizes are stated cases beside the page’s 30);
   reformate vapour index 40, light naphtha 80, blended by volume; react 6, filter 4, dry 5 hours, overlapped, two reactors out of step.
   No link: the best-condition technique ends in a verdict (run at the limit), and the product-order technique needs a whole table of
   times to set an order; its finish time is not one step from one number. */
//@nl
const W_r18chme=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const rt_r18chme=n=>{ if(!(n>=0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const qrt_r18chme=a=>{ if(!a||!(a.p>0)) return null; const p=rt_r18chme(a.p), q=rt_r18chme(a.q); return p&&q?Q(p,q):null; };
const mx_r18chme=(a,b)=>qlt(a,b)?b:a;
/* batch: the cycle time is the longest step over its units in parallel */
nl('18·chme.cycle',{cite:'the batch technique',mk:()=>({n:pick([2,3]),fl:pick([3,4,5]),d:pick([4,5,6])}),
  say:(p,x,nm)=>'a batch takes '+nm+' hours to react, '+p.fl+' to filter and '+p.d+' to dry; batches are overlapped, with '+p.n+' reactors run out of step and one filter and one dryer: give the cycle time in hours',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?mx_r18chme(mx_r18chme(qd(x,Q(p.n)),Q(p.fl)),Q(p.d)):null,
  w:(x,p)=>W_r18chme(mx_r18chme(mx_r18chme(qd(x,Q(p.n)),Q(p.fl)),Q(p.d)),[['the steps are added, as if each batch waited for the last',qa(x,Q(p.fl+p.d))],['the extra reactors are forgotten',mx_r18chme(mx_r18chme(x,Q(p.fl)),Q(p.d))],['the reactor’s share is taken as the pace though a later step is slower',qd(x,Q(p.n))],['the reactor’s share is added to the other steps',qa(qd(x,Q(p.n)),Q(p.fl+p.d))]]),
  ln:(x,p,r)=>'largest of '+qs(x)+' ÷ '+p.n+', '+p.fl+' and '+p.d+' = '+r});
/* trade-off: least at the root of k over m */
nl('18·chme.best',{cite:'the trade-off technique',mk:()=>({m:pick([4,9,16,25,36,64,100])}),
  say:(p,x,nm)=>'a column’s trays cost '+nm+' thousand dollars a year divided by the reflux margin, and its steam and cooling water '+p.m+' thousand dollars a year for each unit of margin; give the margin where the yearly cost is least',
  f:(x,p)=>qrt_r18chme(qd(x,Q(p.m))),
  w:(x,p)=>W_r18chme(qrt_r18chme(qd(x,Q(p.m))),[['the root is left off',qd(x,Q(p.m))],['the two costs are turned round under the root',qrt_r18chme(qd(Q(p.m),x))],['the least cost is given, not the margin',qrt_r18chme(qm(x,Q(4*p.m)))]]),
  ln:(x,p,r)=>'√('+qs(x)+' ÷ '+p.m+') = '+r});
/* crude-slate: the corner where the still and the fuel oil market are both full; heavy = 5f − total */
nl('18·chme.corner',{cite:'the crude-slate technique',mk:()=>({fo:pick([10,15,20,25,30,30,35,40])}),
  say:(p,x,nm)=>'a still runs full at '+nm+' thousand barrels a day of light and heavy crude together; light gives 0.2 of a barrel of fuel oil a barrel and heavy 0.4, and the fuel oil market, also full, takes '+p.fo+' thousand barrels a day: give the heavy crude, in thousand barrels a day',
  f:(x,p)=>{ const H=qsub(Q(5*p.fo),x); return qpos(x)&&qpos(H)&&qlt(H,x)?H:null; },
  w:(x,p)=>W_r18chme(qsub(Q(5*p.fo),x),[['the crude is split half and half whatever the limits',qd(x,Q(2))],['heavy crude alone is run to fill the fuel oil market',qd(Q(p.fo),Q(2,5))],['the light crude is given',qsub(qm(x,Q(2)),Q(5*p.fo))]]),
  ln:(x,p,r)=>'L + H = '+qs(x)+', 0.2L + 0.4H = '+p.fo+': H = 5 × '+p.fo+' − '+qs(x)+' = '+r});
/* blend: the vapour index blends by volume */
nl('18·chme.vapour',{cite:'the blend technique',mk:()=>({}),
  say:(p,x,nm)=>'a petrol is light naphtha of vapour index 80 for '+nm+' hundredths of its volume and reformate of index 40 for the rest; the vapour index blends by volume: give the blend’s index',
  f:x=>qpos(x)&&qlt(x,Q(100))?qa(Q(40),qd(qm(x,Q(40)),Q(100))):null,
  w:x=>W_r18chme(qa(Q(40),qd(qm(x,Q(40)),Q(100))),[['the two indexes are simply averaged',Q(60)],['the shares are swapped',qsub(Q(80),qd(qm(x,Q(40)),Q(100)))],['naphtha’s whole index is added for its share',qa(Q(40),qd(qm(x,Q(80)),Q(100)))]]),
  ln:(x,p,r)=>'40 + (80 − 40) × '+qs(x)+' ÷ 100 = '+r});
sd('18·chme.counts','18·chme','hours, costs and shares',()=>pick([6,9,10,12,16,20,25,36,64,100,120,150]));
//@st
const V_r18chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const rs_r18chme=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* trade-off: the trays' yearly cost at a margin of one to the least of the two parts, 2√(km) */
T('18·chme.least','18·chme','dollars','dollars','the trade-off technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<100||q.v.p>50000) return null; const m=pk([1000,2500,4000,9000,10000,16000,22500,40000,62500,90000].filter(m=>{ const r=rs_r18chme(q.v.p*m); return r&&2*r<=60000&&m!==q.v.p; })); return m?{m,r:rs_r18chme(q.v.p*m)}:null; },
  p=>'that is what a column’s trays cost a year at a reflux margin of one, a cost that falls as one over the margin, while steam and cooling water cost '+p.m.toLocaleString('en-US')+' dollars a year for each unit of margin; at the best margin, the root of the first over the second, find what the two parts cost together each year, in dollars',
  (p,x)=>Q(2*p.r),
  (p,x)=>V_r18chme(Q(2*p.r),[[Q(p.r),'the two parts at the best are counted once, not twice'],[qa(x,Q(p.m)),'the margin is taken as one'],[qa(qm(x,Q(2)),Q(p.m/2)),'the margin is taken as one half']]));
/* batch: overlapped batches; the first takes every step, each later one leaves a reactor time after the last */
T('18·chme.run','18·chme','hours','hours','the batch technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>48) return null; const n=pk([3,4,5,10]); return nice(qa(qm(q.v,Q(n)),Q(9)))?{n}:null; },
  p=>'that is a dye batch’s time in its reactor, longer than its 4 hours of filtering and 5 of drying; with '+p.n+' batches overlapped, the first takes all three steps and each later one leaves one reactor time after the last: find the hours until the last is out',
  (p,x)=>qa(qm(x,Q(p.n)),Q(9)),
  (p,x)=>V_r18chme(qa(qm(x,Q(p.n)),Q(9)),[[qm(qa(x,Q(9)),Q(p.n)),'the batches are not overlapped'],[qm(x,Q(p.n)),'the first batch’s filtering and drying are left out'],[qa(x,Q(9)),'one batch’s time is given']]));
//@src
S('18·chme.s_trays','18·chme','dollars','trays priced for a year',()=>{ const n=pk([4000,9000,10000,16000,25000,36000]), w=pk(WHO); return {v:Q(n),story:w+' prices the trays of a column for a year at '+AT()+': at a reflux margin of one they cost '+n.toLocaleString('en-US')+' dollars a year.'}; });
S('18·chme.s_react','18·chme','hours','a batch in its reactor',()=>{ const n=pk([6,7,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' times a dye batch in its stirred reactor at '+AT()+': it reacts for '+n+' hours.'}; });
