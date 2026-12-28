/* 17·chem11 How Much Can a Membrane Let Through? (chemistry, rung 17). Techniques: back-pressure, mixing, carrier, wash, clog, entry,
   root, air. Numbers only from the page: seawater’s push over river water about 26 bar (2,600 kPa), best back-pressure half the push;
   push times volume, 2,600 J a litre; each extra coupled ion multiplies the ratio (two sodiums square it); batch washing halves the
   sugar each tankful, log₂ 100 ≈ 6.6 tankfuls; clog score (1 − t_start/t_end) · 100/15, 30 s and 50 s over fifteen minutes;
   entry pressure 2γ/r with γ = 0.072 N per metre (a 100 nm pore, 14 bar); hydrogen flow as √p_feed − √p_out, 9 and 1 bar, twice the
   flow at 25 bar, not 18. Pore radii below are made-up cases.
   No link: the continuous wash e^(−N) and the mixing work nRT ln 2 are never exact rationals; air’s purity bound 0.21φ and the
   liquefier’s (427 − 390)/427 give hundredths and 427ths, past the denominators a link may show. */
//@nl
const W_r17chem11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* carrier: the ratio one coupled ion buys, raised to the power of the ions coupled */
nl('17·chem11.carrier',{cite:'the carrier technique',mk:()=>({}),
  say:(p,x,nm)=>'a carrier coupling one sodium ion to each sugar can pile the sugar up until it is '+nm+' times as crowded inside as out; give the ratio a carrier coupling two sodiums can reach, all else the same',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r17chem11(Q(n*n),[['two sodiums are taken to double the ratio',Q(2*n)],['the energies are taken to multiply and the ratios to add',Q(n+n+1)],['the ratio is taken to stay as it was',x],['the ratio is cubed',n*n*n<=999?Q(n*n*n):null]]); },
  ln:(x,p,r)=>'energies add, so ratios multiply: '+qs(x)+'² = '+r});
/* wash: batch washing, each tankful halving the sugar, takes log₂ of the factor it must fall by */
nl('17·chem11.wash',{cite:'the wash technique',mk:()=>({}),
  say:(p,x,nm)=>'a tank of whey is washed in batches, each doubling the tank with water and filtering it back down, so each tankful halves the sugar; give the tankfuls needed for the sugar to fall to its start divided by '+nm,
  f:x=>{ const n=wh(x); if(!n||n<2||n>4096) return null; const k=Math.log2(n); return Number.isInteger(k)?Q(k):null; },
  w:x=>{ const n=wh(x), k=Math.log2(n); return W_r17chem11(Q(k),[['the factor is halved, not its log taken',Q(n/2)],['one tankful too many is counted, the first water as well',Q(k+1)],['the factor itself is taken as the tankfuls',x]]); },
  ln:(x,p,r)=>'2^N = '+qs(x)+', N = log₂ '+qs(x)+' = '+r});
/* clog: percent of a test filter's flow lost per minute, (1 − t_start/t_end) · 100 over the minutes run */
nl('17·chem11.clog',{cite:'the clog technique',mk:()=>({t:pick([20,30,40]),m:pick([5,10,15])}),
  say:(p,x,nm)=>'a fresh test filter at a fixed pressure passes 500 mL in '+p.t+' s at the start and in '+nm+' s after '+p.m+' minutes of running; give the clog score, the percent of flow lost per minute',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.t&&n<=999?qd(qm(qsub(Q(1),qd(Q(p.t),x)),Q(100)),Q(p.m)):null; },
  w:(x,p)=>{ const r=qd(qm(qsub(Q(1),qd(Q(p.t),x)),Q(100)),Q(p.m)); return W_r17chem11(r,[['the percent lost is not divided by the minutes',qm(qsub(Q(1),qd(Q(p.t),x)),Q(100))],['the flow left is used, not the flow lost',qd(qm(qd(Q(p.t),x),Q(100)),Q(p.m))],['the times are set the other way up',qd(qm(qsub(qd(x,Q(p.t)),Q(1)),Q(100)),Q(p.m))]]); },
  ln:(x,p,r)=>'(1 − '+p.t+'/'+qs(x)+') · 100 ÷ '+p.m+' = '+r});
/* root: hydrogen through palladium goes as √p_feed − √p_out; the feed for k times the flow, outlet kept at 1 bar */
nl('17·chem11.root',{cite:'the root technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'hydrogen crosses a hot palladium foil from a feed at '+nm+' bar to an outlet kept at 1 bar; give the feed pressure, in bar, for '+(p.k===2?'twice':p.k===3?'three times':'four times')+' the flow',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); if(s*s!==n) return null; const v=p.k*(s-1)+1; return v*v<=999?Q(v*v):null; },
  w:(x,p)=>{ const n=wh(x), s=Math.round(Math.sqrt(n)), v=p.k*(s-1)+1; return W_r17chem11(Q(v*v),[['the pressures, not their roots, are taken to differ',Q(p.k*(n-1)+1)],['the feed pressure is multiplied by the flow’s factor',Q(p.k*n)],['the root of the feed is multiplied and the outlet forgotten',Q(p.k*p.k*n)]]); },
  ln:(x,p,r)=>{ const s=Math.round(Math.sqrt(wh(x))); return '√p = '+p.k+' · ('+s+' − 1) + 1 = '+(p.k*(s-1)+1)+', p = '+r; }});
sd('17·chem11.counts','17·chem11','ratios, factors, times and pressures',()=>pick([pick([2,3,4,5,10,12,20]),pick([8,16,32,64,128,1024]),pick([40,50,60,80]),pick([4,9,16,25])]));
//@st
const V_r17chem11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!D4_r17chem11(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17chem11=a=>a.p/a.q;
const D4_r17chem11=v=>{ if(!v||!(v.p>0)) return false; let q=v.q; while(q%2===0) q/=2; while(q%5===0) q/=5; if(q!==1) return false; const x=v.p/v.q; return Math.abs(Number(x.toPrecision(4))-x)<=1e-9*x; };
const N4_r17chem11=v=>nice(v)&&D4_r17chem11(v);
/* back-pressure: the osmotic push to the back-pressure that draws the most power, half the push */
T('17·chem11.best','17·chem11','kilopascals','kilopascals','the back-pressure technique',
  (q,c)=>{ const v=qd(q.v,Q(2)); return N4_r17chem11(v)&&D4_r17chem11(v)&&F_r17chem11(q.v)>=100?{}:null; },
  ()=>'that is the osmotic push of a salt stream over a fresh one across a membrane; water crosses in proportion to the push less the back-pressure, and the power is that flow times the back-pressure: find the back-pressure that draws the most power, in kilopascals',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r17chem11(qd(x,Q(2)),[[x,'the whole push is held back, though then no water crosses'],[qd(x,Q(4)),'the four of the most power is taken for the back-pressure'],[qd(qm(x,Q(2)),Q(3)),'the back-pressure is taken at two thirds of the push']]));
/* mixing: a steady push and the litres of fresh water pushed into the sea against it give the most work, push times volume */
T('17·chem11.box','17·chem11','kilopascals','joules','the mixing technique',
  q=>{ const V=pk([1,2,5,10].filter(V=>{ const v=qm(q.v,Q(V)); return N4_r17chem11(v)&&D4_r17chem11(v)&&F_r17chem11(q.v)>=100; })); return V?{V}:null; },
  p=>'that is the osmotic push of the sea over river water, which hardly changes as fresh water joins so large a sea; the most work '+(p.V===1?'a litre':p.V+' litres')+' of river water can give is the push times the volume, and a kilopascal times a litre is a joule: find that work in joules',
  (p,x)=>qm(x,Q(p.V)),
  (p,x)=>V_r17chem11(qm(x,Q(p.V)),[[qd(qm(x,Q(p.V)),Q(2)),'a single stage’s best, half the box, is taken for the most there is'],[qd(x,Q(p.V)),'the push is divided by the volume'],[qm(x,Q(p.V*1000)),'the litres are taken as cubic metres'],[qd(qm(x,Q(p.V)),Q(1000)),'the kilopascals are taken as pascals']]));
/* entry: a pore's radius to the pressure at which water breaks into a water-shy pore, 2γ/r with γ = 0.072 N a metre */
T('17·chem11.entry','17·chem11','nanometres','kilopascals','the entry technique',
  (q,c)=>{ const v=qd(Q(144000),q.v); return N4_r17chem11(v)&&D4_r17chem11(v)&&F_r17chem11(q.v)>=50&&F_r17chem11(q.v)<=2000?{}:null; },
  ()=>'that is the radius of a round pore in a fully water-shy membrane wall, and water’s surface pulls with about 0.072 newtons a metre; liquid breaks in once the pressure passes twice the pull over the radius: find that pressure in kilopascals',
  (p,x)=>qd(Q(144000),x),
  (p,x)=>V_r17chem11(qd(Q(144000),x),[[qd(Q(72000),x),'the 2 is left out, the pull taken once'],[qd(Q(144),x),'the nanometres are taken as micrometres'],[qd(Q(144000000),x),'the answer is left in pascals'],[qd(Q(288000),x),'the radius is taken as the diameter, so halved']]));
//@src
S('17·chem11.s_push','17·chem11','kilopascals','salt water meeting fresh',()=>{ const n=pk([2600,2400,2000,1200,800]), w=pk(WHO); return {v:Q(n),story:w+' measures at '+AT()+' the osmotic push of a salt stream over a fresh one across a membrane: '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('17·chem11.s_pore','17·chem11','nanometres','a membrane’s pores',()=>{ const n=pk([100,120,150,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' tests a water-shy membrane for a still at '+AT()+': its widest pores are '+n+' nanometres in radius.'}; });
