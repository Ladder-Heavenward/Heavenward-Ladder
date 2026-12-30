/* 32·math What Can Frequencies Prove About Shapes? (mathematics, rung 32). Techniques: midpoint-polygon, sway-bound, rope-and-area,
   fold, blended-boxes, side-tone, quarter-turn, part-turn.
   No amount with a unit beyond the page's own sketches, so number links only, on what the page computes: the midpoint step
   multiplies the mth coefficient by a number of size |cos(πm/n)| (1/2 for a triangle); a slope multiplies the nth coefficient by in,
   so its energy by n²; a square pen of rope L holds L²/16 (20 m: 25 m²); side tones at the carrier ± n times the wobble's speed,
   the family running to about β + 1 each side; a transform is a quarter turn, four make the identity; a chirp of slope c turns
   into one of slope −1/c. Whole numbers and small fractions throughout.
   No link: the fold and blended-boxes techniques end in π/2 or in sums whose denominators run past twelve; the circle's L²/(4π)
   and the level-crossing of energies are not rational; the quarter-turn partner turns cosines into sines, not numbers into numbers. */
//@nl
const W_r32math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32math=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* midpoint-polygon: on a triangle each turning m = 1, 2 is multiplied by a number of size 1/2 a round */
nl('32·math.mid',{cite:'the midpoint-polygon technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a triangle’s corners, as complex numbers, have a first stepped coefficient of size '+nm+'; the midpoint step multiplies it by (1 + ω)/2, of size |cos(π/3)| = 1/2: give its size after '+p.k+' round'+(p.k===1?'':'s'),
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(x,Q(Math.pow(2,p.k))); return OK_r32math(r)?r:null; },
  w:(x,p)=>W_r32math(qd(x,Q(Math.pow(2,p.k))),[['the halving is taken once for all the rounds',qd(x,Q(2))],['the rounds are taken to divide, not to halve again',qd(x,Q(2*p.k))],['the size is taken to be kept, like the average corner',x],['one round too many is counted',qd(x,Q(Math.pow(2,p.k+1)))]]),
  ln:(x,p,r)=>qs(x)+' × (1/2)'+['','','²','³'][p.k]+' = '+r});
/* sway-bound: a wave of average 0 made only of the turnings n = ±k: its slope has k² times its energy */
nl('32·math.sway',{cite:'the sway-bound technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a wave that repeats every 2π, with average 0, is made only of the turnings n = ±'+p.k+', and its energy is '+nm+'; a slope multiplies the nth coefficient by in: give the energy of its slope',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(p.k*p.k)); return OK_r32math(r)?r:null; },
  w:(x,p)=>W_r32math(qm(x,Q(p.k*p.k)),[['the coefficient is multiplied by n but its energy is not squared',qm(x,Q(p.k))],['the slope is taken to divide by n²',qd(x,Q(p.k*p.k))],['both turnings are counted twice',qm(x,Q(2*p.k*p.k))],['the slope is taken to keep the energy',x]]),
  ln:(x,p,r)=>'Σ n²|c_n|² = '+p.k+'² × '+qs(x)+' = '+r});
/* rope-and-area: a square pen of rope L holds L²/16, less than the circle's L²/(4π) */
nl('32·math.square',{cite:'the rope-and-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a rope '+nm+' metres long is laid out as a square pen, a shape the circle beats; give the square metres it holds',
  f:x=>{ const n=wh(x); if(!n||n<=0) return null; const r=Q(n*n,16); return OK_r32math(r)?r:null; },
  w:x=>{ const n=wh(x); return W_r32math(Q(n*n,16),[['the rope is taken as one side',Q(n*n)],['the side is taken as half the rope',Q(n*n,4)],['the rope is quartered but not squared',Q(n,4)]]); },
  ln:(x,p,r)=>'side '+qs(x)+'/4, area ('+qs(x)+'/4)² = '+r});
/* side-tone: a wobble of β spreads the family about β + 1 tones each side, a band of 2(β + 1) wobble speeds */
nl('32·math.band',{cite:'the side-tone technique',mk:()=>({m:pick([2,3,5,10])}),
  say:(p,x,nm)=>'a tone’s phase wobbles by β = '+nm+' at a speed of '+p.m+' turns a second; the side tones fall fast once |n| passes β + 1: give the width of the family, in turns a second, from the last strong tone below to the last above',
  f:(x,p)=>{ const b=wh(x); if(!b||b<=0||b>40) return null; const r=Q(2*(b+1)*p.m); return OK_r32math(r)?r:null; },
  w:(x,p)=>{ const b=wh(x); return W_r32math(Q(2*(b+1)*p.m),[['one side only is counted',Q((b+1)*p.m)],['the 1 is left out of β + 1',Q(2*b*p.m)],['the family is taken as ±1 wobble only',Q(2*p.m)]]); },
  ln:(x,p,r)=>'2('+qs(x)+' + 1) × '+p.m+' = '+r});
/* side-tone: the nth side tone above the carrier, at the carrier + n times the wobble's speed */
nl('32·math.tone',{cite:'the side-tone technique',mk:()=>({n:pick([1,2,3]),m:pick([5,10,20])}),
  say:(p,x,nm)=>'a carrier at '+nm+' turns a second has its phase wobbled at '+p.m+' turns a second; give the speed of the '+['','first','second','third'][p.n]+' side tone above it',
  f:(x,p)=>{ const c=wh(x); if(!c||c<=p.n*p.m) return null; const r=Q(c+p.n*p.m); return OK_r32math(r)?r:null; },
  w:(x,p)=>{ const c=wh(x); return W_r32math(Q(c+p.n*p.m),[['the side tone below is given',Q(c-p.n*p.m)],['the tones are taken one wobble apart whatever n',Q(c+p.m)],['the speeds are multiplied',Q(c*p.n)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.n+' × '+p.m+' = '+r});
/* part-turn: the transform is a quarter turn, and four quarter turns are the identity */
nl('32·math.back',{cite:'the part-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'a signal is sent through the transform '+nm+' times, each a quarter turn of its time and frequency picture; give the fewest more times that bring it back to itself',
  f:x=>{ const n=wh(x); if(!n||n<=0||n%4===0) return null; return Q(4-n%4); },
  w:x=>{ const n=wh(x); return W_r32math(Q(4-n%4),[['the quarter turns already done are given',Q(n%4)],['a full four more is always taken',Q(4)],['a whole cycle too many is counted',Q(8-n%4)]]); },
  ln:(x,p,r)=>'4 − ('+qs(x)+' mod 4) = '+r});
/* part-turn: a chirp of slope c turns into a chirp of slope −1/c; the size of the new slope */
nl('32·math.chirp',{cite:'the part-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'a chirp’s pitch climbs at a slope of '+nm+' against time; the transform turns its line a quarter turn into a chirp of slope −1/c: give the size of the new slope',
  f:x=>x&&x.p>0&&x.p<=12?qd(Q(1),x):null,
  w:x=>W_r32math(qd(Q(1),x),[['the slope is kept',x],['the slope is also divided by the four quarter turns of a cycle',qd(Q(1),qm(x,Q(4)))],['the square is taken',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'|−1/c| = 1/'+qs(x)+' = '+r});
sd('32·math.seed','32·math','sizes, energies, rope lengths and counts',()=>pick([pick([1,2,4,8,12]),pick([4,8,12,16,20,24]),pick([1,2,3,5,6]),pick([Q(1,2),Q(3,2),Q(1,3)])]));
