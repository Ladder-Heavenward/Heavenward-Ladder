/* 5·eng16 Why Drop Pressure in Many Small Steps? (engineering, rung 5). Techniques: many-drops, chamber, winding-path, electrical.
   Numbers only from the page: a tap's 4 bar over 8 slots, 1/2 bar each; 2 bar over 5 teeth, 2/5 each, over 10 teeth 1/5; 1 bar over
   20 turns, 1/20 each; 100 V over 5 pieces, 20 V each; four folds of 3 mm, 12 mm of path. Pressures in kilopascals (1 bar = 100 kPa)
   for the web; other drops, counts and depths are stated cases. Every technique linked. */
//@nl
const ok_r05eng16=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
const W_r05eng16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!ok_r05eng16(q)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* chamber: a whole drop shared by the gaps of a chamber seal, one gap a tooth */
nl('5·eng16.teeth',{cite:'the chamber technique',mk:()=>({D:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a chamber seal has '+nm+' teeth round a shaft, each gap followed by a chamber long enough to calm the jet, across a whole drop of '+p.D+' bar; give each gap’s share of the drop, in bar',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?ok_r05eng16(Q(p.D,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng16(Q(p.D,n),[['each gap is taken to bear the whole drop',p.D],['the drop is multiplied by the teeth, not shared among them',p.D*n],['the chambers between the teeth are counted, one fewer than the gaps',Q(p.D,n-1)],['the count of teeth is put over the drop',Q(n,p.D)]]); },
  ln:(x,p,r)=>p.D+' ÷ '+qs(x)+' = '+r});
/* winding-path: the turns a channel needs when each turn takes 1/k bar of the drop */
nl('5·eng16.turns',{cite:'the winding-path technique',mk:()=>({k:pick([10,20,40])}),
  say:(p,x,nm)=>'a drip outlet must take a drop of '+nm+' bar through a channel wide enough for grit, and each turn of the channel takes 1/'+p.k+' bar of it; give how many turns the channel needs',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.k)); return wh(r)&&r.p>=2?ok_r05eng16(r):null; },
  w:(x,p)=>{ const r=qm(x,Q(p.k)); return W_r05eng16(r,[['the drop is divided by '+p.k+', not by 1/'+p.k,qd(x,Q(p.k))],['the drop is taken as one bar whatever it is',p.k],['the turns are counted as the straight runs between them, one fewer',qsub(r,Q(1))],['a turn is added at each end',qa(r,Q(2))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 1/'+p.k+' = '+r});
sd('5·eng16.counts','5·eng16','teeth, drops in bar and turns',()=>pick([Q(1,2),1,2,3,4,5,8,10]));
//@st
const V_r05eng16=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* many-drops: kilopascals of whole drop to kilopascals across each of n equal steps in series */
T('5·eng16.steps','5·eng16','kilopascals','kilopascals','the many-drops technique',
  q=>{ if(qf(q.v)>5000) return null; const n=pk([2,4,5,8,10].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the whole drop of pressure a flow must lose, passed through '+p.n+' equal steps in series instead of one tiny hole; drops in series add, so the steps share it: find each step’s drop, in kilopascals',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r05eng16(qd(x,Q(p.n)),[[x,'each step is taken to bear the whole drop'],[qm(x,Q(p.n)),'the drop is multiplied by the steps'],[qd(x,Q(p.n-1)),'the gaps between the steps are counted, one fewer than the steps']]));
/* electrical: volts across a resistor cut into n equal pieces in series to volts across each */
T('5·eng16.pieces','5·eng16','volts','volts','the electrical technique',
  q=>{ if(qf(q.v)>10000) return null; const n=pk([2,4,5,10].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the push of voltage across a resistor cut into '+p.n+' equal pieces in series, each sharing the push as steps share a pressure: find the voltage across each piece, in volts',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r05eng16(qd(x,Q(p.n)),[[x,'each piece is taken to carry the whole push'],[qm(x,Q(p.n)),'the voltage is multiplied by the pieces'],[qd(x,Q(p.n+1)),'one piece too many is counted']]));
/* electrical: the depth of a slot to the path a spark must cross once the gap is folded into k legs */
T('5·eng16.fold','5·eng16','millimetres','millimetres','the electrical technique',
  q=>{ if(qf(q.v)>50) return null; const k=pk([2,3,4,5,6].filter(k=>nice(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the depth of a slot between two parts of a housing, and the gap in it is folded into '+p.k+' legs each as deep, so a spark of static must cross the whole folded path at one leap: find that path, in millimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05eng16(qm(x,Q(p.k)),[[x,'the folds are taken to add nothing to the path'],[qd(x,Q(p.k)),'the depth is shared among the legs'],[qm(x,Q(p.k-1)),'the turns are counted, not the legs']]));
//@src
S('5·eng16.s_tap','5·eng16','kilopascals','a tap’s push',()=>{ const n=pk([200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a garden tap at '+AT()+': the water pushes '+n+' kilopascals above the air.'}; });
S('5·eng16.s_res','5·eng16','volts','a resistor on a chip',()=>{ const n=pk([20,50,100,200,300]), w=pk(WHO); return {v:Q(n),story:w+' measures the push across one long resistor on a chip at '+AT()+': '+n+' volts.'}; });
