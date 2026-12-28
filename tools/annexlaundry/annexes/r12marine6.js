/* 12·marine6 How Does a Deep Craft Float Back Up? (boats and ships, rung 12). Techniques: deep-foam, foam-grade, drop-weight, trim,
   oil-filling, sinking-speed, squeeze-share. Numbers only from the page: the sea presses about 40 million N a square metre at 4000 m,
   400 times the air's (so about d/10 times at d m, and d/100 million N a square metre); foam grades by rated depth 1000, 2000, 4000,
   6000, 11 000 m, a litre 0.42, 0.48, 0.56, 0.61, 0.69 kg, net lift 0.605, 0.545, 0.465, 0.415, 0.335 kg; sinking flat at 0.5 m/s,
   nose first about 2.2 m/s; drag half of 1025 × v² × area × drag number (flat 16 m² and 1.2, nose first 2 m² and 0.5); weight in
   water 4 times as much doubles the speed; pump turns half its work into pumping; boxes 20 cm on a side; at 4000 m the sea 1.7 in 100
   denser, foam 2.0, titanium 0.5, oil boxes 2.5 in 100. Box sides of 10 and 30 cm, and pumps of 2/3 and 3/4, are made-up cases.
   No link: the drop-weight technique (which set is let go when, and what holds it, is an order of events, not an amount; its sinking
   speed and time are the sinking-speed links). The trim step from kilograms of rock to litres to pump (÷ 1.025) gives whole litres
   only for multiples of 41 kg, so the trim links start from the litres. */
//@st
const OK_r12marine6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12marine6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12marine6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* foam-grade: litres of deep foam of a grade to its net lift in sea water, litres × (1.025 − its mass a litre) */
T('12·marine6.foam','12·marine6','litres','kilograms','the foam-grade technique',
  q=>{ const G=[[1000,'0.42','0.605',Q(121,200),Q(21,50)],[2000,'0.48','0.545',Q(109,200),Q(12,25)],[4000,'0.56','0.465',Q(93,200),Q(14,25)],[6000,'0.61','0.415',Q(83,200),Q(61,100)],[11000,'0.69','0.335',Q(67,200),Q(69,100)]].filter(g=>OK_r12marine6(qm(q.v,g[3]),'kilograms'));
    const g=pk(G); return g?{d:g[0],m:g[1],n:g[2],k:g[3],mk:g[4]}:null; },
  p=>'that is the volume of a block of deep foam of the grade rated for '+p.d.toLocaleString('en-US')+' m; a litre of it has a mass of '+p.m+' kg, a litre of sea water 1.025 kg, so each litre’s net lift in sea water is '+p.n+' kg: find the block’s net lift in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r12marine6(qm(x,p.k),'kilograms',[[qm(x,p.mk),'the foam’s own mass a litre is taken as its lift'],[qm(x,Q(41,40)),'the foam’s own mass is not taken off the sea it pushes aside'],[qd(x,p.k),'the volume is divided by the lift a litre instead of multiplied'],[qm(x,qa(Q(41,40),p.mk)),'the foam’s mass is added to the sea’s instead of taken off']]));
/* deep-foam: the gas in an ordinary foam's soft cells squeezed by the depth, to a share 1/R of its volume */
T('12·marine6.gas','12·marine6','litres of gas','litres of gas','the deep-foam technique',
  q=>{ const D=[[1000,100],[2000,200],[4000,400],[6000,600]].filter(([d,R])=>OK_r12marine6(qd(q.v,Q(R)),'litres')); const m=pk(D); return m?{d:m[0],R:m[1]}:null; },
  p=>'that is the volume of gas in the soft cells of an ordinary foam at the surface; '+p.d.toLocaleString('en-US')+' m down the sea presses about '+p.R+' times the air’s pressure at the top, and by the gas law the gas is squeezed to that share of its volume: find its volume there, in litres',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r12marine6(qd(x,Q(p.R)),'litres',[[qm(x,Q(p.R)),'the volume is multiplied by the pressure, not divided'],[qd(x,Q(p.d)),'the depth in metres is taken as the number of times the air’s pressure'],[x,'the gas is taken to keep its volume, as it does inside a strong glass bead'],[qd(x,Q(p.R/10)),'the pressure is taken as one air’s pressure for each 100 m, not each 10 m']]));
/* sinking-speed: a depth to the time down at the steady speed, depth over speed, in minutes */
T('12·marine6.sink','12·marine6','metres','minutes','the sinking-speed technique',
  q=>{ const S=[['flat, showing its whole underside','0.5',30],['nose first, long and smooth','2.2',132]].filter(s=>OK_r12marine6(qd(q.v,Q(s[2])),'minutes')&&qd(q.v,Q(s[2])).p/qd(q.v,Q(s[2])).q>=1); const s=pk(S); return s?{how:s[0],v:s[1],m:s[2]}:null; },
  p=>'that is the depth a deep craft sinks to, '+p.how+', at its steady speed of about '+p.v+' m each second, which is '+p.m+' m a minute: find the time down, in minutes',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r12marine6(qd(x,Q(p.m)),'minutes',[[qd(x,Q(p.m,60)),'the seconds the speed is given in are taken as minutes'],[qd(x,Q(2*p.m)),'the time is taken for half the depth'],[qm(x,Q(p.m,60)),'the depth is multiplied by the speed, not divided'],[qd(x,Q(p.m/2)),'the trip down and back up is counted']]));
/* sinking-speed: a steady speed to the speed with the weight in water made k² times as much, since speed goes as the root of the weight */
T('12·marine6.weigh','12·marine6','metres a second','metres a second','the sinking-speed technique',
  q=>{ const k=pk([2,3].filter(k=>OK_r12marine6(qm(q.v,Q(k)),'metres a second'))); return k&&q.v.p/q.v.q<=4?{k}:null; },
  p=>'that is the steady speed of a craft sinking through water, where its drag equals its weight in water and goes as the square of the speed; its weight in water is made '+(p.k*p.k)+' times as much, shape and area the same: find its new steady speed in metres a second',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r12marine6(qm(x,Q(p.k)),'metres a second',[[qm(x,Q(p.k*p.k)),'the speed is taken to grow as the weight in water'],[x,'the speed is taken to be set by the shape alone'],[qd(x,Q(p.k)),'the root is turned the wrong way up, as if more weight slowed it'],[qm(x,Q(p.k*p.k*p.k*p.k)),'the speed is squared instead of rooted']]));
/* sinking-speed: a speed to the drag, half the density × speed² × area × drag number */
T('12·marine6.drag','12·marine6','metres a second','newtons','the sinking-speed technique',
  (q,c)=>{ const v2=qm(q.v,q.v); const S=[['flat, showing about 16 m² with a drag number of 1.2',Q(9840)],['nose first, showing about 2 m² with a drag number of 0.5',Q(1025,2)]].filter(s=>OK_r12marine6(qm(v2,s[1]),'newtons')); const s=pk(S); return s?{how:s[0],k:s[1]}:null; },
  p=>'that is the speed of a deep craft sinking '+p.how+'; its drag is half the sea’s 1025 kg a cubic metre, times the square of the speed, times the area, times the drag number: find the drag in newtons',
  (p,x)=>qm(qm(x,x),p.k),
  (p,x)=>V_r12marine6(qm(qm(x,x),p.k),'newtons',[[qm(x,p.k),'the speed is not squared'],[qm(qm(x,x),qm(p.k,Q(2))),'the half is left out'],[qm(qm(x,x),qm(p.k,Q(40,41))),'the sea is taken as fresh water, 1000 kg a cubic metre'],[qm(qm(x,Q(2)),p.k),'the speed is doubled instead of squared']]));
/* trim: litres pumped out at depth to the work, the sea's pressure × the volume (a litre a thousandth of a cubic metre) */
T('12·marine6.pump','12·marine6','litres','joules','the trim technique',
  q=>{ const D=[1000,2000,4000,6000].filter(d=>OK_r12marine6(qm(q.v,Q(10*d)),'joules')); const d=pk(D); return d?{d,N:d/100}:null; },
  p=>'that is the sea water pumped out of a trim tank '+p.d.toLocaleString('en-US')+' m down, where the sea presses with about '+p.N+' million newtons on each square metre; a litre is a thousandth of a cubic metre, and the work is the pressure times the volume pushed out: find the work in joules',
  (p,x)=>qm(x,Q(10*p.d)),
  (p,x)=>V_r12marine6(qm(x,Q(10*p.d)),'joules',[[qm(x,Q(10000*p.d)),'the litres are taken as cubic metres'],[qm(x,Q(20*p.d)),'the water let in is charged as well as the water pumped out, though the sea pushes it in for nothing'],[qm(x,Q(p.d/100)),'the pressure is taken in millions of newtons and the millions are dropped'],[qm(x,Q(p.d)),'the pressure is read a place out']]));
/* trim: the pumping work to the energy drawn from the battery, over the pump's efficiency */
T('12·marine6.battery','12·marine6','joules','joules','the trim technique',
  q=>{ const E=[[Q(1,2),'half'],[Q(2,3),'two thirds'],[Q(3,4),'three quarters']].filter(e=>OK_r12marine6(qd(q.v,e[0]),'joules')); const e=pk(E); return e?{e:e[0],w:e[1]}:null; },
  p=>'that is the work done pushing sea water out of a trim tank against the depth, by a pump that turns '+p.w+' of the energy it draws into pumping: find the energy drawn from the battery, in joules',
  (p,x)=>qd(x,p.e),
  (p,x)=>V_r12marine6(qd(x,p.e),'joules',[[qm(x,p.e),'the work is multiplied by the efficiency, as if the pump gave back more than it took'],[x,'the pump is taken to waste nothing'],[qa(x,qm(x,qa(Q(1),qn(p.e)))),'the share wasted is taken of the work and added, not found from the energy drawn']]));
/* oil-filling: the pressure difference across a box wall to the push on one face, pressure × the face's area */
T('12·marine6.box','12·marine6','kilopascals','newtons','the oil-filling technique',
  q=>{ const S=[10,20,30].filter(s=>OK_r12marine6(qm(q.v,Q(s*s/10)),'newtons')); const s=pk(S); return s?{s}:null; },
  p=>'that is how far the pressure on one side of a wall of a box '+p.s+' cm on a side stands above the pressure on the other, and the push on one face is that pressure times the face’s area: find the push on one face in newtons',
  (p,x)=>qm(x,Q(p.s*p.s,10)),
  (p,x)=>V_r12marine6(qm(x,Q(p.s*p.s,10)),'newtons',[[qm(x,Q(10*p.s)),'the side is not squared'],[qm(x,Q(p.s*p.s,10000)),'the kilopascals are taken as pascals'],[qm(x,Q(4*p.s*p.s,10)),'all four sides of the face are counted'],[qm(x,Q(6*p.s*p.s,10)),'the push is taken on all six faces at once']]));
/* squeeze-share: a part's volume to the change in its lift at 4000 m, volume × the gap between the sea's squeeze share and its own × 1025 */
T('12·marine6.squeeze','12·marine6','cubic metres','kilograms','the squeeze-share technique',
  q=>{ const P=[['the titanium crew sphere','0.5',12,'gains'],['a block of deep foam','2.0',3,'loses'],['an oil-filled box','2.5',8,'loses']].filter(a=>OK_r12marine6(qm(q.v,Q(41*a[2],40)),'kilograms')); const a=pk(P); return a&&q.v.p/q.v.q<=20?{part:a[0],s:a[1],g:a[2],gl:a[3]}:null; },
  p=>'that is the volume of '+p.part+' of a deep craft at 4000 m, where the sea is 1.7 parts in 100 denser than at the top and the part shrinks by '+p.s+' parts in 100; its lift changes by its volume times the gap between the two shares times the sea’s 1025 kg a cubic metre: find how much lift it '+p.gl+', in kilograms',
  (p,x)=>qm(x,Q(41*p.g,40)),
  (p,x)=>{ const s=Math.round(+p.s*10); return V_r12marine6(qm(x,Q(41*p.g,40)),'kilograms',[[qm(x,Q(41*s,40)),'the part’s own squeeze is used, not its gap from the sea’s'],[qm(x,Q(41*17,40)),'only the sea’s squeeze is used'],[qm(x,Q(41*(17+s),40)),'the two shares are added, not taken apart'],[qm(x,Q(p.g)),'the sea is taken as fresh water, 1000 kg a cubic metre']]); });
//@src
S('12·marine6.s_foam','12·marine6','litres','a block of deep foam',()=>{ const n=pk([100,200,300,400,500,600,800]), w=pk(WHO); return {v:Q(n),story:w+' sizes a block of deep foam for a craft’s upper frame at '+AT()+': '+n+' litres.'}; });
S('12·marine6.s_dive','12·marine6','metres','a deep dive',()=>{ const n=pk([1000,2000,3000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' plans a dive for a deep craft at '+AT()+': '+n.toLocaleString('en-US')+' m down.'}; });
