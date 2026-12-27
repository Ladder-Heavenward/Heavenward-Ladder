/* 6·eng3 How Do We Plan a Picnic? (engineering). Techniques: need, worth-for-weight, store, delight.
   Numbers only from the page: a kit with room for 500 g, items' grams and scores (gloves 20 g scoring 4 ... splint 300 g scoring 10),
   score for each 100 g; a raft for 12 people, about a litre and a half of water and one day's food each a day; a raffle of 200
   tickets at 2, half kept for prizes. Cases in the links are made-up teaching numbers.
   No link: the need technique marks which needs each item meets and picks items, a choice among items, not an amount. */
//@nl
const W3_r06eng3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06eng3=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* worth-for-weight: score for each 100 g */
nl('6·eng3.per',{cite:'the worth-for-weight technique',mk:()=>({s:pick([2,3,4,5,6,7,8,9,10])}),
  say:(p,x,nm)=>'a candidate for a kit weighs '+nm+' grams and is given a score of '+p.s+'; give its worth for its weight, its score for each 100 g',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(5))?OK_r06eng3(qd(Q(100*p.s),x)):null,
  w:(x,p)=>W3_r06eng3(qd(Q(100*p.s),x),[['the score is taken alone, as if the top score packed first',Q(p.s)],['the score for each gram is given, not for each 100 g',qd(Q(p.s),x)],['the weight is divided by the score',qd(x,Q(p.s))],['the score is multiplied by the weight in hundreds of grams',qm(Q(p.s),qd(x,Q(100)))]]),
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' × 100 = '+r});
/* delight: the prize money, a set share of what the tickets bring in */
nl('6·eng3.prizes',{cite:'the delight technique',mk:()=>({c:pick([1,2,3,5]),h:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a raffle sells '+nm+' tickets at '+p.c+' each and keeps '+(p.h===2?'half':p.h===3?'a third':'a quarter')+' of what comes in for prizes; give the money for prizes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n*p.c<=9999?OK_r06eng3(Q(n*p.c,p.h)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06eng3(Q(n*p.c,p.h),[['the share kept is forgotten: all of it goes on prizes',n*p.c],['the ticket price is forgotten',Q(n,p.h)],['the share left over is given, not the share kept',Q(n*p.c*(p.h-1),p.h)],['the price is divided, not multiplied',Q(n,p.c*p.h)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.c+' ÷ '+p.h+' = '+r});
sd('6·eng3.counts','6·eng3','tickets and grams',()=>pick([pick([100,120,200,240,300]),pick([15,20,40,50,60,100,120,300])]));
//@st
const S_r06eng3=(a,b)=>qa(a,qn(b)), E_r06eng3=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06eng3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||E_r06eng3(v,r)||o.some(z=>E_r06eng3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* store: people to litres of water, people times days times a litre and a half */
T('6·eng3.water','6·eng3','people','litres','the store technique',
  (q,c)=>q.v.q===1&&q.v.p>=2&&q.v.p<=200?{d:pk([1,2,3,4,5])}:null,
  p=>'those people are to be kept for '+p.d+' '+(p.d===1?'day':'days')+' adrift, each needing about a litre and a half of water a day, and a store is sized as people times days times what each uses in a day: find the water to pack in litres',
  (p,x)=>qm(x,Q(3*p.d,2)),
  (p,x)=>V3_r06eng3(qm(x,Q(3*p.d,2)),[[qm(x,Q(3,2)),'the days are left out'],[qm(x,Q(p.d)),'each person is given one litre a day'],[qm(x,Q(3*p.d)),'two of everything is packed, even the stores'],[qa(x,Q(3*p.d,2)),'the people are added, not multiplied']]));
/* worth-for-weight: grams packed to the room left in the kit */
T('6·eng3.left','6·eng3','grams','grams','the worth-for-weight technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)) return null; const R=pk([500,750,1000,2000].filter(R=>R>qf(q.v)&&R<=6*qf(q.v))); return R?{R}:null; },
  p=>'that is the weight packed, down the list by worth for its weight, into a kit with room for '+p.R+' grams; before closing it, check the room left for one more small item: find that room in grams',
  (p,x)=>S_r06eng3(Q(p.R),x),
  (p,x)=>V3_r06eng3(S_r06eng3(Q(p.R),x),[[qa(Q(p.R),x),'the packed weight is added to the room'],[x,'the packed weight is taken as the room left'],[qd(Q(p.R),x),'the room is divided by the packed weight'],[Q(p.R),'the whole room is taken as still free']]),{par:1});
//@src
S('6·eng3.s_crew','6·eng3','people','a boat’s crew',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' packs a life raft’s locker for a boat at '+AT()+' that carries '+n+' people.'}; });
S('6·eng3.s_kit','6·eng3','grams','a first-aid kit packed',()=>{ const n=pk([185,250,320,400,465]), w=pk(WHO); return {v:Q(n),story:w+' weighs a first-aid kit packed for a hill walk at '+AT()+': '+n+' grams.'}; });
