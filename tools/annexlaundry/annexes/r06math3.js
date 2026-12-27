/* 6·math3 Which Few Out of Many Cover the Most? (combinatorics, rung 6). Techniques: reach, check-every-set, best-next,
   combination, part-by-part. Numbers only from the page: mint reaches 6, lemon 5, both 3, together 6 + 2 = 8; 4 choose 2 = 6 pairs,
   5 of 20 flavours 15,504 sets; best-next reaches at least three quarters of the best, 8 against 10; six hoppers of 21, 26, 29, 34,
   39, 46 grams for a 100-gram bag, 2⁶ − 1 = 63 totals, 21 + 34 + 46 = 101, giveaway 1 gram; ten hoppers 1,023 sets, fourteen 16,383;
   5 pins of 6 heights, 6⁵ = 7,776 keys against 5 · 6 = 30 tries. Stations on the people a choice suits and the grams of a bag;
   the other counts are number links. All techniques linked. */
//@nl
const W3_r06math3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r06math3=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p<=999&&W3_r06math3(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r06math3(o[0],o[1]):[]; }});
const C_r06math3=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* check-every-set: the sets of k out of n are n choose k */
nl('6·math3.sets',Object.assign({cite:'the check-every-set technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a shop is to stock '+p.k+' choices out of '+nm+' and checks the reach of every set of that size; give how many sets it checks',
  ln:(x,p,r)=>{ const n=wh(x); let t=[],b=[]; for(let i=0;i<p.k;i++){ t.push(n-i); b.push(i+1); } return qs(x)+' choose '+p.k+' = '+t.join(' · ')+' ÷ ('+b.join(' · ')+') = '+r; }},
  G_r06math3((x,p)=>{ const n=wh(x); if(!(n>p.k+1&&n<=40)) return null; let ord=1; for(let i=0;i<p.k;i++) ord*=n-i;
    return [Q(C_r06math3(n,p.k)),[['the order of the picks is counted',ord],['the choices are multiplied by the size of the set',n*p.k],['each pick is taken to have every choice, repeats and all',Math.pow(n,p.k)],['sets one smaller are counted',C_r06math3(n,p.k-1)]]]; })));
/* best-next: two picks by the best-next rule reach at least three quarters of the best pair's reach */
nl('6·math3.greedy',Object.assign({cite:'the best-next technique',mk:()=>({}),
  say:(p,x,nm)=>'the best pair of choices out of a survey reaches '+nm+' people; give the reach that the best-next rule, making two picks, is sure to reach at least',
  ln:(x,p,r)=>'first pick at least half, second at least half the rest: 3/4 · '+qs(x)+' = '+r},
  G_r06math3(x=>{ const R=wh(x); if(!(R>=4&&R<=999)) return null;
    return [qm(x,Q(3,4)),[['the first pick’s half is taken as all it is sure of',qm(x,Q(1,2))],['the rule is taken to find the best',x],['the second pick is taken to add a quarter only of the rest',qm(x,Q(5,8))],['only the quarter left is given',qm(x,Q(1,4))]]]; })));
/* combination: n weighed portions give 2ⁿ − 1 sets to try, leaving out the empty one */
nl('6·math3.totals',Object.assign({cite:'the combination technique',mk:()=>({}),
  say:(p,x,nm)=>'a packing machine has '+nm+' hoppers, each holding a weighed portion, and tries every set of them that opens at least one; give how many sets it tries',
  ln:(x,p,r)=>'2'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[wh(x)]+' − 1 = '+r},
  G_r06math3(x=>{ const n=wh(x); if(!(n>=3&&n<=9)) return null; const t=Math.pow(2,n);
    return [Q(t-1),[['the empty set is counted too',t],['each hopper is taken as open or shut, and the two counted once each',2*n],['the hoppers are squared',n*n],['only sets of half the hoppers are tried',C_r06math3(n,Math.floor(n/2))]]]; })));
/* part-by-part: n parts of k values, each tested on its own, take at most n · k tries */
nl('6·math3.pins',Object.assign({cite:'the part-by-part technique',mk:()=>({k:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a lock’s secret is '+nm+' pins, each with '+p.k+' heights, and the pin that catches can be tried height by height until it gives way, then the next; give the most tries it can take',
  ln:(x,p,r)=>qs(x)+' · '+p.k+' = '+r},
  G_r06math3((x,p)=>{ const n=wh(x); if(!(n>=2&&n<=40)) return null;
    return [Q(n*p.k),[['whole keys are counted, the heights to the power of the pins',Math.pow(p.k,n)],['the pins and heights are added',n+p.k],['the power is turned round',Math.pow(n,p.k)],['each pin is taken to give way halfway, on average',n*p.k%2===0?n*p.k/2:null],['the last pin is taken to need no tries',(n-1)*p.k]]]; })));
sd('6·math3.counts','6·math3','choices, hoppers and pins',()=>pick([pick([4,5,6,10,20]),pick([6,10,14,5]),pick([8,10,12,20,40])]));
//@st
const E_r06math3=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06math3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||E_r06math3(v,r)||o.some(z=>E_r06math3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* reach: the people one choice suits to the reach of two, adding only the second's people not yet reached */
T('6·math3.reach','6·math3','people','people','the reach technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<3||q.v.p>9999) return null; const s=pk([4,5,6,8,10,12,20,30,40,50]), b=pk([1,2,3,4,5,6,10,15].filter(b=>b<s&&b<q.v.p)); return b?{s,b}:null; },
  p=>'that is how many customers one choice suits; a second choice suits '+p.s+', and '+p.b+' of those '+(p.b===1?'is':'are')+' suited by the first as well: find the reach of the two together, each person counted once, in people',
  (p,x)=>qa(x,Q(p.s-p.b)),
  (p,x)=>V3_r06math3(qa(x,Q(p.s-p.b)),[[qa(x,Q(p.s)),'those both suit are counted twice'],[qa(x,Q(p.s-2*p.b)),'those both suit are dropped altogether'],[Q(p.s-p.b),'only the second choice’s new people are given'],[qa(x,qn(Q(p.b))),'the overlap is taken from the first choice and the second left out']]),{par:1});
/* combination: the grams a weigher opens into a bag to the giveaway over the target */
T('6·math3.give','6·math3','grams','grams','the combination technique',
  (q,c)=>{ if(!nice(q.v)) return null; const v=qf(q.v); const T0=pk([100,125,150,200,250,500,1000].filter(t=>v>t&&v-t<=t/5)); return T0?{t:T0}:null; },
  p=>'that is the total of the weighed portions a packing machine opens into a bag whose target is '+p.t+' grams; it must not give less, and every gram over the target is given away: find the giveaway, in grams',
  (p,x)=>qa(x,Q(-p.t)),
  (p,x)=>V3_r06math3(qa(x,Q(-p.t)),[[x,'the whole bag is taken as given away'],[Q(p.t),'the target is given'],[qm(qa(x,Q(-p.t)),Q(2)),'the grams over are counted twice'],[qa(x,Q(p.t)),'the target is added, not taken off']]),{par:1});
//@src
S('6·math3.s_bag','6·math3','grams','a bag off a weigher',()=>{ const n=pk([101,102,104,105,110,128,252,260,505,520]), w=pk(WHO); return {v:Q(n),story:w+' weighs a bag of crisps off a packing machine at '+AT()+': '+n+' grams.'}; });
S('6·math3.s_ask','6·math3','people','customers a flavour suits',()=>{ const n=pk([6,12,18,25,40,60]), w=pk(WHO); return {v:Q(n),story:w+' asks regular customers at '+AT()+' about a new flavour: '+n+' would buy it.'}; });
