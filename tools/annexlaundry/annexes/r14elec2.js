/* 14·elec2 Which Power Station Should Run Next? (electrical engineering, rung 14). Techniques: cost-stair, equal-extra-cost, fuel-margin,
   cut-price, loss. Numbers only from the page: A 200 MW at $20, B 150 at $35, C 100 at $70 a megawatt-hour; D 20P + 0.05P² and
   E 26P + 0.05P² sharing 300, 180 and 120 at $38; gas $4 a gigajoule, 7.5 gigajoules a megawatt-hour, other costs $3, power at $45;
   a cut of 2 MW worth $60 a megawatt-hour, paid $150; a wire loss of 40 kW at peak, fill one half, loss fill 0.3f + 0.7f².
   Other demands, prices, burn rates, fills and days are cases. */
//@nl
const W3_r14elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cost-stair: the demand's megawatts to the edge station's running cost on the stair A 200 at 20, B 150 at 35, C 100 at 70 */
nl('14·elec2.edge',{cite:'the cost-stair technique',mk:()=>({}),
  say:(p,x,nm)=>'an island’s stations, cheapest first, are A, 200 megawatts at $20 a megawatt-hour, B, 150 at $35, and C, 100 at $70; the demand is '+nm+' megawatts: give the running cost of the edge station, in dollars a megawatt-hour',
  f:x=>{ const D=wh(x); return D&&D>=1&&D<=450?Q(D<=200?20:D<=350?35:70):null; },
  w:x=>{ const D=wh(x), e=D<=200?20:D<=350?35:70; return W3_r14elec2(Q(e),[['the cheapest station is taken to set the cost',20],['the next station up is taken',e===20?35:e===35?70:null],['the dearest station is taken to set the cost',70],['the running costs of the stations running are added',e===20?20:e===35?55:125],['the step below is taken',e===70?35:null]]); },
  ln:(x,p,r)=>qs(x)+' MW '+(wh(x)<=200?'is within A’s 200':wh(x)<=350?'is past A’s 200 and within A and B’s 350':'is past A and B’s 350')+', so the edge cost is '+r});
/* equal-extra-cost: D at aP + bP² and E at cP + bP² share a demand where a + 2bP = c + 2b(demand − P) */
nl('14·elec2.share',{cite:'the equal-extra-cost technique',mk:()=>pick([{a:20,c:26,b:'0.05',B:Q(1,20)},{a:20,c:30,b:'0.05',B:Q(1,20)},{a:15,c:21,b:'0.1',B:Q(1,10)},{a:10,c:18,b:'0.05',B:Q(1,20)},{a:24,c:30,b:'0.1',B:Q(1,10)}]),
  say:(p,x,nm)=>'two stations share '+nm+' megawatts; for P megawatts one costs '+p.a+'P + '+p.b+'P² dollars an hour and the other '+p.c+'P + '+p.b+'P²; give the first station’s share at least total cost, where their extra costs are equal, in megawatts',
  f:(x,p)=>{ const D=wh(x); if(!D) return null; const P=qa(Q(D,2),qd(Q(p.c-p.a),qm(Q(4),p.B))); return qpos(P)&&qlt(P,x)?P:null; },
  w:(x,p)=>{ const d=qd(Q(p.c-p.a),qm(Q(4),p.B)); return W3_r14elec2(qa(qm(x,Q(1,2)),d),[['the demand is split evenly',qm(x,Q(1,2))],['the dearer station’s share is given',qsub(qm(x,Q(1,2)),d)],['the extra cost of P² is taken as bP, not 2bP',qa(qm(x,Q(1,2)),qm(d,Q(2)))],['the whole demand is put on the cheaper station',x]]); },
  ln:(x,p,r)=>p.a+' + 2·'+p.b+'P = '+p.c+' + 2·'+p.b+'('+qs(x)+' − P), P = '+r});
/* fuel-margin: the hour's power price to what is left a megawatt-hour, price − gas × burn rate − other costs */
nl('14·elec2.margin',{cite:'the fuel-margin technique',mk:()=>pick([{g:4,b:Q(15,2),o:3},{g:5,b:Q(8),o:2},{g:3,b:Q(10),o:4},{g:6,b:Q(7),o:5},{g:2,b:Q(9),o:3}]),
  say:(p,x,nm)=>'power sells for '+nm+' dollars a megawatt-hour this hour; a gas station burns '+qs(p.b)+' gigajoules a megawatt-hour, gas costs $'+p.g+' a gigajoule and other running costs add $'+p.o+': give what is left a megawatt-hour if it runs, in dollars',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(qsub(x,qm(Q(p.g),p.b)),Q(p.o)); return qpos(r)?r:null; },
  w:(x,p)=>W3_r14elec2(qsub(qsub(x,qm(Q(p.g),p.b)),Q(p.o)),[['the gas price is taken off before it is multiplied by the burn rate',qsub(qsub(x,Q(p.g)),Q(p.o))],['the other running costs are forgotten',qsub(x,qm(Q(p.g),p.b))],['the other running costs are added',qa(qsub(x,qm(Q(p.g),p.b)),Q(p.o))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.g+' × '+qs(p.b)+' − '+p.o+' = '+r});
sd('14·elec2.counts','14·elec2','demands in megawatts and power prices',()=>pick([pick([120,180,250,300,380,450]),pick([45,50,60,80,100]),pick([200,240,300,400])]));
//@st
const SI_r14elec2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14elec2=(v,u)=>u?SI_r14elec2(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14elec2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14elec2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14elec2=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14elec2=(a,b)=>qa(a,qn(b)), lt_r14elec2=(a,b)=>a.p*b.q<b.p*a.q;
const KWH_r14elec2=[3,0,9];
/* fuel-margin: the price of a gigajoule of gas to the gas cost of a megawatt-hour, × the burn rate */
T('14·elec2.gas','14·elec2','dollars','dollars','the fuel-margin technique',
  (q,c)=>{ const b=pk([Q(15,2),Q(8),Q(10),Q(7),Q(9),Q(12)].filter(b=>qf(q.v)<=40&&OK_r14elec2(qm(q.v,b)))); return b?{b}:null; },
  p=>'that is the price of a gigajoule of gas, and a station burns '+DZ_r14elec2(p.b)+' gigajoules of heat for each megawatt-hour it sends out: find the gas cost of a megawatt-hour, in dollars',
  (p,x)=>qm(x,p.b),
  (p,x)=>V3_r14elec2(qm(x,p.b),[[qd(x,p.b),'the gas price is divided by the burn rate'],[qa(x,p.b),'the burn rate is added'],[qd(p.b,x),'the burn rate is divided by the gas price']]));
/* cut-price: the payment for each megawatt-hour cut to the hour's gain, (payment − worth) × megawatts */
T('14·elec2.cut','14·elec2','dollars','dollars','the cut-price technique',
  (q,c)=>{ const cs=[]; [60,40,80,50,30].forEach(w=>[2,3,5,4,Q(1,2)].forEach(m=>{ const M=typeof m==='number'?Q(m):m; if(lt_r14elec2(Q(w),q.v)&&qf(q.v)<=600&&OK_r14elec2(qm(sub_r14elec2(q.v,Q(w)),M))) cs.push({w,M}); })); return cs.length?pk(cs):null; },
  p=>'that is what a grid pays for each megawatt-hour of demand cut in a tight hour; a cold store can switch off '+DZ_r14elec2(p.M)+' megawatt'+(qe(p.M,Q(1))?'':'s')+' for the hour, and that hour of cooling is worth $'+p.w+' a megawatt-hour to it: find the hour’s gain from cutting, in dollars',
  (p,x)=>qm(sub_r14elec2(x,Q(p.w)),p.M),
  (p,x)=>V3_r14elec2(qm(sub_r14elec2(x,Q(p.w)),p.M),[[qm(x,p.M),'the worth of the cooling is forgotten'],[sub_r14elec2(x,Q(p.w)),'the gain on one megawatt-hour is given, not the whole cut'],[qm(qa(x,Q(p.w)),p.M),'the worth is added to the payment']]));
/* loss: the wire loss at the busiest hour to a day's wire loss, peak × (0.3f + 0.7f²) × 24 */
const LF_r14elec2=f=>qa(qm(Q(3,10),f),qm(Q(7,10),qm(f,f)));
T('14·elec2.loss','14·elec2','kilowatts','kilowatt-hours','the loss technique',
  (q,c)=>{ const f=pk([Q(1,2),Q(1,4),Q(3,4),Q(2,5),Q(1,5),Q(3,5)].filter(f=>qf(q.v)>=5&&qf(q.v)<=2000&&OK_r14elec2(qm(qm(q.v,LF_r14elec2(f)),Q(24)),KWH_r14elec2))); return f?{f}:null; },
  p=>'that is the heat a feeder’s wires lose in the busiest hour; over a day its load averages '+qs(p.f)+' of its peak, and the loss fill is 0.3 times that fill plus 0.7 times its square: find the day’s wire loss, in kilowatt-hours',
  (p,x)=>qm(qm(x,LF_r14elec2(p.f)),Q(24)),
  (p,x)=>V3_r14elec2(qm(qm(x,LF_r14elec2(p.f)),Q(24)),[[qm(qm(x,p.f),Q(24)),'the loss fill is taken as the fill'],[qm(qm(x,qm(p.f,p.f)),Q(24)),'the loss fill is taken as the fill squared'],[qm(x,Q(24)),'the peak loss is taken to run all day'],[qm(x,LF_r14elec2(p.f)),'the hours of the day are left out']],KWH_r14elec2));
//@src
S('14·elec2.s_gas','14·elec2','dollars','the price of gas',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' reads the gas price at '+AT()+': '+n+' dollars a gigajoule.'}; });
S('14·elec2.s_pay','14·elec2','dollars','a payment for a cut',()=>{ const n=pk([90,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' is offered by the grid at '+AT()+' '+n+' dollars for each megawatt-hour of demand cut in a tight hour.'}; });
S('14·elec2.s_peak','14·elec2','kilowatts','a feeder’s peak loss',()=>{ const n=pk([20,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' measures a feeder at '+AT()+': in the busiest hour its wires lose '+n+' kilowatts as heat.'}; });
