/* 17·mech8 How Do Gases Store and Lose Pressure? (mechanical engineering, rung 17). Techniques: pump-down, pipe, floor, squeezed-air,
   gas-bottle. Numbers only from the page: a 100 litre chamber, pumps of 5, 10 and 300 litres a second, pipes of ease 5 and 20 litres a
   second; the time scale V/S, each tenfold fall taking the same time; 1/S_eff = 1/S + 1/C; the floor Q/S (0.001 over 300); a tank of
   300 litres at 30 MPa, 9 MJ; a bottle of 50 litres at 10 MPa squeezed to 25 litres, so 0.5 MJ times ln 2; MPa times litres is
   kilojoules. Other volumes, speeds, eases and leaks are made-up cases.
   Logs come out exact only as counts of equal falls: a fall by 2ᵏ or 10ᵏ is k halvings or k tenfold falls, and the work for a squeeze of
   2ᵏ is k times the work for a squeeze of 2. No link: the time for a fall in plain seconds, V/S × ln(p₀/p), and the work held,
   pV ln(p₁/p₀), are not exact for the page's ratios (ln 10⁴, ln 300); the fine pump's handover is a choice, not a sum. */
//@nl
const W_r17mech8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pump-down: a fall by a factor 2ᵏ takes k equal halving times */
nl('17·mech8.halve',{cite:'the pump-down technique',mk:()=>({}),
  say:(p,x,nm)=>'a pump of steady speed must bring a chamber’s pressure down by a factor of '+nm+', and each equal stretch of time halves it; give how many halving times that takes',
  f:x=>{ const n=wh(x); if(!n||n<4||n>1024) return null; const k=Math.round(Math.log2(n)); return Math.pow(2,k)===n?Q(k):null; },
  w:x=>{ const k=Math.round(Math.log2(x.p)); return W_r17mech8(Q(k),[['the fall is halved once, as if the pressure fell the same amount each time',Q(x.p/2)],['the halvings are counted as the factor less one',Q(x.p-1)],['the starting pressure is counted as a halving too',Q(k+1)],['the factor is shared out by two each time and the last halving is missed',Q(k-1)],['the factor itself is taken as the count of halvings',x]]); },
  ln:(x,p,r)=>'2ʳ = '+qs(x)+', so r = '+r});
/* floor: gas leaking in at a steady flow Q, in pascal litres a second, sets a floor Q ÷ S */
const FL_r17mech8=(x,p)=>[['the flow is multiplied by the speed',qm(x,Q(p.S))],['the speed is divided by the flow',qd(Q(p.S),x)],['the leak is taken as the floor itself',x],['the speed is turned to cubic metres a second but the leak is not',qd(qm(x,Q(1000)),Q(p.S))]];
nl('17·mech8.floor',{cite:'the floor technique',mk:()=>({S:pick([2,4,5,10,20,50])}),
  say:(p,x,nm)=>'the walls of a chamber give off gas at a steady '+nm+' pascal litres a second and its pump takes '+p.S+' litres a second; give the lowest pressure it can reach, in pascals',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.S)); return sm(r)&&W_r17mech8(r,FL_r17mech8(x,p)).length>=3?r:null; },
  w:(x,p)=>W_r17mech8(qd(x,Q(p.S)),FL_r17mech8(x,p)),
  ln:(x,p,r)=>'p_floor = Q ÷ S = '+qs(x)+' ÷ '+p.S+' = '+r});
/* pipe: two pipes in a row add their slownesses, 1/C = 1/C₁ + 1/C₂ */
nl('17·mech8.row',{cite:'the pipe technique',mk:()=>({C:pick([2,3,4,5,6,10,12,20])}),
  say:(p,x,nm)=>'a pipe of ease '+nm+' litres a second is joined in a row to one of ease '+p.C+' litres a second; their slownesses, one over each ease, add: give the ease of the two together, in litres a second',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(x,Q(p.C)),qa(x,Q(p.C))); return sm(r)?r:null; },
  w:(x,p)=>W_r17mech8(qd(qm(x,Q(p.C)),qa(x,Q(p.C))),[['the eases are added, as for pipes side by side',qa(x,Q(p.C))],['the eases are averaged',qd(qa(x,Q(p.C)),Q(2))],['the slownesses are added but not turned back into an ease',qd(qa(x,Q(p.C)),qm(x,Q(p.C)))],['the narrower pipe alone is taken',qlt(x,Q(p.C))?x:Q(p.C)]]),
  ln:(x,p,r)=>'1 ÷ (1/'+qs(x)+' + 1/'+p.C+') = '+qs(x)+' × '+p.C+' ÷ ('+qs(x)+' + '+p.C+') = '+r});
sd('17·mech8.counts','17·mech8','pressure factors, leaks and eases',()=>pick([pick([4,8,16,32,64,128,256,1024]),pick([1,2,3,5,10,20]),pick([2,4,5,10,20])]));
//@st
const SI_r17mech8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17mech8=v=>!!v&&v.p>0&&v.q>=1&&v.p/v.q<=99999&&nice(v)&&SI_r17mech8(v);
const V_r17mech8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech8=a=>a.p/a.q;
const T0_r17mech8=T;
{ /* stations dealt only when the input is positive, the answer shows in four figures and three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17mech8(id,step,i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r17mech8(f(p,q.v))&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r17mech8(f(p,q.v))&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
SING['litres a second']='litre a second';
/* pump-down: a pump's speed to the chamber's time scale V ÷ S, the time for each fall by the factor e */
T('17·mech8.scale','17·mech8','litres a second','seconds','the pump-down technique',
  (q,c)=>{ const S=F_r17mech8(q.v); if(S<0.5||S>500) return null; const V=pk([50,100,200,300,500,1000].filter(V=>OK_r17mech8(qd(Q(V),q.v)))); return V?{V}:null; },
  p=>'that is the speed of a pump, the volume it takes in each second at its inlet, on a chamber of '+p.V+' litres; the pressure falls by the factor e each time the pump takes the chamber’s volume over its speed: find that time in seconds',
  (p,x)=>qd(Q(p.V),x),
  (p,x)=>V_r17mech8(qd(Q(p.V),x),[[qm(Q(p.V),x),'the volume is multiplied by the speed'],[qd(x,Q(p.V)),'the speed is put over the volume'],[qd(Q(p.V),qm(x,Q(60))),'the speed is taken as litres a minute and turned again'],[qd(Q(p.V),qm(x,Q(2))),'the time for a halving is taken as the volume over twice the speed']]));
/* pump-down: the time for one tenfold fall to the time for a fall of k tenfolds, k times as long */
T('17·mech8.tenfold','17·mech8','seconds','seconds','the pump-down technique',
  (q,c)=>{ const t=F_r17mech8(q.v); if(t<1||t>3000) return null; const m=pk([[4,'air pressure, a hundred thousand pascals,','10 pascals'],[3,'air pressure, a hundred thousand pascals,','100 pascals'],[5,'air pressure, a hundred thousand pascals,','1 pascal'],[2,'10 pascals','a tenth of a pascal'],[3,'1,000 pascals','1 pascal']].filter(m=>OK_r17mech8(qm(q.v,Q(m[0]))))); return m?{k:m[0],a:m[1],b:m[2]}:null; },
  p=>'that is the time a pump of steady speed takes to bring a chamber’s pressure down tenfold; each tenfold fall takes the same time, and the chamber must go from '+p.a+' down to '+p.b+': find the time in seconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17mech8(qm(x,Q(p.k)),[[qm(x,Q(p.k+1)),'the starting pressure is counted as a tenfold step too'],[qm(x,Q(p.k*p.k)),'the time is taken to grow as the square of the steps'],[x,'one tenfold fall is taken for the whole way'],[qm(x,Q(p.k-1)),'the last tenfold fall is missed']]));
/* pipe: a pump's speed to the speed the chamber feels through a pipe of ease C, S C ÷ (S + C) */
T('17·mech8.pipe','17·mech8','litres a second','litres a second','the pipe technique',
  (q,c)=>{ const S=F_r17mech8(q.v); if(S<0.5||S>500) return null; const C=pk([2,4,5,10,12,20,30,60,100].filter(C=>OK_r17mech8(qd(qm(q.v,Q(C)),qa(q.v,Q(C)))))); return C?{C}:null; },
  p=>'that is the speed of a pump joined to its chamber by a hose of ease '+p.C+' litres a second; hose and pump are in a row, so their slownesses, one over the ease and one over the speed, add: find the speed the chamber feels, in litres a second',
  (p,x)=>qd(qm(x,Q(p.C)),qa(x,Q(p.C))),
  (p,x)=>V_r17mech8(qd(qm(x,Q(p.C)),qa(x,Q(p.C))),[[qa(x,Q(p.C)),'the ease and the speed are added, as if side by side'],[qd(qa(x,Q(p.C)),Q(2)),'the two are averaged'],[qd(qa(x,Q(p.C)),qm(x,Q(p.C))),'the slownesses are added but not turned back into a speed'],[x,'the hose is taken to cost nothing']]));
/* squeezed-air: a tank's volume in litres to its pressure times volume in kilojoules (MPa × litres = kJ), the figure the log multiplies */
T('17·mech8.pv','17·mech8','litres','kilojoules','the squeezed-air technique',
  q=>{ const P=pk([1,2,5,10,20,25,30].filter(P=>OK_r17mech8(qm(q.v,Q(P)))&&F_r17mech8(q.v)*P<=20000)); return F_r17mech8(q.v)>=1&&F_r17mech8(q.v)<=2000&&P?{P}:null; },
  p=>'that is the volume of a tank of air held at '+p.P+' MPa; the work it stores, squeezed slowly at a fixed temperature, is its pressure times its volume times the log of the pressure ratio, and a megapascal times a litre is a kilojoule: find its pressure times volume in kilojoules',
  (p,x)=>qm(x,Q(p.P)),
  (p,x)=>V_r17mech8(qm(x,Q(p.P)),[[qd(qm(x,Q(p.P)),Q(1000)),'the megapascals are read as kilopascals'],[qd(qm(x,Q(p.P)),Q(2)),'the pressure is averaged over the squeeze, as if it rose evenly from nothing'],[qd(x,Q(p.P)),'the volume is divided by the pressure'],[qm(x,Q(1000*p.P)),'the litres are taken as cubic metres']]));
/* gas-bottle: the work stored by squeezing a pocket of gas twofold to the work for a squeeze of 2ᵏ, k times as much */
T('17·mech8.squeeze','17·mech8','kilojoules','kilojoules','the gas-bottle technique',
  (q,c)=>{ const k=pk([2,3,4].filter(k=>OK_r17mech8(qm(q.v,Q(k))))); return F_r17mech8(q.v)>=1&&F_r17mech8(q.v)<=20000&&k?{k}:null; },
  p=>'that is the work stored when a pocket of gas behind oil is squeezed slowly to half its volume at a fixed temperature; the work is its pressure times volume times the log of the squeeze, so each doubling adds the same: find the work for squeezing the same gas to a '+['','','quarter','eighth','sixteenth'][p.k]+' of its volume, in kilojoules',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17mech8(qm(x,Q(p.k)),[[qm(x,Q(Math.pow(2,p.k-1))),'the work is taken to grow as the squeeze itself'],[qm(x,Q(p.k*p.k)),'the work is taken to grow as the square of the doublings'],[qm(x,Q(p.k+1)),'the first half of the volume is counted as a doubling too'],[qm(x,Q(2)),'each further squeeze is taken to double the work once']]));
}
//@src
S('17·mech8.s_pump','17·mech8','litres a second','a vacuum pump',()=>{ const n=pk([2,4,5,10,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a vacuum pump at '+AT()+': it takes in '+n+' litres a second.'}; });
S('17·mech8.s_tank','17·mech8','litres','an air tank',()=>{ const n=pk([20,50,100,200,300]), w=pk(WHO); return {v:Q(n),story:w+' checks a steel air tank at '+AT()+': it holds '+n+' litres.'}; });
