/* 17·chem4 Why Do Ions in a Crowd Act Weaker Than Their Count? (chemistry, rung 17). Techniques: crowd-count, discount, keep-up, salt-line,
   scale-index, held-ion, junction. Numbers only from the page: I = ½Σcz² (NaCl 0.010, MgSO₄ 0.040, CaCl₂ 0.030); a log discount of
   −0.51 z²√I, four times as much for two charges; a cloud settling in about 50 ns at a thousandth of a mole a litre, shorter in
   proportion as the salt is stronger; the log of a gas's solubility falling in a line with salt; a scale index of log of the ion
   product over the settling product; held-ion products equal, (0.10 + x)x = (0.10 − x)², and 0.059 log r volts (59 mV a tenfold).
   Other strengths, salt constants, ratios and sodium levels are made-up cases.
   No link: the junction technique needs the ions' shares (0.82 and 0.18) times 59 mV, 37.76 mV, more figures than a link carries;
   its slips fall below zero. */
//@nl
const W_r17chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L10_r17chem4=n=>{ if(!(n>=10)) return null; let k=0, m=1; while(m<n){ m*=10; k++; } return m===n&&k<=6?k:null; };
/* discount: the log of the discount goes as the charge squared, in the same crowd */
nl('17·chem4.charge',{cite:'the discount technique',mk:()=>({z:pick([2,3])}),
  say:(p,x,nm)=>'in a dilute salt solution the log of a one-charge ion’s discount falls by '+nm+' thousandths; give how many thousandths it falls for an ion with '+p.z+' charges in the same crowd',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(p.z*p.z)):null,
  w:(x,p)=>W_r17chem4(qm(x,Q(p.z*p.z)),[['the charge is not squared',qm(x,Q(p.z))],['the charge is taken not to matter',x],['the square is divided by, not multiplied',qd(x,Q(p.z*p.z))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.z+'² = '+r});
/* scale-index: log of the ion product over the settling product */
nl('17·chem4.index',{cite:'the scale-index technique',mk:()=>({}),
  say:(p,x,nm)=>'a water’s ion product of calcium and carbonate is '+nm+' times the settling product; give its scale index, which is above zero when it lays down scale',
  f:x=>{ const n=wh(x); const l=n&&L10_r17chem4(n); return l?Q(l):null; },
  w:x=>{ const n=wh(x), l=L10_r17chem4(n); return W_r17chem4(Q(l),[['the ratio itself is taken as the index',x],['the digits of the ratio are counted, not its zeros',Q(l+1)],['the ratio is turned over',Q(1,n)],['the log is read in tens',Q(10*l)]]); },
  ln:(x,p,r)=>'index = log₁₀ '+qs(x)+' = '+r});
/* held-ion: 59 millivolts for each tenfold of a one-charge ion's ratio across the boundary */
nl('17·chem4.volt',{cite:'the held-ion technique',mk:()=>({}),
  say:(p,x,nm)=>'at balance a one-charge ion stands '+nm+' times as concentrated on one side of a membrane as the other; give the voltage the membrane holds at 25 °C, in millivolts',
  f:x=>{ const n=wh(x); const l=n&&L10_r17chem4(n); return l?Q(59*l):null; },
  w:x=>{ const n=wh(x), l=L10_r17chem4(n); return W_r17chem4(Q(59*l),[['the ratio is used, not its log',Q(59*n)],['the 59 millivolts for a tenfold are left off',Q(l)],['both sodium and chloride are counted',Q(118*l)],['one 59 is used whatever the ratio',Q(59)]]); },
  ln:(x,p,r)=>'59 × log₁₀ '+qs(x)+' = '+r});
sd('17·chem4.counts','17·chem4','log falls, ratios and products',()=>pick([pick([51,25,30,40,10]),pick([10,100,1000,10000])]));
//@st
const SI_r17chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem4=v=>nice(v)&&SI_r17chem4(v);
const V_r17chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millimoles a litre']=SING['millimoles a litre']||'millimole a litre';
/* crowd-count: a salt's strength to its crowd count, half the sum of each ion's concentration times its charge squared; the salt rides as q.sub */
const SALT_r17chem4=[['Epsom salt, MgSO₄',Q(4),'one magnesium and one sulfate, two charges each',[[Q(2),'the charges are counted but not squared'],[Q(1),'the ions are counted with no charge at all'],[Q(8),'the sum is not halved'],[Q(1,2),'only one of the two ions is counted, its charge not squared']]],
  ['calcium chloride, CaCl₂',Q(3),'one calcium of two charges and two chlorides of one',[[Q(5,2),'the chloride is counted once, not twice'],[Q(2),'the charges are counted but not squared'],[Q(6),'the sum is not halved'],[Q(1),'the crowd count is taken as the salt’s strength']]],
  ['sodium sulfate, Na₂SO₄',Q(3),'two sodiums of one charge and one sulfate of two',[[Q(5,2),'the sodium is counted once, not twice'],[Q(2),'the charges are counted but not squared'],[Q(6),'the sum is not halved'],[Q(1),'the crowd count is taken as the salt’s strength']]]];
T('17·chem4.crowd','17·chem4','millimoles a litre','millimoles a litre','the crowd-count technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const m=q.sub?SALT_r17chem4.find(a=>a[0]===q.sub):pk(SALT_r17chem4.filter(a=>OK_r17chem4(qm(q.v,a[1])))); if(!m||!OK_r17chem4(qm(q.v,m[1]))) return null; return {sub:m[0],k:m[1],ions:m[2],sl:m[3],dealt:!q.sub}; },
  p=>'that is the strength of a solution of '+p.sub+', '+p.ions+'; the crowd count is half the sum, over every kind of ion, of its concentration times its charge squared: find the crowd count, in millimoles a litre',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chem4(qm(x,p.k),p.sl.map(([k,why])=>[qm(x,k),why])));
/* keep-up: a salt's strength to its cloud's settling time, 50 ns at one millimole a litre, shorter in proportion as the salt is stronger */
T('17·chem4.settle','17·chem4','millimoles a litre','nanoseconds','the keep-up technique',
  (q,c)=>{ const v=qf(q.v); if(!(v>=0.1&&v<=100)) return null; return OK_r17chem4(qd(Q(50),q.v))?{}:null; },
  ()=>'that is the strength of a dilute salt solution in water, and the cloud round each ion settles in about 50 ns at one millimole a litre, shorter in proportion as the salt is stronger: find its settling time, in nanoseconds, to set against the time of one swing of the field',
  (p,x)=>qd(Q(50),x),
  (p,x)=>V_r17chem4(qd(Q(50),x),[[qm(Q(50),x),'a stronger salt is taken to settle more slowly'],[Q(50),'the settling time is taken to be the same at every strength'],[qd(Q(50000),x),'the 50 ns is read as 50 μs']]));
/* salt-line: a gas's solubility in fresh water to that in brine, the log falling by the salt constant times the salt's strength */
T('17·chem4.saltout','17·chem4','milligrams a litre','milligrams a litre','the salt-line technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const m=pk([[Q(1,2),2,1],[Q(1,4),4,1],[Q(1,5),5,1],[Q(1,2),4,2],[Q(1,4),8,2]].filter(m=>OK_r17chem4(qd(q.v,Q(Math.pow(10,m[2])))))); return m?{k:m[0],c:m[1],n:m[2]}:null; },
  p=>'that is how much of a gas fresh water holds, and the log of its solubility falls by '+qs(p.k)+' for each mole a litre of salt; in brine of '+p.c+' mol/L the log falls by '+qs(p.k)+' × '+p.c+': find how much the brine holds, in milligrams a litre',
  (p,x)=>qd(x,Q(Math.pow(10,p.n))),
  (p,x)=>V_r17chem4(qd(x,Q(Math.pow(10,p.n))),[[qm(x,Q(Math.pow(10,p.n))),'the salt is taken to draw the gas in'],[qa(x,Q(-p.n)),'the fall in the log is taken off the amount itself'],[qd(x,Q(2*p.n)),'each unit of the log is taken as a halving'],[qd(x,Q(10*p.n)),'the tenfold is used once and the fall multiplied in']]));
/* held-ion: the salt outside a bag to the salt that crosses in, the bag's protein balanced by k times as much sodium */
T('17·chem4.split','17·chem4','millimoles a litre','millimoles a litre','the held-ion technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const k=pk([Q(1),Q(2),Q(1,2),Q(4)].filter(k=>OK_r17chem4(qd(q.v,qa(k,Q(2)))))); return k?{k}:null; },
  p=>'that is the strength of the salt in a bath round a bag of membrane, and the bag starts with no salt but a protein that holds back its charge, balanced by sodium at '+(qe(p.k,Q(1))?'the same strength':qs(p.k)+' times that strength')+'; the salt crosses until sodium times chloride is the same on both sides, the bag and bath of equal volume: find the salt that crosses in, in millimoles a litre',
  (p,x)=>qd(x,qa(p.k,Q(2))),
  (p,x)=>V_r17chem4(qd(x,qa(p.k,Q(2))),[[qd(x,Q(2)),'the salt is taken to end evenly shared'],[qd(x,qa(p.k,Q(1))),'the bath’s strength is taken to fall by the salt crossing only once in its square'],[qd(x,p.k),'the bath is taken to lose no salt as it crosses'],[qd(x,Q(3)),'the page’s third is used whatever the sodium']]));
//@src
S('17·chem4.s_salt','17·chem4','millimoles a litre','a jug of salt water',()=>{ const n=pk([10,20,50,100,5]), s=pk(['Epsom salt, MgSO₄','calcium chloride, CaCl₂','sodium sulfate, Na₂SO₄']), w=pk(WHO); return {v:Q(n),sub:s,story:w+' makes up a jug of '+s+' at '+AT()+' to '+n+' millimoles a litre.'}; });
S('17·chem4.s_gas','17·chem4','milligrams a litre','a gas in fresh water',()=>{ const n=pk([Q(83,10),Q(8),Q(10),Q(9),Q(12)]), w=pk(WHO); return {v:n,story:w+' measures the oxygen in a fresh pond open to the air at '+AT()+': '+qs(n)+' milligrams a litre.'}; });
