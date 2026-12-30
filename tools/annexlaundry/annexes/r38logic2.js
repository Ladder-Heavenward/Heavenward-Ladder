/* 38·logic2 Can a Game Decide What Is True? (predicate logic). Techniques: truth-game, copy-game, cannot-say, shrinking-interval.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with.
   Numbers only from the page: a claimant's plan at a some under an every is a chooser, one answer for each member the doubter may
   name; two rows of at least 2ⁿ − 1 posts each agree to depth n (rows of 7 and 8 hold three rounds); rows of 2ⁿ and 2ⁿ + 1 posts
   agree to depth n; each of Evita's intervals is at most half as long as the one before it.
   All four techniques linked. */
//@nl
const W_r38logic2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* truth-game: a plan for the claimant at a some under one every names one partner for each member the doubter may pick: W^D plans */
const C_r38logic2_plans=(d,w)=>[['one choice is counted for each member and partner, so the two counts are multiplied',d*w],['the power is turned round',Math.pow(d,w)],['the two counts are added',d+w],['one answer is taken to serve every member',w]];
nl('38·logic2.plans',{cite:'the truth-game technique',mk:()=>({w:pick([2,3])}),
  say:(p,x,nm)=>'a claim says every one of '+nm+' members has some partner among '+p.w+'; a plan for the claimant names a partner for each member the doubter may pick; give how many such plans there are',
  f:(x,p)=>{ const d=wh(x); if(!(d>=2)||Math.pow(p.w,d)>999) return null; const r=Q(Math.pow(p.w,d)); return W_r38logic2(r,C_r38logic2_plans(d,p.w)).length===3?r:null; },
  w:(x,p)=>{ const d=wh(x); return W_r38logic2(Q(Math.pow(p.w,d)),C_r38logic2_plans(d,p.w)); },
  ln:(x,p,r)=>'one partner chosen for each member: '+p.w+' to the power '+qs(x)+' = '+r});
/* copy-game: two rows of at least 2ⁿ − 1 posts each hold for n rounds */
const C_r38logic2_rows=n=>[['the 1 is not taken off 2ⁿ',Math.pow(2,n)],['2 is raised to one less than the rounds',Math.pow(2,n-1)],['the posts are taken to grow by two a round, not to double',2*n-1],['one round too many is counted',Math.pow(2,n+1)-1],['the rounds themselves are taken as the posts',n]];
nl('38·logic2.rows',{cite:'the copy-game technique',mk:()=>({}),
  say:(p,x,nm)=>'a copy game on two rows of posts, with “left of” the only mark, is to last '+nm+' rounds; give the fewest posts each row needs for the copier to be sure to hold',
  f:x=>{ const n=wh(x); return n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r38logic2(Q(Math.pow(2,n)-1),C_r38logic2_rows(n)); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+', less 1 = '+r});
/* copy-game: rows of at least p posts each are sure to agree to the depth n with 2ⁿ − 1 ≤ p */
const D_r38logic2=p=>{ let n=0; while(Math.pow(2,n+1)-1<=p) n++; return n; };
const C_r38logic2_depth=p=>{ const n=D_r38logic2(p); let l=0; while(Math.pow(2,l+1)<=p) l++; return [['the rows are taken to need 2ⁿ posts, not 2ⁿ − 1',l],['one more round is counted than the posts allow',n+1],['the last round is not counted',n-1],['the rounds are taken to grow with the posts, two posts a round',Math.floor(p/2)],['each post is taken as a round',p]]; };
nl('38·logic2.depth',{cite:'the copy-game technique',mk:()=>({}),
  say:(p,x,nm)=>'two rows of posts, with “left of” the only mark, have at least '+nm+' posts each; give the greatest depth to which they are sure to agree, by the copy game',
  f:x=>{ const p=wh(x); if(!(p>=3)||p>999) return null; const r=Q(D_r38logic2(p)); return W_r38logic2(r,C_r38logic2_depth(p)).length===3?r:null; },
  w:x=>{ const p=wh(x); return W_r38logic2(Q(D_r38logic2(p)),C_r38logic2_depth(p)); },
  ln:(x,p,r)=>'the largest n with 2ⁿ − 1 at most '+qs(x)+' is '+r});
/* cannot-say: rows of 2ⁿ and 2ⁿ + 1 posts agree to depth n, one even and one odd, so no statement says "an even number" */
const C_r38logic2_par=n=>[['the odd row, 2ⁿ + 1, is given',Math.pow(2,n)+1],['the gap rule’s 2ⁿ − 1 is given, an odd count',Math.pow(2,n)-1],['the rows are taken to grow by two a round',2*n],['2 is raised to one more than the depth',Math.pow(2,n+1)]];
nl('38·logic2.even',{cite:'the cannot-say technique',mk:()=>({}),
  say:(p,x,nm)=>'to show that no statement of depth '+nm+' says “an even number of posts”, take two rows of 2ⁿ and 2ⁿ + 1 posts, n the depth; give the posts in the even row',
  f:x=>{ const n=wh(x); return n>=2&&n<=8?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r38logic2(Q(Math.pow(2,n)),C_r38logic2_par(n)); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* shrinking-interval: each of the second player's intervals is at most half as long as the one it sits in */
const C_r38logic2_half=(x,k)=>[['the first player’s turns are taken to halve too',qd(x,Q(Math.pow(2,2*k)))],['the first of the turns is not counted',qd(x,Q(Math.pow(2,k-1)))],['halving k times is taken as dividing by 2k',qd(x,Q(2*k))],['one turn too many is counted',qd(x,Q(Math.pow(2,k+1)))]];
nl('38·logic2.half',{cite:'the shrinking-interval technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'in a shrinking-interval game the first interval is '+nm+' long, and each interval the second player marks is at most half as long as the one it sits in; give the longest the interval can be after the second player’s '+(p.k===2?'second':p.k===3?'third':'fourth')+' turn',
  f:(x,p)=>{ if(!(x&&x.p>0)) return null; const r=qd(x,Q(Math.pow(2,p.k))); return r.q<=12&&r.p<=999&&W_r38logic2(r,C_r38logic2_half(x,p.k)).length===3?r:null; },
  w:(x,p)=>W_r38logic2(qd(x,Q(Math.pow(2,p.k))),C_r38logic2_half(x,p.k)),
  ln:(x,p,r)=>qs(x)+' ÷ 2 to the power '+p.k+' = '+r});
sd('38·logic2.counts','38·logic2','rounds, posts, members and lengths',()=>pick([pick([2,3,4,5,6]),pick([3,7,8,15,16,31]),pick([4,8,12,16,24])]));
