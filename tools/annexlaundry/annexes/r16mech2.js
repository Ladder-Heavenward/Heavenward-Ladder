/* 16·mech2 How Are Goods Moved by Rail, Pipe and Crane? (mechanisms and linkages, rung 16). Techniques: hump, sorting-pass,
   train-length, pig-and-batch, two-clock, least-speed, capsule, crane-cycle, fuel-survey. Numbers only from the page: rolling figure
   c 0.004 stiff, 0.001 free, 0.002 on the climb; longest track 800 m; h = cL − v₀²/2g (a start of 1.4 m/s is worth exactly 0.1 m,
   1.4² ÷ 19.6, a made-up start beside the page's 1.5); 8 tracks, 50 sidings, k to the p; 100 t wagons, climb 1 in 100, ~11.8 kN a
   wagon, coupler limit 1000 kN, N ≤ 84, mid-train engines N ≤ 168; 120 km line, pig at the flow over the bore, the mix growing as the
   square root of the distance (300 m to 600 m over four times the distance), mix volume = bore area × length; the drop running at
   about 1000 m/s, x = ½(L − a(t₂ − t₁)); least speed growing as the square root of the bore; capsule Δp ≥ 0.3 × weight ÷ area level,
   weight ÷ area straight up; crane rack scaled to b, one trip T(1 + b²/3); trim correction trim × distance ÷ length; density 0.980 t/m³.
   Other lengths, bores, tube areas, sizes and trims are made-up cases.
   No link: the retarders' energy (v₀²/2g with 1.5 m/s is not exact), the tank-table straight line and the swelling factor 0.00064 a
   degree give hundredths and ten-thousandths beyond what a card can show; the capsule's speed (flow over area) has no flow unit here. */
//@nl
const W_r16mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r16mech2=(k,n)=>{ let p=1, t=k; while(t<n){ t*=k; p++; } return p; };
/* sorting-pass: k tracks sort k to the p destinations in p passes; the fewest passes for n destinations */
nl('16·mech2.passes',{cite:'the sorting-pass technique',mk:()=>({k:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a hump yard has '+p.k+' sorting tracks, and a train must be put in order for '+nm+' destinations; each pass over the hump sorts by one digit in base '+p.k+': give the fewest passes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=5000?Q(PW_r16mech2(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x), r=PW_r16mech2(p.k,n); return W_r16mech2(Q(r),[['one pass is counted for each track’s worth of destinations',Math.ceil(n/p.k)],['the passes are taken one fewer, as if k to the p only had to come near n',r-1],['one more pass is added to couple the tracks',r+1],['the passes are taken as the destinations over the tracks, rounded down',Math.floor(n/p.k)]]); },
  ln:(x,p,r)=>{ const r0=wh(r)||1; return p.k+' to the '+r0+' = '+Math.pow(p.k,r0).toLocaleString('en-US')+' ≥ '+qs(x)+(r0>1?' > '+Math.pow(p.k,r0-1).toLocaleString('en-US'):'')+', so the passes are '+r; }});
/* train-length: wagons one coupler can pull, the limit over one wagon's resistance rounded down, times the groups of engines */
nl('16·mech2.wagons',{cite:'the train-length technique',mk:()=>({L:pick([1000,800,1200,600]),g:pick([1,2,3])}),
  say:(p,x,nm)=>'each wagon of a train on a steady climb resists with '+nm+' kilonewtons, and a coupler may carry '+p.L.toLocaleString('en-US')+' kilonewtons; the engines are in '+p.g+(p.g===1?' group at the head':' equal groups spread through the train, each pulling its own share')+': give the most wagons the train can have',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4||n>200) return null; const r=Math.floor(p.L/n)*p.g; return r>=2&&r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), b=Math.floor(p.L/n), r=b*p.g; return W_r16mech2(Q(r),[p.g>1?['the groups of engines are not counted, as if all pulled from the head',b]:null,['the count is rounded up, past the coupler’s limit',(b+1)*p.g],['the coupler is taken to carry only half, the pull’s average along the train',Math.floor(p.L/n/2)*p.g],p.g>1?['the train is shared among the groups instead of multiplied',Math.floor(b/p.g)]:null,['each coupler is taken to pull the whole train’s weight once more, so the limit is doubled',2*b*p.g]].filter(a=>a)); },
  ln:(x,p,r)=>p.L+' ÷ '+qs(x)+' = '+Math.floor(p.L/wh(x))+' wagons a group'+(p.g>1?', × '+p.g+' groups':'')+' = '+r});
sd('16·mech2.counts','16·mech2','destinations and kilonewtons a wagon',()=>pick([pick([20,50,60,100,200,300,500]),pick([8,10,12,15,20,25,40])]));
//@st
const F_r16mech2=a=>a.p/a.q;
const SI_r16mech2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16mech2=v=>nice(v)&&SI_r16mech2(v);
const ON_r16mech2=v=>nice(v)&&F_r16mech2(v)<=99999;
const V_r16mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16mech2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16mech2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r16mech2=(a,b)=>qa(a,qn(b));
const QQ_r16mech2=v=>typeof v==='number'?Q(v):v;
/* hump: the longest sorting track to the hump's height, cL less the start's 0.1 m (a start of 1.4 m/s) */
T('16·mech2.hump','16·mech2','metres','metres','the hump technique',
  (q,c)=>{ if(F_r16mech2(q.v)<100||F_r16mech2(q.v)>3000) return null; const k=pk([[Q(1,250),'0.004'],[Q(1,500),'0.002'],[Q(3,1000),'0.003'],[Q(1,200),'0.005']].filter(([k])=>{ const v=SB_r16mech2(qm(q.v,k),Q(1,10)); return v.p>0&&OK_r16mech2(v); })); return k?{c:k[0],cs:k[1]}:null; },
  p=>'that is the length of a hump yard’s longest sorting track; the hardest-rolling wagon, with rolling figure '+p.cs+', leaves the top at 1.4 m/s, a start worth 1.4² ÷ (2 × 9.8) = 0.1 m of height, and must just reach the far end: find the hump’s height, the figure times the distance less the start’s share, in metres',
  (p,x)=>SB_r16mech2(qm(x,p.c),Q(1,10)),
  (p,x)=>V_r16mech2(SB_r16mech2(qm(x,p.c),Q(1,10)),[[qm(x,p.c),'the starting speed’s share is left out'],[qa(qm(x,p.c),Q(1,10)),'the start’s share is added, not taken off'],[SB_r16mech2(qm(x,Q(1,1000)),Q(1,10)),'the free wagon’s figure, 0.001, is used, so the stiff one stops short'],[SB_r16mech2(qm(x,p.c),Q(7,5)),'the starting speed itself, 1.4, is taken off instead of the height it is worth']]));
/* train-length: one wagon's resistance in kN to the greatest coupler pull, N wagons in g groups */
T('16·mech2.coupler','16·mech2','kilonewtons','kilonewtons of pull','the train-length technique',
  (q,c)=>{ if(F_r16mech2(q.v)>60) return null; const o=pk([[40,1],[60,1],[80,2],[84,1],[120,2],[150,3],[100,4],[60,2]].filter(([N,g])=>OK_r16mech2(qm(q.v,Q(N,g)))&&F_r16mech2(qm(q.v,Q(N,g)))<=5000)); return o?{N:o[0],g:o[1]}:null; },
  p=>'that is how hard one wagon resists at a steady speed up a climb, rolling and climbing together; a train of '+p.N+' such wagons has its engines '+(p.g===1?'all at the head':'in '+p.g+' equal groups spread through it, each pulling its own share')+', and the pull on a coupler is the resistance of every wagon behind it: find the greatest pull on any coupler, in kilonewtons',
  (p,x)=>qm(x,Q(p.N,p.g)),
  (p,x)=>V_r16mech2(qm(x,Q(p.N,p.g)),[[qm(x,Q(p.N)),'all the wagons are put behind one coupler, the groups forgotten'],[qm(x,Q(p.N,2*p.g)),'the average pull along the train is given, not the greatest'],[x,'each coupler is taken to pull one wagon'],[qm(x,Q(p.N*p.g)),'the groups multiply the pull instead of sharing it']]));
/* pig-and-batch: a line's length in km to the pig's trip in hours, at the flow's speed */
T('16·mech2.pig','16·mech2','kilometres','hours','the pig-and-batch technique',
  (q,c)=>{ if(F_r16mech2(q.v)<5||F_r16mech2(q.v)>1000) return null; const v=pk([Q(5,2),Q(2),Q(3,2),Q(1),Q(5,4),Q(3)].filter(v=>ON_r16mech2(qd(qm(q.v,Q(1000)),qm(v,Q(3600))))&&F_r16mech2(qd(qm(q.v,Q(1000)),qm(v,Q(3600))))>=1)); return v?{v}:null; },
  p=>'that is the length of a fuel line whose flow, over the area of its bore, moves at '+qs(p.v)+' metres a second; a pig, a plug that fits the bore, rides along at the flow’s speed: find its trip in hours',
  (p,x)=>qd(qm(x,Q(1000)),qm(p.v,Q(3600))),
  (p,x)=>VN_r16mech2(qd(qm(x,Q(1000)),qm(p.v,Q(3600))),[[qd(qm(x,Q(1000)),qm(p.v,Q(60))),'the seconds are turned to minutes, not hours'],[qd(qm(x,qm(p.v,Q(3600))),Q(1000)),'the length is multiplied by the speed'],[qd(qm(x,Q(1000)),qm(p.v,Q(7200))),'the pig is taken to go there and back'],[qd(x,qm(p.v,Q(3600))),'the kilometres are not turned to metres']]));
/* pig-and-batch: the mixed slug after one distance to the slug after k² times the distance, as the square root */
T('16·mech2.mix','16·mech2','metres','metres','the pig-and-batch technique',
  q=>{ if(F_r16mech2(q.v)<10||F_r16mech2(q.v)>3000) return null; const k=pk([[2,4],[3,9],[Q(1,2),Q(1,4)]].filter(([k])=>OK_r16mech2(qm(q.v,QQ_r16mech2(k))))); return k?{k:QQ_r16mech2(k[0]),d:QQ_r16mech2(k[1])}:null; },
  p=>'that is the length of the mixed stretch where petrol meets diesel with no pig between them, measured partway down a line; it grows as the square root of the distance travelled, and the batches go on until they have travelled '+qs(p.d)+' times as far: find the mixed stretch’s length then, in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r16mech2(qm(x,p.k),[[qm(x,p.d),'the mix is taken to grow as the distance'],[qm(x,qm(p.d,p.d)),'the mix is taken to grow as the distance squared'],[qd(x,p.k),'the square root is taken the wrong way, so the mix shrinks']]));
/* pig-and-batch: the mixed slug's length to its volume, the bore's area times its length (made-up bores) */
T('16·mech2.slug','16·mech2','metres','cubic metres','the pig-and-batch technique',
  q=>{ if(F_r16mech2(q.v)<10||F_r16mech2(q.v)>5000) return null; const a=pk([Q(1,5),Q(1,10),Q(1,4),Q(1,2),Q(3,10)].filter(a=>ON_r16mech2(qm(q.v,a)))); return a?{a}:null; },
  p=>'that is the length of the mixed slug between two batches in a pipeline whose bore has an area of '+qs(p.a)+' square metres; the slug is cut out at the far end and sent to the lower grade: find its volume in cubic metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>VN_r16mech2(qm(x,p.a),[[qd(x,p.a),'the length is divided by the area'],[qm(x,qm(p.a,p.a)),'the area is squared'],[qm(x,qm(p.a,Q(1,2))),'only half the slug, one batch’s side, is counted']]));
/* two-clock: the gap between the two arrival times to the leak's place, ½(L − a·gap), a = 1 km a second */
T('16·mech2.leak','16·mech2','seconds','kilometres','the two-clock technique',
  (q,c)=>{ const g=F_r16mech2(q.v); if(g<=0||g>150) return null; const L=pk([60,80,100,120,150,200,240,300].filter(L=>L>g+4&&OK_r16mech2(qm(SB_r16mech2(Q(L),q.v),Q(1,2))))); return L?{L}:null; },
  p=>'that is how much later a sudden pressure drop reaches the far end of a fuel line '+p.L+' km long than the near end, the drop running both ways at about 1 km a second; the leak’s place from the end that heard it first is half the length less the speed times the gap: find it in kilometres',
  (p,x)=>qm(SB_r16mech2(Q(p.L),x),Q(1,2)),
  (p,x)=>V_r16mech2(qm(SB_r16mech2(Q(p.L),x),Q(1,2)),[[x,'the speed times the gap is taken as the place'],[SB_r16mech2(Q(p.L),x),'the half is left off'],[qm(qa(Q(p.L),x),Q(1,2)),'the place is measured from the far end'],[qd(x,Q(2)),'half the speed times the gap is taken as the place']]));
/* least-speed: the least speed in one pipe to that in a pipe k² times as wide, as the square root of the bore */
T('16·mech2.slurry','16·mech2','metres a second','metres a second','the least-speed technique',
  q=>{ if(F_r16mech2(q.v)>20) return null; const k=pk([[2,4],[3,9],[Q(1,2),Q(1,4)]].filter(([k])=>OK_r16mech2(qm(q.v,QQ_r16mech2(k))))); return k?{k:QQ_r16mech2(k[0]),d:QQ_r16mech2(k[1])}:null; },
  p=>'that is the least speed that keeps crushed rock moving in water through one pipe; the same mix in a pipe '+qs(p.d)+' times as wide needs a least speed that grows as the square root of the bore: find it in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r16mech2(qm(x,p.k),[[qm(x,p.d),'the least speed is taken to grow as the bore'],[qd(x,p.k),'the wider pipe is taken to need a slower flow'],[x,'the least speed is taken to be the same in any pipe']]));
/* capsule: a capsule's weight to the pressure difference that moves it, level (rubbing 0.3 of the weight) or straight up */
T('16·mech2.capsule','16·mech2','newtons','kilopascals','the capsule technique',
  (q,c)=>{ if(F_r16mech2(q.v)>200) return null; const o=pk([].concat(...[Q(1,100),Q(1,50),Q(1,200),Q(1,40)].map(A=>[[A,Q(3,10),'level, rubbing on the tube with 0.3 times its weight'],[A,Q(1),'straight up, against its whole weight']])).filter(([A,s])=>OK_r16mech2(qd(qm(q.v,s),qm(A,Q(1000)))))); return o?{A:o[0],s:o[1],run:o[2]}:null; },
  p=>'that is the weight of a capsule that nearly fills a tube of area '+qs(p.A)+' square metres, and it runs '+p.run+'; it moves when the pressure difference across it times the tube’s area beats that: find the least pressure difference in kilopascals',
  (p,x)=>qd(qm(x,p.s),qm(p.A,Q(1000))),
  (p,x)=>V_r16mech2(qd(qm(x,p.s),qm(p.A,Q(1000))),[[qd(qm(x,p.s),Q(1000)),'the force is not divided by the area'],[qd(qm(qm(x,p.s),p.A),Q(1000)),'the force is multiplied by the area'],p.s.p===3?[qd(x,qm(p.A,Q(1000))),'the whole weight is used on a level run']:[qd(qm(x,Q(3,10)),qm(p.A,Q(1000))),'only the rubbing is beaten, though the run is straight up']]));
/* crane-cycle: the crane's longer time to the farthest slot to the average single store or fetch, T(1 + b²/3) */
T('16·mech2.crane','16·mech2','seconds','seconds','the crane-cycle technique',
  q=>{ if(F_r16mech2(q.v)<5||F_r16mech2(q.v)>200) return null; const b=pk([Q(2,3),Q(1,2),Q(1),Q(1,3),Q(3,4)].filter(b=>OK_r16mech2(qm(q.v,qa(Q(1),qd(qm(b,b),Q(3))))))); return b?{b}:null; },
  p=>'that is how long a store crane takes to run along to the farthest slot of its rack, the longer of its two times; its lift to the top takes '+qs(p.b)+' of that, and it moves along and up at once: find the average time for a single store or fetch, there and back, in seconds',
  (p,x)=>qm(x,qa(Q(1),qd(qm(p.b,p.b),Q(3)))),
  (p,x)=>V_r16mech2(qm(x,qa(Q(1),qd(qm(p.b,p.b),Q(3)))),[[qm(x,qa(Q(1),p.b)),'the along and up times are added, as if it moved one way and then the other'],[qm(x,qa(Q(1,2),qd(qm(p.b,p.b),Q(6)))),'only the trip out is counted, not back'],[qm(x,Q(2)),'every trip is taken to the farthest slot']]));
/* fuel-survey: a sounding to the depth at the tank's middle, less the trim times the pipe's distance aft over the ship's length */
T('16·mech2.trim','16·mech2','metres','metres','the fuel-survey technique',
  (q,c)=>{ const s=F_r16mech2(q.v); if(s<1||s>20) return null; const o=pk([[2,6,120],[Q(3,2),10,150],[2,15,150],[1,15,60],[3,8,120],[Q(3,2),8,60]].filter(([t,d,L])=>{ const v=SB_r16mech2(q.v,qd(qm(QQ_r16mech2(t),Q(d)),Q(L))); return v.p>0&&OK_r16mech2(v); })); return o?{t:QQ_r16mech2(o[0]),d:o[1],L:o[2]}:null; },
  p=>'that is a tape’s reading down a fuel tank’s sounding pipe on a ship trimmed '+qs(p.t)+' m deeper at the stern over its '+p.L+' m length, the pipe '+p.d+' m aft of the tank’s middle, so it reads deep: find the depth at the tank’s middle, the reading less the trim times the distance over the length, in metres',
  (p,x)=>SB_r16mech2(x,qd(qm(p.t,Q(p.d)),Q(p.L))),
  (p,x)=>V_r16mech2(SB_r16mech2(x,qd(qm(p.t,Q(p.d)),Q(p.L))),[[qa(x,qd(qm(p.t,Q(p.d)),Q(p.L))),'the correction is added, as if the pipe read shallow'],[SB_r16mech2(x,p.t),'the whole trim is taken off'],[SB_r16mech2(x,qd(p.t,Q(p.d))),'the trim is divided by the pipe’s distance, not scaled by it over the length']]));
/* fuel-survey: cubic metres of fuel at 15 °C to tonnes, by the density 0.980 */
T('16·mech2.fuel','16·mech2','cubic metres','tonnes','the fuel-survey technique',
  q=>{ const v=qm(q.v,Q(49,50)); return F_r16mech2(q.v)>=1&&F_r16mech2(q.v)<=20000&&ON_r16mech2(v)?{}:null; },
  ()=>'that is the fuel in a ship’s tank, its volume already brought back to 15 °C, and the fuel’s density measured at 15 °C is 0.980 tonnes a cubic metre: find its mass in tonnes',
  (p,x)=>qm(x,Q(49,50)),
  (p,x)=>VN_r16mech2(qm(x,Q(49,50)),[[qd(x,Q(49,50)),'the volume is divided by the density'],[x,'each cubic metre is taken as a tonne'],[qm(x,Q(2401,2500)),'the density is used twice']]));
//@src
S('16·mech2.s_track','16·mech2','metres','a hump yard’s longest track',()=>{ const n=pk([400,600,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' paces the longest sorting track of a hump yard at '+AT()+': '+n.toLocaleString('en-US')+' metres.'}; });
S('16·mech2.s_line','16·mech2','kilometres','a fuel line',()=>{ const n=pk([60,90,120,180,240]), w=pk(WHO); return {v:Q(n),story:w+' looks up a fuel pipeline on a map at '+AT()+': it runs '+n+' kilometres.'}; });
S('16·mech2.s_sound','16·mech2','metres','a fuel tank’s sounding',()=>{ const n=pk([[Q(12,5),'2.4'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(4),'4']]), w=pk(WHO); return {v:n[0],story:w+' lowers a tape down a ship’s fuel tank sounding pipe at '+AT()+' and reads '+n[1]+' metres.'}; });
