/* 14·chem2 How Does a Column Sort Molecules? (chemistry, rung 14). Techniques: travel-ratio, bed, sharing, neighbour, plate, best-flow,
   peak-room, sealed-vial, moving-bed, gel, focusing. Numbers only from the page: front 8.0 cm, spots 6.0 and 2.0 cm (ratios 3/4, 1/4);
   held time ℓ/(fu); peak near tube np (p = 1/2, 1/4); chains of 8 and 9 carbons at 6.0 and 8.0 minutes; N = 16(t/W)², 25 cm over 10,000
   plates = 25 µm; u* = √(B/C), B/C = 4; 1 + t/W with W = 0.2 min; C₀ = C_G(K + β). Other ratios, shares, plate counts and stay ratios are cases.
   No link: moving-bed (a speed between two speeds, a choice not an amount); gel (a bracket, the single size needs rung 17's logarithm);
   focusing (a place that exists, by 12a). */
//@nl
const W_r14chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||q.q<1||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SQ_r14chem2=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* sharing: after n pours a compound with moving share p peaks near tube np */
nl('14·chem2.peak',{cite:'the sharing technique',mk:()=>({p:pick([Q(1,2),Q(1,4),Q(1,3),Q(3,4)])}),
  say:(p,x,nm)=>'a dye with moving share '+qs(p.p)+' is shared down a row of tubes over '+nm+' pours, tubes counted from 0; give the tube where most of it sits',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>400) return null; const r=qm(x,p.p); return r.q===1&&r.p>=1?r:null; },
  w:(x,p)=>W_r14chem2(qm(x,p.p),[['the staying share is used',qm(x,qa(Q(1),qm(p.p,Q(-1))))],['every pour is taken to move the dye one tube',x],['the tubes are counted from 1',qa(qm(x,p.p),Q(1))],['the pours are halved whatever the share',qd(x,Q(2))]]),
  ln:(x,p,r)=>'np = '+qs(x)+' · '+qs(p.p)+' = '+r});
/* neighbour: placed between the 8-carbon chain at 6.0 min and the 9-carbon chain at 8.0 min by its share of the gap */
nl('14·chem2.index',{cite:'the neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'on a warming gas column the 8-carbon chain comes out at 6 minutes and the 9-carbon chain at 8; an unknown peak comes out at '+nm+' minutes: give its neighbour number',
  f:x=>qpos(x)&&qlt(Q(6),x)&&qlt(x,Q(8))?qm(Q(100),qa(Q(8),qd(qa(x,Q(-6)),Q(2)))):null,
  w:x=>W_r14chem2(qm(Q(100),qa(Q(8),qd(qa(x,Q(-6)),Q(2)))),[['the time is read as the carbon count',qm(Q(100),x)],['the share of the gap is taken from the later chain',qm(Q(100),qa(Q(9),qm(qd(qa(x,Q(-6)),Q(2)),Q(-1))))],['the gap is not divided by its 2 minutes',qm(Q(100),qa(Q(8),qa(x,Q(-6))))],['only the earlier chain is counted',800]]),
  ln:(x,p,r)=>'100 · (8 + ('+qs(x)+' − 6) ÷ 2) = '+r});
/* plate: N = 16 (t/W)² */
nl('14·chem2.plates',{cite:'the plate technique',mk:()=>({}),
  say:(p,x,nm)=>'a peak’s held time is '+nm+' times its base width; give the column’s plate count',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=7?Q(16*n*n):null; },
  w:x=>{ const n=wh(x); return W_r14chem2(Q(16*n*n),[['the ratio is not squared',16*n],['the 16 is left out',n*n],['the half-height width is taken for the base width, doubling the ratio',64*n*n],['the 16 is taken as 4',4*n*n]]); },
  ln:(x,p,r)=>'16 · '+qs(x)+'² = '+r});
/* best-flow: u* = √(B/C) */
nl('14·chem2.flow',{cite:'the best-flow technique',mk:()=>({C:pick([Q(1),Q(4),Q(9),Q(1,4),Q(1,9)])}),
  say:(p,x,nm)=>'a column’s plate height is A + B/u + Cu, with B = '+nm+' and C = '+qs(p.C)+'; give the flow speed u that makes it least',
  f:(x,p)=>qpos(x)&&x.p<=900?SQ_r14chem2(qd(x,p.C)):null,
  w:(x,p)=>{ const r=SQ_r14chem2(qd(x,p.C)); return W_r14chem2(r,[['the root is not taken',qd(x,p.C)],['the ratio is turned over',SQ_r14chem2(qd(p.C,x))],['the two parts are multiplied, √(BC)',SQ_r14chem2(qm(x,p.C))],['the speed is taken as twice the root, as in the least height',r?qm(r,Q(2)):null]]); },
  ln:(x,p,r)=>'√(B/C) = √('+qs(x)+' ÷ '+qs(p.C)+') = '+r});
/* peak-room: about 1 + t/W peaks fit in a run of t at width W */
nl('14·chem2.room',{cite:'the peak-room technique',mk:()=>({W:pick([Q(1,5),Q(1,4),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a run lasts '+nm+' minutes and every peak keeps a width of '+qs(p.W)+' minutes; give how many peaks, each one width apart, fit between the first and the last',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=qa(Q(1),qd(x,p.W)); return r.q===1&&r.p<=999?r:null; },
  w:(x,p)=>W_r14chem2(qa(Q(1),qd(x,p.W)),[['the first peak is not counted',qd(x,p.W)],['the time is multiplied by the width',qa(Q(1),qm(x,p.W))],['two peaks are added for the ends',qa(Q(2),qd(x,p.W))]]),
  ln:(x,p,r)=>'1 + '+qs(x)+' ÷ '+qs(p.W)+' = '+r});
/* sealed-vial: C₀ = C_G (K + β) */
nl('14·chem2.vial',{cite:'the sealed-vial technique',mk:()=>pick([{K:2,b:1},{K:3,b:1},{K:4,b:2},{K:6,b:4},{K:9,b:3}]),
  say:(p,x,nm)=>'a sealed vial’s gas reads '+nm+' milligrams a litre; the compound’s stay ratio is '+p.K+' and the gas volume is '+p.b+' times the liquid’s: give the concentration in the sample, in milligrams a litre',
  f:(x,p)=>qpos(x)&&x.p<=200?qm(x,Q(p.K+p.b)):null,
  w:(x,p)=>W_r14chem2(qm(x,Q(p.K+p.b)),[['the gas reading is taken as the sample',x],['the air space is left out',qm(x,Q(p.K))],['the reading is divided by K + β instead of multiplied',qd(x,Q(p.K+p.b))],['K and β are multiplied',qm(x,Q(p.K*p.b))]]),
  ln:(x,p,r)=>'C₀ = '+qs(x)+' · ('+p.K+' + '+p.b+') = '+r});
sd('14·chem2.counts','14·chem2','pours, held times and run lengths',()=>pick([pick([4,8,12,16,20,24]),pick([Q(13,2),Q(7),Q(15,2),Q(27,4),Q(29,4),Q(25,4)]),pick([3,4,5,6]),pick([4,9,16,36]),pick([10,20,30])]));
//@st
const SI_r14chem2=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14chem2=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r14chem2(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r14chem2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14chem2(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* travel-ratio: the water front's distance past the dot to a spot's, times its travel ratio */
T('14·chem2.spot','14·chem2','centimetres','centimetres','the travel-ratio technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>40) return null; const R=pk([Q(3,4),Q(1,4),Q(1,2),Q(2,5),Q(3,5)].filter(R=>OK_r14chem2(qm(q.v,R))&&V_r14chem2(qm(q.v,R),[[qd(q.v,R),''],[qm(q.v,qa(Q(1),qm(R,Q(-1)))),''],[qd(R,q.v),'']]).length>=2)); return R?{R}:null; },
  p=>'that is how far the water front has climbed a paper strip past the starting dot; a dye whose travel ratio on this strip with this liquid is '+qs(p.R)+' moves that share of the front’s distance: find how far its spot is past the dot, in centimetres',
  (p,x)=>qm(x,p.R),
  (p,x)=>V_r14chem2(qm(x,p.R),[[qd(x,p.R),'the ratio is turned over, front over spot'],[qm(x,qa(Q(1),qm(p.R,Q(-1)))),'the share held back is used'],[qd(p.R,x),'the ratio is divided by the front'],[qa(x,qm(p.R,Q(-1))),'the ratio is taken off the distance']]));
/* bed: the time the moving phase takes through the bed to a compound's held time, over its share in the moving phase */
T('14·chem2.held','14·chem2','minutes','minutes','the bed technique',
  (q,c)=>{ const f=pk([Q(1,2),Q(1,3),Q(1,4),Q(2,5),Q(3,4)].filter(f=>OK_r14chem2(qd(q.v,f))&&qf(q.v)>=1/2&&qf(q.v)<=60&&V_r14chem2(qd(q.v,f),[[qm(q.v,f),''],[qd(q.v,qa(Q(1),qm(f,Q(-1)))),''],[q.v,'']]).length>=2)); return f?{f}:null; },
  p=>'that is how long the moving liquid takes to pass through a column; a compound spends a share '+qs(p.f)+' of its time in the moving phase and moves only then, so its held time is the bed’s length over its speed: find its held time in minutes',
  (p,x)=>qd(x,p.f),
  (p,x)=>V_r14chem2(qd(x,p.f),[[qm(x,p.f),'the time is multiplied by the share instead of divided'],[qd(x,qa(Q(1),qm(p.f,Q(-1)))),'the share in the still phase is used'],[x,'the compound is taken to move with the liquid'],[qa(x,p.f),'the share is added to the time']]));
/* plate: a column's length to its plate height, length over the plate count */
T('14·chem2.plate','14·chem2','centimetres','micrometres','the plate technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>3000) return null; const N=pk([10000,5000,2500,2000,20000,4000].filter(N=>{ const r=qd(qm(q.v,Q(10000)),Q(N)); return OK_r14chem2(r,[-6,-9,3])&&V_r14chem2(r,[[qd(qm(q.v,Q(1000)),Q(N)),''],[qd(qm(q.v,Q(1000000)),Q(N)),''],[qd(Q(N),q.v),'']],[-6,-9,3]).length>=2; })); return N?{N}:null; },
  p=>'that is the length of a column whose peaks count '+p.N.toLocaleString('en-US')+' plates; its plate height is its length over its plate count: find the plate height in micrometres',
  (p,x)=>qd(qm(x,Q(10000)),Q(p.N)),
  (p,x)=>V_r14chem2(qd(qm(x,Q(10000)),Q(p.N)),[[qd(qm(x,Q(1000)),Q(p.N)),'the centimetres are taken as millimetres'],[qd(qm(x,Q(1000000)),Q(p.N)),'the centimetres are taken as metres'],[qd(Q(p.N),x),'the plate count is put over the length'],[qd(qm(x,Q(10000)),Q(16*p.N)),'the 16 of the plate count is used again']],[-6,-9,3]));
//@src
S('14·chem2.s_strip','14·chem2','centimetres','a water front on paper',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' stands an inked paper strip in water at '+AT()+': after ten minutes the front has climbed '+n+' cm past the dot.'}; });
S('14·chem2.s_column','14·chem2','centimetres','a column',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' packs a column '+n+' cm long at '+AT()+'.'}; });
