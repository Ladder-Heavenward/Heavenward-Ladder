/* 18·phys3 What Can Radiation See Through? (physics, rung 18). Techniques: slowing, two-shadows, storage, muon-count, pivot.
   Numbers only from the page: water share = (R − 0.10) ÷ 3 through two dug samples (R 0.40 gives 0.10, 1.00 gives 0.30);
   half-thicknesses, slow neutrons: water 2 mm, aluminium 7 cm, lead 2 cm; X-rays near 100 keV: water 4 cm, aluminium 1.5 cm;
   a beam passes half in each half-thickness, layers multiply; half-life ln 2 / k from two holding times (exact here when the counts
   halve a whole number of times); muon shares 0.020 past 60 m of stone, 0.014 past 70 m, 0.008 past 90 m; a point h above the
   sharp plane drifts s·h(a + b)/(a(a − h)) on the film. Other ratios, thicknesses, holding gaps, counts and tube heights are made-up cases.
   No new units. All techniques linked. */
//@nl
const W3_r18phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18phys3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* slowing: a slow count over the standard count to the water share, read off the line through two dug samples */
nl('18·phys3.water',{cite:'the slowing technique',mk:()=>({}),
  say:(p,x,nm)=>'a neutron probe’s count of slow neutrons over the same day’s count in a drum of water is '+nm+', and the line drawn through two dug samples reads water = (R − 0.10) ÷ 3: give the water as a share of the soil’s volume',
  f:x=>{ if(!(x.p>0)||x.q<1||!qlt(Q(1,10),x)||qlt(Q(8,5),x)) return null; const r=qd(qsub(x,Q(1,10)),Q(3)); return OKN_r18phys3(r)?r:null; },
  w:x=>W3_r18phys3(qd(qsub(x,Q(1,10)),Q(3)),[['the 0.10 is left off',qd(x,Q(3))],['the 0.10 is added, not taken away',qd(qa(x,Q(1,10)),Q(3))],['the 3 is left off',qsub(x,Q(1,10))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1/10) ÷ 3 = '+r});
/* two-shadows: a thickness of one material to the half-thicknesses it makes for one beam */
nl('18·phys3.halves',{cite:'the two-shadows technique',mk:()=>pick([{m:'water',b:'slow neutrons',h:2,o:40},{m:'lead',b:'slow neutrons',h:20,o:Q(1,10)},{m:'aluminium',b:'slow neutrons',h:70,o:15},{m:'water',b:'X-rays near 100 keV',h:40,o:2},{m:'aluminium',b:'X-rays near 100 keV',h:15,o:70}]),
  say:(p,x,nm)=>'a layer of '+p.m+' is '+nm+' mm thick, and its half-thickness for '+p.b+' is about '+p.h+' mm: give how many half-thicknesses the beam crosses',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(x,Q(p.h)); return OKN_r18phys3(r)?r:null; },
  w:(x,p)=>W3_r18phys3(qd(x,Q(p.h)),[['the half-thickness is divided by the layer, not the layer by it',qd(Q(p.h),x)],['the other beam’s half-thickness in '+p.m+' is used',qd(x,typeof p.o==='number'?Q(p.o):p.o)],['the layer is halved, as if every millimetre were a half-thickness',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+r});
/* two-shadows: whole half-thicknesses to how many times weaker the beam comes out, 2 for each */
nl('18·phys3.pass',{cite:'the two-shadows technique',mk:()=>({}),
  say:(p,x,nm)=>'a beam crosses layers that make '+nm+' half-thickness'+(qe(x,Q(1))?'':'es')+' in all, each passing half of what reaches it: give how many times weaker the beam comes out, the count of it that goes in for each one that gets through',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r18phys3(Q(Math.pow(2,n)),[['the halvings are added up as twos, not multiplied',2*n],['the count is squared, not used as a power of two',n*n],['one half-thickness too few is counted',Math.pow(2,n-1)],['one half-thickness too many is counted',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* muon-count: muons counted over the open-sky count, read off the measured table, to metres of stone in the way */
nl('18·phys3.muon',{cite:'the muon-count technique',mk:()=>({i:pick([0,1,2])}),
  say:(p,x,nm)=>{ const R=[[Q(1,50),60],[Q(7,500),70],[Q(1,125),90]][p.i], N=qd(x,R[0]); return 'along one line through a stone pyramid a detector counts '+nm+' muon'+(qe(x,Q(1))?'':'s')+' in the time the open sky sends '+(N.q===1?N.p.toLocaleString('en-US'):qs(N))+' along that line; a measured table gives 0.020 of the open-sky count surviving 60 m of solid stone, 0.014 surviving 70 m and 0.008 surviving 90 m: give the metres of stone in the way'; },
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const R=[[Q(1,50),60],[Q(7,500),70],[Q(1,125),90]][p.i], N=qd(x,R[0]); return N.q===1&&N.p<=99999?Q(R[1]):null; },
  w:(x,p)=>{ const L=[60,70,90]; return W3_r18phys3(Q(L[p.i]),[['the next row of the table is read',L[(p.i+1)%3]],['the row before is read',L[(p.i+2)%3]],['the share is taken halfway between the first and last rows',75],['the deepest row is read as if every line went through solid stone',90]]); },
  ln:(x,p,r)=>{ const R=[[Q(1,50),'0.020'],[Q(7,500),'0.014'],[Q(1,125),'0.008']][p.i]; return 'share '+qs(x)+' ÷ '+qs(qd(x,R[0]))+' = '+R[1]+', so the table gives '+r+' m'; }});
sd('18·phys3.counts','18·phys3','count ratios, thicknesses and muon counts',()=>pick([Q(2,5),Q(7,10),Q(1),Q(13,10),Q(8,5),1,2,3,4,20,40,60,14,7]));
//@st
const B_r18phys3=BigInt, PR_r18phys3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18phys3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18phys3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18phys3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18phys3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18phys3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18phys3(Math.round(v.p)), d=B_r18phys3(v.q); if(k>=0) n*=B_r18phys3(10)**B_r18phys3(k); else d*=B_r18phys3(10)**B_r18phys3(-k); if(n%d!==B_r18phys3(0)) continue; const t=n/d; if(t>=B_r18phys3(10)&&t<B_r18phys3(10000)) return true; } return false; };
const V_r18phys3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18phys3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r18phys3=v=>v.p/v.q;
/* storage: the gap between two holding times to the half-life, when the longer hold leaves the count halved m times */
T('18·phys3.life','18·phys3','seconds','seconds','the storage technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18phys3(q.v)>5000) return null; const m=pk([2,3].filter(m=>OK_r18phys3(qd(q.v,Q(m)),'seconds'))); return m?{m}:null; },
  p=>'that is how much longer a neutron bottle filled the same way is held shut the second time than the first, and the longer hold leaves 1/'+Math.pow(2,p.m)+' as many neutrons, '+p.m+' halvings; the log of the counts’ ratio over the gap is k, and the half-life is ln 2 over k: find the half-life in seconds',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r18phys3(qd(x,Q(p.m)),[[qm(x,Q(p.m)),'the gap is multiplied by the halvings'],[qd(x,Q(Math.pow(2,p.m))),'the gap is divided by the count ratio, not its log in halvings'],[x,'the gap is taken as one half-life']],'seconds'));
/* pivot: how far the tube slides to how far a point off the sharp plane drifts on the film */
T('18·phys3.drift','18·phys3','centimetres','centimetres','the pivot technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18phys3(q.v)>200) return null; const m=pk([[60,30,20],[50,50,10],[100,20,40],[90,30,30]].filter(([a,b,h])=>{ const r=qd(qm(q.v,Q(h*(a+b))),Q(a*(a-h))); return r.q<=12&&r.p<=60000; })); return m?{a:m[0],b:m[1],h:m[2]}:null; },
  p=>'that is how far an X-ray tube slides during one exposure, '+p.a+' cm above the chosen plane, while the film '+p.b+' cm below moves the other way so the line between them turns about a point of that plane; by similar triangles a point '+p.h+' cm above the plane drifts on the film by the slide times '+p.h+' × ('+p.a+' + '+p.b+') over '+p.a+' × ('+p.a+' − '+p.h+'): find that drift in centimetres',
  (p,x)=>qd(qm(x,Q(p.h*(p.a+p.b))),Q(p.a*(p.a-p.h))),
  (p,x)=>{ const r=qd(qm(x,Q(p.h*(p.a+p.b))),Q(p.a*(p.a-p.h))), o=[]; [[qd(qm(x,Q(p.h)),Q(p.a)),'the film’s distance is left out and the point’s height not taken from the tube’s'],[qd(qm(x,Q(p.b)),Q(p.a)),'the film’s own move is given'],[qd(qm(x,Q(p.h)),Q(p.a-p.h)),'the film’s distance is left out'],[x,'the point is taken to move with the tube']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('18·phys3.s_hold','18·phys3','seconds','two holds of a neutron bottle',()=>{ const n=pk([600,800,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' holds a bottle of slow neutrons shut at '+AT()+', the second time '+n.toLocaleString('en-US')+' seconds longer than the first.'}; });
S('18·phys3.s_slide','18·phys3','centimetres','a sliding X-ray tube',()=>{ const n=pk([6,10,12,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' sets an X-ray tube to slide '+n+' cm during one exposure at '+AT()+'.'}; });
