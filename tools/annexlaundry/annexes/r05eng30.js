/* 5·eng30 How Do We Tell What a Machine Is Doing When We Cannot Watch It? (engineering, rung 5). Techniques: edge-balance, tie-part,
   difference, drawdown, closing-gap, shrinking-rounds, work-worth.
   Numbers only from the page: in = out + gain + lost (1200 = 900 + 250 + 50 litres); fresh slices 15 in 100 solids, dried 80 in 100
   (20 kg to 3.75 kg, 16.25 kg of water off); a wrap counter 000 to 999 read 870 then 125, 255 used; a column falling from 1000 to
   400 mL in 120 s, 5 mL/s, 18 L/h against a dial of 20, 0.9 of the dial, the dial divided by that share; a closing gap shared by each
   leg's length over the loop (0.04 over 200 of 400 m); a rework bench T = new ÷ (1 − fail share), 100 a day at a fifth, 125; work worth
   = heat × (T − 293) ÷ T, T in kelvins, the yard at 20 °C. Other amounts, shares and temperatures are stated cases. Every technique
   linked; the work-worth link is a number link, as a power-to-power station is shut. */
//@nl
const W_r05eng30=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* difference: a counter that wraps at 1000 is read by the later reading less the earlier, one wrap added if below zero */
nl('5·eng30.wrap',{cite:'the difference technique',mk:()=>({r:rint(0,999)}),
  say:(p,x,nm)=>'a meter counts litres on three digits, 000 to 999, then starts again; it read '+nm+' on one day and '+String(p.r).padStart(3,'0')+' on the next, less than one wrap passing between: give the litres used',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>999||a===p.r) return null; return Q(((p.r-a)%1000+1000)%1000); },
  w:(x,p)=>{ const a=wh(x), d=((p.r-a)%1000+1000)%1000; return W_r05eng30(Q(d),[['the later reading is taken as the total used',Q(p.r)],['the readings are taken off the wrong way round',Q(1000-d)],['the earlier reading is taken as the total used',Q(a)],['the plain difference is used with its sign dropped, no wrap added',Q(Math.abs(p.r-a))],['a wrap too many is taken to have passed',d+1000<=999?Q(d+1000):null]]); },
  ln:(x,p,r)=>{ const a=wh(x); return p.r<a?p.r+' − '+a+' + 1000 = '+r:p.r+' − '+a+' = '+r; }});
/* drawdown: the dial setting that delivers what is wanted, the wanted flow over the pump's share of its dial */
nl('5·eng30.redial',{cite:'the drawdown technique',mk:()=>pick([{a:9,b:10},{a:4,b:5},{a:3,b:4},{a:5,b:6},{a:6,b:5}]),
  say:(p,x,nm)=>'a timed column shows a dosing pump gives '+qs(Q(p.a,p.b))+' of the flow its dial is set at; '+nm+' litres an hour are wanted: give the dial setting, in litres an hour',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.b,p.a)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng30(qm(x,Q(p.b,p.a)),[['the wanted flow is multiplied by the share, not divided',qm(x,Q(p.a,p.b))],['the dial is set at what is wanted, the share ignored',x],['the shortfall is added once, as a share of the wanted flow',qm(x,qa(Q(2),qn(Q(p.a,p.b))))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.a,p.b))+' = '+r});
/* closing-gap: a leg's share of a loop's closing gap, the gap times its length over the loop's */
nl('5·eng30.gap',{cite:'the closing-gap technique',mk:()=>pick([{a:200,L:400,n:3},{a:100,L:400,n:3},{a:300,L:600,n:3},{a:100,L:300,n:3},{a:200,L:600,n:4},{a:150,L:600,n:4}]),
  say:(p,x,nm)=>'a levelling loop of '+p.n+' legs, '+p.L+' m in all, comes back to its start with a closing gap of '+nm+' mm; give the share of the gap taken off a leg '+p.a+' m long, in mm',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.a,p.L)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng30(qm(x,Q(p.a,p.L)),[['the whole gap is put on one leg',x],['the gap is shared equally among the legs',qd(x,Q(p.n))],['the ratio is turned over',qm(x,Q(p.L,p.a))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/'+p.L+' = '+r});
/* shrinking-rounds: a test bench whose failures are fixed and sent back handles new ÷ (1 − fail share) a day */
nl('5·eng30.rework',{cite:'the shrinking-rounds technique',mk:()=>pick([{a:1,b:5},{a:1,b:4},{a:1,b:3},{a:1,b:10},{a:1,b:2}]),
  say:(p,x,nm)=>'a workshop makes '+nm+' new units a day and tests every one; '+qs(Q(p.a,p.b))+' fail, are fixed and go back to the same test, round after round: give the tests the bench handles a day',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const r=qd(x,Q(p.b-p.a,p.b)); return r.q===1&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng30(qd(x,Q(p.b-p.a,p.b)),[['the bench is sized for new units only',x],['only the first round of repairs is added',qa(x,qm(x,Q(p.a,p.b)))],['the fail share is taken off, not divided out',qm(x,Q(p.b-p.a,p.b))]]),
  ln:(x,p,r)=>'T = '+qs(x)+' + '+qs(Q(p.a,p.b))+' T, so T = '+qs(x)+' ÷ '+qs(Q(p.b-p.a,p.b))+' = '+r});
/* work-worth: heat at c °C, the yard at 20 °C, is worth heat × (T − 293) ÷ T as work, T in kelvins */
nl('5·eng30.worth',{cite:'the work-worth technique',mk:()=>pick([{c:313,a:1,b:2},{c:606,a:2,b:3},{c:899,a:3,b:4}]),
  say:(p,x,nm)=>'hot gas leaves a chimney at '+p.c+' °C carrying '+nm+' kW of heat, the yard at 20 °C; give its work worth, the heat times the gap to the yard over its own temperature, both in kelvins, in kW',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.a,p.b)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng30(qm(x,Q(p.a,p.b)),[['the losses are ranked by heat, so the heat is taken as its worth',x],['the share left to the yard is taken',qm(x,Q(p.b-p.a,p.b))],['the share is turned upside down',qm(x,Q(p.b,p.a))],['the temperatures are counted in degrees Celsius',qm(x,Q(p.c-20,p.c))]]),
  ln:(x,p,r)=>qs(x)+' × ('+(p.c+273)+' − 293)/'+(p.c+273)+' = '+qs(x)+' × '+qs(Q(p.a,p.b))+' = '+r});
sd('5·eng30.counts','5·eng30','readings, flows and units a day',()=>pick([pick([125,870,450,980]),pick([18,20,24,36,40,60]),pick([100,120,200,300])]));
//@st
const V_r05eng30=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng30=(a,b)=>qa(a,qn(b));
/* edge-balance: litres in to litres lost, in less out less the rise in what is held */
T('5·eng30.balance','5·eng30','litres','litres','the edge-balance technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const n=q.v.p; const k=pk([[3,4,1,5],[3,5,1,4],[1,2,2,5],[2,3,1,4],[3,4,1,6]].filter(([a,b,e,f])=>{ const o=n*a/b, g=n*e/f; return Number.isInteger(o)&&Number.isInteger(g)&&n-o-g>0; })); if(!k) return null; return {o:n*k[0]/k[1],g:n*k[2]/k[3]}; },
  p=>'that is the water that came into a buried tank in a week by its meter; '+p.o.toLocaleString('en-US')+' litres went out at the tap and the water held rose by '+p.g.toLocaleString('en-US')+' litres: find the litres that left by a way no meter counts',
  (p,x)=>sub_r05eng30(sub_r05eng30(x,Q(p.o)),Q(p.g)),
  (p,x)=>{ const r=sub_r05eng30(sub_r05eng30(x,Q(p.o)),Q(p.g)); return V_r05eng30(r,[[sub_r05eng30(x,Q(p.o)),'the rise in what is held is forgotten'],[qa(sub_r05eng30(x,Q(p.o)),Q(p.g)),'the rise is added, not taken off'],[sub_r05eng30(x,Q(p.g)),'the water drawn at the tap is forgotten'],[qa(Q(p.o),Q(p.g)),'what went out and what was kept are given']]); },{par:1});
/* tie-part: kilograms of fresh slices to kilograms dried, through the solids that stay: fresh × a ÷ b */
T('5·eng30.dried','5·eng30','kilograms','kilograms','the tie-part technique',
  q=>{ const c=pk([[15,80],[10,80],[20,80],[15,90],[12,90],[10,90]].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the weight of fresh slices, '+p.a+' parts in 100 solids, dried until they are '+p.b+' parts in 100 solids; the solids pass through unchanged: find the weight of the dried slices in kilograms',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r05eng30(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.a,100)),'the solids alone are given, as if all the water left'],[qm(x,Q(p.b,p.a)),'the ratio is taken the wrong way up'],[qm(x,Q(100-(p.b-p.a),100)),'the water off is taken as the whole times the drop in the water’s share'],[sub_r05eng30(x,qm(x,Q(p.a,p.b))),'the water that left is given']]));
/* drawdown: millilitres the column falls in t seconds to the flow in litres a minute */
T('5·eng30.draw','5·eng30','millilitres','litres a minute','the drawdown technique',
  (q,c)=>{ const t=pk([30,60,90,120,150,180].filter(t=>{ const v=qm(q.v,Q(60,1000*t)); return nice(v)&&qf(v)>=0.01; })); return t?{t}:null; },
  p=>'that is how far the level falls in a marked column, the only feed of a hidden pump, timed at '+p.t+' seconds: find the flow in litres a minute',
  (p,x)=>qm(x,Q(60,1000*p.t)),
  (p,x)=>V_r05eng30(qm(x,Q(60,1000*p.t)),[[qd(x,Q(p.t)),'the millilitres a second are given, not litres a minute'],[qm(x,Q(60,p.t)),'the millilitres are not turned into litres'],[qd(x,Q(1000*p.t)),'the seconds are not turned into minutes'],[qm(x,Q(3600,1000*p.t)),'the flow is found an hour, not a minute']]));
//@src
S('5·eng30.s_tank','5·eng30','litres','water into a buried tank',()=>{ const n=pk([600,800,1200,1600,2400]), w=pk(WHO); return {v:Q(n),story:w+' reads the meter from the roof to a buried rain tank at '+AT()+': '+n.toLocaleString('en-US')+' litres came in this week.'}; });
S('5·eng30.s_apple','5·eng30','kilograms','fresh apple slices',()=>{ const n=pk([8,16,20,40,60]), w=pk(WHO); return {v:Q(n),story:w+' loads a drying cabinet at '+AT()+' with '+n+' kg of fresh apple slices.'}; });
S('5·eng30.s_col','5·eng30','millilitres','a marked column',()=>{ const n=pk([300,450,600,900]), w=pk(WHO); return {v:Q(n),story:w+' times a pump at '+AT()+' from a marked tube beside its tank: the level falls '+n+' mL.'}; });
