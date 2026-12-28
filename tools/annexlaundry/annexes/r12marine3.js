/* 12·marine3 How Many Compartments Can Flood? (boats and ships, rung 12). Techniques: watertight-wall, floodable-length,
   room-spacing, listing, survival-score, flooded-cell. Numbers only from the page: sea water 1.025 t a cubic metre; a wall 18 m wide
   to a wall deck 8 m up, mean push half the foot's, about 590 t; a ship 120 m long, 6 m deep, last line 8 m up, 0.85 open to the
   sea, floodable length about 35 m; room factors 1, a half, a third; 120 t of sea 6 m off the middle, a ship of 6120 t with a gap of
   0.6 m, a lean share near 0.2; chances 0.25 × 0.9 and the like; a pontoon 2.5 m out of the water, a metre kept for waves, 0.2 m a
   cell, 7 cells. Other ships, walls, tanks and pontoons are made-up cases. All techniques linked. */
//@nl
const F_r12m3=a=>a.p/a.q;
const W_r12marine3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* survival-score: of 100 damaged hulls, those holed at one stretch times the chance of living through it */
nl('12·marine3.score',{cite:'the survival-score technique',mk:()=>({k:pick([3,6,9,10,7])}),
  say:(p,x,nm)=>'records show that of every 100 ships damaged, '+nm+' are holed at one stretch of the hull, and a design holed there lives through it '+p.k+' times in 10; give that stretch’s part of the survival score, in hundredths',
  f:(x,p)=>{ const n=wh(x); return n&&n<=100?qm(x,Q(p.k,10)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r12marine3(qm(x,Q(p.k,10)),[['the chance of surviving is left out',x],['the chance of that damage is left out',Q(10*p.k)],['the two chances are added, not multiplied',Q(n+10*p.k)],['the chance of not surviving is used',qm(x,Q(10-p.k,10))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'/10 = '+r});
/* flooded-cell: the height out of the water less a metre for waves, over the sinking a cell */
nl('12·marine3.cells',{cite:'the flooded-cell technique',mk:()=>({s:pick([Q(1,5),Q(1,4),Q(1,2),Q(1,10)])}),
  say:(p,x,nm)=>'a sealed pontoon stands '+nm+' m out of the water, a metre is kept for storm waves, and each flooded cell sinks it '+qs(p.s)+' m; give how many cells it may lose, if they lie evenly',
  f:(x,p)=>{ if(!(qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(30)))) return null; const r=Math.floor((x.p-x.q)*p.s.q/(x.q*p.s.p)+1e-9); return r>=1&&r<=999?Q(r):null; },
  w:(x,p)=>{ const fl=v=>Q(Math.floor(v.p/v.q+1e-9)); return W_r12marine3(fl(qd(qsub(x,Q(1)),p.s)),[['no metre is kept for the waves',fl(qd(x,p.s))],['the height is multiplied by the sinking a cell',qm(qsub(x,Q(1)),p.s)],['the count is rounded up, so the last cell takes the pontoon past the margin',Q(Math.ceil(F_r12m3(qd(qsub(x,Q(1)),p.s))-1e-9))],['the metre is kept twice, once each end',fl(qd(qsub(x,Q(2)),p.s))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ '+qs(p.s)+', rounded down = '+r});
sd('12·marine3.counts','12·marine3','pontoon heights and damage counts',()=>pick([pick([Q(5,2),Q(3),Q(7,2),Q(4),Q(9,2),Q(5)]),pick([10,20,25,30,40,50])]));
//@st
const D_r12marine3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r12marine3=a=>a.p/a.q, qlt0=(a,b)=>a.p*b.q<b.p*a.q;
const SI_r12marine3=v=>{ if(!v||!(v.p>0)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r12marine3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r12marine3(v)>99999||qe(v,r)||(si&&!SI_r12marine3(v))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* watertight-wall: the wall deck's height to the push on a wall across the hull, 1.025 × h²/2 × width, in tonnes */
T('12·marine3.wall','12·marine3','metres','tonnes','the watertight-wall technique',
  (q,c)=>{ const h=F_r12marine3(q.v); if(q.v.q>4||h<1||h>60) return null; const B=pk([18,12,20,24,16,10,8,6].filter(B=>{ const v=qm(Q(41,40),qm(qd(qm(q.v,q.v),Q(2)),Q(B))); return nice(v)&&F_r12marine3(v)<=99999; })); return B?{B}:null; },
  p=>'that is the height of the wall deck above the keel, and a watertight wall across a hull '+p.B+' m wide must hold the sea to that deck with the room beside it flooded; sea water is 1.025 t a cubic metre, so the push on each square metre grows from nothing at the deck to 1.025 t a metre of depth at the foot, the mean half that: find the push on the whole wall, in tonnes',
  (p,x)=>qm(Q(41,40),qm(qd(qm(x,x),Q(2)),Q(p.B))),
  (p,x)=>V_r12marine3(qm(Q(41,40),qm(qd(qm(x,x),Q(2)),Q(p.B))),[[qm(Q(41,40),qm(qm(x,x),Q(p.B))),'the foot’s push is taken over the whole face'],[qm(Q(41,40),qm(qd(x,Q(2)),Q(p.B))),'the height is counted once, as depth but not as the wall’s face'],[qm(qd(qm(x,x),Q(2)),Q(p.B)),'fresh water’s tonne a cubic metre is used for the sea'],[qm(Q(41,40),qm(qd(qm(x,x),Q(4)),Q(p.B))),'the mean is halved again']]));
/* floodable-length: the ship's length to the floodable length amidships, L(1 − T/D) over the share open to the sea */
T('12·marine3.flood','12·marine3','metres','metres','the floodable-length technique',
  q=>{ const L=F_r12marine3(q.v); if(L<20||L>400) return null; const c=pk([[6,8,Q(17,20)],[6,8,Q(3,5)],[5,8,Q(3,4)],[6,9,Q(2,3)],[4,6,Q(5,6)],[6,10,Q(4,5)],[7,10,Q(3,5)]].filter(([T,D,m])=>{ const v=qd(qm(q.v,Q(D-T,D)),m); return SI_r12marine3(v)&&nice(v); })); return c?{T:c[0],D:c[1],m:c[2]}:null; },
  p=>'that is the length of a ship, taken as a box with upright sides, floating '+p.T+' m deep with her last line '+p.D+' m above the keel; a room amidships, cargo filling all but '+D_r12marine3(p.m)+' of it, may flood, and the length still holding her up times the new draught must equal her whole length times the old: find the floodable length amidships, in metres',
  (p,x)=>qd(qm(x,Q(p.D-p.T,p.D)),p.m),
  (p,x)=>V_r12marine3(qd(qm(x,Q(p.D-p.T,p.D)),p.m),[[qm(x,Q(p.D-p.T,p.D)),'the share open to the sea is left out, as if the room were empty'],[qm(x,Q(p.T,p.D)),'the length that must still hold her up is given'],[qm(qm(x,Q(p.D-p.T,p.D)),p.m),'the length lost is multiplied by the share open to the sea, not divided'],[qd(qm(x,Q(p.D-p.T,p.T)),p.m),'the draughts are divided the wrong way round']],1));
/* room-spacing: the floodable length to the greatest room length, times the room factor */
T('12·marine3.room','12·marine3','metres','metres','the room-spacing technique',
  q=>{ const k=pk([2,3].filter(k=>SI_r12marine3(qd(q.v,Q(k)))&&nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the floodable length at the middle of a room, and the owners want the ship to stay above her last line with any '+(p.k===2?'two':'three')+' neighbouring rooms flooded, a room factor of '+(p.k===2?'a half':'a third')+': find the greatest length that room may be, in metres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r12marine3(qd(x,Q(p.k)),[[x,'each room is allowed the whole floodable length'],[qm(x,Q(p.k)),'the length is multiplied by the number of rooms'],[qd(x,Q(p.k*p.k)),'the factor is squared'],[qd(x,Q(p.k+1)),'one room too many is counted']],1));
/* listing: tonnes of sea in a side tank to how far the low deck edge drops, lean share times half the width */
T('12·marine3.list','12·marine3','tonnes','metres','the listing technique',
  q=>{ const w=F_r12marine3(q.v); if(w<5||w>1000) return null; const c=pk([[6,6000,Q(3,5),18],[5,4000,Q(1,2),16],[8,8000,Q(1),20],[6,3000,Q(1,2),12],[4,5000,Q(2,5),20]].filter(([d,W,g,B])=>{ const l=qd(qm(q.v,Q(d)),qm(Q(W),g)), v=qm(l,Q(B,2)); return qlt0(l,Q(1,4))&&SI_r12marine3(v)&&nice(v); })); return c?{d:c[0],W:c[1],g:c[2],B:c[3]}:null; },
  p=>'that is sea that floods a side tank '+p.d+' m out from the middle of a ship '+p.B+' m wide, which weighs '+p.W.toLocaleString('en-US')+' t flooded and has a stability gap of '+D_r12marine3(p.g)+' m in that state; she lists by a lean share of the water’s weight times its distance off the middle over her weight times her gap, and the deck edge drops by the lean share times its distance from the middle: find how far the low deck edge drops, in metres',
  (p,x)=>qm(qd(qm(x,Q(p.d)),qm(Q(p.W),p.g)),Q(p.B,2)),
  (p,x)=>V_r12marine3(qm(qd(qm(x,Q(p.d)),qm(Q(p.W),p.g)),Q(p.B,2)),[[qm(qd(qm(x,Q(p.d)),qm(Q(p.W),p.g)),Q(p.B)),'the whole width is used, not the distance from the middle'],[qm(qd(qm(x,Q(p.d)),Q(p.W)),Q(p.B,2)),'the stability gap is left out'],[qd(qm(x,Q(p.d)),qm(Q(p.W),p.g)),'the lean share is given, not the drop'],[qm(qd(x,qm(Q(p.W),p.g)),Q(p.B,2)),'the water’s distance off the middle is left out']],1));
//@src
S('12·marine3.s_ship','12·marine3','metres','a ship’s length',()=>{ const n=pk([96,100,120,150,160,180]), w=pk(WHO); return {v:Q(n),story:w+' lays out the watertight walls of a new cargo ship at '+AT()+': she is '+n+' m long.'}; });
S('12·marine3.s_deck','12·marine3','metres','a wall deck',()=>{ const n=pk([6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' checks the walls across a hull at '+AT()+': the wall deck is '+n+' m above the keel.'}; });
S('12·marine3.s_flood','12·marine3','tonnes','sea in a side tank',()=>{ const n=pk([60,90,120,150,160,200]), w=pk(WHO); return {v:Q(n),story:w+' works out the sea let into a holed side tank at '+AT()+': '+n+' tonnes.'}; });
