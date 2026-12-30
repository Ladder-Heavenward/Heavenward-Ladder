/* 30·stat23 How Do You Rank Players Who Never Met? (statistics, rung 30). Techniques: challenge-place, margin-fit, win-share,
   strength-share, sure-rating.
   Numbers only from the page: challenge up to two places above, a newcomer at the foot climbing two places a win; one line a
   player, games times strength less the opponents' strengths equals the net margin, strengths fixed to add to 0 (Evita met all
   three: 4r = 4); win share (1 + w)/(2 + n); the chance one beats another is the first's share of the two strengths;
   sureness adds, 1/RD′² = 1/RD² + 1/d².
   Ratings, margins and strengths are plain numbers, so number links only. No link: the rating update and the logistic curve
   give tenths of powers of ten (1/(1 + 10^0.5)), not exact; the idle spread √(50² + 10 · 1200) is not exact. */
//@nl
const W_r30stat23=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30stat23=v=>{ if(!v||v.p<0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* challenge-place: a newcomer at the foot of n places, climbing up to two places a win, needs ⌈(n − 1)/2⌉ wins to the top */
nl('30·stat23.climb',{cite:'the challenge-place technique',mk:()=>({}),
  say:(p,x,nm)=>'a club keeps its players in a column of '+nm+' places, and a player may challenge someone up to two places above and take that place on a win; give the fewest wins that bring a newcomer from the foot to the top',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(Math.ceil((n-1)/2)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil((n-1)/2); return W_r30stat23(Q(r),[['each win is taken to climb one place',n-1],['the odd place left at the end is forgotten',Math.floor((n-1)/2)],['the foot is counted as a place to climb',Math.ceil(n/2)],['every place is counted as a win',n]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) places to climb, two a win, rounded up: '+r});
/* margin-fit: a player who met each of the other N − 1 once, strengths fixed to add to 0, has N r = net margin */
nl('30·stat23.fit',{cite:'the margin-fit technique',mk:()=>({N:pick([3,4,5,6])}),
  say:(p,x,nm)=>'in a club of '+p.N+' players, one has met each of the others once and has a net score margin of '+nm+'; the strengths are fitted to the margins by least squares and fixed to add to 0: give that player’s strength',
  f:(x,p)=>qpos(x)?qd(x,Q(p.N)):null,
  w:(x,p)=>W_r30stat23(qd(x,Q(p.N)),[['the opponents’ strengths are taken as 0, so the margin is shared over the games',qd(x,Q(p.N-1))],['the net margin is taken as the strength',x],['the margin is halved, as for one game between two',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>(p.N-1)+'r − (0 − r) = '+qs(x)+', so r = '+qs(x)+' ÷ '+p.N+' = '+r});
/* win-share: with a flat belief before, w wins and l losses give (1 + w)/(2 + w + l) */
nl('30·stat23.flat',{cite:'the win-share technique',mk:()=>({l:pick([0,1,2,3])}),
  say:(p,x,nm)=>'a player has won '+nm+' games and lost '+p.l+'; with a flat belief before, rate the player by one more than the wins over two more than the games: give the rating',
  f:(x,p)=>{ const w=wh(x); return w&&w>=1&&w<=60?Q(1+w,2+w+p.l):null; },
  w:(x,p)=>{ const w=wh(x); return W_r30stat23(Q(1+w,2+w+p.l),[['the plain win share is given, with no belief before',Q(w,w+p.l)],['one is added to the games, not two',Q(1+w,1+w+p.l)],['two are added to the wins as well as the games',Q(2+w,2+w+p.l)]]); },
  ln:(x,p,r)=>'(1 + '+qs(x)+') ÷ (2 + '+qs(x)+' + '+p.l+') = '+r});
/* strength-share: the chance one beats another is the first's share of the two strengths */
nl('30·stat23.share',{cite:'the strength-share technique',mk:()=>({s:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a player of strength '+nm+' meets one of strength '+p.s+', and the chance one beats the other is that one’s share of the two strengths: give the chance the first wins',
  f:(x,p)=>qpos(x)?qd(x,qa(x,Q(p.s))):null,
  w:(x,p)=>W_r30stat23(qd(x,qa(x,Q(p.s))),[['the other player’s share is given',qd(Q(p.s),qa(x,Q(p.s)))],['the strengths are put one over the other, not as a share',qd(x,Q(p.s))],['the gap in strength is put over the total',qlt(Q(p.s),x)?qd(qsub(x,Q(p.s)),qa(x,Q(p.s))):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.s+') = '+r});
/* sure-rating: sureness adds, 1/RD′² = 1/RD² + 1/d², with the game's width d a fixed share of RD */
nl('30·stat23.sure',{cite:'the sure-rating technique',mk:()=>pick([{k:Q(4,3),t:'four thirds as wide'},{k:Q(3,4),t:'three quarters as wide'}]),
  say:(p,x,nm)=>'a rating has spread width '+nm+', and one game alone gives a width '+p.t+'; sureness, one over the square of the width, adds: give the width after the game',
  f:(x,p)=>{ if(!qpos(x)) return null; const d=qm(x,p.k), s=qa(qm(x,x),qm(d,d)); return R_r30stat23(qd(qm(qm(x,x),qm(d,d)),s)); },
  w:(x,p)=>{ const d=qm(x,p.k), s=qa(qm(x,x),qm(d,d)), r=R_r30stat23(qd(qm(qm(x,x),qm(d,d)),s)); return W_r30stat23(r,[['the widths themselves are combined, not their squares',qd(qm(x,d),qa(x,d))],['the squares are added, so the width grows',R_r30stat23(s)],['the two widths are averaged',qm(qa(x,d),Q(1,2))]]); },
  ln:(x,p,r)=>{ const d=qm(x,p.k); return 'the game’s width '+qs(d)+'; 1/RD′² = 1/'+qs(x)+'² + 1/'+qs(d)+'²: RD′ = '+r; }});
sd('30·stat23.counts','30·stat23','places, margins, wins, strengths and widths',()=>pick([pick([5,7,8,10,12,20]),pick([2,3,4,6,8,9,12]),pick([30,60,90,120,150,160,200,300])]));
