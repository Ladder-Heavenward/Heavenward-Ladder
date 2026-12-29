/* 24·nav5 How Does Air Drag Bend a Flight Path? (navigation, rung 24). Techniques: nose-shape, drag-table, peak-push, sinking-walk,
   turn-walk, glide. Numbers only from the page: a nose holds a share of its cylinder, the cone 1/3, the parabola 8/15, the Haack shape
   1/2 (C = 0) or 9/16 (C = 1/3); the slowing from drag ρv²/(2β); the peak push β times the peak slowing (300 × 84 ≈ 25 kPa); the lift
   needed g − v²/R and the drag that over L/D. g = 9.8 and the earth's radius 6,400 km are textbook constants; densities, β values,
   lift to drag ratios and cylinders are made-up cases.
   No link: the sinking walk's band times need e-fold heights from logs and a factor 1 − e^(−Δ/H), not exact; the turn walk needs the
   sine and cosine of a lean near upright; the glide's distance is a log. */
//@st
const SI_r24nav5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24nav5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24nav5(v);
const V_r24nav5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24nav5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SH_r24nav5=[['a cone',Q(1,3)],['a parabola',Q(8,15)],['a Haack curve with C = 0',Q(1,2)],['a Haack curve with C = 1/3',Q(9,16)]];
/* nose-shape: a nose's cylinder volume to the nose's own volume, by its share */
T('24·nav5.nose','24·nav5','litres','litres','the nose-shape technique',
  q=>{ if(qf(q.v)>500) return null; const s=pk(SH_r24nav5.filter(s=>OK_r24nav5(qm(q.v,s[1])))); return s?{sh:s[0],k:s[1]}:null; },
  p=>'that is the volume of the cylinder with a rocket nose’s base and length, and the nose is drawn as '+p.sh+', which by the sum of thin discs holds '+qs(p.k)+' of its cylinder: find the nose’s volume in litres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r24nav5(qm(x,p.k),[...SH_r24nav5.filter(s=>!qe(s[1],p.k)).map(s=>[qm(x,s[1]),'the share of '+s[0]+' is used']),[x,'the nose is taken to fill its cylinder']]));
/* drag-table: the speed to the slowing from drag at a row of the table, ρv²/(2β) */
T('24·nav5.drag','24·nav5','metres a second','metres a second each second','the drag-table technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>400) return null; const k=pk([[Q(1,50),50],[Q(1,50),100],[Q(1,10),50],[Q(1,100),20],[Q(1,25),40],[Q(6,5),60]].filter(([r,b])=>{ const v=qd(qm(r,qm(q.v,q.v)),Q(2*b)); return OK_r24nav5(v)&&qf(v)<=500; })); return k?{r:k[0],b:k[1]}:null; },
  p=>'that is the speed of a falling package at a row of the air table where the density is '+qs(p.r)+' kg a cubic metre, and its mass per drag area β is '+p.b+' kg a square metre; its slowing from drag is ρv²/(2β): find that slowing in metres a second each second',
  (p,x)=>qd(qm(p.r,qm(x,x)),Q(2*p.b)),
  (p,x)=>V_r24nav5(qd(qm(p.r,qm(x,x)),Q(2*p.b)),[[qd(qm(p.r,x),Q(2*p.b)),'the speed is not squared'],[qd(qm(p.r,qm(x,x)),Q(p.b)),'the ½ is left out'],[qm(qm(p.r,qm(x,x)),Q(p.b,2)),'β multiplies instead of divides']]));
/* peak-push: the peak slowing to the peak push of the air, β times it */
T('24·nav5.push','24·nav5','metres a second each second','kilopascals','the peak-push technique',
  q=>{ if(qf(q.v)>400) return null; const b=pk([100,200,300,400,500,50].filter(b=>OK_r24nav5(qm(q.v,Q(b,1000))))); return b?{b}:null; },
  p=>'that is the hardest slowing of a capsule entering the air on a straight path, and its mass per drag area β is '+p.b+' kg a square metre; the slowing is the air’s push q = ½ρv² over β: find the peak push in kilopascals',
  (p,x)=>qm(x,Q(p.b,1000)),
  (p,x)=>V_r24nav5(qm(x,Q(p.b,1000)),[[qd(x,Q(p.b*1000)),'the slowing is divided by β, not multiplied'],[qm(x,Q(p.b)),'the pascals are taken as kilopascals'],[qm(x,Q(p.b,2000)),'the ½ of ½ρv² is taken again']]));
/* glide: the speed in km a second to the slowing of a gliding craft, (g − v²/R) over L/D, v²/R = 1000v²/6400 */
T('24·nav5.glide','24·nav5','kilometres a second','metres a second each second','the glide technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>7.8) return null; const n=qa(Q(49,5),qn(qm(qm(q.v,q.v),Q(5,32)))); if(n.p<=0) return null; const L=pk([Q(1),Q(2),Q(1,2),Q(4),Q(5,2)].filter(L=>OK_r24nav5(qd(n,L)))); return L?{L,n}:null; },
  p=>'that is the speed of a winged craft gliding home, whose lift need only make up g − v²/R, with g = 9.8 metres a second each second and R = 6,400 km, and whose drag is the lift over a lift to drag ratio of '+qs(p.L)+': find how fast it slows, in metres a second each second',
  (p,x)=>qd(p.n,p.L),
  (p,x)=>V_r24nav5(qd(p.n,p.L),[[qd(Q(49,5),p.L),'the v²/R that the speed itself carries is left out'],[qd(qa(Q(49,5),qm(qm(x,x),Q(5,32))),p.L),'v²/R is added, not taken off'],[qm(p.n,p.L),'the lift to drag ratio multiplies instead of divides'],[qd(qa(Q(49,5),qn(qm(qm(x,x),Q(5,32000)))),p.L),'the kilometres a second are not turned into metres a second']]));
//@src
S('24·nav5.s_entry','24·nav5','kilometres a second','a craft coming home',()=>{ const n=pk([Q(4),Q(6),Q(36,5),Q(2),Q(24,5)]), w=pk(WHO); return {v:n,story:w+' follows a winged craft coming home on a screen at '+AT()+': it is moving at '+(n.q===1?n.p:n.p/n.q)+' kilometres a second.'}; });
S('24·nav5.s_fall','24·nav5','metres a second','a package falling from a balloon',()=>{ const n=pk([20,30,50,100,150]), w=pk(WHO); return {v:Q(n),story:w+' tracks a package let go from a high balloon at '+AT()+': at one row of the table it falls at '+n+' metres a second.'}; });
S('24·nav5.s_nose','24·nav5','litres','a nose’s cylinder',()=>{ const n=pk([6,12,24,30,48,60]), w=pk(WHO); return {v:Q(n),story:w+' measures the cylinder a club rocket’s nose must fit at '+AT()+': it holds '+n+' litres.'}; });
