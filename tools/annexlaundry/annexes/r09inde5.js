/* 9·inde5 How Is a Powder Sorted by Size, or Grown Into Granules? (industrial engineering). Techniques: landing-chance, deck-sizing,
   rising-air, cage-sorter, fast-granulator. Numbers only from the page: openings 10 mm, wire 2 mm, chance ((10 − d)/12)²; share left
   (1 − c)ⁿ, about 20 landings; base rate 28 t/h a m², corrections 0.9, 0.7, 0.9, 120 t/h to pass; fall speed as width squared, cut
   as the root of the air speed, 0.45 m/s for 0.075 mm, a lighter grain cut larger by the root of the density ratio; cage cut as one
   over the turns, 32 µm at 150 turns a minute, 24 at 200; each joining doubles the mass, the width by the cube root of 2.
   Other openings, wires, base rates, corrections, cut sizes, densities and turns are made-up cases. All techniques linked. */
//@nl
const W_r09inde5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* landing-chance: a grain d mm wide on a square opening a mm wide with wire w mm passes at one landing with chance ((a − d)/(a + w))² */
nl('9·inde5.chance',{cite:'the landing-chance technique',mk:()=>pick([{a:10,w:2},{a:4,w:2},{a:6,w:2},{a:8,w:1},{a:10,w:5}]),
  say:(p,x,nm)=>'a grain '+nm+' mm wide lands on a woven deck with square openings '+p.a+' mm wide and wires '+p.w+' mm thick; give its chance of passing at one landing',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.a))) return null; const r=qpow(qd(qsub(Q(p.a),x),Q(p.a+p.w)),2); return r.q<=12?r:null; },
  w:(x,p)=>{ const s=qd(qsub(Q(p.a),x),Q(p.a+p.w)), r=qm(s,s); return W_r09inde5(r,[['the share across one side is not squared',s],['the wire is left out of the square the grain lands in',qpow(qd(qsub(Q(p.a),x),Q(p.a)),2)],['the chance of not passing is given',qsub(Q(1),r)],['the grain’s width is taken off the opening plus the wire',qpow(qd(qsub(Q(p.a+p.w),x),Q(p.a+p.w)),2)],['the share across one side is doubled, not squared',qm(s,Q(2))],['the wire is left out and the share not squared',qd(qsub(Q(p.a),x),Q(p.a))]]); },
  ln:(x,p,r)=>'((' +p.a+' − '+qs(x)+') ÷ ('+p.a+' + '+p.w+'))² = '+r});
/* landing-chance: of a count of grains of one size, those still on the deck after n landings, count × (1 − c)ⁿ */
nl('9·inde5.left',{cite:'the landing-chance technique',mk:()=>pick([{c:Q(1,3),cs:'1/3',n:2},{c:Q(1,3),cs:'1/3',n:3},{c:Q(1,4),cs:'1/4',n:2},{c:Q(2,3),cs:'2/3',n:2},{c:Q(3,4),cs:'3/4',n:2}]),
  say:(p,x,nm)=>'a sample of '+nm+' grains of one size runs over a screen deck; each passes with chance '+p.cs+' at a landing, and they land '+p.n+' times on the deck; give how many grains are still on it at its end',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=qm(x,qpow(qsub(Q(1),p.c),p.n)); return r.q===1&&r.p>=1&&r.p<=999?r:null; },
  w:(x,p)=>{ const r=qm(x,qpow(qsub(Q(1),p.c),p.n)), d=qsub(Q(1),qm(p.c,Q(p.n))); return W_r09inde5(r,[['the chance is taken off once for each landing',qpos(d)?qm(x,d):null],['the passing chance is raised to the power, not the share left',qm(x,qpow(p.c,p.n))],['only one landing is counted',qm(x,qsub(Q(1),p.c))],['the grains that passed are counted instead',qsub(x,r)],['the count is divided by the landings',qd(x,Q(p.n))]]); },
  ln:(x,p,r)=>qs(x)+' × (1 − '+p.cs+')'+(p.n===2?'²':'³')+' = '+r});
/* fast-granulator: rounds of doubling the mass to make a granule k times as wide, the mass growing as k³ (k a power of 2) */
nl('9·inde5.rounds',{cite:'the fast-granulator technique',mk:()=>({}),
  say:(p,x,nm)=>'granules grow by joining in pairs, each round doubling their mass; give the rounds needed to make a granule '+nm+' times as wide as the grain it started from',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=1024&&(n&(n-1))===0?Q(3*Math.log2(n)):null; },
  w:x=>{ const n=x.p, l=Math.log2(n); return W_r09inde5(Q(3*l),[['the width is taken to double each round, not the mass',l],['the mass factor is given, not the rounds',n*n*n],['one round is counted for each time of the width',n],['the mass is taken to go as the width squared',2*l]]); },
  ln:(x,p,r)=>'mass × '+qs(x)+'³ = '+Math.pow(x.p,3)+' = 2 to the power '+r+', so '+r});
sd('9·inde5.counts','9·inde5','grain widths, grain counts and width factors',()=>pick([pick([2,4,6,1,3]),pick([36,48,72,100,144,200,600]),pick([2,4,8,16])]));
//@st
const V_r09inde5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>9999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* deck-sizing: tonnes an hour of undersize to the deck area, over the base rate times every correction */
T('9·inde5.deck','9·inde5','tonnes an hour','square metres','the deck-sizing technique',
  q=>{ if(qf(q.v)>2000) return null; const c=pk([[28,[[Q(9,10),'0.9 for much oversize'],[Q(7,10),'0.7 for few fines'],[Q(9,10),'0.9 for a lower deck']]],[25,[[Q(4,5),'0.8 for much oversize'],[Q(1,2),'0.5 for few fines']]],[30,[[Q(3,4),'0.75 for few fines']]],[20,[[Q(9,10),'0.9 for a lower deck'],[Q(5,6),'5/6 for no water sprays']]],[40,[[Q(1,2),'0.5 for few fines'],[Q(4,5),'0.8 for a lower deck']]]]
      .filter(([b,cs])=>nice(qd(q.v,cs.reduce((a,z)=>qm(a,z[0]),Q(b)))))); return c?{b:c[0],cs:c[1]}:null; },
  p=>'that is the undersize a screen deck must pass, and the makers’ base rate for its opening is '+p.b+' tonnes an hour for each square metre; '+(p.cs.length===1?'one correction applies, ':'the corrections are ')+p.cs.map(z=>z[1]).join(', ')+', and the area is the undersize over the base rate times every correction: find the area in square metres',
  (p,x)=>qd(x,p.cs.reduce((a,z)=>qm(a,z[0]),Q(p.b))),
  (p,x)=>{ const m=p.cs.reduce((a,z)=>qm(a,z[0]),Q(1)), s=p.cs.reduce((a,z)=>qa(a,z[0]),Q(0)); return V_r09inde5(qd(x,qm(Q(p.b),m)),[[qd(x,Q(p.b)),'the corrections are left out'],[qd(x,qa(Q(p.b),s)),'the corrections are added to the base rate'],[qd(qm(x,m),Q(p.b)),'the corrections are multiplied onto the undersize, not the rate'],[qm(x,qm(Q(p.b),m)),'the undersize is multiplied by the rate']]); });
/* rising-air: the air speed for one cut to the air speed for another, the cut going as the root of the air speed */
T('9·inde5.air','9·inde5','metres a second','metres a second','the rising-air technique',
  q=>{ if(qf(q.v)>10) return null; const c=pk([['0.075','0.15',Q(2)],['0.1','0.05',Q(1,2)],['0.06','0.09',Q(3,2)],['0.1','0.2',Q(2)],['0.15','0.1',Q(2,3)]].filter(c=>nice(qm(q.v,qm(c[2],c[2]))))); return c?{a:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the rising air speed in a zigzag sorter that carries off stone grains under '+p.a+' mm; a small grain’s fall speed goes as its width squared, so the cut goes as the root of the air speed; the cut is to be '+p.b+' mm instead: find the new air speed in metres a second',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r09inde5(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the air speed is changed in step with the cut'],[qd(x,qm(p.k,p.k)),'the square is put upside down'],[qd(x,p.k),'the ratio is put upside down and not squared']]));
/* rising-air: the cut for stone grains to the cut for lighter grains, larger by the root of the density ratio */
T('9·inde5.light','9·inde5','micrometres','micrometres','the rising-air technique',
  q=>{ if(qf(q.v)>500) return null; const c=pk([['2,700','1,200',Q(3,2)],['2,400','600',Q(2)],['2,700','300',Q(3)],['2,000','500',Q(2)],['3,200','1,800',Q(4,3)]].filter(c=>nice(qm(q.v,c[2])))); return c?{h:c[0],l:c[1],k:c[2]}:null; },
  p=>'that is the cut size rising air makes on grains of a mineral of '+p.h+' kg a cubic metre; a lighter grain falls like a heavier one narrower by the root of the density ratio, so grains of '+p.l+' kg a cubic metre are cut larger by that root: find their cut size in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09inde5(qm(x,p.k),[[qm(x,qm(p.k,p.k)),'the density ratio is not rooted'],[qd(x,p.k),'the lighter grain is taken to be cut smaller'],[x,'the density is taken not to matter']]));
/* cage-sorter: the cut at one cage speed to the cut at another, the cut going as one over the turns */
T('9·inde5.cage','9·inde5','micrometres','micrometres','the cage-sorter technique',
  q=>{ if(qf(q.v)>200) return null; const c=pk([[150,200],[150,100],[120,180],[200,150],[100,150],[150,300]].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the cut size of a spinning cage sorter turning '+p.a+' times a minute; at the same air flow the cut goes as one over the turns, and the cage is set to turn '+p.b+' times a minute: find the new cut size in micrometres',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r09inde5(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'a faster cage is taken to cut coarser'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the fling’s square is carried into the cut'],[x,'the cut is taken to stay with the air flow alone']]));
//@src
S('9·inde5.s_feed','9·inde5','tonnes an hour','undersize to pass a screen',()=>{ const n=pk([60,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' plans a screen for crushed stone at '+AT()+' that must pass '+n+' tonnes an hour of undersize.'}; });
S('9·inde5.s_cut','9·inde5','micrometres','a sorter’s cut size',()=>{ const n=pk([24,30,32,40,45,60]), w=pk(WHO); return {v:Q(n),story:w+' samples the product of a cement sorter at '+AT()+': its cut size is '+n+' micrometres.'}; });
