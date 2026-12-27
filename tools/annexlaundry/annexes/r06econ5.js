/* 6·econ5 How Can a Committee Mirror Its Voters? (economics, rung 6: fractions, powers). Techniques: safe-line, seat's-worth check,
   shrinking-weights, load, equal-budget, purse, middle-figure, widening. Numbers only from the page: 100 voters, 3 seats, safe line 25,
   55 put up 2 not 3; 12 voters, 3 seats, a seat's worth 4; a group of g with s seated adds g/(s + 1); loads 1/7, 2/7, 1/5; budgets
   3/12 = 1/4, raised to 1/3, payments 1/7 and 1/5; 100 coins, four projects, 2⁴ = 16 sets; five backers spend 4, keep 1/5 each.
   The purse is in coins, so one station: a purse split into equal budgets (footing 6 lets equal budgets fund projects). Other
   counts go by number links.
   No link: the purse technique's best set needs a whole list of costs and ticks, and the middle-figure technique needs a list of
   proposals; the seat's-worth check gets its link through the seat's worth itself. */
//@nl
const W_r06econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* safe-line: the voters over one more than the seats */
nl('6·econ5.safe',{cite:'the safe-line technique',mk:()=>({s:pick([2,3,3,4,5])}),
  say:(p,x,nm)=>'a club of '+nm+' voters, one vote each, fills '+p.s+' seats with the most voted; give the safe line, the votes above which a person is always seated',
  f:(x,p)=>{ const v=wh(x); if(!v||v<6||v>999) return null; const r=Q(v,p.s+1); return r.q<=12?r:null; },
  w:(x,p)=>{ const v=wh(x); return W_r06econ5(Q(v,p.s+1),[['the voters are divided by the seats, not one more',Q(v,p.s)],['half the voters are taken, as for one seat',Q(v,2)],['one is added to the voters, not the seats',Q(v+1,p.s)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.s+' + 1) = '+r});
/* safe-line: a group of g, with the safe line L, puts up as many as can each get more than L: the most k with g/k > L */
nl('6·econ5.putup',{cite:'the safe-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of 100 voters, one vote each, fills 3 seats, so the safe line is 25; a group of '+nm+' friends splits its votes evenly; give how many people it should put up',
  f:x=>{ const g=wh(x); if(!g||g<26||g>100) return null; return Q(Math.ceil(g/25)-1); },
  w:x=>{ const g=wh(x), k=Math.ceil(g/25)-1; return W_r06econ5(Q(k),[['as many as the seats are put up',3],['the group is divided by the safe line and rounded up',Math.ceil(g/25)],['the group is divided by a seat’s worth, 100 ÷ 3',Math.max(1,Math.floor(g*3/100))],['one more than fits is put up',k+1]]); },
  ln:(x,p,r)=>{ const g=wh(x), k=Math.ceil(g/25)-1; return qs(x)+' ÷ '+k+' is more than 25'+(k+1<=4?' and '+qs(x)+' ÷ '+(k+1)+' is not':'')+': '+r; }});
/* seat's-worth: the voters over the seats */
nl('6·econ5.worth',{cite:'the seat’s-worth check',mk:()=>({s:pick([2,3,3,4,5])}),
  say:(p,x,nm)=>'a club of '+nm+' voters fills '+p.s+' committee seats by tick ballots; give a seat’s worth of voters, the size of a group that the check says must not be left with nobody',
  f:(x,p)=>{ const v=wh(x); if(!v||v<p.s*2||v>999) return null; const r=Q(v,p.s); return r.q<=12?r:null; },
  w:(x,p)=>{ const v=wh(x); return W_r06econ5(Q(v,p.s),[['the safe line, one more than the seats, is used',Q(v,p.s+1)],['the seats are divided by the voters',Q(p.s,v)],['a majority is taken as the line',Q(v,2)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* shrinking-weights: a group of g voters with s of their people seated adds g/(s + 1) with one more */
nl('6·econ5.weight',{cite:'the shrinking-weights technique',mk:()=>({s:pick([0,1,1,2,3])}),
  say:(p,x,nm)=>'a group of '+nm+' voters ticks only its own people, and '+(p.s===0?'none':p.s)+' of them '+(p.s===1?'is':'are')+' seated; give how much one more of its people adds to the committee’s score',
  f:(x,p)=>{ const g=wh(x); if(!g||g<2||g>999) return null; const r=Q(g,p.s+1); return r.q<=12?r:null; },
  w:(x,p)=>{ const g=wh(x); return W_r06econ5(Q(g,p.s+1),[['every seated tick is taken to score 1',g],['the weight for the seats already held is used',p.s?Q(g,p.s):null],['the weight is taken one step too far down',Q(g,p.s+2)],['the score of all its seated people is given',p.s?qm(Q(g),(()=>{ let h=Q(0); for(let i=1;i<=p.s+1;i++) h=qa(h,Q(1,i)); return h; })()):null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.s+' + 1) = '+r});
/* load: n voters who each already carry L share a new seat's load of 1, ending at L + 1/n each */
nl('6·econ5.load',{cite:'the load technique',mk:()=>({L:pick([0,0,0,0,Q(1,7),Q(1,5),Q(1,4),Q(1,3)])}),
  say:(p,x,nm)=>'a person is ticked by '+nm+' voters, who '+(p.L===0?'carry no load yet':'each already carry a load of '+qs(p.L))+'; the seat’s load of 1 is added and shared so all end the same: give the load each would end with',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>12) return null; const r=qa(p.L===0?Q(0):p.L,Q(1,n)); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x), L=p.L===0?Q(0):p.L; return W_r06econ5(qa(L,Q(1,n)),[['the load already carried is forgotten',p.L===0?null:Q(1,n)],['the whole seat is put on each voter',qa(L,Q(1))],['the old loads are shared out too, not kept',qd(qa(Q(1),L),Q(n))],['the new seat is shared among one more voter',qa(L,Q(1,n+1))],['the voters are counted, not the load',n]]); },
  ln:(x,p,r)=>(p.L===0?'':qs(p.L)+' + ')+'1 ÷ '+qs(x)+' = '+r});
/* purse: n projects give 2ⁿ sets to try */
nl('6·econ5.sets',{cite:'the purse technique',mk:()=>({}),
  say:(p,x,nm)=>'a committee’s members tick the projects they want from '+nm+' projects, and the set that serves the most ticks is sought by trying every set; give how many sets there are',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r06econ5(Q(Math.pow(2,n)),[['the projects are squared',n*n],['the empty set is left out',Math.pow(2,n)-1],['each project is doubled, not two multiplied over',2*n],['the sets are taken as the orderings',n<=6?[1,1,2,6,24,120,720][n]:null]]); },
  ln:(x,p,r)=>'2'+String(wh(x)).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')+' = '+r});
/* widening: b backers, all on one person, spend a seat's worth w between them and each keeps 1 − w/b */
nl('6·econ5.keep',{cite:'the widening technique',mk:()=>({w:pick([2,3,4,4,5])}),
  say:(p,x,nm)=>'a seat’s worth is '+p.w+' voters, and a person backed by '+nm+' voters is seated; the backers spend a seat’s worth between them equally: give the weight each keeps',
  f:(x,p)=>{ const b=wh(x); if(!b||b<=p.w||b>120) return null; const r=Q(b-p.w,b); return r.q<=12?r:null; },
  w:(x,p)=>{ const b=wh(x); return W_r06econ5(Q(b-p.w,b),[['what each spends is given',Q(p.w,b)],['the backers are taken to keep their whole weight',1],['the backers over a seat’s worth are given',b-p.w],['one weight in all is spent, not a seat’s worth',Q(b-1,b)]]); },
  ln:(x,p,r)=>'1 − '+p.w+' ÷ '+qs(x)+' = '+r});
sd('6·econ5.counts','6·econ5','voters, backers and projects',()=>pick([pick([12,24,60,100]),pick([30,45,55,60,80]),pick([3,4,5,6,7,8])]));
//@st
const V_r06econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* equal-budget: a purse of coins to each member's budget, the purse over the members */
T('6·econ5.budget','6·econ5','coins','coins','the equal-budget technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const n=pk([4,5,10,12,20,25].filter(n=>nice(qd(q.v,Q(n)))&&q.v.q===1)); return n?{n}:null; },
  p=>'that is a club’s purse for projects, handed out as equal budgets to its '+p.n+' members, each to spend on the projects she ticked: find each member’s budget in coins',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r06econ5(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the purse is multiplied by the members'],[qd(x,Q(p.n+1)),'one more than the members is used, as for the safe line'],[qd(Q(p.n),x),'the members are divided by the purse'],[qd(x,Q(2)),'the purse is split between two groups']]));
//@src
S('6·econ5.s_purse','6·econ5','coins','a committee’s purse',()=>{ const n=pk([60,100,120,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' counts a garden committee’s purse for projects at '+AT()+': '+n+' coins.'}; });
