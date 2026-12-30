/* 32·phys3 How Small a Spot Can Light Make? (light and optics, rung 32). Techniques: disc, spike, peak-share, speck, ring-stop,
   fair-mask. Numbers only from the page: spot 1.22 λ/NA (780 nm, 0.45; 405 nm, 0.85); pit depth λ/(4n) (780 nm, 1.55); data held as one
   over the spot's area; a slotted set's spike slides aδ/f (a = 50 mm, δ = 0.05 mm); the air holds still for r₀ over the wind (10 cm,
   10 m/s: 10 ms); the ring of seven cells open at 1, 2 and 4, floor the total over 3, each source twice its brightness on the floor
   (17 and 11 on a floor of 7). The other wavelengths, bend numbers, light-gathering numbers, focuses and winds are made-up cases.
   No link: the peak-share technique's e^(−σ²) and the air cell's six-fifths power are not exact; the ring-stop technique's wing
   1/(πu)² holds π. */
//@nl
const W3_r32phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* disc: the data a disc holds goes as one over the area of its reading spot */
nl('32·phys3.held',{cite:'the disc technique',mk:()=>({}),
  say:(p,x,nm)=>'a new disc’s reading spot is '+nm+' times narrower than an old one’s, its tracks and pits shrinking with it; the data held goes as one over the spot’s area: give how many times as much the new disc holds',
  f:x=>qlt(Q(1),x)&&qlt(x,Q(30))?qm(x,x):null,
  w:x=>W3_r32phys3(qm(x,x),[['the data is taken to go as the width',x],['the squeeze along and across is added, not multiplied',qm(Q(2),x)],['the data is taken to go as the cube',qm(qm(x,x),x)]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* fair-mask: every source lights three of the seven cells, so the matching's floor is the record's total over 3 */
nl('32·phys3.floor',{cite:'the fair-mask technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of seven cells open at 1, 2 and 4 records a sky whose detector readings add to '+nm+'; every source lights three cells, so the level floor of the matching is the total over 3: give the floor',
  f:x=>{ const n=wh(x); return n&&n>=6&&n%3===0&&n<=300?Q(n/3):null; },
  w:x=>W3_r32phys3(Q(x.p/3),[['the total is shared over all seven cells',Q(x.p,7)],['the total is shared over the four closed cells',Q(x.p,4)],['the total itself is taken as the floor',x],['the total is halved',Q(x.p,2)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r});
/* fair-mask: a match at one slide less the floor is twice the source there */
nl('32·phys3.sky',{cite:'the fair-mask technique',mk:()=>({fl:pick([5,6,7,8,9,10])}),
  say:(p,x,nm)=>'matching a fair ring of seven cells against its record gives '+nm+' at one slide on a level floor of '+p.fl+'; each source shows there at twice its brightness above the floor: give that source’s brightness',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.fl&&(n-p.fl)%2===0&&n<=200?Q((n-p.fl)/2):null; },
  w:(x,p)=>W3_r32phys3(Q((x.p-p.fl)/2),[['the floor is taken off but the twice is not halved',Q(x.p-p.fl)],['the match is halved and the floor kept',Q(x.p,2)],['the floor is added, not taken off',Q(x.p+p.fl,2)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.fl+') ÷ 2 = '+r});
sd('32·phys3.counts','32·phys3','readings, matches and spot ratios',()=>pick([pick([12,15,18,21,24,30,33]),pick([11,13,15,17,19,21]),pick([2,3,Q(3,2),Q(5,4),Q(5,3)])]));
//@st
const F_r32phys3=a=>a.p/a.q, sub_r32phys3=(a,b)=>qa(a,qn(b)), EQ_r32phys3=(a,b)=>a.p*b.q===b.p*a.q;
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, milli ...) where the unit takes one; other units must stay nice */
const OK_r32phys3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9],grams:[-6,3]}, m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10);
  if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V3_r32phys3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r32phys3(v,u)||EQ_r32phys3(v,r)||o.some(z=>EQ_r32phys3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* a station whose cases are listed by C(q); a case is kept only when the answer and three distinct slips can be written */
/* use: T(id, step, in, out, cite, ...ST_r32phys3(out, cases, say, f, slips, two)); two = 1 keeps the station from being walked back */
const ST_r32phys3=(ou,C,say,f,w,two)=>{ const chk=q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const P=C(q).filter(p=>{ const r=f(p,q.v); return OK_r32phys3(r,ou)&&V3_r32phys3(r,ou,w(p,q.v)).length===3; }); return P.length?pk(P):null; };
  return [two?((q,c)=>chk(q)):(q=>chk(q)),say,f,(p,x)=>V3_r32phys3(f(p,x),ou,w(p,x))]; };
const DEC_r32phys3=v=>{ for(let k=0;k<=5;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* disc: a laser's wavelength in air to the depth of a pit that reads dark, a quarter of the wave inside the plastic */
T('32·phys3.pit','32·phys3','nanometres','nanometres','the disc technique',...ST_r32phys3('nanometres',
  q=>[['1.5',Q(3,2)],['1.55',Q(31,20)],['1.6',Q(8,5)],['1.25',Q(5,4)]].map(([s,n])=>({s,n})),
  p=>'that is the wavelength in air of the laser that reads a disc through plastic of bend number '+p.s+'; a pit as deep as a quarter of the wave inside the plastic sends its light back half a wave behind the shelf’s, so pit and shelf cancel and the pit reads dark: find the pit’s depth in nanometres',
  (p,x)=>qd(x,qm(Q(4),p.n)),
  (p,x)=>[[qd(x,Q(4)),'the plastic’s bend number is left out'],[qd(x,qm(Q(2),p.n)),'a half wave is taken for the depth, forgetting the light goes down and back'],[qd(qm(x,p.n),Q(4)),'the bend number multiplies instead of divides']]));
/* disc: a laser's wavelength to the width of its spot to the first dark ring, 1.22 λ/NA */
T('32·phys3.spot','32·phys3','nanometres','nanometres','the disc technique',...ST_r32phys3('nanometres',
  q=>[['0.45',Q(9,20)],['0.5',Q(1,2)],['0.6',Q(3,5)],['0.61',Q(61,100)],['0.8',Q(4,5)],['0.85',Q(17,20)],['0.4',Q(2,5)]].map(([s,a])=>({s,a})),
  p=>'that is the wavelength of the laser reading a disc through a lens whose cone of light has light-gathering number '+p.s+'; the spot is the transform of the round opening, 1.22 λ/NA across to its first dark ring: find the spot’s width in nanometres',
  (p,x)=>qd(qm(x,Q(61,50)),p.a),
  (p,x)=>[[qd(x,p.a),'the slit’s 1 is used for a round opening'],[qm(qm(x,Q(61,50)),p.a),'the light-gathering number multiplies'],[qd(qm(x,Q(61,100)),p.a),'the half-width to the ring is given']]));
/* spike: a focus error to the sideways slide of a slotted set's spike, aδ/f */
T('32·phys3.slide','32·phys3','millimetres','micrometres','the spike technique',...ST_r32phys3('micrometres',
  q=>{ const o=[]; for(const a of [50,75,100,150]) for(const f of [500,750,1000,1200,1500,2000]) if(F_r32phys3(q.v)<=5) o.push({a,f}); return o; },
  p=>'that is how far a telescope of focus '+p.f+' mm is off its focus; a card over its opening has a set of slots whose middle sits '+p.a+' mm from the centre, and that set’s spike slides sideways by aδ/f: find the slide in micrometres',
  (p,x)=>qm(x,Q(1000*p.a,p.f)),
  (p,x)=>[[qm(x,Q(2000*p.a,p.f)),'the two holes’ gap, twice the distance from the middle, is used'],[qm(x,Q(p.f*1000,p.a)),'the focus and the distance are swapped'],[qm(x,Q(p.a,p.f)),'the millimetres are not turned into micrometres'],[qm(x,Q(p.a*1000,2*p.f)),'the slide is halved']]));
/* speck: an air cell's width to how long the air holds still, r₀ over the wind */
T('32·phys3.still','32·phys3','centimetres','milliseconds','the speck technique',...ST_r32phys3('milliseconds',
  q=>F_r32phys3(q.v)>100?[]:[5,8,10,15,20,25,40].map(v=>({v})),
  p=>'that is the width of the night’s air cell, and the air holds still for about the cell’s width over the wind speed, here '+p.v+' m a second: find how long a short exposure may last and still show specks, in milliseconds',
  (p,x)=>qm(x,Q(10,p.v)),
  (p,x)=>[[qm(x,Q(1000,p.v)),'the centimetres are taken as metres'],[qm(x,Q(10*p.v)),'the wind multiplies instead of divides'],[qm(x,Q(1,p.v)),'the centimetres are taken as millimetres'],[qm(x,Q(20,p.v)),'the cell is taken to be crossed twice']]));
//@src
S('32·phys3.s_laser','32·phys3','nanometres','a disc reader’s laser',()=>{ const n=pk([780,650,405,500,660]), w=pk(WHO); return {v:Q(n),story:w+' opens an old disc player at '+AT()+': its laser is '+n+' nm in wavelength.'}; });
S('32·phys3.s_cell','32·phys3','centimetres','the night’s air cell',()=>{ const n=pk([5,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' measures the night’s air cell at a telescope at '+AT()+': '+n+' cm.'}; });
S('32·phys3.s_focus','32·phys3','millimetres','a telescope off its focus',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' racks a telescope’s focus out at '+AT()+': it is '+n+' mm off.'}; });
