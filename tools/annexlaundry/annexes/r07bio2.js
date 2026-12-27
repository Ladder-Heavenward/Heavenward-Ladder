/* 7·bio2 How Sure Is a DNA Match? (genetics). Techniques: pair, stranger-chance, source, father, shared-length, number-list, gap-count, score.
   Numbers only from the page: shares 1 in 10, 1 in 5, 1 in 4, 1 in 20; pair chances 1 in 25, 16, 20, 10, 8; a brother matches a place
   with chance a quarter; father index (1/2) ÷ share, one over the share for a man with two copies; indices 10, 4, 8, 2.5;
   about 7,000 map units from one parent, a half for each handing; same-source rate 9 in 10, stranger rate 1 in 100,000.
   Rung 7: fractions and powers as the page uses them.
   No link: the number-list technique compares lists for equality (no amount comes out of it); the gap-count technique counts the
   places where two given lists differ, which needs the lists themselves, not a number in hand. */
//@nl
const W3_r07bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pair: a stranger carries a pair of two different copies with chance share × share × 2; given as 1 in N */
nl('7·bio2.pair',{cite:'the pair technique',mk:()=>({k:pick([2,4,5,10,20])}),
  say:(p,x,nm)=>'at one place 1 in '+nm+' copies in a town have one repeat count and 1 in '+p.k+' have another; give N, where a stranger carries the pair of those two different copies with chance 1 in N',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=100&&(n*p.k)%2===0?Q(n*p.k/2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio2(Q(n*p.k/2),[['the pair is not doubled, though either parent may give either copy',n*p.k],['the chance is halved instead of doubled',2*n*p.k],['the two shares are added, not multiplied',n+p.k]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' × 1/'+p.k+' × 2 = 1/'+r+', so 1 in '+r});
/* pair: a pair of two equal copies has one way only, share squared */
nl('7·bio2.same',{cite:'the pair technique',mk:()=>({}),
  say:(p,x,nm)=>'at one place 1 in '+nm+' copies in a town have a certain repeat count; give N, where a stranger carries two copies of it with chance 1 in N',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r07bio2(Q(n*n),[['one copy is counted, not the pair',n],['the equal pair is doubled as if it had two ways',n*n/2],['the share is doubled, not squared',2*n]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' × 1/'+qs(x)+' = 1/'+r});
/* stranger-chance: places handed down separately multiply */
nl('7·bio2.places',{cite:'the stranger-chance technique',mk:()=>({k:pick([4,5,8,10,16,20,25])}),
  say:(p,x,nm)=>'a profile matches a stranger with chance 1 in '+nm+' over the places read so far, and one more place, on another chromosome, has a pair chance of 1 in '+p.k+'; give N, where a stranger matches all of them with chance 1 in N',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio2(Q(n*p.k),[['the places are added, not multiplied',n+p.k],['only the rarer place is kept',Math.max(n,p.k)],['the new place is taken to halve the chance, whatever its pair chance',2*n]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' × 1/'+p.k+' = 1/'+r});
/* stranger-chance: a brother shares both copies at a place with chance a quarter */
nl('7·bio2.brother',{cite:'the stranger-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'a brother shares both copies at a place with chance a quarter, and a profile is read at '+nm+' places on different chromosomes; give N, where he matches at all of them with chance at least 1 in N',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=4?Q(Math.pow(4,n)):null; },
  w:x=>{ const n=wh(x); return W3_r07bio2(Q(Math.pow(4,n)),[['a half is used for each place, one parent’s copy only',Math.pow(2,n)],['the quarters are added, not multiplied',4*n],['the power is turned round',Math.pow(n,4)]]); },
  ln:(x,p,r)=>'(1/4) to the power '+qs(x)+' = 1/'+r});
/* father: the father index at one place, (chance the man hands the copy) ÷ (its share) */
nl('7·bio2.index',{cite:'the father technique',mk:()=>({two:pick([0,0,1])}),
  say:(p,x,nm)=>'the father’s copy at a place is carried by 1 in '+nm+' copies in the population, and the man tested has '+(p.two?'two copies of it':'one copy of it and one other')+'; give the father index at that place',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=200?(p.two?Q(n):Q(n,2)):null; },
  w:(x,p)=>{ const n=wh(x), r=p.two?Q(n):Q(n,2); return W3_r07bio2(r,[p.two?['the man is taken to hand it with chance a half, though both his copies are it',Q(n,2)]:['the man is taken to hand it for sure',Q(n)],['the ratio is turned over',qi(r)],['the share is multiplied instead of divided by',p.two?Q(1,n):Q(1,2*n)],['the half is put below the share',Q(2*n)]]); },
  ln:(x,p,r)=>(p.two?'1':'1/2')+' ÷ 1/'+qs(x)+' = '+r});
/* father: indices at places handed down separately multiply, and from even odds the product is the odds */
nl('7·bio2.combine',{cite:'the father technique',mk:()=>({k:pick([2,4,8,10,Q(5,2)])}),
  say:(p,x,nm)=>'the father indices so far multiply to '+nm+', and one more place, handed down separately, has index '+qs(Q(p.k))+'; starting from even odds, give the odds, to 1, that the man is the father',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>{ const r=qm(x,Q(p.k)); return W3_r07bio2(r,[['the indices are added, not multiplied',qa(x,Q(p.k))],['the new index is divided in',qd(x,Q(p.k))],['even odds are counted as 2 and multiplied in',qm(r,Q(2))]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(Q(p.k))+' = '+r+', odds '+r+' : 1'});
/* shared-length: 7,000 map units, a half for every handing along a road, summed over the roads */
nl('7·bio2.shared',{cite:'the shared-length technique',mk:()=>({r:pick([1,2])}),
  say:(p,x,nm)=>'two relatives are joined by '+(p.r===1?'one road':'two roads')+' of '+nm+' handings each through shared ancestors, and a whole set of copies from one parent is about 7,000 map units; give the expected shared length in map units',
  f:(x,p)=>{ const n=wh(x); return n&&(p.r===1?n>=3&&n<=6:n>=4&&n<=7)?Q(7000*p.r,Math.pow(2,n)):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(7000*p.r,Math.pow(2,n)); return W3_r07bio2(r,[p.r===2?['only one road is counted',Q(7000,Math.pow(2,n))]:['the road is counted twice, as for an uncle',Q(14000,Math.pow(2,n))],['one handing is missed off the road',qm(r,Q(2))],['one handing too many is counted',qd(r,Q(2))],['the length is divided by twice the handings, not halved for each',Q(7000*p.r,2*n)]]); },
  ln:(x,p,r)=>'7000 × (1/2) to the power '+qs(x)+(p.r===2?' × 2 roads':'')+' = '+r});
/* score: a score's weight is its same-source rate over its stranger rate */
nl('7·bio2.score',{cite:'the score technique',mk:()=>({s:pick([Q(9,10),Q(1,2),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'a match score is reached by '+qs(p.s)+' of comparisons from the same source and by 1 in '+nm+' comparisons from different sources; give the score’s weight',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10?qm(p.s,x):null; },
  w:(x,p)=>{ const r=qm(p.s,x); return W3_r07bio2(r,[['the same-source rate is left out',x],['the ratio is turned over',qi(r)],['the same-source rate is put below the stranger count',qd(x,p.s)],['the stranger rate is taken away from the same-source rate, not divided into it',qa(p.s,qn(qi(x)))]]); },
  ln:(x,p,r)=>qs(p.s)+' ÷ 1/'+qs(x)+' = '+r});
sd('7·bio2.shares','7·bio2','shares of copies, places and indices',()=>pick([pick([2,4,5,8,10,16,20,25]),pick([3,4,5,6]),pick([10,20,40,100])]));
//@st
const V3_r07bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* source: people who could have left a stain to the strangers expected to match, people ÷ N */
T('7·bio2.strangers','7·bio2','people','people','the source technique',
  (q,c)=>{ if(q.v.q!==1) return null; const N=pk([500,1000,2000,5000,10000].filter(N=>q.v.p%N===0&&q.v.p/N>=2&&q.v.p/N<=200)); return N?{N}:null; },
  p=>'that is how many unrelated people could have left a stain, and its profile’s stranger chance is 1 in '+p.N.toLocaleString('en-US')+'; the stranger chance is the share of strangers who would match: find how many of them would be expected to match, in people',
  (p,x)=>qd(x,Q(p.N)),
  (p,x)=>V3_r07bio2(qd(x,Q(p.N)),[[Q(1),'a match is read as pointing to one person alone'],[qd(x,Q(2*p.N)),'the stranger chance is halved, as for a pair'],[qa(x,qn(qd(x,Q(p.N)))),'the people who would not match are counted'],[qd(x,Q(p.N/10)),'a nought is dropped from the stranger chance']]));
//@src
S('7·bio2.s_region','7·bio2','people','a region round a stain',()=>{ const n=pk([10000,20000,40000,50000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' reads that a stain was left at '+AT()+', where '+n.toLocaleString('en-US')+' unrelated people could have left it.'}; });
S('7·bio2.s_store','7·bio2','people','a store of profiles',()=>{ const n=pk([5000,10000,20000,30000,50000]), w=pk(WHO); return {v:Q(n),story:w+' learns that a store of profiles at '+AT()+' holds those of '+n.toLocaleString('en-US')+' unrelated people.'}; });
