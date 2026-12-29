/* 21·comp3 How Did Gears and Scales Do Sums Before Chips? (computing, rung 21). Techniques: bead, carry, partner, shift, rod, chart,
   area-wheel, difference. Numbers only from the page: a digit's partner 10 − d; a wheel of ten places, a lever tripped at 9 to 0
   (1 + 999 trips three); the nines partner on n wheels, 999 − 187 = 812; turns at each place count the multiplier's digits (237 × 46:
   6 turns, then 4); rods split each product into tens and units along slanted strips (237 × 6); a straight edge crosses the middle at
   (1 − t) times the left height plus t times the right; the arm of 10 cm times the wheel's roll of 3.2 cm gives 32 cm², and 1 cm on the
   map is 100 m; a t² table has the second difference 2a (9.8 for 4.9). Other arms and map scales are cases (1 cm to 10, 20 or 50 m keeps
   the ground area at five figures).
   No link: the chart's log heights (0.602, 0.398) are not exact; the shift technique's dividing is the page's long division, linked
   through the turns count. */
//@nl
const W_r21comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* bead: a digit added to a rod with no room for it: one up on the next rod, the partner 10 − d off this one */
nl('21·comp3.bead',{cite:'the bead technique',mk:()=>({}),
  say:(p,x,nm)=>'on a bead frame, the digit '+nm+' is added to a units rod that has no room for it, so one bead goes up on the tens rod; give how many the units rod must lose, the digit’s partner',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=9?Q(10-d):null; },
  w:x=>{ const d=wh(x); return W_r21comp3(Q(10-d),[['the nines partner is taken, 9 less the digit',9-d],['the digit itself is taken off',d],['the digit is added to ten',10+d],['the tens rod’s bead is counted as five',5-d>0?5-d:null]]); },
  ln:(x,p,r)=>'partner of '+qs(x)+' = 10 − '+qs(x)+' = '+r});
/* carry: adding 1 to the wheels trips a lever for every 9 at the right end */
nl('21·comp3.carry',{cite:'the carry technique',mk:()=>({}),
  say:(p,x,nm)=>'the result wheels of a desk calculator show '+nm+', and one is added at the units; each wheel passing from 9 to 0 trips a lever that moves the next wheel on: give how many levers trip',
  f:x=>{ const n=wh(x); if(!n||n<9||n>99999||n%10!==9) return null; let k=0, m=n; while(m%10===9){ k++; m=Math.floor(m/10); } return Q(k); },
  w:x=>{ const n=wh(x); let k=0, m=n; while(m%10===9){ k++; m=Math.floor(m/10); } const nines=String(n).split('').filter(c=>c==='9').length; return W_r21comp3(Q(k),[['every wheel is taken to trip',String(n).length],['the next wheel moved on is counted as one more trip',k+1],['every 9 is counted, not only the run at the right',nines],['only one carry is allowed for',1]]); },
  ln:(x,p,r)=>qs(x)+' + 1: the 9s at the right end each pass to 0, so '+r});
/* partner: the nines partner of a number on three wheels, 999 less it, digit by digit */
nl('21·comp3.nines',{cite:'the partner technique',mk:()=>({}),
  say:(p,x,nm)=>'an adding machine of three wheels is to take '+nm+' away by adding; give the number keyed in first, its nines partner, each digit taken from 9',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<=989?Q(999-n):null; },
  w:x=>{ const n=wh(x); return W_r21comp3(Q(999-n),[['the nines partner and one more is given',1000-n],['the number itself is keyed',n],['each digit is taken from 10',+String(n).padStart(3,'0').split('').map(c=>(10-+c)%10).join('')]]); },
  ln:(x,p,r)=>'999 − '+qs(x)+' = '+r});
/* shift: turns of the crank to multiply by a two-digit number, the sum of its digits */
nl('21·comp3.turns',{cite:'the shift technique',mk:()=>({}),
  say:(p,x,nm)=>'a crank calculator multiplies a set number by '+nm+', turning the crank once for each unit of each digit and shifting the carriage one place between digits; give how many turns it takes',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<=999&&n%10!==0?Q(String(n).split('').reduce((a,c)=>a+ +c,0)):null; },
  w:x=>{ const n=wh(x), s=String(n).split('').map(Number), t=s.reduce((a,b)=>a+b,0); return W_r21comp3(Q(t),[['the crank is turned once for every unit of the multiplier',n],['each digit is turned at the units, so the last digit is counted for all',s.length*s[s.length-1]],['only the last digit’s turns are counted',s[s.length-1]],['one turn is counted per digit',s.length]]); },
  ln:(x,p,r)=>String(wh(x)).split('').join(' + ')+' = '+r});
/* rod: the tens strip of a two-digit number times a digit: the tens of the units product and the units of the tens product */
nl('21·comp3.rod',{cite:'the rod technique',mk:()=>({d:rint(2,9)}),
  say:(p,x,nm)=>'the rods for the two digits of '+nm+' are laid side by side and read along the row for '+p.d+'; give what the slanted tens strip adds to, before any carry',
  f:(x,p)=>{ const n=wh(x); if(!n||n<10||n>99) return null; const a=Math.floor(n/10), b=n%10, r=Math.floor(b*p.d/10)+(a*p.d)%10; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), a=Math.floor(n/10), b=n%10, r=Math.floor(b*p.d/10)+(a*p.d)%10; return W_r21comp3(Q(r),[['the units strip is read',(b*p.d)%10],['the hundreds strip is read',Math.floor(a*p.d/10)],['only the tens digit’s own units part is taken',(a*p.d)%10],['the two parts in the square for one digit are added',Math.floor(b*p.d/10)+(b*p.d)%10]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=Math.floor(n/10), b=n%10; return 'tens of '+b+' × '+p.d+' plus units of '+a+' × '+p.d+': '+Math.floor(b*p.d/10)+' + '+(a*p.d)%10+' = '+r; }});
/* chart: a straight edge crosses a middle upright a share t across at (1 − t) × left + t × right */
nl('21·comp3.chart',{cite:'the chart technique',mk:()=>pick([{t:Q(1,4),ts:'a quarter'},{t:Q(1,3),ts:'a third'},{t:Q(2,5),ts:'two fifths'},{t:Q(3,4),ts:'three quarters'}].map(o=>Object.assign(o,{b:pick([2,3,4,6,8,10])}))),
  say:(p,x,nm)=>'on a chart of three upright scales, the middle one stands '+p.ts+' of the way from the left; a straight edge runs from height '+nm+' on the left scale to height '+p.b+' on the right; give the height at which it crosses the middle',
  f:(x,p)=>qpos(x)?qa(qm(qsub(Q(1),p.t),x),qm(p.t,Q(p.b))):null,
  w:(x,p)=>W_r21comp3(qa(qm(qsub(Q(1),p.t),x),qm(p.t,Q(p.b))),[['the edge is averaged as if the middle stood midway',qd(qa(x,Q(p.b)),Q(2))],['the shares go to the wrong ends',qa(qm(p.t,x),qm(qsub(Q(1),p.t),Q(p.b)))],['the left height is kept whole',qa(x,qm(p.t,Q(p.b)))]]),
  ln:(x,p,r)=>'(1 − '+qs(p.t)+') · '+qs(x)+' + '+qs(p.t)+' · '+p.b+' = '+r});
/* difference: a table of a·t² has the same second difference, 2a, at every step */
nl('21·comp3.diff',{cite:'the difference technique',mk:()=>({}),
  say:(p,x,nm)=>'a table lists '+nm+' times t² for t = 0, 1, 2, …; give the second difference, the same at every step, that a difference machine adds',
  f:x=>qpos(x)?qm(x,Q(2)):null,
  w:x=>W_r21comp3(qm(x,Q(2)),[['the second difference is taken as a itself',x],['the first difference from 1 to 2 is given',qm(x,Q(3))],['it is halved, not doubled',qd(x,Q(2))]]),
  ln:(x,p,r)=>'Δ²(a t²) = 2a = 2 · '+qs(x)+' = '+r});
sd('21·comp3.numbers','21·comp3','digits, wheel readings and multipliers',()=>pick([pick([3,6,7,8,9]),pick([9,19,99,199,299,999,1099]),pick([187,237,46,532,64,75,28]),pick([Q(49,10),5,3,Q(1,2)])]));
//@st
const PR_r21comp3=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21comp3={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21comp3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21comp3){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21comp3[b]) continue; const [lo,hi]=BS_r21comp3[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21comp3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21comp3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* area-wheel: centimetres rolled by the wheel to square centimetres inside the outline, the arm's length times the roll */
T('21·comp3.wheel','21·comp3','centimetres','square centimetres','the area-wheel technique',
  q=>{ if(qf(q.v)<0.2||qf(q.v)>40) return null; const L=pk([10,12,15,20,25].filter(L=>OK_r21comp3(qm(q.v,Q(L)),'square centimetres'))); return L?{L}:null; },
  p=>'that is how far the small wheel of an area-measuring arm '+p.L+' cm long rolled while its pointer went once round an outline, its other end kept in a straight groove; the area inside is the arm’s length times the roll: find it in square centimetres',
  (p,x)=>qm(x,Q(p.L)),
  (p,x)=>V_r21comp3(qm(x,Q(p.L)),'square centimetres',[[qm(x,Q(p.L,2)),'the area is halved, as for the thin slice of a turn'],[x,'the arm’s length is left out'],[qm(x,Q(p.L*p.L)),'the arm’s length is squared'],[qd(x,Q(p.L)),'the roll is divided by the arm']]));
/* map scale: square centimetres on the map to square metres on the ground, 1 cm to s m */
T('21·comp3.scale','21·comp3','square centimetres','square metres','the area-wheel technique',
  q=>{ const s=pk([10,20,50,5].filter(s=>OK_r21comp3(qm(q.v,Q(s*s)),'square metres')&&qf(q.v)*s*s<=99999)); return s?{s}:null; },
  p=>'that is an area measured on a map on which 1 cm stands for '+p.s+' m on the ground, so one square centimetre stands for '+p.s+' m times '+p.s+' m: find the ground area in square metres',
  (p,x)=>qm(x,Q(p.s*p.s)),
  (p,x)=>V_r21comp3(qm(x,Q(p.s*p.s)),'square metres',[[qm(x,Q(p.s)),'the scale is not squared'],[qm(x,Q(2*p.s)),'the scale is doubled, not squared'],[qm(x,Q(p.s*p.s,100)),'the scale is taken as 1 cm to '+p.s+' cm'],[qd(x,Q(p.s*p.s)),'the scale is used the wrong way']]));
//@src
S('21·comp3.s_roll','21·comp3','centimetres','a wheel’s roll round a lake on a map',()=>{ const n=pk([[Q(2),'2'],[Q(16,5),'3.2'],[Q(4),'4'],[Q(5),'5'],[Q(6),'6'],[Q(12,5),'2.4']]), w=pk(WHO); return {v:n[0],story:w+' takes an area-measuring arm round a lake drawn on a map at '+AT()+', and its wheel rolls '+n[1]+' centimetres.'}; });
