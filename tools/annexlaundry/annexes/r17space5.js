/* 17·space5 How Does a Spacecraft Keep Its Temperature? (spacecraft, rung 17). Techniques: mirror-tile, two-case, blanket, heat-pipe,
   wick-limit. Numbers only from the page: a radiator face glows 367 W a square metre at 300 K; aged mirror tiles soak up 82 W of sunlight
   a square metre at the solstice, new ones about 44 (367 − 323); the radiator is the heat over the net glow a square metre; in shadow the
   boxes make 1800 W of the hot case's 3000 W; heaters make up the glow beyond the boxes' heat; a blanket of N shiny sheets ideally passes
   1/((N + 1)(2/ε − 1)) of a black gap's glow; ammonia takes about 1.2 million joules a kilogram to boil (so 3 g an hour carries a watt);
   the wick lifts at most about 35 mm with no flow, and a climb takes its share of the pull. Other glows, soaks and loads are cases; the
   blanket's glow shares are made-up cases that give a whole gap factor (the page's 0.03 gives 65.7).
   All techniques linked. No new units. */
//@nl
const W3_r17space5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its value is positive and showable and three distinct slips survive */
const NL_r17space5=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* mirror-tile: the net glow a square metre, planned with the aged soak share */
NL_r17space5('17·space5.net',{cite:'the mirror-tile technique',mk:()=>pick([{a:82,n:44},{a:60,n:30},{a:90,n:48},{a:70,n:36}]),
  say:(p,x,nm)=>'a radiator face tiled with mirror tiles glows '+nm+' W a square metre; at the solstice the aged tiles soak up '+p.a+' W a square metre of sunlight, new ones '+p.n+': give the net glow to plan with, in W a square metre',
  f:(x,p)=>qlt(Q(p.a+20),x)?qsub(x,Q(p.a)):null,
  w:(x,p)=>W3_r17space5(qsub(x,Q(p.a)),[['the new tiles’ soak is used, not the aged',qsub(x,Q(p.n))],['the sunlight is left out',x],['the sunlight is added to the glow',qa(x,Q(p.a))],['the aged and new soaks are both taken off',qsub(x,Q(p.a+p.n))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.a+' = '+r});
/* two-case: heaters make up what the radiator sheds in shadow beyond the boxes' own heat */
NL_r17space5('17·space5.heat',{cite:'the two-case technique',mk:()=>pick([{b:Q(9,5),bs:'1.8',h:3},{b:Q(3,2),bs:'1.5',h:3},{b:Q(1),bs:'1',h:2},{b:Q(2),bs:'2',h:4}]),
  say:(p,x,nm)=>'at its least safe temperature in shadow a radiator sheds '+nm+' kW; the boxes make '+p.bs+' kW there, against '+p.h+' kW in the hot case: give the heater power to make up the gap, in kW',
  f:(x,p)=>qlt(qa(p.b,Q(1,4)),x)?qsub(x,p.b):null,
  w:(x,p)=>W3_r17space5(qsub(x,p.b),[['the hot case’s load is taken off, not the shadow’s',qsub(x,Q(p.h))],['the boxes’ heat is added, not taken off',qa(x,p.b)],['the heaters are taken to supply the whole glow',x],['the gap is taken as the drop in the boxes’ load',qsub(Q(p.h),p.b)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.bs+' = '+r});
/* blanket: N shiny sheets ideally pass one part in (N + 1)(2/ε − 1) of a black gap's glow */
NL_r17space5('17·space5.mli',{cite:'the blanket technique',mk:()=>pick([{e:20,g:39},{e:25,g:49},{e:10,g:19},{e:50,g:99}]),
  say:(p,x,nm)=>'a blanket of '+nm+' shiny sheets is made of a film whose glow share is 1/'+p.e+'; each gap passes 1/(2/ε − 1) of a black gap’s glow and the sheets make one more gap than there are sheets: give the ideal leak as one part in how many',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=30?Q((n+1)*p.g):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17space5(Q((n+1)*p.g),[['the sheets are counted, not the gaps',n*p.g],['the gap factor is taken as 1/ε',(n+1)*p.e],['the sheets are taken as black, dividing by one more than their number',n+1],['the gap factor is taken as 2/ε',(n+1)*2*p.e]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) × (2 × '+p.e+' − 1) = '+(wh(x)+1)+' × '+p.g+' = '+r});
/* wick-limit: the share of the wick pull left for flow after a climb */
NL_r17space5('17·space5.tilt',{cite:'the wick-limit technique',mk:()=>({d:pick([5,7,10,14,15,20])}),
  say:(p,x,nm)=>'a heat pipe’s wick can lift its liquid at most '+nm+' mm with no flow; tested with its hot end raised '+p.d+' mm, the climb takes its share of the pull: give the share left for flow',
  f:(x,p)=>qlt(Q(p.d),x)?qsub(Q(1),qd(Q(p.d),x)):null,
  w:(x,p)=>W3_r17space5(qsub(Q(1),qd(Q(p.d),x)),[['the climb’s share is given, not what is left',qd(Q(p.d),x)],['the whole pull is taken to be left, as in orbit',Q(1)],['the climb is counted twice, once each way',qsub(Q(1),qd(Q(2*p.d),x))],['the most lift is divided by the climb',qd(x,Q(p.d))]]),
  ln:(x,p,r)=>'1 − '+p.d+'/'+qs(x)+' = '+r});
sd('17·space5.counts','17·space5','glows, loads, sheets and lifts',()=>pick([pick([300,320,350,367,400]),pick([2,3,4,5,6]),pick([5,8,10,12,15,20]),pick([21,28,30,35,40])]));
//@st
const B_r17space5=BigInt, PR_r17space5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17space5={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17space5=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17space5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17space5(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17space5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17space5[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17space5(v.p)); const [lo,hi]=BS_r17space5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17space5(Math.round(v.p)), d=B_r17space5(v.q); if(k>=0) n*=B_r17space5(10)**B_r17space5(k); else d*=B_r17space5(10)**B_r17space5(-k); if(n%d!==B_r17space5(0)) continue; const t=n/d; if(t>=B_r17space5(10)&&t<B_r17space5(10000)) return true; } return false; };
const V_r17space5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17space5=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17space5(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17space5=(a,b)=>qa(a,qn(b));
/* two-case: the heat to shed in the hot case to the radiator's area, heat over net glow a square metre */
const F_r17space5_area=(p,x)=>qd(x,Q(p.g-p.s)),
  W_r17space5_area=(p,x)=>V_r17space5(F_r17space5_area(p,x),[[qd(x,Q(p.g)),'the sunlight soaked up is left out'],[qd(x,Q(p.g+p.s)),'the sunlight is added to the glow'],[qd(x,Q(p.g-p.s/2)),'the new tiles’ soak, about half the aged, is used'],[qm(x,Q(p.g-p.s,1000)),'the heat is multiplied by the net glow']],'square metres');
T('17·space5.area','17·space5','watts','square metres','the two-case technique',
  (q,c)=>PK_r17space5([[367,82],[400,100],[350,50],[300,60],[320,80],[380,80],[360,60],[300,100],[250,50],[450,50]].map(([g,s])=>({g,s})),F_r17space5_area,W_r17space5_area,'square metres',q),
  p=>'that is the heat a craft’s boxes make in the hot case; each square metre of radiator glows '+p.g+' W and its aged mirror tiles soak up '+p.s+' W of sunlight: find the radiator area in square metres',
  F_r17space5_area,W_r17space5_area);
/* heat-pipe: watts carried for some hours to the grams of ammonia boiled, at 1.2 million joules a kilogram */
const F_r17space5_boil=(p,x)=>qm(x,qm(Q(3),p.t)),
  W_r17space5_boil=(p,x)=>V_r17space5(F_r17space5_boil(p,x),[[qm(x,qd(p.t,Q(1200))),'the hours are not turned into seconds'],[qm(x,qm(Q(3,1000),p.t)),'the answer is left in kilograms'],[qm(x,qm(Q(6),p.t)),'the vapour is counted going and the liquid coming back'],[qd(qm(x,Q(3)),p.t),'the hours are divided, not multiplied']],'grams');
T('17·space5.boil','17·space5','watts','grams','the heat-pipe technique',
  (q,c)=>qf(q.v)<=5000?PK_r17space5([[Q(1),'one hour'],[Q(2),'two hours'],[Q(1,2),'half an hour'],[Q(4),'four hours']].map(([t,h])=>({t,h})),F_r17space5_boil,W_r17space5_boil,'grams',q):null,
  p=>'that is the heat a heat pipe carries; its ammonia takes 1.2 million joules a kilogram to boil, so the flow is the heat over the heat to boil; find the ammonia that boils and condenses in '+p.h+', in grams',
  F_r17space5_boil,W_r17space5_boil);
//@src
S('17·space5.s_load','17·space5','watts','electronics heat',()=>{ const n=pk([1500,2000,2400,3000,3600,4500,6000]), w=pk(WHO); return {v:Q(n),story:w+' adds up the heat a satellite’s electronics make in its hot case at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
S('17·space5.s_pipe','17·space5','watts','a heat pipe on test',()=>{ const n=pk([50,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' runs a heat pipe on a level test bench at '+AT()+': it carries '+n+' watts.'}; });
