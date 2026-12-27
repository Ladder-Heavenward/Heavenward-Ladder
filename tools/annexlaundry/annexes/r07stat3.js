/* 7·stat3 Why Does Chance Fool Our Judgement? (statistics, rung 7). Techniques: and-check, parts-and-whole, share, single-result,
   small-group, run, pooling, four-cell, revision, growing-value, side-by-side. Numbers only from the page: P(A and B) = P(B) · P(A | B);
   parts 20, 15, 15 and 10 in 100 against a whole of 30; 1 in 10 against 9 in 100; 1 in 36 on any roll; groups of 3, 6 and 9 tosses;
   2²⁰ lists of 20 tosses; sessions of three tosses, 8 tosses after a head, 4 of them heads; rows of 30 and 60 plants, 20 and 40 grew
   well; bags of 70 and 30 in 100, four more red than blue, (7/3)⁴; 80, 78 and 88 dollars for 2,000, 20,000 and 200,000 birds.
   Bags of 2 in 3 and 3 in 4, and other counts and chances, are teaching cases.
   No link: the side-by-side technique compares options by kind (how full a cup looks against how much it holds), not by an amount. */
//@nl
const W3_r07stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r07stat3=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p>0&&o[0].p<=999&&o[0].q<=12&&W3_r07stat3(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r07stat3(o[0],o[1]):[]; }});
const LE1_r07stat3=x=>x.p>0&&x.p<=x.q;
/* and-check: the chance of a part and a further detail is the part's chance times the detail's chance given it */
nl('7·stat3.and',Object.assign({cite:'the and-check technique',mk:()=>({k:pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'a statement about a person has chance '+nm+', and given that it holds, a further detail holds with chance '+qs(p.k)+'; give the chance of the statement and the detail together',
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r},
  G_r07stat3((x,p)=>{ if(!LE1_r07stat3(x)||qe(x,Q(1))) return null;
    return [qm(x,p.k),[['the chances are added, as if the detail made it likelier',qa(x,p.k)],['the detail is taken to cost nothing',x],['the chance of the detail given the statement is taken for the and',p.k],['the and is ranked between its parts, the mean of the two',qd(qa(x,p.k),Q(2))]]]; })));
/* parts-and-whole: separate parts add to the whole */
nl('7·stat3.parts',Object.assign({cite:'the parts-and-whole technique',mk:()=>({a:pick([Q(1,10),Q(1,5),Q(3,10)]),b:pick([Q(1,10),Q(1,5),Q(1,10),Q(2,5)])}),
  say:(p,x,nm)=>'a late flight is put down to one main reason, and the separate reasons are judged at '+qs(p.a)+', '+qs(p.b)+' and '+nm+'; give the chance the whole, a late flight, must then have',
  ln:(x,p,r)=>qs(p.a)+' + '+qs(p.b)+' + '+qs(x)+' = '+r},
  G_r07stat3((x,p)=>{ if(!(x.p>0)) return null; const s=qa(qa(p.a,p.b),x); if(!LE1_r07stat3(s)||qe(s,Q(1))) return null;
    const big=[p.a,p.b,x].reduce((m,v)=>(v.p*m.q>m.p*v.q?v:m));
    return [s,[['the whole is judged by its largest part',big],['the part in hand is left out',qa(p.a,p.b)],['the chance of no late flight is given',qsub(Q(1),s)],['the parts are averaged',qd(s,Q(3))]]]; })));
/* share: k red marbles among n is a chance of k/n */
nl('7·stat3.share',Object.assign({cite:'the share technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a jar holds '+nm+' marbles, '+p.k+' of them red, and one is drawn blindfold; give the chance of red, the share to compare with another jar’s',
  ln:(x,p,r)=>p.k+'/'+qs(x)+' = '+r},
  G_r07stat3((x,p)=>{ const n=wh(x); if(!(n!==null&&n>p.k+1&&n<=36)) return null;
    return [Q(p.k,n),[['the count of red is compared, not the share',p.k],['red is set against the other marbles, as odds',Q(p.k,n-p.k)],['the chance of not red is given',Q(n-p.k,n)],['one marble over the jar is taken, whatever the red',Q(1,n)]]]; })));
/* single-result: a result with chance 1 in n on every try has 1/n on the try seen, whatever came before */
nl('7·stat3.single',Object.assign({cite:'the single-result technique',mk:()=>({k:pick([3,5,10,20])}),
  say:(p,x,nm)=>'a result has chance 1 in '+nm+' on every try, and '+p.k+' tries came before the one seen; give the chance that the try seen gives the result',
  ln:(x,p,r)=>'each try is fresh: 1/'+qs(x)+' = '+r},
  G_r07stat3((x,p)=>{ const n=wh(x); if(!(n!==null&&n>=2&&n<=12)) return null;
    return [Q(1,n),[['the earlier tries are added in',Q(p.k+1,n)],['the earlier tries are counted as the chance',Q(p.k,n)],['a rare result is taken to need the tries before, as even',Q(1,2)],['the chance of not getting it is given',Q(n-1,n)]]]; })));
/* small-group: n fair tosses all alike, the most extreme share, with 2/2ⁿ */
nl('7·stat3.alike',Object.assign({cite:'the small-group technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' fair tosses is made; give the chance it comes out all alike, all heads or all tails, the most extreme share a group can show',
  ln:(x,p,r)=>'2 lists of 2^'+qs(x)+' = '+r},
  G_r07stat3(x=>{ const n=wh(x); if(!(n!==null&&n>=2&&n<=4)) return null; const t=Math.pow(2,n);
    return [Q(2,t),[['only all heads is counted',Q(1,t)],['one in the size of the group is taken',Q(1,n)],['the share is taken to stray the same in any group',Q(1,2)],['the tosses are counted as lists, two to a toss',Q(1,2*n)]]]; })));
/* run: n tosses make 2ⁿ equally likely lists */
nl('7·stat3.lists',Object.assign({cite:'the run technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin is tossed '+nm+' times; give how many equally likely lists of heads and tails there are to count runs in',
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r},
  G_r07stat3(x=>{ const n=wh(x); if(!(n!==null&&n>=2&&n<=9)) return null;
    return [Q(Math.pow(2,n)),[['two for each toss are added, not multiplied',2*n],['the tosses are squared',n*n],['the first toss is not counted',Math.pow(2,n-1)],['the lists are taken as the tosses plus one',n+1]]]; })));
/* pooling: across all 2ⁿ sessions of n tosses, (n − 1) · 2ⁿ⁻¹ tosses follow a head, half of them heads */
nl('7·stat3.after',Object.assign({cite:'the pooling technique',mk:()=>({}),
  say:(p,x,nm)=>'sessions of '+nm+' fair tosses are written out, every one of the equally likely sessions once; pooling them, give how many tosses follow a head',
  ln:(x,p,r)=>'each of the '+(wh(x)-1)+' later places follows a head in half the '+Math.pow(2,wh(x))+' sessions: '+(wh(x)-1)+' · '+Math.pow(2,wh(x)-1)+' = '+r},
  G_r07stat3(x=>{ const n=wh(x); if(!(n!==null&&n>=2&&n<=7)) return null;
    return [Q((n-1)*Math.pow(2,n-1)),[['every toss after the first is counted, head before it or not',(n-1)*Math.pow(2,n)],['the first toss is counted too',n*Math.pow(2,n-1)],['one toss a session is counted',Math.pow(2,n-1)],['the heads among them are given, not the tosses',(n-1)*Math.pow(2,n-2)]]]; })));
/* four-cell: the share with the outcome in a row, not the both-present cell */
nl('7·stat3.row',Object.assign({cite:'the four-cell technique',mk:()=>({k:pick([2,4,5,6,10,20])}),
  say:(p,x,nm)=>'one row of a two-way table holds '+nm+' cases, and the cell where both are present holds '+p.k+'; give the share with the outcome in that row, the number to set against the other row’s share',
  ln:(x,p,r)=>p.k+'/'+qs(x)+' = '+r},
  G_r07stat3((x,p)=>{ const n=wh(x); if(!(n!==null&&n>p.k&&n<=120)) return null;
    return [Q(p.k,n),[['the both-present cell is taken alone',p.k],['the share without the outcome is given',Q(n-p.k,n)],['the cell is set against the rest of its row',Q(p.k,n-p.k)]]]; })));
/* revision: d more red than blue from bags of w to 1 gives odds wᵈ : 1, a chance of wᵈ/(wᵈ + 1) */
nl('7·stat3.revise',Object.assign({cite:'the revision technique',mk:()=>pick([{w:2,s:'2 in 3',bag:Q(2,3)},{w:3,s:'3 in 4',bag:Q(3,4)}]),
  say:(p,x,nm)=>'a bag is picked by a fair toss, one with red '+p.s+' and one with blue '+p.s+'; chips drawn and put back show '+nm+' more red than blue: give the chance it is the mostly red bag',
  ln:(x,p,r)=>'odds '+p.w+'^'+qs(x)+' : 1 = '+Math.pow(p.w,wh(x))+' : 1, so '+r},
  G_r07stat3((x,p)=>{ const d=wh(x); if(!(d!==null&&d>=1&&d<=4)) return null; const o=Math.pow(p.w,d);
    return [Q(o,o+1),[['the judgement moves only to the bag’s own share of red',p.bag],['the odds are given, not the chance',o],['the weights are added, not multiplied',Q(p.w*d,p.w*d+1)],['the draw is taken to say nothing',Q(1,2)],['the chance of the other bag is given',Q(1,o+1)]]]; })));
sd('7·stat3.counts','7·stat3','tosses, marbles, rows and chances',()=>pick([pick([2,3,4,5,6]),pick([10,12,30,60,90]),pick([Q(1,2),Q(1,3),Q(3,10),Q(1,5),Q(1,10),Q(2,5)]),pick([1,2,3])]));
//@st
const D3_r07stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* growing-value: dollars a group would pay to cents for each bird saved */
T('7·stat3.bird','7·stat3','dollars','cents','the growing-value technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>1000) return null; const b=pk([2000,20000].filter(b=>nice(qd(qm(q.v,Q(100)),Q(b))))); return b?{b}:null; },
  p=>'that is the average a group says it would pay to save '+p.b.toLocaleString('en-US')+' migrating birds from drowning in oil ponds; a value that grows with what is valued is tested by the price for each one: find it, in cents for each bird',
  (p,x)=>qd(qm(x,Q(100)),Q(p.b)),
  (p,x)=>D3_r07stat3(qd(qm(x,Q(100)),Q(p.b)),[[qm(x,Q(100)),'the birds are not divided out'],[qd(x,Q(p.b)),'the dollars a bird are given, not the cents'],[qd(qm(x,Q(100)),Q(p.b/1000)),'the birds are taken in thousands']]));
//@src
S('7·stat3.s_pay','7·stat3','dollars','a stated value in a survey',()=>{ const n=pk([20,40,50,80,100]), w=pk(WHO); return {v:Q(n),story:w+' asks at '+AT()+' what one person would pay to protect migrating birds: '+n+' dollars.'}; });
