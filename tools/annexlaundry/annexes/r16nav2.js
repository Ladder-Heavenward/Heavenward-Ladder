/* 16·nav2 What Does the Area Under a Measured Curve Add Up To? (charts and maps, rung 16). Techniques: bow, earth-volume, earth-total,
   rain-depth, storm-energy, pulsing-star. Numbers only from the page: slanted tops, each strip its width times the average of its two
   heights (0.1 m steps, 0 to 215 N, 56.8 J); a handing share of about three quarters; end-area slabs of 20 m (0, 12, 30, 22, 0 m²) and
   the ends-and-middle rule L/6 (A₀ + 4A_mid + A_L) over 40 m; for a shape narrowing to a point the end-area rule gives half its base
   times its height, a half too much, so the true volume is two thirds of it; the fastest updraught w = √(2 × storm energy).
   Other draws, pulls, sections and energies are made-up cases.
   No link: the rain depth and the storm energy divide by g = 9.8 or by g/T (260 K) and leave 49ths; the pulsing star's distance comes
   out near 10¹⁸ m, beyond what a card shows; the earth total's haul is the slanted-tops sum again (the strips link). */
//@nl
const W_r16nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* slanted tops: strips of width h, the inner readings counted whole and the two end readings half */
nl('16·nav2.strips',{cite:'the bow technique',mk:()=>pick([{h:Q(1,10),a:0,b:215,s:'0.1'},{h:Q(1,10),a:0,b:150,s:'0.1'},{h:Q(1,10),a:0,b:65,s:'0.1'},{h:Q(1,20),a:0,b:100,s:'0.05'},{h:Q(1,10),a:0,b:180,s:'0.1'}]),
  say:(p,x,nm)=>'a bow’s pull in newtons, read every '+p.s+' m of draw, is '+p.a+' at rest and '+p.b+' at full draw, and the readings between add to '+nm+'; give the energy it stores, the area under the pull by slanted tops, in joules',
  f:(x,p)=>{ if(!qpos(x)||qf_r16nav2(x)>2000) return null; const r=qm(p.h,qa(x,Q(p.a+p.b,2))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r16nav2(qm(p.h,qa(x,Q(p.a+p.b,2))),[[p.a+p.b?'the end readings are counted whole, not half':'the end readings are counted, but they are zero, and a strip too many is taken',p.a+p.b?qm(p.h,qa(x,Q(p.a+p.b))):qm(p.h,qa(x,x))],['the strip width is left out',qa(x,Q(p.a+p.b,2))],['the ends are left out altogether',p.a+p.b?qm(p.h,x):null],['the sum is halved, as for a triangle',qm(p.h,qd(qa(x,Q(p.a+p.b,2)),Q(2)))]]),
  ln:(x,p,r)=>qs(p.h)+' × ('+p.a+'/2 + '+qs(x)+' + '+p.b+'/2) = '+r});
const qf_r16nav2=a=>a.p/a.q;
/* earth-total: the haul is the area under the running total of cut less fill, readings every 100 m starting and ending at 0 */
nl('16·nav2.haul',{cite:'the earth-total technique',mk:()=>({}),
  say:(p,x,nm)=>'a road’s running earth total, cut less fill from the start, is read every 100 m and is 0 at both ends; the totals between, in thousand cubic metres, add to '+nm+': give the haul, the area under the total, in thousand cubic metre kilometres',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(n,10):null; },
  w:x=>{ const n=wh(x); return W_r16nav2(Q(n,10),[['the 100 m strips are counted as 100 kilometres’ worth, metres taken for kilometres',100*n],['the strip width is left out',n],['the sum is halved, as for a triangle',Q(n,20)],['the haul is divided by the 100 m, not multiplied by a tenth of a kilometre',Q(n,100)]]); },
  ln:(x,p,r)=>'0.1 km × (0/2 + '+qs(x)+' + 0/2) = '+r});
sd('16·nav2.sums','16·nav2','sums of the inner readings',()=>pick([pick([460,355,600,420,500,300]),pick([8,10,12,7,15,20,30])]));
//@st
const F_r16nav2=a=>a.p/a.q;
const SI_r16nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16nav2=v=>nice(v)&&SI_r16nav2(v);
const ON_r16nav2=v=>nice(v)&&F_r16nav2(v)<=99999;
const V_r16nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16nav2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16nav2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SQ_r16nav2=v=>{ if(!v||v.q!==1) return null; const s=Math.round(Math.sqrt(v.p)); return s*s===v.p?Q(s):null; };
/* bow: the pull at full draw to the energy stored, when the pull rises in a straight line from rest: one slanted top, ½Fd */
T('16·nav2.bow','16·nav2','newtons','joules','the bow technique',
  q=>{ if(F_r16nav2(q.v)<10||F_r16nav2(q.v)>2000) return null; const d=pk([Q(1,2),Q(3,5),Q(7,10),Q(2,5),Q(3,4)].filter(d=>OK_r16nav2(qm(q.v,qd(d,Q(2)))))); return d?{d}:null; },
  p=>'that is the pull a bow needs at its full draw of '+qs(p.d)+' m, its pull rising in a straight line from nothing at rest; the energy stored is the area under the pull against the draw: find it in joules',
  (p,x)=>qm(x,qd(p.d,Q(2))),
  (p,x)=>V_r16nav2(qm(x,qd(p.d,Q(2))),[[qm(x,p.d),'the peak pull is taken all the way, a rectangle, not the triangle under the line'],[qd(x,p.d),'the pull is divided by the draw'],[qm(x,qd(p.d,Q(4))),'the triangle’s half is taken twice']]));
/* bow: the energy stored to the arrow's energy, by the handing share */
T('16·nav2.hand','16·nav2','joules','joules','the bow technique',
  q=>{ if(F_r16nav2(q.v)>5000) return null; const s=pk([Q(3,4),Q(4,5),Q(7,10),Q(2,3)].filter(s=>OK_r16nav2(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the energy stored in a drawn bow, and its handing share, the arrow’s energy over the energy stored, is '+qs(p.s)+', the limbs and string keeping the rest: find the arrow’s energy in joules',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r16nav2(qm(x,p.s),[[x,'all the stored energy is taken to reach the arrow'],[qm(x,qa(Q(1),qn(p.s))),'the share the limbs and string keep is given'],[qd(x,p.s),'the energy is divided by the share']]));
/* earth-volume: the cut at one stake to the earth in the slab to the next, length × the average of the end areas */
T('16·nav2.slab','16·nav2','square metres','cubic metres','the earth-volume technique',
  (q,c)=>{ if(F_r16nav2(q.v)>500) return null; const o=pk([[20,12],[20,30],[20,22],[20,0],[25,10],[10,40],[20,8]].filter(([L,B])=>ON_r16nav2(qm(Q(L),qd(qa(q.v,Q(B)),Q(2)))))); return o?{L:o[0],B:o[1]}:null; },
  p=>'that is the area to be dug out at one stake on a new road’s line, and at the next stake, '+p.L+' m on, it is '+p.B+' square metres; the end-area rule takes the stretch as a slab with the average of its two end areas: find the earth to dig, in cubic metres',
  (p,x)=>qm(Q(p.L),qd(qa(x,Q(p.B)),Q(2))),
  (p,x)=>VN_r16nav2(qm(Q(p.L),qd(qa(x,Q(p.B)),Q(2))),[[qm(Q(p.L),qa(x,Q(p.B))),'the two end areas are added and not halved'],[qm(Q(p.L),x),'the first end’s area is taken all the way'],[qd(qa(x,Q(p.B)),Q(2)),'the length is left out']]),{par:1});
/* earth-volume: a measured middle section to the earth over a stretch, L/6 (A₀ + 4A_mid + A_L) */
T('16·nav2.prism','16·nav2','square metres','cubic metres','the earth-volume technique',
  (q,c)=>{ if(F_r16nav2(q.v)>500) return null; const o=pk([[40,0,30],[40,30,0],[60,10,20],[30,12,6],[40,0,0],[60,0,24],[24,5,7]].filter(([L,A,B])=>ON_r16nav2(qm(Q(L,6),qa(qm(Q(4),q.v),Q(A+B)))))); return o?{L:o[0],A:o[1],B:o[2]}:null; },
  p=>'that is the area to be dug at the middle of a '+p.L+' m stretch of a cutting, measured in the field, with '+p.A+' and '+p.B+' square metres at its two ends; the ends-and-middle rule takes the length over six times the first end, four middles and the last end: find the earth to dig, in cubic metres',
  (p,x)=>qm(Q(p.L,6),qa(qm(Q(4),x),Q(p.A+p.B))),
  (p,x)=>VN_r16nav2(qm(Q(p.L,6),qa(qm(Q(4),x),Q(p.A+p.B))),[[qm(Q(p.L,6),qa(x,Q(p.A+p.B))),'the middle is counted once, not four times'],[qm(Q(p.L,2),qa(x,Q(p.A+p.B))),'the three sections are added and taken over half the length'],[qm(Q(p.L,4),qa(qm(Q(4),x),Q(p.A+p.B))),'the sum is divided by four, not six']]));
/* earth-volume: an end-area figure for a shape narrowing to a point to the true volume, two thirds of it */
T('16·nav2.point','16·nav2','cubic metres','cubic metres','the earth-volume technique',
  q=>{ const v=qm(q.v,Q(2,3)); return F_r16nav2(q.v)<=60000&&ON_r16nav2(v)?{}:null; },
  ()=>'that is the earth the end-area rule gives for a heap of spoil that narrows evenly from its square base to a point, half its base times its height; the true heap is a pyramid, a third of base times height: find its true volume in cubic metres',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>VN_r16nav2(qm(x,Q(2,3)),[[qm(x,Q(1,3)),'a third of the end-area figure is taken, not a third of base times height'],[qm(x,Q(3,2)),'the end-area figure is taken to be too small'],[qm(x,Q(1,2)),'the half is taken again']]));
/* storm-energy: the storm energy in joules a kilogram to the fastest updraught, √(2E) (walked back: ½w²) */
T('16·nav2.updraught','16·nav2','joules a kilogram','metres a second','the storm-energy technique',
  q=>{ const w=SQ_r16nav2(qm(q.v,Q(2))); return w&&F_r16nav2(w)>=2&&F_r16nav2(w)<=120?{}:null; },
  ()=>'that is the storm energy of a summer afternoon’s air, the energy a rising bubble gains per kilogram from where it first floats to where it stops, and all of it is taken to go into the bubble’s ½w²: find the fastest updraught it allows, in metres a second',
  (p,x)=>SQ_r16nav2(qm(x,Q(2))),
  (p,x)=>{ const r=SQ_r16nav2(qm(x,Q(2))), o=[]; for(const [v,why] of [[SQ_r16nav2(x),'the square root of the energy is taken, not of twice it'],[qm(x,Q(2)),'the square root is forgotten'],[qd(r,Q(2)),'real updraughts’ half is taken, not the fastest allowed'],[qm(r,Q(2)),'the 2 is put outside the root']]){ if(v&&nice(v)&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
//@src
S('16·nav2.s_bow','16·nav2','newtons','a bow’s pull at full draw',()=>{ const n=pk([150,200,215,240,300]), w=pk(WHO); return {v:Q(n),story:w+' hangs a club bow on a spring scale at '+AT()+' and reads the pull at full draw: '+n+' newtons.'}; });
S('16·nav2.s_cut','16·nav2','square metres','a cross section of a cutting',()=>{ const n=pk([12,30,22,18,40]), w=pk(WHO); return {v:Q(n),story:w+' draws the ground across a road’s line at a stake at '+AT()+': '+n+' square metres to dig out.'}; });
S('16·nav2.s_storm','16·nav2','joules a kilogram','a storm-day forecast',()=>{ const n=pk([450,800,1250,1800,2450,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the storm energy off an afternoon sounding at '+AT()+': '+n.toLocaleString('en-US')+' joules a kilogram.'}; });
