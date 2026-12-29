/* 28·nav2 How Do You Read Ground and Rock From a Map? (navigation, rung 28). Techniques: slope, flow, wetness, three-hole, showing,
   tracing.
   Numbers from the page: a height grid of cells 10 m across, z_x = (104 − 100)/20 = 0.2, 20 m up for 100 m; drain count times a cell's
   area over its width is the upslope ground a (200 × 100/10 = 2000 m), the wetness number ln(a/s), 30/0.3 = 100; boreholes 400 m east
   and 300 m north, the layer 20 m and 30 m lower, p = −0.05, q = −0.1; band width t/sin δ, 20/0.5 = 40 m at 30°; the tracing wheel
   rolls the area over L, 20 × 3 = 60 cm². Other cell sizes, steepnesses, arm lengths and map scales (1 cm for 5, 10 or 20 m) are
   made-up cases; the page's 250 m map scale gives numbers too long to show. */
//@nl
const W_r28nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28nav2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* slope: east less west over twice the spacing, read as metres of rise for each 100 m across */
nl('28·nav2.rise',{cite:'the slope technique',mk:()=>({s:pick([5,10,25])}),
  say:(p,x,nm)=>'on a height grid of cells '+p.s+' m across, the cell one to the east stands '+nm+' m higher than the cell one to the west; give the east–west partial slope as metres of rise for each 100 m across',
  f:(x,p)=>x.p>0?G_r28nav2(qd(qm(x,Q(100)),Q(2*p.s))):null,
  w:(x,p)=>W_r28nav2(qd(qm(x,Q(100)),Q(2*p.s)),[['the difference is taken over one spacing, not two',qd(qm(x,Q(100)),Q(p.s))],['the difference is taken as the rise for each 100 m',x],['the spacing is counted three times, across the whole three cells',qd(qm(x,Q(100)),Q(3*p.s))]]),
  ln:(x,p,r)=>'z_x = '+qs(x)+' ÷ (2 · '+p.s+') = '+qs(qd(x,Q(2*p.s)))+', for 100 m: '+r});
/* flow: the drain count times a cell's area, over a cell's width, is the upslope ground for each metre of width */
nl('28·nav2.drain',{cite:'the flow technique',mk:()=>({w:pick([5,10])}),
  say:(p,x,nm)=>'a cell of a height grid '+p.w+' m across has drain count '+nm+', itself and every cell that drains through it; give the upslope ground for each metre of the width the water crosses, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?G_r28nav2(Q(n*p.w)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r28nav2(Q(n*p.w),[['the count times a cell’s area is not divided by the width',Q(n*p.w*p.w)],['the count alone is given',Q(n)],['the cell itself is left out of the count',n>1?Q((n-1)*p.w):null],['the count is divided by the width',Q(n,p.w)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.w+'² ÷ '+p.w+' = '+r});
/* wetness: the number inside the log, a/s */
nl('28·nav2.wet',{cite:'the wetness technique',mk:()=>pick([{s:Q(1,10),ss:'0.1'},{s:Q(3,10),ss:'0.3'},{s:Q(1,2),ss:'0.5'},{s:Q(1,5),ss:'0.2'}]),
  say:(p,x,nm)=>'a cell has '+nm+' m of upslope ground for each metre of width and a steepness of '+p.ss+'; give the number whose log is its wetness number',
  f:(x,p)=>x.p>0?G_r28nav2(qd(x,p.s)):null,
  w:(x,p)=>W_r28nav2(qd(x,p.s),[['the ground is multiplied by the steepness',qm(x,p.s)],['the steepness is left out',x],['the steepness is read as a slope angle’s share of 100',qd(x,qm(p.s,Q(10)))],['the ratio is turned over',qd(p.s,x)],['the steepness is added',qa(x,p.s)]]),
  ln:(x,p,r)=>'a/s = '+qs(x)+' ÷ '+p.ss+' = '+r});
/* three-hole: a layer that falls f m over d m to the east has p = −f/d, read here as metres of fall for each 100 m */
nl('28·nav2.hole',{cite:'the three-hole technique',mk:()=>({d:pick([200,300,400,500])}),
  say:(p,x,nm)=>'a borehole '+p.d+' m east of another meets a buried layer '+nm+' m lower; its east partial slope is minus the fall over the distance: give how many metres the layer falls for each 100 m eastward',
  f:(x,p)=>x.p>0?G_r28nav2(qd(qm(x,Q(100)),Q(p.d))):null,
  w:(x,p)=>W_r28nav2(qd(qm(x,Q(100)),Q(p.d)),[['the whole fall is taken as the fall for each 100 m',x],['the fall is shared over twice the distance, as for a height grid',qd(qm(x,Q(50)),Q(p.d))],['the distance is put on top',x.p?qd(Q(p.d),qm(x,Q(100))):null],['the fall is given for each kilometre, not each 100 m',qd(qm(x,Q(1000)),Q(p.d))]]),
  ln:(x,p,r)=>'p = −'+qs(x)+'/'+p.d+': '+qs(x)+' · 100 ÷ '+p.d+' = '+r});
sd('28·nav2.counts','28·nav2','height differences and drain counts',()=>pick([1,2,3,4,5,6,10,20,30,40,60]));
//@st
const S4_r28nav2=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* tracing: centimetres the wheel rolls to the square centimetres traced, roll × L */
T('28·nav2.trace','28·nav2','centimetres','square centimetres','the tracing technique',
  q=>{ const L=pk([10,15,20,25].filter(L=>{ const v=qm(q.v,Q(L)); return qf(q.v)<=40&&nice(v)&&S4_r28nav2(v); })); return L?{L}:null; },
  p=>'that is how far the wheel of a tracing arm '+p.L+' cm long rolls as its tracer goes once round a lake’s outline on a map, rolling only for sideways motion; the field square to the arm has swirl 1/L everywhere, so the roll is the area over L: find the area on the map in square centimetres',
  (p,x)=>qm(x,Q(p.L)),
  (p,x)=>[[qd(x,Q(p.L)),'the roll is divided by the arm, not multiplied'],[qa(x,Q(p.L)),'the arm is added to the roll'],[qm(x,Q(2*p.L)),'the arm’s turning is counted too, doubling it']]);
/* tracing, read off: square centimetres on a map to square metres on the ground, 1 cm for s m */
T('28·nav2.ground','28·nav2','square centimetres','square metres','the tracing technique',
  q=>{ const s=pk([5,10,20].filter(s=>{ const v=qm(q.v,Q(s*s)); return nice(v)&&S4_r28nav2(v)&&qf(v)<=50000; })); return s?{s}:null; },
  p=>'that is an area traced on a map where 1 cm stands for '+p.s+' m, so 1 square centimetre is '+p.s+' m by '+p.s+' m on the ground: find the area on the ground in square metres',
  (p,x)=>qm(x,Q(p.s*p.s)),
  (p,x)=>[[qm(x,Q(p.s)),'the scale is not squared'],[qm(x,Q(2*p.s)),'the scale is doubled, not squared'],[qm(x,Q(p.s*p.s,10)),'a power of ten is lost in turning the map’s squares into square metres']]);
/* showing: metres of a layer's true thickness to metres of the band it shows on level ground at slant 30°, t/sin δ */
T('28·nav2.band','28·nav2','metres','metres','the showing technique',
  q=>{ const v=qm(q.v,Q(2)); return qf(q.v)<=400&&nice(v)&&S4_r28nav2(v)?{}:null; },
  ()=>'that is the true thickness of a rock layer, measured square to the layer, and it slants at 30° below the level, so on level ground it shows as a band t/sin 30° wide, sin 30° being ½: find the band’s width in metres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[qd(x,Q(2)),'the thickness is multiplied by sin 30° instead of divided'],[x,'the band is taken as the true thickness, as for an upright layer'],[qm(x,Q(4)),'sin 30° is squared']]);
//@src
S('28·nav2.s_roll','28·nav2','centimetres','a tracing wheel’s roll',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' traces the shore of a lake on a map at '+AT()+' and reads the wheel: it rolled '+n+' centimetres.'}; });
S('28·nav2.s_layer','28·nav2','metres','a layer of sandstone',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' logs a layer of sandstone in a cliff at '+AT()+': it is '+n+' metres thick, measured square to the layer.'}; });
