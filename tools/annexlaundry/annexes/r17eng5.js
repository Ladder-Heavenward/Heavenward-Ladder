/* 17·eng5 Why Make a Material Different at Every Depth? (engineering, rung 17). Techniques: job-layer, grade, fade-depth, root-time.
   Numbers only from the page: the costly share is the skin over the whole (20 mm over 200 mm); layers that peel in turn last as long as
   all of them (4 × 9 months); the peak is about the jump over the width (3 V over 0.06 µm and over 0.15 µm); a share that falls by
   equal factors in equal depths, twice the depth squaring the share left, and the fade depth read from two readings by their ratio;
   depth as the root of the soak time (0.6 mm at 2 h, 1.2 mm at 8 h), so twice the depth takes four times as long.
   Other thicknesses, prices, widths and soaks are cases. Exponentials only at halvings: a halving depth stands in for the fade depth,
   since e to a ratio is never rational.
   No link: the grade's push, 0.026 V times the slope of ln N, needs ln 100, which is not exact. */
//@nl
const W3_r17eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17eng5=x=>{ let n=wh(x); if(!(n>=2)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* job-layer: the costly share is the skin's thickness over the whole thickness */
nl('17·eng5.skin',{cite:'the job-layer technique',mk:()=>({s:pick([1,2,5,10,20,25,50])}),
  say:(p,x,nm)=>'a wall '+nm+' mm thick has a facing skin of good brick '+p.s+' mm thick and the rest only has to stand: give the share of the wall that is the costly stuff',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(2*p.s))) return null; const r=qd(Q(p.s),x); return r.q<=12?r:null; },
  w:(x,p)=>W3_r17eng5(qd(Q(p.s),x),[['the share is taken the wrong way up',qd(x,Q(p.s))],['the share that only has to stand is given',qd(qsub(x,Q(p.s)),x)],['the skin is put over the rest, not over the whole',qd(Q(p.s),qsub(x,Q(p.s)))]]),
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' = '+r});
/* job-layer: layers that peel in turn last as long as all of them together */
nl('17·eng5.peel',{cite:'the job-layer technique',mk:()=>({m:pick([6,9,12])}),
  say:(p,x,nm)=>'a hull’s coat is laid in '+nm+' layers that differ in hardness, so the fouled outer one tears off at the layer beneath; each layer fouls in '+p.m+' months: give how many months the coat lasts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17eng5(Q(n*p.m),[['the coat is taken to foul once, like one thick layer',Q(p.m)],['the layers and months are added',Q(n+p.m)],['the last layer is not counted',Q((n-1)*p.m)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.m+' = '+r});
/* grade: the peak of what piles up is about the jump over the width it is spread over */
nl('17·eng5.peak',{cite:'the grade technique',mk:()=>({w:pick([Q(3,50),Q(3,20),Q(1,10),Q(1,5),Q(1,2)])}),
  say:(p,x,nm)=>'a drop of '+nm+' volts is spread over a width of '+qs(p.w)+' micrometres at the edge of a transistor’s drain: give the peak field, about the jump over the width, in volts a micrometre',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,p.w); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17eng5(qd(x,p.w),[['the jump is multiplied by the width',qm(x,p.w)],['the width is left out, as if the step were the peak',x],['the width is divided by the jump',qd(p.w,x)],['the width is taken three times as wide, as if already graded',qd(x,qm(p.w,Q(3)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.w)+' = '+r});
/* fade-depth: a share that halves over each halving depth, after a path of whole halving depths */
nl('17·eng5.left',{cite:'the fade-depth technique',mk:()=>({h:pick([Q(1,10),Q(1,5),Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'light in a dark liquid loses the same share in each equal depth and halves over every '+qs(p.h)+' mm; it crosses '+nm+' mm of the liquid: give the share of the light left',
  f:(x,p)=>{ if(!qpos(x)) return null; const n=qd(x,p.h); return n.q===1&&n.p>=1&&n.p<=3?Q(1,Math.pow(2,n.p)):null; },
  w:(x,p)=>{ const n=qd(x,p.h).p; return W3_r17eng5(Q(1,Math.pow(2,n)),[['the halvings are added up, not multiplied',Q(1,2*n)],['one halving too many is counted',Q(1,Math.pow(2,n+1))],['the share lost is given, not the share left',Q(Math.pow(2,n)-1,Math.pow(2,n))],['the light is taken to fall by equal amounts, half a halving depth at a time',n===1?null:Q(1,n+1)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.h)+' = '+qs(qd(x,p.h))+' halvings: (1/2)^'+qs(qd(x,p.h))+' = '+r});
/* fade-depth: the halving depth from two readings, the depth gap over the log of their ratio (base 2) */
nl('17·eng5.two',{cite:'the fade-depth technique',mk:()=>({g:pick([Q(2,5),Q(1,2),Q(1),Q(2),Q(3,10)])}),
  say:(p,x,nm)=>'two cells of the same liquid, one '+qs(p.g)+' mm deeper than the other, pass light in the ratio '+nm+' to 1, the shallow one passing more; the ratio cancels the light they started with: give the depth over which the light halves, in mm',
  f:(x,p)=>{ const k=L2_r17eng5(x); if(!k||k>10) return null; const r=qd(p.g,Q(k)); return r.q<=12?r:null; },
  w:(x,p)=>{ const k=L2_r17eng5(x); return W3_r17eng5(qd(p.g,Q(k)),[['the gap is divided by the ratio, not its log',qd(p.g,x)],['the gap is multiplied by the log',qm(p.g,Q(k))],['the log is divided by the gap',qd(Q(k),p.g)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+L2_r17eng5(x)+' halvings in '+qs(p.g)+' mm: '+qs(p.g)+' ÷ '+L2_r17eng5(x)+' = '+r});
/* fade-depth: equal depths give equal factors, so twice the depth squares the share left */
nl('17·eng5.twice',{cite:'the fade-depth technique',mk:()=>({}),
  say:(p,x,nm)=>qlt(x,Q(1))?'a layer of a treatment passes '+nm+' of the light, losing the same share in each equal depth: give the share a layer twice as deep passes'
    :'a layer of a treatment passes '+nm+' percent of the light, losing the same share in each equal depth: give the percent a layer twice as deep passes',
  f:x=>{ if(!qpos(x)) return null; if(qlt(x,Q(1))){ const r=qm(x,x); return r.q<=12?r:null; } const n=wh(x); if(!n||n>=100) return null; const r=Q(n*n,100); return r.q<=12?r:null; },
  w:x=>{ const rt=t=>{ const a=Math.sqrt(t.p), b=Math.sqrt(t.q); return Number.isInteger(a)&&Number.isInteger(b)?Q(a,b):null; };
    if(qlt(x,Q(1))) return W3_r17eng5(qm(x,x),[['twice as deep is taken to pass half as much',qm(x,Q(1,2))],['twice the loss is taken off',qsub(Q(1),qm(Q(2),qsub(Q(1),x)))],['the share is taken to stay the same',x],['the share is rooted, not squared',rt(x)]]);
    const n=wh(x); return W3_r17eng5(Q(n*n,100),[['twice as deep is taken to pass half as much',Q(n,2)],['twice the loss is taken off',2*n-100>0?Q(2*n-100):null],['the percent is taken to stay the same',x],['the percent is squared without the hundred',n*n<=999?Q(n*n):null]]); },
  ln:(x,p,r)=>qlt(x,Q(1))?'('+qs(x)+')² = '+r:'('+qs(x)+'/100)² × 100 = '+r});
/* root-time: a soak k² times as long gives k times the depth, so the depth grows by the root of the time ratio */
nl('17·eng5.deeper',{cite:'the root-time technique',mk:()=>({}),
  say:(p,x,nm)=>'a steel part is soaked hot '+nm+' times as long as a test piece, and the hard skin creeps into its face: give the factor by which the skin is deeper',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.sqrt(n); return Number.isInteger(s)?Q(s):null; },
  w:x=>{ const s=Math.sqrt(wh(x)); return W3_r17eng5(Q(s),[['the depth is taken to grow in step with the time',x],['the time ratio is halved, not rooted',qd(x,Q(2))],['the time ratio is squared',qm(x,x)]]); },
  ln:(x,p,r)=>'depth grows as √time: √'+qs(x)+' = '+r});
sd('17·eng5.counts','17·eng5','thicknesses, ratios and shares',()=>pick([pick([100,200,250,300,400]),pick([2,4,8,16,32]),pick([4,9,16,25,36]),pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4)]),pick([Q(1,5),Q(2,5),Q(1,2),1,2,3])]));
//@st
const OK_r17eng5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r17eng5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* root-time: hours of soak for one depth to hours for k times that depth */
T('17·eng5.soak','17·eng5','hours','hours','the root-time technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const k=pk([2,3,4].filter(k=>OK_r17eng5(qm(q.v,Q(k*k)),'hours')&&V_r17eng5(qm(q.v,Q(k*k)),'hours',[[qm(q.v,Q(k)),''],[qm(q.v,Q(2*k)),''],[qm(q.v,Q(k*k*k)),'']]).length>=3)); return k?{k}:null; },
  p=>'that is how long a steel part soaks hot to grow a hard skin of some depth; the skin creeps deeper as the root of the time, and a skin '+p.k+' times as deep is wanted: find the soak, in hours',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V_r17eng5(qm(x,Q(p.k*p.k)),'hours',[[qm(x,Q(p.k)),'the depth is taken to grow in step with the time'],[qm(x,Q(2*p.k)),'the square is read as twice'],[qm(x,Q(p.k*p.k*p.k)),'the depth is cubed']]));
/* root-time: millimetres of skin to the skin after a soak r times as long (r a square) */
T('17·eng5.depth','17·eng5','millimetres','millimetres','the root-time technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const r=pk([4,9,16].filter(r=>{ const s=Math.sqrt(r); return OK_r17eng5(qm(q.v,Q(s)),'millimetres')&&V_r17eng5(qm(q.v,Q(s)),'millimetres',[[qm(q.v,Q(r)),''],[qm(q.v,Q(r,2)),''],[q.v,'']]).length>=3; })); return r?{r,s:Math.sqrt(r)}:null; },
  p=>'that is the depth of the hard skin a soak gives a steel part; the skin goes deeper as the root of the time, and the part is soaked '+p.r+' times as long: find the new depth, in millimetres',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r17eng5(qm(x,Q(p.s)),'millimetres',[[qm(x,Q(p.r)),'the depth is taken to grow in step with the time'],[qm(x,Q(p.r,2)),'the time ratio is halved, not rooted'],[x,'the depth is taken to stop growing']]));
/* job-layer: dollars for a wall all of good brick to dollars for the good brick of a facing skin */
T('17·eng5.facing','17·eng5','dollars','dollars','the job-layer technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60000) return null; const C=pk([[20,200],[10,100],[25,250],[50,300],[20,100],[30,240]].filter(([s,w])=>OK_r17eng5(qm(q.v,Q(s,w)),'dollars')&&V_r17eng5(qm(q.v,Q(s,w)),'dollars',[[qm(q.v,Q(w-s,w)),''],[qm(q.v,Q(w,s)),''],[qm(q.v,Q(s,w-s)),'']]).length>=3)); return C?{s:C[0],w:C[1]}:null; },
  p=>'that is the price of the good brick for a wall '+p.w+' mm thick built of good brick all through; only a facing skin '+p.s+' mm thick, as deep as weather and looks reach, needs to be good brick, the rest only has to stand, and the face area is the same: find the price of the good brick for the facing, in dollars',
  (p,x)=>qm(x,Q(p.s,p.w)),
  (p,x)=>V_r17eng5(qm(x,Q(p.s,p.w)),'dollars',[[qm(x,Q(p.w-p.s,p.w)),'the share that only has to stand is priced instead'],[qm(x,Q(p.w,p.s)),'the share is taken the wrong way up'],[qm(x,Q(p.s,p.w-p.s)),'the skin is put over the rest, not over the whole']]));
//@src
S('17·eng5.s_soak','17·eng5','hours','a soak for a hard skin',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' soaks a steel test piece hot to harden its face at '+AT()+': '+n+' hours.'}; });
S('17·eng5.s_skin','17·eng5','millimetres','a hard skin measured',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' cuts a hardened test piece at '+AT()+' and measures its hard skin: '+n+' mm deep.'}; });
